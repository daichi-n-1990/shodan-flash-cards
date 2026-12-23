// Detailed figures: a human model in a simulated judogi. fig-body.json holds the two bodies, clip-<id>.json one technique:
// bone rotations per frame, plus the cloth's movement as a few blended shapes. Only the techniques listed in CLIPS have one;
// moves.js draws the rest. Tori wears white. Same interface as MOVES, with numbered steps on top.
{
// t = seconds into the clip. look = how far the camera swings round for this step, in degrees. arc = [who, bone, point, from, to]: the path that point really takes between two times. ring = [who, bone, point in the rest pose, radius in m]. arrow = [who, bone, point, direction in the room]
const CLIPS={
'uchi-mata':{dur:3.0,key:1.52,az:-84,el:7,dist:4.35,mid:[-.06,.02,.81],steps:[
 {t:.92,look:[-45,11],say:"Step in. Your sleeve hand leads: pull Uke's sleeve up and out to eye level, and draw the collar to you, so Uke comes up onto the toes.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.16]},
 {t:1.16,say:"Plant your back foot in front of Uke's feet, knee bent, and pull Uke's chest tight against your back. The sleeve hand keeps moving.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.5,say:"Sweep your other leg up between Uke's legs, so the back of your thigh lifts Uke's inner thigh.",ring:['T','thighR',[.03,-.14,.60],.17],arrow:['T','footR',[.02,-.195,.10],[.03,0,.34]]},
 {t:1.78,say:"Turn your head away and finish the arc: the sleeve hand comes round and down to your left hip, and rolls Uke over your thigh.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.86]}]},
'o-soto-gari':{dur:3.1,key:1.5,az:66,el:8,dist:4.35,mid:[.12,.12,.8],steps:[
 {t:.95,look:[34,2],say:"Step in deep. Your left foot lands level with Uke's right foot, just outside it, and your sleeve hand pulls Uke's arm tight to your side.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.28,say:"Bring your chest to Uke's and push the collar hand back towards Uke's right heel. All the weight goes on to that heel while your right leg swings through past Uke's hip.",ring:['U','footR',[.03,-.2,.03],.17],arrow:['T','footR',[.09,-.2,.03],[.26,0,.2]]},
 {t:1.5,look:[-34,1],say:"Reap. The back of your calf cuts back into the back of Uke's right calf and takes the leg away.",ring:['T','shinR',[-.04,-.17,.30],.17],arrow:['T','shinR',[-.04,-.17,.30],[-.34,-.10,.10]]},
 {t:1.93,look:[24,0],say:"Follow through: head down, leg high behind you. The sleeve hand keeps pulling to your left hip, so Uke lands on the back.",ring:['T','footR',[.09,-.2,.03],.15],arc:['T','footR',[.09,-.2,.03],1.32,1.96]}]},
'o-soto-otoshi':{dur:2.95,key:1.55,az:66,el:8,dist:4.35,mid:[.12,.12,.8],steps:[
 {t:.8,look:[34,2],say:"Step in deep beside Uke. Your left foot lands level with Uke's right foot, just outside it, and the sleeve hand pulls Uke's arm tight to your side.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.25,say:"Chest to chest, tip Uke on to the right heel. Lift your right knee high, past Uke's hip.",ring:['T','shinR',[.03,-.17,.5],.15],arrow:['T','shinR',[.03,-.17,.5],[.05,0,.3]]},
 {t:1.52,look:[-34,1],say:"Slide the back of your thigh down the back of Uke's right thigh. The leg goes down, not back and up.",ring:['T','thighR',[-.05,-.14,.60],.17],arrow:['T','thighR',[-.05,-.14,.60],[-.08,0,-.32]]},
 {t:1.85,look:[24,0],say:"Your foot finishes on the mat behind you. Press down through both hands, so Uke drops straight down on to the back.",ring:['T','footR',[.09,-.2,.03],.17],arc:['T','footR',[.09,-.2,.03],1.28,1.86]}]},
'hiza-guruma':{dur:2.9,key:1.27,az:136,el:10,dist:4.6,mid:[-.12,.2,.74],steps:[
 {t:.72,look:[-32,0],say:"Step back, sink your hips and draw Uke towards you, so the weight tips on to the front foot.",ring:['U','footL',[.09,.2,.03],.17]},
 {t:1.1,look:[45,8],say:"Come up and put your right foot outside Uke's left foot, toes turned in. The sleeve hand starts to pull out and round.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.26,say:"Set the sole of your left foot on Uke's right knee with your leg long. The foot blocks the knee. It doesn't kick.",ring:['U','shinR',[.05,-.17,.49],.16]},
 {t:1.42,look:[-32,2],say:"Turn to your left and pull the sleeve round in a big circle, like turning a steering wheel. Uke wheels over the blocked knee.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.78,1.54]}]},
'sasae-tsurikomi-ashi':{dur:2.9,key:1.27,az:116,el:9,dist:4.55,mid:[-.12,.14,.76],steps:[
 {t:.95,look:[65,10],say:"Step your right foot past the outside of Uke's left foot and turn the toes in.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.09,say:"Lift with both hands as if to stand Uke on tiptoe. The sleeve hand goes up and out, and you lean back a little.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.6,1.16]},
 {t:1.24,say:"Prop the front of Uke's right ankle with the sole of your left foot. The foot stays still while Uke's body keeps coming.",ring:['U','footR',[.06,-.2,.09],.16]},
 {t:1.6,say:"Turn to your left and bring the sleeve hand round and down in front of you. Uke wheels over the propped ankle.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.6,1.76]}]},
'harai-goshi':{dur:3.0,key:1.33,az:112,el:9,dist:4.6,mid:[-.08,.2,.76],steps:[
 {t:.9,look:[28,6],say:"Step in and start to turn. The sleeve hand leads: pull Uke's sleeve up and out to eye level, so Uke comes up onto the toes.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.16]},
 {t:1.09,look:[50,8],say:"Bring your left foot round beside your right, hips lower than Uke's, and pull Uke's chest tight against your back.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.28,look:[12,0],say:"Sweep your right leg back and up against the front and outside of Uke's right thigh. It stays outside Uke's legs, not between them.",ring:['T','thighR',[-.02,-.14,.62],.17],arrow:['T','footR',[.02,-.195,.10],[.26,.02,.26]]},
 {t:1.62,say:"Turn your head to the left and finish the arc: the sleeve hand comes round and down past your left hip, and Uke goes over your hip.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.76]}]},
'de-ashi-harai':{dur:2.8,key:1.2,az:62,el:9,dist:4.35,mid:[-.02,-.02,.76],steps:[
 {t:.82,say:"Draw Uke forward with the sleeve, so the right foot steps out in front. Turn your left hip open, ready to swing.",ring:['U','footR',[.03,-.2,.03],.17]},
 {t:1.0,say:"Just before Uke's weight settles on that foot, place your left sole against the outside of the ankle. Keep your little toe close to the mat.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.17,look:[38,2],say:"Sweep the foot across in front of Uke. Your sole stays on the ankle, and the sleeve hand pulls down at the same moment.",ring:['U','footR',[.03,-.2,.05],.17],arrow:['U','footR',[.03,-.2,.05],[-.06,-.40,.14]]},
 {t:1.44,say:"Finish the pull down to your left hip, like turning a steering wheel. The feet go one way, the shoulders go the other, and Uke lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.9,1.5]}]},
'okuri-ashi-harai':{dur:2.9,key:1.25,az:62,el:9,dist:4.5,mid:[.02,-.28,.76],steps:[
 {t:.58,say:"Step sideways to your right and take Uke with you. Uke's left foot goes first, and the right foot has to follow.",ring:['U','footL',[.03,.2,.03],.17]},
 {t:1.02,say:"As the right foot closes up to the left one, reach your left sole to the outside of its ankle. Lift a little with both hands.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.2,look:[38,2],say:"Sweep that foot into the other one, so both feet leave the mat together, along the line you were already moving.",ring:['U','footR',[.03,-.2,.05],.17],arrow:['U','footR',[.03,-.2,.05],[-.02,-.42,.14]]},
 {t:1.52,say:"Pull the sleeve down to your left hip. Uke's feet fly out to the side, and Uke lands on the back beside your feet.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.9,1.58]}]},
'ko-soto-gari':{dur:2.9,key:1.25,az:30,el:9,dist:4.35,mid:[.3,.12,.76],steps:[
 {t:.84,say:"Walk round to Uke's right side, left foot then right foot, until you stand close beside Uke.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.04,say:"Pull the sleeve down and push the collar back, so Uke's weight goes on to the right heel.",ring:['U','footR',[.03,-.2,.03],.17]},
 {t:1.2,say:"Put your left sole on the back of that heel and reap it forward, the way Uke's toes point. Your foot skims the mat.",ring:['T','footL',[.09,.2,.03],.17],arrow:['T','footL',[.09,.2,.03],[-.36,-.02,.08]]},
 {t:1.5,say:"Keep pulling the sleeve down towards your left hip. Uke sits down where the foot was and rolls on to the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.0,1.62]}]},
'ko-soto-gake':{dur:2.9,key:1.2,az:30,el:9,dist:4.35,mid:[.3,.12,.76],steps:[
 {t:.86,say:"Step round to Uke's right side and bring your chest tight against Uke's chest.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.08,say:"Bend your left knee and hook your calf round the back of Uke's right calf, from the outside.",ring:['T','shinL',[-.04,.17,.30],.17]},
 {t:1.24,say:"Drive your whole weight back over that leg through your chest, and lift the hooked leg. It's a hook and a push, not a kick at the heel.",ring:['T','shinL',[-.04,.17,.30],.17],arrow:['T','chest',[.12,0,1.3],[.36,-.06,-.06]]},
 {t:1.52,say:"Put your left foot down beside Uke and go with the fall. Keep hold of the sleeve, so Uke lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.0,1.6]}]},
'o-uchi-gari':{dur:2.95,key:1.36,az:-28,el:9,dist:4.4,mid:[.28,-.02,.76],steps:[
 {t:.7,look:[-78,3],say:"Draw Uke towards you, then step your right foot in between Uke's feet.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.0,look:[-78,3],say:"Bring your left foot up behind your right heel, turn your side in and press your chest to Uke's.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.3,say:"Slide your right leg through and reap Uke's left leg from the inside. Your toes draw a wide arc on the mat.",ring:['T','shinR',[-.04,-.17,.30],.17],arc:['T','footR',[.09,-.2,.03],1.14,1.46]},
 {t:1.56,say:"Push back and down with both hands over the leg you took, and step in with your left foot as Uke lands.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.1,1.7]}]},
'ko-uchi-gari':{dur:2.95,key:1.32,az:100,el:9,dist:4.4,mid:[.28,.02,.76],steps:[
 {t:.7,look:[62,4],say:"Draw Uke towards you, then step your right foot in between Uke's feet.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.0,look:[62,4],say:"Bring your left foot up behind your right heel and get close, so your chest is against Uke's.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.3,look:[-62,2],say:"Put your right sole behind Uke's right heel, from the inside, and reap it the way Uke's toes point. Your foot skims the mat.",ring:['U','footR',[.03,-.2,.05],.17],arrow:['U','footR',[.03,-.2,.05],[-.36,.16,.08]]},
 {t:1.56,say:"Push back and down with both hands over that heel, and step in with your left foot as Uke sits down and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.1,1.7]}]},
'ashi-guruma':{dur:3.0,key:1.24,az:128,el:9,dist:4.6,mid:[-.12,.08,.76],steps:[
 {t:.74,say:"Step in with your right foot and turn. The sleeve hand leads up and out to eye level. Keep some space between your hips and Uke's.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.1]},
 {t:.98,say:"Bring your left foot round behind you and stand on it. Lift your right knee, ready to open the leg.",ring:['T','shinR',[.03,-.17,.5],.15]},
 {t:1.2,say:"Lay your leg across both of Uke's legs, almost straight, with the back of your lower calf just above Uke's right knee. The leg is a bar. It doesn't sweep.",ring:['T','shinR',[-.03,-.18,.2],.16]},
 {t:1.56,say:"Turn your head to the left and bring the sleeve hand round and down to your left hip. Uke wheels over your leg.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.7]}]},
'o-guruma':{dur:3.0,key:1.24,az:128,el:9,dist:4.6,mid:[-.08,.1,.8],steps:[
 {t:.74,say:"Step in with your right foot and turn. The sleeve hand leads up and out to eye level, so Uke comes up on to the toes.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.1]},
 {t:.97,say:"Bring your left foot round behind you and stand on it. Lift your right knee high.",ring:['T','shinR',[.03,-.17,.5],.15]},
 {t:1.2,say:"Open the leg high across the front of both of Uke's thighs, just below the belt. Lean away to the left to balance it.",ring:['T','thighR',[-.04,-.15,.62],.17],arrow:['T','footR',[.02,-.195,.10],[.10,.10,.24]]},
 {t:1.56,say:"Turn your head to the left and bring the sleeve hand round and down to your left hip. Uke wheels over your raised leg.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.7]}]},
'o-soto-guruma':{dur:3.1,key:1.48,az:14,el:9,dist:4.5,mid:[.26,.06,.8],steps:[
 {t:.95,look:[86,2],say:"Step in deep. Your left foot lands level with Uke's right foot, just outside it, and your sleeve hand pulls Uke's arm tight to your side.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.3,look:[50,2],say:"Bring your chest to Uke's and tip Uke back on to the right heel. Your right leg swings through past Uke's hip.",ring:['U','footR',[.03,-.2,.03],.17]},
 {t:1.46,say:"Reach your leg right across behind both of Uke's legs. The back of your thigh is against Uke's right thigh, and your foot is past the left leg.",ring:['T','shinR',[-.03,-.18,.2],.16]},
 {t:1.62,say:"Sweep both legs up together while your hands pull down to your left. Uke turns over your thigh like a wheel and lands on the back.",ring:['T','thighR',[-.05,-.14,.60],.17],arc:['T','footR',[.09,-.2,.03],1.44,1.86]}]},
'hane-goshi':{dur:3.0,key:1.3,az:140,el:9,dist:4.6,mid:[-.08,.2,.76],steps:[
 {t:.9,look:[-12,4],say:"Step in and turn. The sleeve hand leads up and out to eye level, and the other hand pulls Uke's chest tight against your back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.16]},
 {t:1.08,say:"Bring your left foot round beside your right and stand on it with the knee bent. Your right hip stays tight against Uke.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.18,say:"Bend your right leg with the knee pointing out to the side, and set your shin across the front of Uke's right leg. Your foot is on the inside, between Uke's legs.",ring:['T','shinR',[.0,-.17,.36],.18]},
 {t:1.4,look:[-20,0],say:"Spring. Straighten your left knee and flick the bent leg up and back, while the sleeve hand comes round to your left hip. The hip and the leg lift Uke together.",ring:['T','shinR',[.03,-.17,.5],.16],arrow:['T','shinR',[.03,-.17,.5],[.16,.04,.30]]}]}};
const raw=(s,T)=>{const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return new T(u.buffer)};
let G,V,R,scene,cam,sun,body=null,wait=null,men={},clips={};
const get=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()});
function build(d){
  G=window.THREE;V=G.Vector3;R=new G.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=G.PCFSoftShadowMap;R.outputEncoding=G.sRGBEncoding;
  scene=new G.Scene();const sky=new G.Color(0xa9bdc4);scene.background=sky;scene.fog=new G.Fog(sky,7,15);cam=new G.PerspectiveCamera(27,1,.1,40);cam.up.set(0,0,1);
  scene.add(new G.HemisphereLight(0xf4f8ff,0x5f6660,.5));sun=new G.DirectionalLight(0xfff4e6,.8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-2.1,right:2.1,top:2.1,bottom:-2.1,near:.5,far:10});sun.shadow.bias=-.0007;sun.shadow.normalBias=.012;sun.shadow.radius=3;scene.add(sun,sun.target);
  // tatami, with seams so you can see how far each foot travels
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#a3b394';x.fillRect(0,0,512,512);for(let i=0;i<9000;i++){x.fillStyle=i%2?'rgba(255,255,255,.035)':'rgba(40,60,30,.035)';x.fillRect(Math.random()*512,Math.random()*512,9,1.5)}
  x.strokeStyle='rgba(52,66,46,.55)';x.lineWidth=3;x.strokeRect(0,0,512,512);x.beginPath();x.moveTo(256,0);x.lineTo(256,512);x.stroke();const tx=new G.CanvasTexture(c);tx.wrapS=tx.wrapT=G.RepeatWrapping;tx.repeat.set(12,12);tx.anisotropy=8;tx.encoding=G.sRGBEncoding;
  const fl=new G.Mesh(new G.PlaneGeometry(24,24),new G.MeshStandardMaterial({map:tx,roughness:.95}));fl.receiveShadow=true;fl.position.set(.3,.35,0);scene.add(fl);
  body={par:d.par,head:d.head,nb:d.bones.length,ix:Object.fromEntries(d.bones.map((b,i)=>[b,i])),parts:d.parts.map((p,k)=>({...p,x:Float32Array.from(raw(p.x,Int16Array),v=>v/1.8e4),i:raw(p.i,Uint8Array),w:raw(p.w,Uint8Array),f:raw(p.f,Uint16Array),cloth:k<d.ncloth}))};
  for(const[who,gi]of[['T',0xe4e1d9],['U',0x1c4494]]){const M={gi:new G.MeshStandardMaterial({color:gi,roughness:.92,side:G.DoubleSide}),belt:new G.MeshStandardMaterial({color:0x17171a,roughness:.7,side:G.DoubleSide}),skin:new G.MeshStandardMaterial({color:0xcdbfb2,roughness:.62})};
    men[who]={B:new Float32Array(body.nb*12),W:new Float32Array(body.nb*12),parts:body.parts.map(p=>{const g=new G.BufferGeometry();g.setAttribute('position',new G.BufferAttribute(new Float32Array(p.n*3),3));g.setAttribute('normal',new G.BufferAttribute(new Float32Array(p.n*3),3));g.setIndex(new G.BufferAttribute(p.f,1));const m=new G.Mesh(g,M[p.kind]);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m);return{p,g}})}}}
function load(id){return clips[id]??=(async()=>{wait??=get('fig-body.json').then(d=>{if(!body)build(d)});const [,c]=await Promise.all([wait,get('clip-'+id+'.json')]);
    for(const w of'TU'){const o=c[w];o.q=raw(o.q,Int16Array);o.p=raw(o.p,Float32Array);o.co=raw(o.co,Float32Array);o.ba=raw(o.ba,Int8Array)}
    clips[id].c=c;return c})().catch(e=>{delete clips[id];throw e})}
// bone matrices (3x4, rows) at time t: turn about the rest joint, then move with the parent
function pose(c,w,t){const o=c[w],m=men[w],n=body.nb,B=m.B,f=Math.min(Math.max(t*c.fps,0),c.n-1.001),a=f|0,u=f-a,P=m.P??=new Float32Array(n*3);
  for(let i=0;i<n;i++){const A=(a*n+i)*4,C=A+n*4;let s=0;const q=[0,0,0,0];let d=0;for(let k=0;k<4;k++)d+=o.q[A+k]*o.q[C+k];const g=d<0?-1:1;for(let k=0;k<4;k++){q[k]=o.q[A+k]*(1-u)+g*o.q[C+k]*u;s+=q[k]*q[k]}s=1/Math.sqrt(s);const x=q[0]*s,y=q[1]*s,z=q[2]*s,r=q[3]*s;
    const L=[1-2*(y*y+z*z),2*(x*y-z*r),2*(x*z+y*r),2*(x*y+z*r),1-2*(x*x+z*z),2*(y*z-x*r),2*(x*z-y*r),2*(y*z+x*r),1-2*(x*x+y*y)],p=body.par[i],b=i*12,h=body.head[i];
    if(p<0){for(let k=0;k<9;k++)B[b+(k/3|0)*4+k%3]=L[k];for(let k=0;k<3;k++)P[k]=o.p[a*3+k]*(1-u)+o.p[a*3+3+k]*u}
    else{const e=p*12,j=body.head[p],dx=h[0]-j[0],dy=h[1]-j[1],dz=h[2]-j[2];for(let y1=0;y1<3;y1++){const g0=B[e+y1*4],g1=B[e+y1*4+1],g2=B[e+y1*4+2];for(let x1=0;x1<3;x1++)B[b+y1*4+x1]=g0*L[x1]+g1*L[3+x1]+g2*L[6+x1];P[i*3+y1]=P[p*3+y1]+g0*dx+g1*dy+g2*dz}}
    for(let k=0;k<3;k++)B[b+k*4+3]=P[i*3+k]-B[b+k*4]*h[0]-B[b+k*4+1]*h[1]-B[b+k*4+2]*h[2]}
  return{a,u}}
const at=(w,bone,p)=>{const B=men[w].B,b=body.ix[bone]*12;return new V(...[0,4,8].map(r=>B[b+r]*p[0]+B[b+r+1]*p[1]+B[b+r+2]*p[2]+B[b+r+3]))};
function dress(c,w,{a,u}){const o=c[w],m=men[w],B=m.B,K=o.k,nv=o.ba.length/K/3,D=m.D??=new Float32Array(nv*3);D.fill(0);
  for(let k=0;k<K;k++){const s=o.co[a*K+k]*(1-u)+o.co[(a+1)*K+k]*u;if(Math.abs(s)<1e-7)continue;const z=k*nv*3;for(let i=0,e=nv*3;i<e;i++)D[i]+=o.ba[z+i]*s}
  let off=0;for(const{p,g}of m.parts){const X=g.attributes.position.array,N=g.attributes.normal.array,x=p.x,I=p.i,Wt=p.w;
    for(let v=0;v<p.n;v++){const j=v*3;let a0=x[j],a1=x[j+1],a2=x[j+2];if(p.cloth){a0+=D[off+j];a1+=D[off+j+1];a2+=D[off+j+2]}let r0=0,r1=0,r2=0;for(let k=v*4;k<v*4+4;k++){const s=Wt[k];if(!s)continue;const b=I[k]*12,q=s/255;r0+=q*(B[b]*a0+B[b+1]*a1+B[b+2]*a2+B[b+3]);r1+=q*(B[b+4]*a0+B[b+5]*a1+B[b+6]*a2+B[b+7]);r2+=q*(B[b+8]*a0+B[b+9]*a1+B[b+10]*a2+B[b+11])}X[j]=r0;X[j+1]=r1;X[j+2]=r2}
    if(p.cloth)off+=p.n*3;
    N.fill(0);const F=p.f;for(let i=0;i<F.length;i+=3){const A=F[i]*3,C=F[i+1]*3,E=F[i+2]*3,ux=X[C]-X[A],uy=X[C+1]-X[A+1],uz=X[C+2]-X[A+2],vx=X[E]-X[A],vy=X[E+1]-X[A+1],vz=X[E+2]-X[A+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;N[A]+=nx;N[A+1]+=ny;N[A+2]+=nz;N[C]+=nx;N[C+1]+=ny;N[C+2]+=nz;N[E]+=nx;N[E+1]+=ny;N[E+2]+=nz}
    for(let i=0;i<N.length;i+=3){const l=1/(Math.hypot(N[i],N[i+1],N[i+2])||1);N[i]*=l;N[i+1]*=l;N[i+2]*=l}
    g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}}
function path(c,k){const m=c.arcs??={},id=k.join();return m[id]??=Array.from({length:49},(_,i)=>{pose(c,k[0],k[3]+(k[4]-k[3])*i/48);return at(k[0],k[1],k[2])})}
let shown='';
function draw(cv,id,t,view={},step=-1){const c=clips[id]?.c,S=CLIPS[id];if(!c)return false;const w=cv.width,h=cv.height;
  const mk=S.steps[step],way=mk?.arc&&path(c,mk.arc),T=pose(c,'T',t),U=pose(c,'U',t);if(shown!=id+t){dress(c,'T',T);dress(c,'U',U);shown=id+t}
  if(R.domElement.width!=w||R.domElement.height!=h)R.setSize(w,h,false);
  const q=at('T','pelvis',[0,0,1]).add(at('U','pelvis',[0,0,1])).multiplyScalar(.5),m=new V(S.mid[0]*.5+q.x*.5,S.mid[1]*.5+q.y*.5,S.mid[2]),rd=Math.PI/180,a=(S.az+(view.az||0))*rd,e=Math.max(2,Math.min(86,S.el+(view.el||0)))*rd,as=w/h,d=S.dist*(as<1.25?1.25/as:1);
  cam.aspect=as;cam.position.set(m.x+Math.cos(a)*Math.cos(e)*d,m.y+Math.sin(a)*Math.cos(e)*d,m.z+Math.sin(e)*d);cam.lookAt(m);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  // the light stays over the viewer's left shoulder, so folds always show
  sun.position.set(m.x+Math.cos(a-.75)*3,m.y+Math.sin(a-.75)*3,4.6);sun.target.position.set(m.x,m.y,.5);sun.target.updateMatrixWorld();
  R.render(scene,cam);const g=cv.getContext('2d');g.drawImage(R.domElement,0,0);
  const s=S.steps[step];if(s){const px=p=>{const v=p.clone().project(cam);return[(v.x+1)/2*w,(1-v.y)/2*h]},k=w/720,stroke=(lw,col,f)=>{g.lineWidth=lw;g.strokeStyle=g.fillStyle=col;g.beginPath();f()};g.lineCap=g.lineJoin='round';
    if(way){const q=way.map(px),E=q[48],n=Math.atan2(E[1]-q[44][1],E[0]-q[44][0]),l=20*k+5;for(const[lw,o]of[[13*k+3,'rgba(255,255,255,.9)'],[7*k+2,'#d3122f']])stroke(lw,o,()=>{q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));for(const z of[-1,1]){g.moveTo(...E);g.lineTo(E[0]-Math.cos(n+z*.62)*l,E[1]-Math.sin(n+z*.62)*l)}g.stroke()})}
    if(s.ring){const p=at(s.ring[0],s.ring[1],s.ring[2]),[x,y]=px(p),r=s.ring[3]/(2*Math.tan(cam.fov*rd/2)*cam.position.distanceTo(p))*h;for(const[l,o]of[[9*k+2,'rgba(255,255,255,.9)'],[5*k+1,'#d3122f']])stroke(l,o,()=>{g.arc(x,y,r,0,7);g.stroke()})}
    if(s.arrow){const p=at(s.arrow[0],s.arrow[1],s.arrow[2]),z=new V(...s.arrow[3]),o=s.ring&&s.ring[1]==s.arrow[1]?s.ring[3]*1.1/z.length():0,A=px(p.clone().addScaledVector(z,o)),E=px(p.clone().addScaledVector(z,o+1)),n=Math.atan2(E[1]-A[1],E[0]-A[0]),l=22*k+5;
      for(const[lw,o]of[[15*k+3,'rgba(255,255,255,.9)'],[9*k+2,'#d3122f']])stroke(lw,o,()=>{g.moveTo(...A);g.lineTo(...E);for(const q of[-1,1]){g.moveTo(...E);g.lineTo(E[0]-Math.cos(n+q*.62)*l,E[1]-Math.sin(n+q*.62)*l)}g.stroke()})}}
  return true}
window.FIG={has:id=>!!CLIPS[id],load,draw,dur:id=>CLIPS[id].dur,key:id=>CLIPS[id].key,steps:id=>CLIPS[id].steps,cap:()=>''};
}
