import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { AfterimagePass } from "three/addons/postprocessing/AfterimagePass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { GPUComputationRenderer } from "three/addons/misc/GPUComputationRenderer.js";

const mobile = matchMedia("(max-width: 700px)").matches;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const GRASS_COUNT = mobile ? 4200 : 15000;
const FLOWER_COUNT = mobile ? 340 : 1050;
const FIREFLY_COUNT = mobile ? 30 : 85;
const PARTICLE_COUNT = mobile ? 120 : 420;
const canvas = document.querySelector("#c");
const renderer = new THREE.WebGLRenderer({canvas, antialias: !mobile, powerPreference:"high-performance", alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.setClearColor(0x020403,1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x030806,0.035);
const camera = new THREE.PerspectiveCamera(52,innerWidth/innerHeight,.1,120);
camera.position.set(0,5.4,14.8);
const controls = new OrbitControls(camera,canvas);
controls.target.set(0,1.5,0); controls.enableDamping=true; controls.dampingFactor=.055;
controls.enablePan=false; controls.minDistance=7; controls.maxDistance=22;
controls.minPolarAngle=1.05; controls.maxPolarAngle=1.62;
controls.autoRotate=!reduced; controls.autoRotateSpeed=.23;

scene.add(new THREE.HemisphereLight(0x9db6a0,0x10100d,1.2));
const sun = new THREE.DirectionalLight(0xdce9d8,1.9); sun.position.set(-7,13,5); scene.add(sun);
const warm = new THREE.PointLight(0xeaa66a,20,34,2); warm.position.set(2,5,1); scene.add(warm);

const uniforms={uTime:{value:0},uGust:{value:0},uPointer:{value:new THREE.Vector2()}};
const WIND_RESOLUTION=128;
const windCompute=new GPUComputationRenderer(WIND_RESOLUTION,WIND_RESOLUTION,renderer);
const windSeed=windCompute.createTexture();
for(let i=0;i<windSeed.image.data.length;i+=4){windSeed.image.data[i]=0;windSeed.image.data[i+1]=0;windSeed.image.data[i+2]=0;windSeed.image.data[i+3]=1;}
const windVariable=windCompute.addVariable("textureVelocity",`
 uniform float uTime; uniform float uGust; uniform vec2 uPointer;
 void main(){
  vec2 uv=gl_FragCoord.xy/resolution.xy;
  vec2 velocity=texture2D(textureVelocity,uv).xy*.985;
  vec2 delta=uv-uPointer;
  float impulse=exp(-dot(delta,delta)*260.0)*uGust;
  vec2 swirl=normalize(vec2(-delta.y,delta.x)+vec2(.0001));
  velocity+=swirl*impulse*.006;
  velocity+=vec2(sin(uTime*.23+uv.y*8.0),cos(uTime*.21+uv.x*7.0))*.00012;
  gl_FragColor=vec4(velocity,0.0,1.0);
 }`,windSeed);
windCompute.setVariableDependencies(windVariable,[windVariable]);
windVariable.material.uniforms.uTime={value:0};
windVariable.material.uniforms.uGust={value:0};
windVariable.material.uniforms.uPointer={value:new THREE.Vector2(.5,.5)};
const windInitError=windCompute.init();
if(windInitError) console.warn("Wind simulation unavailable:",windInitError);
const windShaders=[];
function windMaterial(material,amount=.16){
 material.onBeforeCompile=(shader)=>{
  shader.uniforms.uTime=uniforms.uTime; shader.uniforms.uGust=uniforms.uGust; shader.uniforms.uPointer=uniforms.uPointer;
  shader.uniforms.uWindField={value:windCompute.getCurrentRenderTarget(windVariable).texture}; windShaders.push(shader);
  shader.vertexShader="uniform float uTime; uniform float uGust; uniform vec2 uPointer; uniform sampler2D uWindField;\n"+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    float breeze=sin(uTime*1.15+instanceMatrix[3].x*.22+instanceMatrix[3].z*.18)*${amount.toFixed(3)};
    float localGust=exp(-distance(instanceMatrix[3].xz,uPointer*18.0)*.22)*uGust;
    vec2 windUV=clamp(instanceMatrix[3].xz/56.0+.5,vec2(.01),vec2(.99));
    vec2 fluidWind=texture2D(uWindField,windUV).xy;
    transformed.x += (breeze+localGust*.24+fluidWind.x*8.0)*position.y;
    transformed.z += (cos(uTime*.8+instanceMatrix[3].x*.15)*${(amount*.45).toFixed(3)}+fluidWind.y*8.0)*position.y;`
  );
 };
 material.customProgramCacheKey=()=> "flower-wind-"+amount;
 return material;
}

// Dark, softly lit ground.
const ground=new THREE.Mesh(new THREE.CircleGeometry(42,96),new THREE.MeshStandardMaterial({color:0x07110a,roughness:1}));
ground.rotation.x=-Math.PI/2; ground.position.y=-.06; scene.add(ground);
const groundGlow=new THREE.Mesh(new THREE.CircleGeometry(24,80),new THREE.MeshBasicMaterial({color:0x102014,transparent:true,opacity:.24,depthWrite:false}));
groundGlow.rotation.x=-Math.PI/2; groundGlow.position.y=-.045; scene.add(groundGlow);

// One tapered grass blade, instanced thousands of times.
const bladeGeo=new THREE.BufferGeometry();
bladeGeo.setAttribute("position",new THREE.Float32BufferAttribute([
 -.035,0,0,.035,0,0,-.021,.34,0,.021,.34,0,-.006,.72,0,.006,.72,0,0,.91,0
],3));
bladeGeo.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]);
bladeGeo.computeVertexNormals();
const grassMat=windMaterial(new THREE.MeshStandardMaterial({color:0x47764a,roughness:.88,side:THREE.DoubleSide,vertexColors:true}),.2);
const grass=new THREE.InstancedMesh(bladeGeo,grassMat,GRASS_COUNT);
grass.frustumCulled=false;
const dummy=new THREE.Object3D(), grassColor=new THREE.Color();
for(let i=0;i<GRASS_COUNT;i++){
 const r=Math.sqrt(Math.random())*27, a=Math.random()*Math.PI*2;
 dummy.position.set(Math.cos(a)*r,0,Math.sin(a)*r);
 dummy.rotation.set((Math.random()-.5)*.1,Math.random()*Math.PI*2,(Math.random()-.5)*.1);
 const h=.55+Math.random()*.85; dummy.scale.set(.7+Math.random()*.6,h,.7+Math.random()*.6);
 dummy.updateMatrix(); grass.setMatrixAt(i,dummy.matrix);
 grassColor.setHSL(.27+Math.random()*.08,.3,.16+Math.random()*.13); grass.setColorAt(i,grassColor);
}
scene.add(grass);

// Layered botanical roses: curved petals, sepals, leaves and small thorns.
function makePetalGeometry(length=.43,width=.19,cup=.075){
 const positions=[],indices=[];
 const along=12,across=8;
 for(let i=0;i<=along;i++){
  const t=i/along;
  const spread=Math.pow(Math.sin(Math.PI*t),.72)*width;
  for(let j=0;j<=across;j++){
   const u=j/across,side=(u-.5)*2;
   positions.push(side*spread,cup*Math.sin(Math.PI*t)+.028*(1-side*side)*Math.sin(Math.PI*t),t*length);
  }
 }
 for(let i=0;i<along;i++)for(let j=0;j<across;j++){
  const a=i*(across+1)+j,b=a+across+1;
  indices.push(a,b,a+1,b,b+1,a+1);
 }
 const geo=new THREE.BufferGeometry();
 geo.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
 geo.setIndex(indices);geo.computeVertexNormals();return geo;
}
const petalGeo=makePetalGeometry();
const petalMat=windMaterial(new THREE.MeshStandardMaterial({color:0xffffff,roughness:.39,metalness:.015,side:THREE.DoubleSide}),.075);
const petals=new THREE.InstancedMesh(petalGeo,petalMat,FLOWER_COUNT*24);
petals.frustumCulled=false;
const stemGeo=new THREE.CylinderGeometry(.012,.024,1,7,2);
const stemMat=windMaterial(new THREE.MeshStandardMaterial({color:0x315b37,roughness:.86}),.12);
const stems=new THREE.InstancedMesh(stemGeo,stemMat,FLOWER_COUNT);
stems.frustumCulled=false;
const centerGeo=new THREE.SphereGeometry(.065,12,9);
const centerMat=new THREE.MeshStandardMaterial({color:0xdca64d,roughness:.52,metalness:.04,emissive:0x4a2108,emissiveIntensity:.28});
const centers=new THREE.InstancedMesh(centerGeo,centerMat,FLOWER_COUNT);
centers.frustumCulled=false;
const leafGeo=makePetalGeometry(.62,.2,.035);
const leafMat=windMaterial(new THREE.MeshStandardMaterial({color:0x477a48,roughness:.82,side:THREE.DoubleSide}),.13);
const leaves=new THREE.InstancedMesh(leafGeo,leafMat,FLOWER_COUNT*2);
leaves.frustumCulled=false;
const thornGeo=new THREE.ConeGeometry(.035,.16,5);
const thornMat=new THREE.MeshStandardMaterial({color:0x78905a,roughness:.9});
const thorns=new THREE.InstancedMesh(thornGeo,thornMat,FLOWER_COUNT*2);
thorns.frustumCulled=false;
const rosePalette=[0xb51f43,0xe84d72,0xf28aa5,0xffd9df,0xfff0d0,0xf2bd42,0xff8b45,0x9b72c8,0x7553a6,0xe45a9a,0x8f1738,0xffffff];
let petalIndex=0,leafIndex=0,thornIndex=0;
for(let i=0;i<FLOWER_COUNT;i++){
 const r=2.2+Math.sqrt(Math.random())*23,a=Math.random()*Math.PI*2;
 const x=Math.cos(a)*r,z=Math.sin(a)*r,h=.9+Math.random()*1.8;
 const bloomColor=new THREE.Color(rosePalette[Math.floor(Math.random()*rosePalette.length)]);
 dummy.position.set(x,h*.5,z);dummy.rotation.set(0,0,0);dummy.scale.set(1,h,1);dummy.updateMatrix();stems.setMatrixAt(i,dummy.matrix);
 dummy.position.set(x,h+.075,z);dummy.scale.setScalar(1);dummy.updateMatrix();centers.setMatrixAt(i,dummy.matrix);
 // Three rings of eight petals create a fuller rose instead of a flat daisy.
 for(let ring=0;ring<3;ring++){
  const count=8,ringRadius=[.035,.095,.15][ring],scale=[.82,.7,.55][ring];
  for(let p=0;p<count;p++){
   const angle=(p/count)*Math.PI*2+(ring%2)*Math.PI/8+(Math.random()-.5)*.09;
   dummy.position.set(x+Math.cos(angle)*ringRadius,h+[.005,.055,.105][ring],z+Math.sin(angle)*ringRadius);
   dummy.rotation.set(-.12-ring*.08,-angle,.08+Math.random()*.12);
   dummy.scale.set(scale*(.9+Math.random()*.18),scale*(.94+Math.random()*.12),scale*(.92+Math.random()*.16));
   dummy.updateMatrix();petals.setMatrixAt(petalIndex,dummy.matrix);
   const shade=bloomColor.clone().multiplyScalar(.88+Math.random()*.24);
   petals.setColorAt(petalIndex,shade);petalIndex++;
  }
 }
 // Two veined leaves grow at alternating angles along each stem.
 for(let side=0;side<2;side++){
  const angle=a+side*Math.PI+.55;
  dummy.position.set(x+Math.cos(angle)*.13,h*(side?.62:.38),z+Math.sin(angle)*.13);
  dummy.rotation.set(-.16,-angle,.28*(side?1:-1));
  dummy.scale.set(.72,.72,.9);dummy.updateMatrix();leaves.setMatrixAt(leafIndex++,dummy.matrix);
  dummy.position.set(x+Math.cos(angle)*.045,h*(side?.72:.48),z+Math.sin(angle)*.045);
  dummy.rotation.set(Math.PI/2,-angle,0);dummy.scale.setScalar(.7);dummy.updateMatrix();thorns.setMatrixAt(thornIndex++,dummy.matrix);
 }
}
scene.add(stems,leaves,thorns,petals,centers);

// Fireflies and drifting pollen are point sprites with independent motion.
function makeParticles(count,fireflies){
 const positions=new Float32Array(count*3), phases=new Float32Array(count), sizes=new Float32Array(count);
 for(let i=0;i<count;i++){
  const r=Math.random()*(fireflies?23:26),a=Math.random()*Math.PI*2;
  positions[i*3]=Math.cos(a)*r; positions[i*3+1]=fireflies?.35+Math.random()*3.8:.4+Math.random()*5.5; positions[i*3+2]=Math.sin(a)*r;
  phases[i]=Math.random()*Math.PI*2; sizes[i]=fireflies?1.5+Math.random()*2.3:.5+Math.random()*1.2;
 }
 const geo=new THREE.BufferGeometry(); geo.setAttribute("position",new THREE.BufferAttribute(positions,3)); geo.setAttribute("aPhase",new THREE.BufferAttribute(phases,1)); geo.setAttribute("aSize",new THREE.BufferAttribute(sizes,1));
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uTime:uniforms.uTime,uPixelRatio:{value:renderer.getPixelRatio()}},
 vertexShader:`attribute float aPhase; attribute float aSize; uniform float uTime; uniform float uPixelRatio; varying float vAlpha;
 void main(){vec3 p=position;p.x+=sin(uTime*.42+aPhase)*.65;p.y+=sin(uTime*.8+aPhase*2.)*.35;p.z+=cos(uTime*.37+aPhase)*.65;
 vAlpha=${fireflies?"pow(.5+.5*sin(uTime*1.6+aPhase*4.),3.)":"0.36"};vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aSize*uPixelRatio*(${fireflies?"34.0":"12.0"}/max(1.,-mv.z));}`,
 fragmentShader:`varying float vAlpha;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float glow=exp(-d*12.);gl_FragColor=vec4(${fireflies?"vec3(1.0,.76,.42)":"vec3(.72,.86,.72)"},glow*vAlpha);}`});
 const points=new THREE.Points(geo,mat); points.frustumCulled=false; scene.add(points); return points;
}
const fireflies=makeParticles(FIREFLY_COUNT,true);
const pollen=makeParticles(PARTICLE_COUNT,false);

// Post-processing: bloom, restrained temporal trail, vignette and output transform.
const composer=new EffectComposer(renderer);
composer.addPass(new RenderPass(scene,camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),mobile?.72:.9,.55,.18));
const afterimage=new AfterimagePass(); afterimage.uniforms.damp.value=reduced?0:mobile?.88:.91; composer.addPass(afterimage);
const vignette=new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 q=vUv-.5;float v=1.0-smoothstep(.18,.82,length(q*vec2(1.05,1.0)));c.rgb*=mix(.66,1.0,v);gl_FragColor=c;}`});
composer.addPass(vignette); composer.addPass(new OutputPass());

let gust=0, pointer=new THREE.Vector2();
canvas.addEventListener("pointermove",(e)=>{
 pointer.set((e.clientX/innerWidth-.5)*2,(.5-e.clientY/innerHeight)*2);
 uniforms.uPointer.value.copy(pointer);
 windVariable.material.uniforms.uPointer.value.set(pointer.x*.22+.5,pointer.y*.22+.5);
 if(e.buttons===1){gust=Math.min(1.8,gust+.018);}
});
canvas.addEventListener("pointerdown",()=>{gust=1.5;});
window.addEventListener("resize",()=>{
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.8));renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight);
});
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.04);
 uniforms.uTime.value+=dt;
 windVariable.material.uniforms.uTime.value=uniforms.uTime.value;
 gust=Math.max(0,gust-dt*.42); uniforms.uGust.value=gust;
 windVariable.material.uniforms.uGust.value=gust;
 if(!windInitError){windCompute.compute();const texture=windCompute.getCurrentRenderTarget(windVariable).texture;for(const shader of windShaders)shader.uniforms.uWindField.value=texture;}
 controls.update(); warm.position.x=Math.sin(uniforms.uTime.value*.22)*4;
 composer.render();
}
animate();
setTimeout(()=>document.querySelector("#load")?.classList.add("done"),900);

const overlay=document.querySelector("#overlay"),open=document.querySelector("#menu-open"),close=document.querySelector("#menu-close"),backdrop=document.querySelector("#backdrop");
function setMenu(value){overlay.classList.toggle("open",value);overlay.setAttribute("aria-hidden",String(!value));open.setAttribute("aria-expanded",String(value));}
open.addEventListener("click",()=>setMenu(true));close.addEventListener("click",()=>setMenu(false));backdrop.addEventListener("click",()=>setMenu(false));
document.querySelectorAll(".overlay-link").forEach(link=>link.addEventListener("click",()=>setMenu(false)));
window.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false);});
