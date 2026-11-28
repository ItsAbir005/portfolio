"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Box, Hammer, Moon, Move, RotateCcw, Sun, ZoomIn, ZoomOut } from "lucide-react";

type Block = { x: number; y: number; z: number; kind: string };
const SIZE = 28;
const ground: Block[] = [];
for (let x = -6; x <= 6; x++) {
  for (let y = -5; y <= 5; y++) {
    if (Math.abs(x) + Math.abs(y) > 9) continue;
    const water = x > 1 && y > 0 && y < 4;
    ground.push({ x, y, z: 0, kind: water ? "water" : (x === 0 || y === -1) ? "path" : "grass" });
    if (Math.abs(x) + Math.abs(y) >= 8 || y === 5 || x === 6 || y === -5 || x === -6) {
      ground.push({ x, y, z: -1, kind: "dirt" });
      if ((x + y) % 3 !== 0) ground.push({ x, y, z: -2, kind: "stone" });
    }
  }
}
const scenery: Block[] = [];
function add(x: number, y: number, z: number, kind: string) { scenery.push({ x, y, z, kind }); }
for (const [x, y] of [[-4, -3], [-4, 2], [4, -3], [5, 0]]) {
  for (let z = 1; z < 4; z++) add(x, y, z, "wood");
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    add(x + dx, y + dy, 4, (dx + dy) % 2 ? "leaf" : "leaf-light");
    if (Math.abs(dx) + Math.abs(dy) < 2) add(x + dx, y + dy, 5, "leaf-light");
  }
  add(x, y, 6, "leaf");
}
// A tiny workshop with an open doorway and stepped wooden roof.
for (let x = -2; x <= 0; x++) for (let y = -4; y <= -2; y++) {
  for (let z = 1; z <= 2; z++) {
    if (x === -1 && y === -2) continue;
    add(x, y, z, x === 0 && y === -3 && z === 2 ? "glass" : "plank");
  }
  add(x, y, 3, "roof");
  if (x === -1) add(x, y, 4, "roof");
}
// Obsidian gateway.
for (let z = 1; z <= 4; z++) { add(2, -4, z, "obsidian"); add(5, -4, z, "obsidian"); }
for (let x = 3; x <= 4; x++) {
  add(x, -4, 4, "obsidian");
  for (let z = 1; z <= 3; z++) add(x, -4, z, "portal");
}
add(-2, 2, 1, "craft"); add(-3, 3, 1, "gold");
add(1, 4, 1, "stone"); add(2, 4, 1, "diamond");
add(-1, 1, 1, "boots"); add(-1, 1, 2, "shirt"); add(-1, 1, 3, "skin");

function Cube({ block, onPlace }: { block: Block; onPlace?: () => void }) {
  return <div onClick={onPlace} className={`block block-${block.kind} ${onPlace ? "placeable" : ""}`} style={{
    transform: `translate3d(${block.x * SIZE}px, ${block.y * SIZE}px, ${block.z * SIZE}px)`,
    "--grain": `${(block.x * 7 + block.y * 13 + block.z * 3) % 19}px`,
  } as CSSProperties}>
    <i className="face face-top"/><i className="face face-east"/><i className="face face-west"/><i className="face face-north"/><i className="face face-south"/>
  </div>;
}

export function MiniIsland({ index }: { index: number }) {
  const kind = ["diamond", "portal", "gold", "plank"][index % 4];
  return <div className="project-island" aria-hidden="true"><div className="project-island-plane">
    {Array.from({ length: 9 }, (_, i) => <Cube key={i} block={{ x: i % 3 - 1, y: Math.floor(i / 3) - 1, z: 0, kind: "grass" }}/>)}
    <Cube block={{ x: 0, y: 0, z: 1, kind }}/>
    <Cube block={{ x: 0, y: 0, z: 2, kind }}/>
    <Cube block={{ x: 1, y: 0, z: 1, kind: "stone" }}/>
    <Cube block={{ x: -1, y: -1, z: 1, kind: "wood" }}/>
    <Cube block={{ x: -1, y: -1, z: 2, kind: "leaf-light" }}/>
  </div></div>;
}

export default function BlockWorld() {
  const [rotation, setRotation] = useState(-32);
  const [tilt, setTilt] = useState(58);
  const [zoom, setZoom] = useState(1);
  const [night, setNight] = useState(false);
  const [building, setBuilding] = useState(false);
  const [material, setMaterial] = useState("grass");
  const [placed, setPlaced] = useState<Block[]>([]);
  const drag = useRef<{ x: number; y: number; rotation: number; tilt: number } | null>(null);
  const moved = useRef(false);
  const place = (x: number, y: number) => {
    if (!building || moved.current || placed.length >= 48) return;
    const z = Math.max(0, ...scenery.filter(b => b.x === x && b.y === y).map(b => b.z), ...placed.filter(b => b.x === x && b.y === y).map(b => b.z)) + 1;
    setPlaced(previous => [...previous, { x, y, z, kind: material }]);
  };
  return <div className={`world-window ${night ? "is-night" : ""}`}>
    <div className="world-hud"><span><span className="live-dot"/> LIVE WORLD</span><span>SEED: ABIR_001</span></div>
    <div className="world-celestial" aria-hidden="true"/>
    <div className="world-cloud cloud-a" aria-hidden="true"/><div className="world-cloud cloud-b" aria-hidden="true"/>
    <div className="world-mountains" aria-hidden="true"/>
    <div className={`world-viewport ${building ? "is-building" : ""}`}
      role="group" aria-label="Interactive 3D voxel island. Drag to rotate, or use the controls below."
      onPointerDown={e => { if (e.button !== 0) return; moved.current = false; drag.current = { x: e.clientX, y: e.clientY, rotation, tilt }; }}
      onPointerMove={e => {
        if (!drag.current) return;
        const dx = e.clientX - drag.current.x;
        const dy = e.clientY - drag.current.y;
        if (Math.abs(dx) + Math.abs(dy) > 5) {
          moved.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          setRotation(drag.current.rotation + dx * .4);
          setTilt(Math.max(30, Math.min(76, drag.current.tilt - dy * .2)));
        }
      }}
      onPointerUp={() => { drag.current = null; }}
      onPointerCancel={() => { drag.current = null; }}>
      <div className="island-scale" style={{ "--zoom": zoom } as CSSProperties}>
        <div className="island-shadow"/>
        <div className="island-plane" style={{ transform: `rotateX(${tilt}deg) rotateZ(${rotation}deg)` }}>
          {ground.map((b, i) => <Cube key={`g${i}`} block={b} onPlace={b.z === 0 ? () => place(b.x, b.y) : undefined}/>)}
          {scenery.map((b, i) => <Cube key={`s${i}`} block={b}/>)}
          {placed.map((b, i) => <Cube key={`p${i}`} block={b} onPlace={() => place(b.x, b.y)}/>)}
        </div>
      </div>
    </div>
    <div className="world-tag"><span>THE OVERWORLD</span><strong>A little world.<br/>Endless possibilities.</strong><span>BUILT BLOCK BY BLOCK.</span></div>
    <div className="world-tools">
      <button aria-label={night ? "Switch to daytime" : "Switch to nighttime"} onClick={() => setNight(!night)}>{night ? <Sun size={17}/> : <Moon size={17}/>}</button>
      <button aria-label="Zoom in" disabled={zoom >= 1.4} onClick={() => setZoom(z => Math.min(1.4, z + .15))}><ZoomIn size={17}/></button>
      <button aria-label="Zoom out" disabled={zoom <= .7} onClick={() => setZoom(z => Math.max(.7, z - .15))}><ZoomOut size={17}/></button>
      <button aria-label="Reset camera" onClick={() => { setRotation(-32); setTilt(58); setZoom(1); }}><RotateCcw size={17}/></button>
    </div>
    <div className="world-bottom">
      <div className="world-instruction" aria-live="polite">{building ? `${placed.length}/48 blocks · Click terrain to build` : <><Move size={13}/> Drag to explore</>}</div>
      <div className="world-inventory">
        <button aria-label="Rotate world left" onClick={() => setRotation(r => r - 20)}><ArrowLeft size={17}/></button>
        {["grass", "diamond", "plank", "gold"].map((kind, i) => <button key={kind} aria-label={`Build with ${kind} blocks`} aria-pressed={material === kind && building} className={material === kind && building ? "active" : ""} onClick={() => { setMaterial(kind); setBuilding(true); }}><span className={`inventory-block inventory-${kind}`}/><small>{i + 1}</small></button>)}
        <button aria-label="Toggle building mode" aria-pressed={building} className={building ? "active" : ""} onClick={() => setBuilding(!building)}><Hammer size={19}/></button>
        <button aria-label="Undo last block" disabled={!placed.length} onClick={() => setPlaced(p => p.slice(0, -1))}><RotateCcw size={17}/></button>
        <button aria-label="Rotate world right" onClick={() => setRotation(r => r + 20)}><ArrowRight size={17}/></button>
      </div>
      {building && <button className="place-block-button" disabled={placed.length >= 48} onClick={() => { moved.current = false; place(0, 2); }}><Box size={13}/> Place block</button>}
    </div>
  </div>;
}
