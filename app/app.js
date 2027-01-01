const form = document.getElementById("form");
const message = document.getElementById("message");
const canvas = document.getElementById("renderCanvas");
const sceneStatus = document.getElementById("sceneStatus");
const overviewButton = document.getElementById("overviewButton");
const controlHint = document.getElementById("controlHint");
const mapLabels = document.getElementById("mapLabels");
const inputDiagnosticOutput = document.getElementById("inputDiagnosticOutput");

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
  sceneStatus.classList.add("error");
  sceneStatus.textContent = "The 3D scene could not start. Reload the page to try again.";
}

if (!canvas || !sceneStatus || !overviewButton || !controlHint || !mapLabels ||
    !window.BABYLON || !window.MAP_DATA || !window.buildGrayboxMap) {
  if (sceneStatus) showSceneError();
} else {
  try {
    const engine = new BABYLON.Engine(canvas, true, { stencil: true }, true);
    const scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0.91, 0.96, 0.96, 1);

    const map = window.MAP_DATA;

    // Keep the overview camera available for reviewing the graybox map.
    const overviewCamera = new BABYLON.ArcRotateCamera(
      "overviewCamera",
      -Math.PI / 2,
      0.6,
      200,
      BABYLON.Vector3.Zero(),
      scene
    );
    overviewCamera.minZ = 5;
    overviewCamera.maxZ = 2000;
    overviewCamera.fov = 0.5;
    overviewCamera.pinchDeltaPercentage = 0.01;

    const playerCamera = new BABYLON.UniversalCamera(
      "playerCamera",
      new BABYLON.Vector3(map.spawn.x, 1.7, map.spawn.z), // 1.7 = eye height
      scene
    );
    playerCamera.rotation.set(0, 0, 0);
    const theater = map.landmarks.find((landmark) => landmark.id === "roman_theater");
    if (theater) {
      playerCamera.rotation.y = Math.atan2(theater.x - map.spawn.x, theater.z - map.spawn.z);
    }
    playerCamera.minZ = 0.1;
    playerCamera.fov = 1;
    scene.activeCamera = playerCamera;

    const ambientLight = new BABYLON.HemisphericLight(
      "ambientLight",
      new BABYLON.Vector3(0, 1, 0),
      scene
    );
    ambientLight.intensity = 0.9;

    window.buildGrayboxMap(scene, map);
    const placeLabels = createMapLabels(map, scene, overviewCamera);
    const pressedKeys = new Set();
    let showingOverview = false;
    const lookSensitivity = 0.002;
    const walkSpeed = 5;
    const runSpeedMultiplier = 1.5; // Provisional until the team approves a speed.
    // TEMPORARY input diagnostics: remove this state, listeners and panel after investigation.
    const diagnosticPhysicalKeys = new Set();
    let diagnosticLastCode = "—";
    let diagnosticLastEvent = "none";
    let diagnosticLastPreventDefault = "—";
    let diagnosticSpaceKeydownCount = 0;
    let diagnosticSpacePreventDefault = "not tested";
    let diagnosticAppliedSpeed = 0;
    let diagnosticRunning = false;
    const renderInputDiagnostics = () => {
      if (!inputDiagnosticOutput) return;
      const gameKeys = [...pressedKeys].sort();
      const physicalKeys = [...diagnosticPhysicalKeys].sort();
      const shiftHeld = shiftKeysForDiagnostics.some((key) => pressedKeys.has(key));
      const status = [
        `Last key: ${diagnosticLastEvent} ${diagnosticLastCode}`,
        `Physical keys down: ${physicalKeys.join(", ") || "none"}`,
        `Game keys down: ${gameKeys.join(", ") || "none"}`,
        `Shift held by game: ${shiftHeld ? "yes" : "no"}`,
        `Running active: ${diagnosticRunning ? "yes" : "no"}`,
        `Movement speed applied: ${diagnosticAppliedSpeed.toFixed(1)} units/s`,
        `Space keydown received: ${diagnosticSpaceKeydownCount > 0 ? `yes (${diagnosticSpaceKeydownCount})` : "no"}`,
        `Space preventDefault: ${diagnosticSpacePreventDefault}`,
        `Last event preventDefault: ${diagnosticLastPreventDefault}`,
        `First-person mode: ${showingOverview ? "no" : "yes"}`,
        `Pointer Lock: ${document.pointerLockElement === canvas ? "yes" : "no"}`
      ].join("\n");
      if (inputDiagnosticOutput.textContent !== status) inputDiagnosticOutput.textContent = status;
    };
    const shiftKeysForDiagnostics = ["shiftleft", "shiftright", "shift"];
    const updateDiagnosticMovement = (running, speed) => {
      if (diagnosticRunning === running && diagnosticAppliedSpeed === speed) return;
      diagnosticRunning = running;
      diagnosticAppliedSpeed = speed;
      renderInputDiagnostics();
    };
    const clearMovement = () => {
      pressedKeys.clear();
      diagnosticPhysicalKeys.clear();
      updateDiagnosticMovement(false, 0);
      renderInputDiagnostics();
    };

    // Jumping: Babylon's built-in collisions stop the fall on an invisible floor under the player.
    // Only this floor is solid; walls and map boundaries are not (that is Task 1.6).
    // scene.gravity holds the acceleration, applied per second so frame rate doesn't matter.
    const eyeHeight = 1.7;
    const jumpSpeed = 4.5; // Provisional: about a 1 m jump.
    scene.gravity = new BABYLON.Vector3(0, -9.81, 0);
    const jumpFloor = BABYLON.MeshBuilder.CreateGround("jumpFloor", { width: 10, height: 10 }, scene);
    jumpFloor.isVisible = false;
    jumpFloor.isPickable = false;
    jumpFloor.checkCollisions = true;
    const playerBody = new BABYLON.Mesh("playerBody", scene);
    playerBody.ellipsoid = new BABYLON.Vector3(0.4, 0.85, 0.4);
    let grounded = true;
    let verticalSpeed = 0;
    const jump = () => {
      if (!grounded) return;
      grounded = false;
      verticalSpeed = jumpSpeed;
    };
    const updateJump = (delta) => {
      if (grounded) return;
      const rise = verticalSpeed * delta + 0.5 * scene.gravity.y * delta * delta;
      verticalSpeed += scene.gravity.y * delta;
      // The body's centre is half its height, so its bottom matches the feet.
      const startY = playerCamera.position.y - eyeHeight / 2;
      playerBody.position.set(playerCamera.position.x, startY, playerCamera.position.z);
      jumpFloor.position.set(playerCamera.position.x, 0, playerCamera.position.z);
      jumpFloor.computeWorldMatrix(true);
      playerBody.computeWorldMatrix(true); // So the collision starts from this new spot.
      playerBody.moveWithCollisions(new BABYLON.Vector3(0, rise, 0));
      const moved = playerBody.position.y - startY;
      // Babylon ignores tiny moves (as at the top of a jump), so also require floor height.
      const atFloor = playerCamera.position.y + rise < eyeHeight + 0.02;
      if (rise < 0 && atFloor && moved > rise + 0.0001) {
        grounded = true;
        verticalSpeed = 0;
        playerCamera.position.y = eyeHeight;
      } else {
        playerCamera.position.y += moved;
      }
    };

    const updateMode = () => {
      scene.activeCamera = showingOverview ? overviewCamera : playerCamera;
      if (showingOverview) {
        overviewCamera.attachControl(canvas, true);
      } else {
        overviewCamera.detachControl();
      }
      overviewButton.textContent = showingOverview ? "Return to first person" : "Review map";
      overviewButton.setAttribute("aria-pressed", String(showingOverview));
      mapLabels.hidden = !showingOverview;
      ["spawnPad", "spawnPin"].forEach((name) => {
        const marker = scene.getMeshByName(name);
        if (marker) marker.isVisible = showingOverview;
      });
      if (showingOverview) {
        controlHint.textContent = "Map review is active. Return to first person to walk around.";
        sceneStatus.textContent = "";
      } else {
        controlHint.textContent = "Click the scene, use WASD to move, hold Shift to run, and press Space to jump. Move the mouse to look; press Esc to release it.";
        sceneStatus.textContent = "Click the scene to capture the mouse for looking around.";
      }
      clearMovement();
      if (showingOverview && document.pointerLockElement === canvas) {
        document.exitPointerLock();
      }
      if (showingOverview) placeLabels();
      renderInputDiagnostics();
    };

    overviewButton.addEventListener("click", () => {
      showingOverview = !showingOverview;
      updateMode();
    });

    canvas.addEventListener("pointerdown", () => {
      if (showingOverview) return;
      canvas.focus({ preventScroll: true });
      if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
        try {
          const request = canvas.requestPointerLock();
          if (request && typeof request.catch === "function") {
            request.catch(() => {
              sceneStatus.textContent = "Mouse capture was blocked. Try clicking the scene again.";
            });
          }
        } catch {
          sceneStatus.textContent = "Mouse capture was blocked. Try clicking the scene again.";
        }
      }
    });

    document.addEventListener("pointerlockchange", () => {
      if (showingOverview) return;
      sceneStatus.textContent = document.pointerLockElement === canvas
        ? "Mouse look is active. Press Esc to release the mouse."
        : "Click the scene to capture the mouse for looking around.";
      if (document.pointerLockElement !== canvas) clearMovement();
    });

    document.addEventListener("pointerlockerror", () => {
      sceneStatus.textContent = "Mouse capture was blocked. Try clicking the scene again.";
    });

    document.addEventListener("mousemove", (event) => {
      if (showingOverview || document.pointerLockElement !== canvas) return;
      playerCamera.rotation.y += event.movementX * lookSensitivity;
      playerCamera.rotation.x = BABYLON.Scalar.Clamp(
        playerCamera.rotation.x + event.movementY * lookSensitivity,
        -1.45,
        1.45
      );
    });

    const movementKeys = new Set(["w", "a", "s", "d"]);
    const shiftKeys = new Set(["shiftleft", "shiftright", "shift"]);
    const getInputKey = (event) => {
      if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
        return event.code.toLowerCase();
      }
      return event.key.toLowerCase();
    };
    document.addEventListener("keydown", (event) => {
      const key = getInputKey(event);
      const gameplayFocused = !showingOverview &&
        (document.pointerLockElement === canvas || document.activeElement === canvas);
      if (gameplayFocused && event.code === "Space") {
        event.preventDefault(); // Stop the page from scrolling.
        if (!event.repeat) jump();
        return;
      }
      if (!gameplayFocused || (!movementKeys.has(key) && !shiftKeys.has(key))) return;
      event.preventDefault();
      pressedKeys.add(key);
    });

    document.addEventListener("keyup", (event) => {
      pressedKeys.delete(getInputKey(event));
    });

    // TEMPORARY input diagnostics: observe after gameplay handlers so defaultPrevented is accurate.
    document.addEventListener("keydown", (event) => {
      diagnosticLastCode = event.code || "(empty)";
      diagnosticLastEvent = "keydown";
      diagnosticLastPreventDefault = event.defaultPrevented ? "yes" : "no";
      diagnosticPhysicalKeys.add(event.code || event.key);
      if (event.code === "Space") {
        diagnosticSpaceKeydownCount += 1;
        diagnosticSpacePreventDefault = event.defaultPrevented ? "yes" : "no";
      }
      renderInputDiagnostics();
    });
    document.addEventListener("keyup", (event) => {
      diagnosticLastCode = event.code || "(empty)";
      diagnosticLastEvent = "keyup";
      diagnosticLastPreventDefault = event.defaultPrevented ? "yes" : "no";
      diagnosticPhysicalKeys.delete(event.code || event.key);
      renderInputDiagnostics();
    });
    document.addEventListener("pointerlockchange", renderInputDiagnostics);

    canvas.addEventListener("blur", clearMovement);
    window.addEventListener("blur", clearMovement);
    updateMode();

    const resize = () => {
      engine.resize();
      fitOverview(map, overviewCamera, canvas);
      placeLabels();
    };
    resize();
    overviewCamera.onViewMatrixChangedObservable.add(placeLabels);
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);
    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(canvas.parentElement);
    }

    scene.onBeforeRenderObservable.add(() => {
      const delta = Math.min(engine.getDeltaTime() / 1000, 0.05);
      updateJump(delta); // Runs even with no keys held, so a jump always lands.
      if (showingOverview || pressedKeys.size === 0) {
        updateDiagnosticMovement(false, 0);
        return;
      }
      const forward = Number(pressedKeys.has("w")) - Number(pressedKeys.has("s"));
      const sideways = Number(pressedKeys.has("d")) - Number(pressedKeys.has("a"));
      const length = Math.hypot(forward, sideways) || 1;
      const yaw = playerCamera.rotation.y;
      const isRunning = pressedKeys.has("shift") ||
        pressedKeys.has("shiftleft") || pressedKeys.has("shiftright");
      const speed = walkSpeed * (isRunning ? runSpeedMultiplier : 1);
      const hasMovementInput = forward !== 0 || sideways !== 0;
      updateDiagnosticMovement(isRunning && hasMovementInput, hasMovementInput ? speed : 0);
      const distance = speed * delta / length;
      playerCamera.position.x += (Math.sin(yaw) * forward + Math.cos(yaw) * sideways) * distance;
      playerCamera.position.z += (Math.cos(yaw) * forward - Math.sin(yaw) * sideways) * distance;
    });

    engine.runRenderLoop(() => scene.render());
  } catch (error) {
    console.error("Babylon.js scene initialization failed.", error);
    showSceneError();
  }
}
