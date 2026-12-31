// Downtown Amman graybox layout. PROVISIONAL: adjustable, not approved, not surveyed.
// Units: 1 = 1 m. X = east, Z = north (Y is up). Origin = map center. North is assumed up.
// angle = degrees counter-clockwise from east. w = length along that angle, d = depth, h = height.
// Positions are read by eye from the team's reference pack (satellite pages 1-10, shop pins 11-14).
window.MAP_DATA = {
  boundary: [
    [-100, 46], [-72, 50], [-44, 42], [-18, 40], [14, 44], [40, 49], [70, 50], [99, 48],
    [100, 20], [96, -6], [70, -10], [48, -12], [34, -34], [26, -49], [-30, -50], [-38, -28],
    [-58, -12], [-78, 2], [-98, 20]
  ],

  widths: { main: 8, secondary: 6, alley: 3, path: 4, sidewalk: 1.5 },

  streets: [
    { id: "prince_mohammad", label: [-92, 39], name: "Prince Mohammad St", type: "secondary", points: [[-94.5, 37], [-91, 32]] },
    { id: "king_faisal", label: [-37, 13.5], name: "King Faisal St", type: "main", points: [[-91, 32], [-60, 31], [-46, 21], [-29, 6], [-1, -12.5]] },
    { id: "khalil_al_soud", label: [10, -23], name: "Khalil Al-Soud St", type: "main", points: [[-1, -12.5], [9, -22], [20, -31]] },
    { id: "king_talal", label: [-19, -32], name: "King Talal St", type: "main", points: [[-26.3, -45], [-19, -32], [-8, -18.5], [-1, -12.5]] },
    { id: "al_hashimi", label: [22, 8.5], name: "Al-Hashimi St", type: "main", points: [[-1, -12.5], [10, -2], [24, 10], [39, 22], [53, 33], [58, 38]] },
    { id: "quraysh", label: [32, -7], name: "Quraysh St", type: "main", points: [[14, -43.5], [20, -31], [27, -18], [36, 2], [47, 20], [58, 38], [61, 44]] },
    { id: "basman", label: [-58, 3], name: "Basman St", type: "secondary", points: [[-91, 32], [-85, 19], [-66, 7], [-49, -3], [-36, -14], [-19, -32]] },
    { id: "unnamed_diagonal", name: "", type: "secondary", points: [[-29, 6], [-20, -6], [-8, -18.5]] },
    { id: "al_shabsough", label: [7, 28], name: "Al-Shabsough St", type: "secondary", points: [[-29, 6], [-16, 17], [8, 28.5], [32, 35], [58, 38]] },
    { id: "rawad_alley", name: "", type: "alley", points: [[-10, -6.5], [-7, 4], [-7, 8.8]] },
    { id: "plaza_path", name: "", type: "path", points: [[47, 20], [57, 27], [68, 30]] }
  ],

  // Paved open area (not a street).
  plaza: [[66, 15], [97, 15], [97, 46], [68, 46], [66, 40]],

  // Each entry can later be swapped for a GLB model: look up its node by id (see map.js).
  landmarks: [
    { id: "roman_theater", number: 1, name: "Roman Theater", shape: "theater", x: 82, z: 13, w: 26, d: 13, h: 7, angle: 0 },
    { id: "hashemite_plaza", number: 2, name: "Hashemite Plaza", shape: "plaza", x: 77, z: 40, w: 0, d: 0, h: 0, angle: 0 },
    { id: "husseini_mosque", number: 3, name: "Grand Husseini Mosque", shape: "mosque", x: -4, z: -36, w: 15, d: 11, h: 6, angle: -35 },
    { id: "roman_nymphaeum", number: 4, name: "Roman Nymphaeum", shape: "nymphaeum", x: 16, z: -13, w: 11, d: 6, h: 6, angle: -40 },
    { id: "hashem_restaurant", number: 5, name: "Hashem Restaurant", shape: "shop", color: "#d9534f", x: -56, z: 39, w: 6, d: 5, h: 4.5, angle: 0 },
    { id: "rawad_al_balad", number: 6, name: "Rawad Al-Balad Cafe", shape: "shop", color: "#8e5bb5", x: -7, z: 12, w: 6, d: 5, h: 4.5, angle: 0 },
    { id: "sugarcane_downtown", number: 7, name: "Sugarcane Downtown", shape: "shop", color: "#3f9b3f", x: -12.8, z: 6, w: 5, d: 4.5, h: 4.5, angle: 0 },
    { id: "murattabat_filastin", number: 8, name: "مرطبات جبال فلسطين", gloss: "Murattabat Jibal Filastin", rtl: true, shape: "shop", color: "#e0679a", x: -19, z: -18, w: 5, d: 4.5, h: 4.5, angle: -52 },
    { id: "habibah_sweets", number: 9, name: "حلويات حبيبة", gloss: "Habibah Sweets", rtl: true, shape: "shop", color: "#e8921f", x: -0.8, z: 0.6, w: 6, d: 5, h: 4.5, angle: -33 },
    { id: "al_jahith_kiosk", number: 10, name: "خزانة الجاحظ", gloss: "Al-Jahith bookshop kiosk", rtl: true, shape: "kiosk", color: "#2f6fbf", x: -80, z: 23.8, w: 3, d: 2, h: 3, angle: -45 }
  ],

  // Temporary test fixtures for later movement and collision tasks.
  spawn: { id: "spawn", label: "S", name: "Spawn (start point)", x: 80, z: 26 },
  testRoom: { id: "test_room", label: "R", name: "Test room with doorway", x: 91, z: 39, w: 8, d: 6, h: 3, wall: 0.4, doorWidth: 2, doorSide: "west" },
  obstacle: { id: "obstacle", label: "O", name: "Test obstacle", x: 73, z: 36, w: 3, d: 2, h: 1.5, angle: 0 },

  // Plain filler blocks: [x, z, w, d, height, angle]
  buildings: [
    [-85.1,40.6,7.2,5.9,5,-1.8],
    [-73.5,40.3,7.8,5.9,4,-1.8],
    [-70.8,22.9,6.7,5.1,6,-1.8],
    [-45.8,31,8.6,4.6,5,-35.5],
    [-60.3,21,7.1,4.8,5,-35.5],
    [-52.8,15.2,6.3,5.6,5,-35.5],
    [-35.5,23.5,8.5,5.8,5,-41.4],
    [-43.2,7.5,8.5,4.7,6,-41.4],
    [-37.2,1.1,5.3,6.5,4,-41.4],
    [8.2,7.4,5.5,4.9,5,40.6],
    [15.3,14,7.6,5.6,5,40.6],
    [23,-1.7,6.7,4.7,4,40.6],
    [23.3,20.7,8.2,5.8,5,38.7],
    [23.7,-42.3,6.6,4.5,5,64.4],
    [30.7,-29.5,8.8,5.6,5,61.7],
    [35.7,-19.2,7.4,4.7,4,61.7],
    [39.1,-11.3,8.2,4.7,6,65.8],
    [47,2.6,8.5,6.4,5,58.6],
    [51.5,11.5,7.2,4.8,5,58.6],
    [-64.2,14.9,7.7,5.5,6,-32.3],
    [-70,0.5,8.3,5.4,6,-32.3],
    [-57,10.1,8.3,4.6,4,-30.5],
    [-60.6,-5.4,7.2,6,5,-30.5],
    [-31.4,-7.8,7.4,5.6,5,-40.2],
    [-49.4,-12.2,7.3,4.8,4,-40.2],
    [-38.1,-22.5,5.5,4.9,5,-46.6],
    [-31.6,-30.2,8,6.1,5,-46.6],
    [-25.8,18.5,8.9,5.1,5,40.2],
    [-14.7,26.2,6.2,5.7,5,25.6],
    [-6,30.2,6.5,5.4,5,25.6],
    [3.4,35.2,7.5,6.3,6,25.6],
    [1,16.9,5.2,5.1,4,25.6],
    [10.5,37.4,5.6,6,5,15.2],
    [21.3,40.5,8.3,6.3,6,15.2],
    [31.6,43.3,5.2,6.5,5,15.2],
    [41.1,44,7.5,5.9,4,6.6],
    [-39.8,36.4,5,6.4,7,-35.5],
    [-31.8,29.1,6.5,5.1,6,-41.4],
    [12,20,5.2,5,6,40.6],
    [52,-1,7.7,4.6,6,58.6],
    [57.6,6.9,7.3,5.9,7,58.6],
    [-16.9,33,8.2,5.9,8,25.6],
    [-8.5,37.1,5.2,6,8,25.6],
    [58.1,-4.5,8.6,5.9,7,65.8],
    [58.7,16.4,6.2,5.3,5,6.6],
    [-26.5,35.2,5.2,5.4,7,40.2],
    [-45.9,39.2,5.6,4.2,4,-35.5],
    [9.1,-44.4,4.2,4.9,4,64.4],
    [-15,-43.5,5,4.1,5,60.7],
    [48.4,45.2,4.8,6.9,4,6.6],
    [-65.1,39.1,4.4,4.1,5,-1.8],
    [-94.7,42.3,4.5,5.1,7,-55],
    [-23.5,27.2,5.5,4.4,5,40.2],
    [-25.3,-12.7,5.8,5.7,6,-46.2],
    [48.5,-7.8,5.8,6.3,5,65.8],
    [8.6,-32.4,5.7,4.8,6,-39.3],
    [-94.4,23.1,8,4.1,6,-65.2],
    [-75.1,46.4,6.2,4.8,4,-1.8],
    [42.5,-3.7,5.1,4.9,5,65.8],
    [6.3,18.1,4.3,5.9,7,25.6]
  ]
};
