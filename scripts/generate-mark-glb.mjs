// Regenerates public/models/webixus-mark.glb (extruded Webixus mark in metal material). Run: node scripts/generate-mark-glb.mjs public/models
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { writeFileSync, mkdirSync } from "node:fs";

// Minimal FileReader so the exporter can run in Node.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) { blob.arrayBuffer().then((b) => { this.result = b; this.onloadend?.({ target: this }); }); }
  readAsDataURL(blob) { blob.arrayBuffer().then((b) => { this.result = "data:" + (blob.type || "application/octet-stream") + ";base64," + Buffer.from(b).toString("base64"); this.onloadend?.({ target: this }); }); }
};

// The Webixus mark: three slanted pieces, in the same coordinates as the flat logo on the page.
const PIECES = [
  { name: "back",   l: 276.1,  pts: [[17.5845,302.509],[0,377.786],[64.6606,377.786],[151.821,0],[104.1,0],[34.5158,302.509]], z: 0,  color: "#7fb82f" },
  { name: "middle", l: 210.62, pts: [[45.5521,0],[107.282,0],[61.7298,194.832],[0,194.832]],                                   z: 17, color: "#a8e04a" },
  { name: "front",  l: 241.15, pts: [[17.5761,210.785],[0,286.063],[64.6606,286.063],[131.766,0],[84.0453,0],[34.5158,210.785]], z: 34, color: "#8bc43d" },
];
const DEPTH = 14;

const group = new THREE.Group();
group.name = "WebixusMark";
const all = [];
for (const p of PIECES) {
  const shape = new THREE.Shape();
  p.pts.forEach(([x, y], i) => (i === 0 ? shape.moveTo(p.l + x, -y) : shape.lineTo(p.l + x, -y)));
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 2.2, bevelSegments: 4, curveSegments: 1 });
  geo.translate(0, 0, p.z);
  const mat = new THREE.MeshStandardMaterial({ name: "Metal-" + p.name, color: new THREE.Color(p.color), metalness: 1, roughness: 0.24 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = p.name;
  group.add(mesh);
}
// Centre the mark on the origin and scale it to about 2 units tall.
const box = new THREE.Box3().setFromObject(group);
const c = box.getCenter(new THREE.Vector3());
const size = box.getSize(new THREE.Vector3());
const k = 2 / size.y;
group.children.forEach((m) => { m.geometry.translate(-c.x, -c.y, -c.z); m.geometry.scale(k, k, k); m.geometry.computeVertexNormals(); });

const exporter = new GLTFExporter();
const glb = await new Promise((res, rej) => exporter.parse(group, res, rej, { binary: true }));
mkdirSync(process.argv[2], { recursive: true });
writeFileSync(process.argv[2] + "/webixus-mark.glb", Buffer.from(glb));
console.log("ok", glb.byteLength, "bytes", "size", size.toArray().map((v) => v.toFixed(1)).join("x"));
