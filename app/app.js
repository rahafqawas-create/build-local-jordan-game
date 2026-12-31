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

function showSceneError() {
  sceneStatus.textContent = "The 3D scene could not start. Reload the page to try again.";
}

if (!canvas || !sceneStatus || !window.BABYLON) {
  if (sceneStatus) showSceneError();
} else {
  try {
    const engine = new BABYLON.Engine(canvas, true, { stencil: true }, true);
    const scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0.91, 0.96, 0.96, 1);

    const camera = new BABYLON.ArcRotateCamera(
      "sceneCamera",
      -Math.PI / 2,
      Math.PI / 3,
      9,
      new BABYLON.Vector3(0, 0.8, 0),
      scene
    );
    camera.minZ = 0.1;
    camera.wheelPrecision = 50;

    const ambientLight = new BABYLON.HemisphericLight(
      "ambientLight",
      new BABYLON.Vector3(0, 1, 0),
      scene
    );
    ambientLight.intensity = 0.9;

    const ground = BABYLON.MeshBuilder.CreateGround(
      "ground",
      { width: 10, height: 10 },
      scene
    );
    const groundMaterial = new BABYLON.StandardMaterial("groundMaterial", scene);
    groundMaterial.diffuseColor = new BABYLON.Color3(0.35, 0.63, 0.59);
    ground.material = groundMaterial;

    const cube = BABYLON.MeshBuilder.CreateBox("placeholderCube", { size: 2 }, scene);
    cube.position.y = 1;
    const cubeMaterial = new BABYLON.StandardMaterial("cubeMaterial", scene);
    cubeMaterial.diffuseColor = new BABYLON.Color3(0.05, 0.55, 0.53);
    cube.material = cubeMaterial;

    engine.runRenderLoop(() => scene.render());

    const resize = () => engine.resize();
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
