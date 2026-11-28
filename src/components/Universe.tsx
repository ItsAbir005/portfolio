"use client";
import { useEffect, useRef } from 'react';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { allProjects as projects, allSkills as skills, type World } from '../data/portfolio';

type Props = { world: World; reduced: boolean; onReady: () => void; onError: () => void; onSelect: (kind: string, index: number) => void; onHover: (label: string) => void; zoom: number };
export default function Universe({ world, reduced, onReady, onError, onSelect, onHover, zoom }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onReady, onError, onSelect, onHover });
  callbacks.current = { onReady, onError, onSelect, onHover };
  const api = useRef<{ switch: (w: World) => void; zoom: (z: number) => void } | null>(null);
  useEffect(() => {
    if (!host.current) return;
    let renderer: T.WebGLRenderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch { callbacks.current.onError(); return; }
    const el = host.current;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.outputColorSpace = T.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(43, 1, .1, 200);
    camera.position.set(29, 24, 33);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 2, 0); controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 16; controls.maxDistance = 70; controls.maxPolarAngle = Math.PI / 2.2;
    const ambient = new T.HemisphereLight('#ecf4df', '#5a6540', 2.6); scene.add(ambient);
    const sun = new T.DirectionalLight('#ffe7b3', 3.3); sun.position.set(-16, 28, 14); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left:-28, right:28, top:28, bottom:-28 }); sun.shadow.bias = -.001; scene.add(sun);
    let root = new T.Group(); scene.add(root);
    const geometry = new T.BoxGeometry(1, 1, 1);
    const materials = new Map<string, T.MeshStandardMaterial>();
    const textures: T.Texture[] = [];
    function mat(color: string, glow = false) {
      const key = color + glow;
      if (!materials.has(key)) {
        const c = document.createElement('canvas'); c.width = c.height = 16; const ctx = c.getContext('2d')!;
        ctx.fillStyle = color; ctx.fillRect(0,0,16,16);
        for(let i=0;i<55;i++){ ctx.fillStyle = i%2 ? '#ffffff13' : '#00000013'; ctx.fillRect((i*7)%16,(i*11)%16,2,2); }
        const texture = new T.CanvasTexture(c); texture.magFilter = T.NearestFilter; texture.colorSpace = T.SRGBColorSpace; textures.push(texture);
        materials.set(key,new T.MeshStandardMaterial({ map:texture, color: '#ffffff', roughness: .95, ...(glow ? { emissive:color, emissiveIntensity:.7 } : {}) }));
      }
      return materials.get(key)!;
    }
    let clickable: T.Object3D[] = [], floating: T.Object3D[] = [], clouds: T.Object3D[] = [];

    function cube(x:number,y:number,z:number,sx:number,sy:number,sz:number,color:string,glow=false) { const m = new T.Mesh(geometry,mat(color,glow)); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.castShadow = m.receiveShadow = true; root.add(m); return m; }
    function label(text:string,x:number,y:number,z:number,width=5) {
      const c=document.createElement('canvas'); c.width=512;c.height=96;const ctx=c.getContext('2d')!;ctx.fillStyle='#25342a';ctx.fillRect(0,0,512,96);ctx.strokeStyle='#a8be88';ctx.lineWidth=6;ctx.strokeRect(3,3,506,90);ctx.fillStyle='#f3efd8';ctx.textAlign='center';ctx.font='bold 25px monospace';ctx.fillText(text.slice(0,34),256,58);
      const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const material=new T.SpriteMaterial({map:tex});const s=new T.Sprite(material);s.position.set(x,y,z);s.scale.set(width,width*96/512,1);root.add(s);return s;
    }
    function item(obj:T.Object3D,kind:string,index:number,title:string){obj.userData={...obj.userData,kind,index,title};clickable.push(obj);}
    function tree(x:number,z:number,h=4,enchanted=false){ cube(x,h/2+.5,z,.8,h,.8,'#72513a');cube(x,h+1,z,3.4,2.4,3.2,enchanted?'#43675e':'#638744');cube(x,h+2.5,z,2.3,1.3,2.3,enchanted?'#709b84':'#86a953'); }
    function character(x:number,z:number){cube(x,1,z,.45,1,.45,'#425571');cube(x+.5,1,z,.45,1,.45,'#425571');cube(x+.25,2,z,1.2,1.2,.65,'#53b4aa');cube(x-.55,1.9,z,.4,1.1,.4,'#bc936b');cube(x+1.05,1.9,z,.4,1.1,.4,'#bc936b');cube(x+.25,3,z,.9,.9,.9,'#ca9c77');cube(x+.25,3.4,z,.95,.22,.95,'#45372c');cube(x+.03,3.05,z+.46,.12,.13,.03,'#253a3a');cube(x+.5,3.05,z+.46,.12,.13,.03,'#253a3a');}
    function house(){cube(-2,2,-3,7,3,5,'#b28a58');const door=cube(-2,1.4,-.45,1.4,2.6,.15,'#62452f');item(door,'about',0,'Open the journal door');for(let i=0;i<4;i++)cube(-2,4+i*.65,-3,8-i*1.6,.7,6,'#6c5743');cube(-4,2.5,-.43,1.4,1,.15,'#91d4cc',true);cube(.4,2.5,-.43,1.4,1,.15,'#91d4cc',true);}
    function pixelName(){
      const letters:Record<string,string[]>={A:['01110','10001','11111','10001','10001'],B:['11110','10001','11110','10001','11110'],I:['111','010','010','010','111'],R:['11110','10001','11110','10010','10001'],M:['10001','11011','10101','10001','10001'],T:['11111','00100','00100','00100','00100'],Y:['10001','01010','00100','00100','00100']};
      const pixels:number[][]=[];let offset=0;
      for(const char of 'ABIR MAITY'){if(char===' '){offset+=3;continue;}const rows=letters[char];rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')pixels.push([offset+x,4-y]);}));offset+=rows[0].length+1;}
      const mesh=new T.InstancedMesh(geometry,mat('#e9eccd'),pixels.length);const matrix=new T.Matrix4();pixels.forEach(([x,y],i)=>{matrix.compose(new T.Vector3((x-offset/2)*.27,8+y*.27,-2),new T.Quaternion(),new T.Vector3(.24,.24,.35));mesh.setMatrixAt(i,matrix);});mesh.castShadow=true;root.add(mesh);
    }
    function clear(){root.traverse(o=>{if(o instanceof T.Sprite) { o.material.map?.dispose(); o.material.dispose(); }});scene.remove(root);root=new T.Group();scene.add(root);clickable=[];floating=[];clouds=[];}
    let active: World = 'home'; let transition = 0;
    function build(w:World){
      clear(); active=w;
      const dark=w==='skills'||w==='work';const sky=w==='skills'?'#172e37':w==='work'?'#293440':w==='about'?'#bac7ab':'#b4c9bb';
      scene.background=new T.Color(sky);scene.fog=new T.Fog(sky,42,100);ambient.intensity=dark?1.8:2.6;sun.intensity=dark?1.5:3.3;
      // One instanced mesh per terrain material keeps hundreds of blocks inexpensive.
      const blocks:{p:T.Vector3;c:string}[]=[];
      for(let x=-13;x<=13;x++)for(let z=-10;z<=10;z++){
        if((x/14)**2+(z/11)**2>1)continue;
        const h=Math.max(0,Math.floor((Math.sin(x*.42)+Math.cos(z*.6))*.7));
        const water=x>5&&z>0&&w==='home';
        blocks.push({p:new T.Vector3(x,h,z),c:water?'#629fa4':w==='work'?'#536471':w==='skills'?'#365e51':'#799c52'});
        for(let y=-3;y<h;y++) if(y===-1||Math.abs(x)>10||Math.abs(z)>8)blocks.push({p:new T.Vector3(x,y,z),c:y< -1?'#777a70':'#8a6c4c'});
      }
      for(const color of new Set(blocks.map(b=>b.c))){const list=blocks.filter(b=>b.c===color);const mesh=new T.InstancedMesh(geometry,mat(color),list.length);const m=new T.Matrix4();list.forEach((b,i)=>{m.makeTranslation(b.p.x,b.p.y,b.p.z);mesh.setMatrixAt(i,m);});mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);}
      for(let i=0;i<7;i++){const c=cube((i-3)*8,13+(i%3)*2,-17+(i%2)*6,5+i%3,1,2.7,dark?'#4d6268':'#e8e9d7');clouds.push(c);}
      for(let i=0;i<9;i++){const x=Math.cos(i*1.6)*24,z=Math.sin(i*1.6)*22;cube(x,-3,z,5,3,5,dark?'#425a57':'#7f9862');cube(x,-5,z,3,2,3,'#7e7d6c');if(i%2===0)tree(x,z,3,dark);}
      if(w==='home'){
        [[-8,-4],[-10,2],[-5,-7],[4,-6],[10,-4],[-8,6]].forEach(([x,z],i)=>tree(x,z,4+i%3));
        const water=cube(8,.58,2.7,4,.06,3,'#75b5b4');floating.push(water);water.userData.water=true;character(1,3);pixelName();label('FULL-STACK DEVELOPER',0,6.5,0,7);
        cube(5,2,-3,1,4,1,'#383448');cube(9,2,-3,1,4,1,'#383448');cube(7,4.5,-3,5,1,1,'#383448');const portal=cube(7,2.3,-3,3,3.5,.3,'#a286ca',true);item(portal,'world',1,'Enter Work World');
        const chest=cube(-3,1.2,4,1.7,1.2,1.2,'#bb8a42');item(chest,'contact',0,'Open contact chest');label('LET’S BUILD',-3,2.6,4,3);
      } else if(w==='work'){
        projects.forEach((p,i)=>{const x=(i%4-1.5)*5.5,z=(Math.floor(i/4)-1.5)*5.3;cube(x,1,z,4.4,.5,4,'#72818a');cube(x,2.4,z,3,.4,2.5,['#5a9e98','#8a7fbc','#bd9a5a'][i%3]);const screen=cube(x,3.5,z,3,1.7,.3,'#334856',true);item(screen,'project',i,p.title);cube(x,4.55,z,3.5,.25,.8,'#9fae9a');label(`${p.number} / ${p.title}`,x,5.3,z,5);for(let j=0;j<(i%3)+1;j++)cube(x-1+j,1.7,z+1,.45,.5,.45,'#7dd2c5',true);});
      } else if(w==='skills'){
        [[-10,-6],[-9,5],[8,-7],[10,5],[0,-8],[-5,-4]].forEach(([x,z],i)=>tree(x,z,6+i%3,true));
        skills.forEach((s,i)=>{const x=(i%6-2.5)*3.7,z=(Math.floor(i/6)-1.5)*4.3;cube(x,.8,z,2,.6,2,'#586d64');const b=cube(x,2.4,z,1.1,1.1,1.1,['#8edacb','#bba5db','#dfc57c'][Math.floor(i/8)%3],true);floating.push(b);item(b,'skill',i,s);label(s,x,3.8,z,3.2);});
      } else { house();character(3,3);tree(-9,-5,6);tree(8,-5,5);['Journal','Education','Experience','Achievements','Contact'].forEach((s,i)=>{const x=-7+i*3.3;const chest=cube(x,1.2,5,1.7,1.3,1.3,i%2?'#a18555':'#a77740');const lid=cube(x,1.95,5,1.8,.25,1.4,'#b18e51');chest.userData.lid=lid;cube(x,1.4,5.68,.22,.35,.06,'#f2d88d');item(chest,'about',i,s);label(s,x,2.6,5,3);}); }
      for(let i=0;i<30;i++){const b=cube(Math.sin(i*17)*13,2+(i%7),Math.cos(i*13)*10,.07,.07,.07,dark?'#b3e9ce':'#f7e7ad',true);floating.push(b);}
      controls.target.set(0,2,0);camera.position.set(30,26,36);transition=reduced?0:1;
    }
    build('home');
    api.current={switch:(w)=>{build(w);outline.visible=false;hovered=null;},zoom:z=>{const dir=camera.position.clone().sub(controls.target).normalize();camera.position.copy(controls.target).add(dir.multiplyScalar(z));}};
    const ray=new T.Raycaster(),pointer=new T.Vector2();let down={x:0,y:0};let hovered:T.Object3D|null=null;
    const outline=new T.BoxHelper(new T.Mesh(geometry),'#f1efcf');outline.visible=false;scene.add(outline);
    function pick(e:PointerEvent){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);return ray.intersectObjects(clickable)[0]?.object;}
    const move=(e:PointerEvent)=>{const hit=pick(e);if(hit!==hovered){hovered=hit||null;outline.visible=!!hit;if(hit)outline.setFromObject(hit);callbacks.current.onHover(hit?.userData.title||'');}};
    const start=(e:PointerEvent)=>{down={x:e.clientX,y:e.clientY};};
    const up=(e:PointerEvent)=>{if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)return;const hit=pick(e);if(hit){callbacks.current.onSelect(hit.userData.kind,hit.userData.index);hit.rotation.y+=.2;if(hit.userData.lid)hit.userData.lid.rotation.x=-.7;}};
    const lost=(e:Event)=>{e.preventDefault();callbacks.current.onError();};
    renderer.domElement.addEventListener('pointermove',move);renderer.domElement.addEventListener('pointerdown',start);renderer.domElement.addEventListener('pointerup',up);renderer.domElement.addEventListener('webglcontextlost',lost);
    const resize=()=>{camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);};const observer=new ResizeObserver(resize);observer.observe(el);resize();
    let frame=0;const started=performance.now();
    function animate(){frame=requestAnimationFrame(animate);if(document.hidden)return;const t=(performance.now()-started)/1000;if(!reduced){floating.forEach((o,i)=>{if(!o.userData.water)o.rotation.y+=.004;o.position.y+=Math.sin(t*1.5+i)*.003;});clouds.forEach((c,i)=>{c.position.x+=Math.sin(t*.15+i)*.002;});if(transition>0){transition=Math.max(0,transition-.018);camera.position.lerp(new T.Vector3(25,21,29),.035);root.rotation.y=transition**3*.45;}}controls.update();renderer.render(scene,camera);}
    animate();callbacks.current.onReady();
    return()=>{cancelAnimationFrame(frame);observer.disconnect();controls.dispose();renderer.domElement.removeEventListener('pointermove',move);renderer.domElement.removeEventListener('pointerdown',start);renderer.domElement.removeEventListener('pointerup',up);renderer.domElement.removeEventListener('webglcontextlost',lost);clear();geometry.dispose();materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());outline.geometry.dispose();(outline.material as T.Material).dispose();renderer.dispose();renderer.domElement.remove();api.current=null;};
  },[reduced]);
  useEffect(()=>{api.current?.switch(world);},[world]);
  useEffect(()=>{api.current?.zoom(zoom);},[zoom]);
  return <div className="universe-canvas" ref={host} aria-label={`${world} world interactive 3D environment`}/>;
}
