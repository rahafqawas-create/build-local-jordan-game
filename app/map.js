// Builds the graybox geometry from map-data.js using simple shapes and shared materials.
// Each landmark hangs under a node named "landmark:<id>", so a GLB can replace its children later.
window.buildGrayboxMap = function (scene, data) {
  const B = window.BABYLON;
  const materials = {};
  const material = (hex) => {
    if (!materials[hex]) {
      const m = new B.StandardMaterial(`mat${hex}`, scene);
      m.diffuseColor = B.Color3.FromHexString(hex);
      m.specularColor = B.Color3.Black();
      m.backFaceCulling = false;
      materials[hex] = m;
    }
    return materials[hex];
  };

  // Ear clipping: splits a simple (possibly concave) outline into triangles.
  function triangulate(points) {
    const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const area = points.reduce((sum, p, i) => {
      const q = points[(i + 1) % points.length];
      return sum + p[0] * q[1] - q[0] * p[1];
    }, 0);
    const left = points.map((_, i) => i);
    if (area < 0) left.reverse();
    const triangles = [];
    let guard = points.length * points.length;
    while (left.length > 3 && guard--) {
      for (let i = 0; i < left.length; i++) {
        const [a, b, c] = [left[(i + left.length - 1) % left.length], left[i], left[(i + 1) % left.length]];
        const [pa, pb, pc] = [points[a], points[b], points[c]];
        if (cross(pa, pb, pc) <= 0) continue;
        const blocked = left.some((j) => j !== a && j !== b && j !== c &&
          cross(pa, pb, points[j]) >= 0 && cross(pb, pc, points[j]) >= 0 && cross(pc, pa, points[j]) >= 0);
        if (blocked) continue;
        triangles.push([a, b, c]);
        left.splice(i, 1);
        break;
      }
    }
    triangles.push(left.slice(0, 3));
    return triangles;
  }

  // One mesh from many flat-topped outlines ([x, z] points). y1 > y0 adds side walls.
  function solid(name, outlines, y0, y1, hex, parent) {
    const positions = [];
    const normals = [];
    const indices = [];
    const face = (corners, normal, triangles) => {
      const start = positions.length / 3;
      corners.forEach((c) => { positions.push(...c); normals.push(...normal); });
      triangles.forEach((t) => indices.push(...t.map((i) => start + i)));
    };
    outlines.forEach((outline) => {
      face(outline.map(([x, z]) => [x, y1, z]), [0, 1, 0], triangulate(outline));
      if (y1 === y0) return;
      const turn = Math.sign(outline.reduce((sum, p, i) => {
        const q = outline[(i + 1) % outline.length];
        return sum + p[0] * q[1] - q[0] * p[1];
      }, 0));
      outline.forEach(([ax, az], i) => {
        const [bx, bz] = outline[(i + 1) % outline.length];
        const length = Math.hypot(bx - ax, bz - az) || 1;
        face([[ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az]],
          [turn * (bz - az) / length, 0, -turn * (bx - ax) / length], [[0, 1, 2], [0, 2, 3]]);
      });
    });
    const mesh = new B.Mesh(name, scene);
    const vertexData = new B.VertexData();
    Object.assign(vertexData, { positions, normals, indices });
    vertexData.applyToMesh(mesh);
    mesh.material = material(hex);
    if (parent) mesh.parent = parent;
    return mesh;
  }

  function box(name, [w, h, d], [x, y, z], hex, parent) {
    const mesh = B.MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    mesh.position.set(x, y, z);
    mesh.material = material(hex);
    if (parent) mesh.parent = parent;
    return mesh;
  }

  const merge = (name, meshes, parent) => {
    const merged = B.Mesh.MergeMeshes(meshes, true, true);
    merged.name = name;
    merged.parent = parent || null;
    return merged;
  };

  // Ground and provisional boundary.
  solid("ground", [data.boundary], 0, 0, "#cdbf9d");
  const walls = data.boundary.map(([ax, az], i) => {
    const [bx, bz] = data.boundary[(i + 1) % data.boundary.length];
    const wall = box("boundaryPart", [Math.hypot(bx - ax, bz - az) + 0.6, 2, 0.8],
      [(ax + bx) / 2, 1, (az + bz) / 2], "#b23b3b");
    wall.rotation.y = -Math.atan2(bz - az, bx - ax);
    return wall;
  });
  merge("boundary", walls);

  // Streets: one quad per segment plus a round joint at every point, one mesh per layer.
  const ribbon = (street, width) => street.points.flatMap(([x, z], i) => {
    const r = width / 2;
    const joint = Array.from({ length: 12 }, (_, k) =>
      [x + r * Math.cos(k * Math.PI / 6), z + r * Math.sin(k * Math.PI / 6)]);
    if (i === 0) return [joint];
    const [px, pz] = street.points[i - 1];
    const length = Math.hypot(x - px, z - pz);
    const nx = -(z - pz) / length * r;
    const nz = (x - px) / length * r;
    return [joint, [[px + nx, pz + nz], [x + nx, z + nz], [x - nx, z - nz], [px - nx, pz - nz]]];
  });
  const layer = (name, types, extra, y, hex) => solid(name,
    data.streets.filter((s) => types.includes(s.type))
      .flatMap((s) => ribbon(s, data.widths[s.type] + extra)),
    y, y, hex);
  layer("sidewalks", ["main", "secondary"], data.widths.sidewalk * 2, 0.1, "#eeeae0");
  solid("plazaPaving", [data.plaza], 0.15, 0.15, "#f3e3b0");
  layer("alleys", ["alley"], 0, 0.2, "#8d8274");
  layer("paths", ["path"], 0, 0.25, "#d39a45");
  layer("roads", ["main", "secondary"], 0, 0.3, "#55585f");

  // Filler blocks: thin instances of one box per shade keep the mesh count low.
  ["#b7ab97", "#a39783"].forEach((hex, shade) => {
    const blocks = data.buildings.filter((_, i) => i % 2 === shade);
    const base = box(`buildings${shade}`, [1, 1, 1], [0, 0, 0], hex);
    const matrices = new Float32Array(blocks.length * 16);
    blocks.forEach(([x, z, w, d, h, angle], i) => {
      B.Matrix.Compose(
        new B.Vector3(w, h, d),
        B.Quaternion.RotationAxis(B.Axis.Y, -angle * Math.PI / 180),
        new B.Vector3(x, h / 2, z)
      ).copyToArray(matrices, i * 16);
    });
    base.thinInstanceSetBuffer("matrix", matrices, 16);
  });

  const shapes = {
    theater(l, node) {
      const radius = l.w / 2;
      const arc = (r, from, to) => Array.from({ length: 13 }, (_, i) => {
        const a = from + (to - from) * i / 12;
        return [r * Math.cos(a), r * Math.sin(a)];
      });
      // Seating rises toward the south; the stage faces the plaza to the north.
      const tiers = [1.5, 3, 5, l.h].map((height, i) => {
        const inner = radius * (0.32 + 0.17 * i);
        const outer = radius * (0.32 + 0.17 * (i + 1));
        return solid("tier", [[...arc(outer, Math.PI, 2 * Math.PI), ...arc(inner, 2 * Math.PI, Math.PI)]],
          0, height, i % 2 ? "#d8b378" : "#c49a5c");
      });
      merge(`${l.id}:seats`, [tiers[0], tiers[2]], node);
      merge(`${l.id}:seatsLight`, [tiers[1], tiers[3]], node);
      box(`${l.id}:stage`, [l.w, 2.5, 1.6], [0, 1.25, 1], "#a87f45", node);
    },
    plaza() {},
    mosque(l, node) {
      merge(`${l.id}:body`, [
        box("hall", [l.w, l.h, l.d], [0, l.h / 2, 0], "#f4f1e6"),
        ...[-1, 1].map((side) => {
          const minaret = B.MeshBuilder.CreateCylinder("minaret",
            { height: l.h * 2, diameter: 1.8, tessellation: 8 }, scene);
          minaret.position.set(side * (l.w / 2 - 0.9), l.h, l.d / 2 - 0.9);
          minaret.material = material("#f4f1e6");
          return minaret;
        })
      ], node);
      const dome = B.MeshBuilder.CreateSphere(`${l.id}:dome`, { diameter: l.d * 0.7, slice: 0.5, segments: 10 }, scene);
      dome.position.y = l.h;
      dome.material = material("#2f8f96");
      dome.parent = node;
    },
    nymphaeum(l, node) {
      merge(`${l.id}:ruin`, [
        box("back", [l.w, l.h, 1.4], [0, l.h / 2, l.d / 2 - 0.7], "#d9a066"),
        box("base", [l.w, 0.8, l.d], [0, 0.4, 0], "#d9a066"),
        ...[0, 1, 2, 3, 4].map((i) => box("column", [1, l.h * 0.8, 1],
          [-l.w / 2 + 1 + i * (l.w - 2) / 4, l.h * 0.4, -l.d / 2 + 0.8], "#d9a066"))
      ], node);
    },
    shop(l, node) {
      box(`${l.id}:shell`, [l.w, l.h - 0.6, l.d], [0, (l.h - 0.6) / 2, 0], "#fdf8ec", node);
      box(`${l.id}:roof`, [l.w + 0.4, 0.6, l.d + 0.4], [0, l.h - 0.3, 0], l.color, node);
    },
    kiosk(l, node) {
      box(`${l.id}:stall`, [l.w, l.h - 1, l.d], [0, (l.h - 1) / 2, 0], "#7a5230", node);
      const canopy = B.MeshBuilder.CreateCylinder(`${l.id}:canopy`,
        { height: 1, diameterTop: 0.6, diameterBottom: l.w * 1.4, tessellation: 6 }, scene);
      canopy.position.y = l.h - 0.5;
      canopy.material = material(l.color);
      canopy.parent = node;
    }
  };

  data.landmarks.forEach((l) => {
    const node = new B.TransformNode(`landmark:${l.id}`, scene);
    node.position.set(l.x, 0, l.z);
    node.rotation.y = -l.angle * Math.PI / 180;
    shapes[l.shape](l, node);
  });

  // Test room: four walls, no roof, with a real gap in the west wall.
  const room = data.testRoom;
  const roomNode = new B.TransformNode(room.id, scene);
  roomNode.position.set(room.x, 0, room.z);
  solid(`${room.id}:floor`, [[[-room.w / 2, -room.d / 2], [room.w / 2, -room.d / 2],
    [room.w / 2, room.d / 2], [-room.w / 2, room.d / 2]]], 0.4, 0.4, "#7fc7c2", roomNode);
  const t = room.wall;
  const side = (room.d - room.doorWidth) / 2;
  const west = -room.w / 2 + t / 2;
  merge(`${room.id}:walls`, [
    box("north", [room.w, room.h, t], [0, room.h / 2, room.d / 2 - t / 2], "#27736f"),
    box("south", [room.w, room.h, t], [0, room.h / 2, -room.d / 2 + t / 2], "#27736f"),
    box("east", [t, room.h, room.d], [room.w / 2 - t / 2, room.h / 2, 0], "#27736f"),
    box("westNorth", [t, room.h, side], [west, room.h / 2, (room.doorWidth + side) / 2], "#27736f"),
    box("westSouth", [t, room.h, side], [west, room.h / 2, -(room.doorWidth + side) / 2], "#27736f")
  ], roomNode);
  solid(`${room.id}:doorway`, [[[west - 1.5, -room.doorWidth / 2], [west + 0.5, -room.doorWidth / 2],
    [west + 0.5, room.doorWidth / 2], [west - 1.5, room.doorWidth / 2]]], 0.45, 0.45, "#ffd500", roomNode);

  const obstacle = data.obstacle;
  box(obstacle.id, [obstacle.w, obstacle.h, obstacle.d], [obstacle.x, obstacle.h / 2, obstacle.z], "#ff6a00")
    .rotation.y = -obstacle.angle * Math.PI / 180;

  const spawn = data.spawn;
  const pad = B.MeshBuilder.CreateCylinder("spawnPad", { height: 0.3, diameter: 3.5, tessellation: 24 }, scene);
  pad.position.set(spawn.x, 0.35, spawn.z);
  const pin = B.MeshBuilder.CreateCylinder("spawnPin",
    { height: 3, diameterTop: 1.6, diameterBottom: 0, tessellation: 8 }, scene);
  pin.position.set(spawn.x, 2, spawn.z);
  pad.material = pin.material = material("#0a64ff");
};
