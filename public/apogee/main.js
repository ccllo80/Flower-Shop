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
const FLOWER_COUNT = mobile ? 280 : 950;
const FIREFLY_COUNT = mobile ? 38 : 110;
const PARTICLE_COUNT = mobile ? 160 : 512;
const canvas = document.querySelector("#c");
const renderer = new THREE.WebGLRenderer({canvas, antialias: !mobile, powerPreference:"high-performance", alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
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

scene.add(new THREE.HemisphereLight(0x9db6a0,0x10100d,1.05));
const moon = new THREE.DirectionalLight(0xdce9d8,1.6); moon.position.set(-7,13,5); scene.add(moon);
const warm = new THREE.PointLight(0xeaa66a,18,34,2); warm.position.set(2,5,1); scene.add(warm);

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

// A small sculpted petal, reused for every flower.
const petalGeo=new THREE.SphereGeometry(1,9,6);
petalGeo.scale(.115,.055,.28);
const petalMat=windMaterial(new THREE.MeshStandardMaterial({color:0xffffff,roughness:.48,metalness:.02,side:THREE.DoubleSide}),.075);
const petals=new THREE.InstancedMesh(petalGeo,petalMat,FLOWER_COUNT*8);
petals.frustumCulled=false;
const stemGeo=new THREE.CylinderGeometry(.012,.024,1,5,1);
const stemMat=windMaterial(new THREE.MeshStandardMaterial({color:0x315b37,roughness:.9}),.12);
const stems=new THREE.InstancedMesh(stemGeo,stemMat,FLOWER_COUNT);
stems.frustumCulled=false;
const centerGeo=new THREE.SphereGeometry(.105,9,7);
const centerMat=new THREE.MeshStandardMaterial({color:0xe6b75c,roughness:.65,emissive:0x392009,emissiveIntensity:.22});
const centers=new THREE.InstancedMesh(centerGeo,centerMat,FLOWER_COUNT);
centers.frustumCulled=false;
const palette=[0xe8a05e,0xf0b66c,0xc85c78,0xd879a0,0xb67cc5,0x8daee4,0x7fc2d0,0xe8d4b5];
let petalIndex=0;
for(let i=0;i<FLOWER_COUNT;i++){
 const r=2.2+Math.sqrt(Math.random())*23, a=Math.random()*Math.PI*2;
 const x=Math.cos(a)*r,z=Math.sin(a)*r,h=.9+Math.random()*1.8;
 const patch=Math.sin(x*.19)+Math.cos(z*.16)+Math.sin((x+z)*.07);
 const color=new THREE.Color(patch>1.35?(Math.random()<.65?0x8daee4:0x7fc2d0):palette[Math.floor(Math.random()*6)]);
 dummy.position.set(x,h*.5,z); dummy.rotation.set(0,0,0); dummy.scale.set(1,h,1); dummy.updateMatrix(); stems.setMatrixAt(i,dummy.matrix);
 dummy.position.set(x,h,z); dummy.scale.setScalar(1); dummy.updateMatrix(); centers.setMatrixAt(i,dummy.matrix);
 for(let p=0;p<8;p++){
  const angle=p*Math.PI/4+Math.random()*.07;
  const radius=.15;
  dummy.position.set(x+Math.cos(angle)*radius,h+Math.sin(angle)*radius*.24,z+Math.sin(angle)*radius);
  dummy.rotation.set(-.15, -angle, .12+Math.random()*.15);
  dummy.scale.set(1,1,.88+Math.random()*.3); dummy.updateMatrix();
  petals.setMatrixAt(petalIndex,dummy.matrix); petals.setColorAt(petalIndex,color); petalIndex++;
 }
}
scene.add(stems,petals,centers);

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
