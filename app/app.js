const form = document.getElementById("form");
const message = document.getElementById("message");
const canvas = document.getElementById("renderCanvas");
const sceneStatus = document.getElementById("sceneStatus");

if (form && message) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = new FormData(form).get("name").trim();
    message.textContent = name ? `Hello, ${name}. The setup works.` : "Type a name first.";
  });
}

// Moves the camera just far enough back to show the whole boundary at this canvas shape.
function fitOverview(map, camera, view) {
  const width = view.clientWidth;
  const height = view.clientHeight;
  if (!width || !height) return;
  const xs = map.boundary.map((p) => p[0]);
  const zs = map.boundary.map((p) => p[1]);
  camera.target.set((Math.min(...xs) + Math.max(...xs)) / 2, 0, (Math.min(...zs) + Math.max(...zs)) / 2);
  const sin = Math.sin(camera.beta);
  const cos = Math.cos(camera.beta);
  const tanY = Math.tan(camera.fov / 2) * 0.94;
  const tanX = tanY * (width / height);
  let radius = 0;
  map.boundary.forEach(([x, z]) => {
    [0, 12].forEach((y) => {
      const dx = x - camera.target.x;
      const dz = z - camera.target.z;
      const up = y * sin + dz * cos;
      const depth = -y * cos + dz * sin;
      radius = Math.max(radius, Math.abs(dx) / tanX - depth, Math.abs(up) / tanY - depth);
    });
  });
  camera.radius = radius;
}

// Temporary HTML labels: numbered markers, street names on wide screens, and a legend.
function createMapLabels(map, scene, camera) {
  const layer = document.getElementById("mapLabels");
  const legend = document.getElementById("mapLegend");
  const fixtures = [map.spawn, map.testRoom, map.obstacle];
  const items = [...map.landmarks, ...fixtures];

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  };

  const markers = items.map((item) => {
    const fixture = fixtures.includes(item);
    const text = String(fixture ? item.label : item.number);
    const badge = element("span", fixture ? "marker marker-test" : "marker", text);
    layer.append(badge);

    const row = document.createElement("li");
    const name = element("bdi", "", item.name);
    if (item.rtl) name.lang = "ar";
    row.append(element("span", badge.className, text), name);
    if (item.gloss) row.append(element("span", "gloss", `(${item.gloss})`));
    legend.append(row);
    return { item, badge };
  });

  const streets = map.streets.filter((s) => s.name).map((s) => {
    const label = element("span", "street-name", s.name);
    layer.append(label);
    return { street: s, label };
  });
  const north = element("span", "north", "N ↑");
  layer.append(north);

  return function placeLabels() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const transform = camera.getViewMatrix().multiply(camera.getProjectionMatrix());
    const viewport = new BABYLON.Viewport(0, 0, width, height);
    const project = (x, y, z) => BABYLON.Vector3.Project(
      new BABYLON.Vector3(x, y, z), BABYLON.Matrix.IdentityReadOnly, transform, viewport);

    // Start above each object, then push overlapping markers apart.
    const size = markers[0].badge.offsetWidth + 1;
    const points = markers.map(({ item }) => {
      const p = project(item.x, (item.h || 2) + 1, item.z);
      return { x: p.x, y: p.y - size / 2 };
    });
    for (let pass = 0; pass < 20; pass++) {
      points.forEach((a, i) => points.slice(i + 1).forEach((b) => {
        const dx = b.x - a.x || 0.1;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy);
        if (distance >= size) return;
        const push = (size - distance) / 2 / distance;
        a.x -= dx * push;
        a.y -= dy * push;
        b.x += dx * push;
        b.y += dy * push;
      }));
    }
    markers.forEach(({ badge }, i) => {
      badge.style.left = `${points[i].x}px`;
      badge.style.top = `${points[i].y}px`;
    });

    streets.forEach(({ street, label }) => {
      label.hidden = width < 700;
      const p = project(street.label[0], 0, street.label[1]);
      label.style.left = `${p.x}px`;
      label.style.top = `${p.y}px`;
    });
  };
}

function showSceneError() {
  sceneStatus.textContent = "The 3D scene could not start. Reload the page to try again.";
}

if (!canvas || !sceneStatus || !window.BABYLON || !window.MAP_DATA || !window.buildGrayboxMap) {
  if (sceneStatus) showSceneError();
} else {
  try {
    const engine = new BABYLON.Engine(canvas, true, { stencil: true }, true);
    const scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0.91, 0.96, 0.96, 1);

    // Temporary overview camera for reviewing the graybox map (no player controls yet).
    const camera = new BABYLON.ArcRotateCamera(
      "sceneCamera",
      -Math.PI / 2,
      0.6,
      200,
      BABYLON.Vector3.Zero(),
      scene
    );
    camera.minZ = 5;
    camera.maxZ = 2000;
    camera.fov = 0.5;
    camera.pinchDeltaPercentage = 0.01;
    camera.attachControl(canvas, true);

    const ambientLight = new BABYLON.HemisphericLight(
      "ambientLight",
      new BABYLON.Vector3(0, 1, 0),
      scene
    );
    ambientLight.intensity = 0.9;

    const map = window.MAP_DATA;
    window.buildGrayboxMap(scene, map);
    const placeLabels = createMapLabels(map, scene, camera);

    engine.runRenderLoop(() => scene.render());

    const resize = () => {
      engine.resize();
      fitOverview(map, camera, canvas);
      placeLabels();
    };
    resize();
    camera.onViewMatrixChangedObservable.add(placeLabels);
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);
    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(canvas.parentElement);
    }
  } catch (error) {
    console.error("Babylon.js scene initialization failed.", error);
    showSceneError();
  }
}
