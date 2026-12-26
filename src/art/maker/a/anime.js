import * as T from 'three';import{LOD,few,fat,Char,V,K,rnd,toon,cloth,emiOnly,spike,merge,grade,surf,lerp,cl,ss}from'./build.js';import{DIRS}from'./dirs.js';import{maker}from'../src/main.js';import{buildVillage}from'../src/village.js';import{STYLES}from'../src/styles.js';
const PI=Math.PI;
function clothMat(st,o){const t=cloth(o);const x={map:t};if(st.glowTrim&&o.trim){x.emi=o.trim;x.emiK=1.5;x.emiMap=emiOnly(t,o.trim);}return toon(x,st);}
const lin=(st,c)=>toon({color:c,side:T.BackSide},st);
const vc=(st,o={})=>toon({vc:true,side:o.side??T.FrontSide,...o},st);
const glow=(c,k=2.2)=>new T.MeshBasicMaterial({color:K(c).multiplyScalar(k),toneMapped:false,side:T.DoubleSide});
const add=(c,k=1,map)=>new T.MeshBasicMaterial({color:K(c).multiplyScalar(k),map,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
function tube(c,pts,bone,r0,r1,mat,o={}){const cu=new T.CatmullRomCurve3(pts);const N=o.n??24,fr=cu.computeFrenetFrames(N);c.fix(surf(18,N,(u,v)=>{const i=Math.round(v*N),p=cu.getPointAt(v),a=u*2*PI,r=lerp(r0,r1,v)*(o.cap?Math.min(1,Math.sqrt(.12+v*4.5)):1)*(1+(o.bul??0)*Math.sin(v*PI))+(o.flare?o.flare*Math.pow(v,2.5):0);return p.addScaledVector(fr.normals[i],Math.cos(a)*r).addScaledVector(fr.binormals[i],Math.sin(a)*r);},o.flip??true),mat,bone,o.lw);}
function belts(c,st,y,trim,tilt=0){const f=c.prof();for(const[dy,h,o,t]of[[0,.038,.03,tilt],[-.05,.026,.036,-tilt*1.6]]){const g=surf(60,3,(u,v)=>{const a=u*2*PI,yy=y+dy+(v-.5)*h+t*Math.sin(a),r=f(yy,a)+o;return V(Math.sin(a)*r,yy,f.cz+Math.cos(a)*r);});c.skin(g,toon({color:'#2a1c1c',side:T.DoubleSide},st));}
 const r=f(y,0)+.036;const g=new T.TorusGeometry(.027,.007,8,4);g.rotateZ(PI/4);g.translate(0,y,f.cz+r);c.skin(g,toon({color:trim,emi:st.glowTrim?trim:'#000',emiK:1},st));}
function collar(c,st,mat,lining,o={}){const n=c.at('neck'),R=o.r??.085;const g=surf(40,8,(u,v)=>{const a=lerp(.62,2*PI-.62,u),t=1-v,pt=1+.3*Math.pow(Math.abs(u-.5)*2,3);const r=R*(1+.62*t*t)+.01;return V(n.x+Math.sin(a)*r*1.12,n.y-.035+t*(o.h??.13)*pt,n.z+Math.cos(a)*r*1.0+.012-.0*t);});c.fix(g,[mat,lining],'neck');}
function pointsFx(c,pos,col,n,spread,seed,size=.02){const r=rnd(seed),P=[];for(let i=0;i<n;i++)P.push(pos.x+(r()-.5)*spread[0],pos.y+(r()-.3)*spread[1],pos.z+(r()-.5)*spread[2]);const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.25,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);for(let i=0;i<n;i++){const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),color:K(col).multiplyScalar(1.6),blending:T.AdditiveBlending,transparent:true,depthWrite:false}));s.position.set(P[i*3],P[i*3+1],P[i*3+2]);s.scale.setScalar(size*(.4+r()*r()*2.6));c.root.attach(s);}}
function circleTex(kind){const s=1024,c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');g.translate(s/2,s/2);g.strokeStyle='#fff';g.fillStyle='#fff';const ring=(r,w)=>{g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,7);g.stroke();};ring(500,7);ring(470,3);ring(360,5);ring(345,2);ring(190,4);for(let k=0;k<2;k++){g.lineWidth=5;g.beginPath();for(let i=0;i<=3;i++){const a=i*2*PI/3+k*PI/3-PI/2;g[i?'lineTo':'moveTo'](Math.cos(a)*345,Math.sin(a)*345);}g.stroke();}
 for(let i=0;i<8;i++){const a=i*PI/4;g.save();g.rotate(a);g.translate(0,-415);g.beginPath();g.arc(0,0,34,0,7);g.lineWidth=4;g.stroke();const ph=i/8*2-1;g.beginPath();g.arc(0,0,27,-PI/2,PI/2);g.ellipse(0,0,Math.abs(ph)*27+.1,27,0,PI/2,-PI/2,ph>0);g.fill();g.restore();}
 for(let i=0;i<72;i++){g.save();g.rotate(i*PI/36);g.fillRect(-1.5,-470,3,i%6?14:26);g.restore();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;}
function lids(c){c.vrm.scene.traverse(()=>{});}

export async function wolf(st,o={}){const P=st.wolf,c=await Char.load('HairSample_Male',st,1.1);c.style();c.root=new T.Group();
 c.tint(/HAIR/,P.hair,.05,.24);c.tint(/EyeIris/,P.eye,.02,.5,{emi:P.eye[1],emiK:.75});c.tint(/FaceBrow/,[P.hair[0],P.hair[0]]);c.tint(/Tops/,P.top,.35,1);c.tint(/Bottoms/,['#050508','#15141c','#3a3848'],0,.3);c.tint(/Shoes/,['#08070a','#1c181e','#4a4048'],0,.4);
 const R=c.rest,yk=R.leftLowerLeg.y;const r=rnd(31);
 const out=clothMat(st,{grad:P.coat,trim:P.trim,tw:16,motif:'fang',seed:9,dark:'#000',light:P.lining});const jag=(a,u)=>yk-.24+.13*Math.abs(((u*5.0)%1)-.5)*2+.07*Math.sin(a*7)-.05*Math.cos(a);
 for(const g of c.coat({top:R.neck.y-.02,panels:[[0,PI],[PI,2*PI]],nu:44,hem:jag,gap:t=>.30+.10*Math.min(1,t)+.22*Math.max(0,t-1),flare:.30,off:.046,fold:.026,wind:[.24,.10,-.16]}))c.skin(g,[out,lin(st,P.lining)],'skirt');
 belts(c,st,R.hips.y+.07,P.trim,.012);
 // 姿勢：重心壓低、一爪舉到臉前、一爪垂下張開
 c.rot('hips',.06,-.22,.03);c.rot('spine',.12,.10,-.03);c.rot('chest',.10,.10,0);c.rot('neck',-.06,.06,.04);c.rot('head',-.10,.08,-.10);
 c.aim('leftUpperArm','leftLowerArm',[.72,-.62,.42]);c.aim('leftLowerArm','leftHand',[-.12,.74,.66],-1.0);c.rot('leftHand',.1,-.5,.25);c.curl('left',[.35,.75,.55,.5],1.5);
 c.aim('rightUpperArm','rightLowerArm',[-.62,-.78,-.18]);c.aim('rightLowerArm','rightHand',[-.42,-.84,.36],.9);c.curl('right',[.25,.65,.5,.4],1.5);
 c.aim('leftUpperLeg','leftLowerLeg',[.22,-.95,.22]);c.aim('leftLowerLeg','leftFoot',[.05,-1,-.16]);c.aim('rightUpperLeg','rightLowerLeg',[-.26,-.95,.02]);c.aim('rightLowerLeg','rightFoot',[-.12,-.98,-.26]);
 c.expr({angry:.6,happy:.42,ih:.10});c.commit([1,.1,-.5,.10]);
 // 耳朵
 const h=c.at('head');const hq=new T.Quaternion();c.raw.head.getWorldQuaternion(hq);const HQ=new T.Quaternion().setFromAxisAngle(V(0,1,0),PI);const hp=(x,y,z)=>V(x,y,z).applyQuaternion(hq.clone().multiply(HQ)).add(h);const E=[],I=[];
 for(const s of[1,-1]){E.push(grade(spike(hp(s*.080,.175,-.005),hp(s*.158,.405,-.035),.066,hp(s*.012,-.004,-.01).sub(h),.5,12,V(0,0,1)),P.hair[1],P.hair[2],.7));I.push(grade(spike(hp(s*.086,.200,.028),hp(s*.150,.365,-.006),.040,V(0,0,0),.4,10,V(0,0,1)),'#5a2a3a',P.fur[1],1.6));for(let k=0;k<4;k++)E.push(grade(spike(hp(s*(.055+k*.018),.20,.028),hp(s*(.075+k*.02),.275-.01*k,.045),.010,V(0,0,0)),P.fur[0],P.fur[1]));}
 c.fix(merge(E),vc(st),'head');c.fix(merge(I),vc(st),'head',0);
 {const F=[];for(const s of[1,-1])F.push(grade(spike(hp(s*.0175,-.006,.117),hp(s*.0165,-.026,.121),.0045,V(0,0,0),.8,6),'#ffffff','#ffffff'));c.fix(merge(F),vc(st),'head',.0006);}
 // 亂翹的狼毛瀏海與後髮
 {const H=[];for(let i=0;i<30;i++){const a=PI+(i/29-.5)*4.0,row=i%3;const y=.20-.075*row,rr=.112+.008*row;const b=hp(Math.sin(a)*rr,y,Math.cos(a)*rr*1.12+.005);const L=.10+.07*r()+.03*row;const e=hp(Math.sin(a)*(rr+L*.9),y+.015-.085*row-.02*r(),Math.cos(a)*(rr*1.1+L));H.push(grade(spike(b,e,.026,V(.02,-.035,0),.45,7),P.hair[0],P.hair[2],1.3));}c.fix(merge(H),vc(st),'head',.0016);}
 // 毛領
 {const n=c.at('neck'),F=[];const lay=[[.105,.115,.10,.018],[.165,.15,.045,-.035],[.215,.165,.0,-.095]];lay.forEach(([rx,L,y,dy],k)=>{const m=few([30,44,56][k]);for(let i=0;i<m;i++){const a=(i+r()*.6)/m*2*PI;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<[.55,.42,.36][k])continue;const b=V(n.x+Math.sin(a)*rx,n.y-.03+y-.02*Math.cos(a),n.z+Math.cos(a)*rx*.62-.005);const l=L*(.8+.5*r());const e=b.clone().add(V(Math.sin(a)*l*1.05,dy+(r()-.5)*.05,Math.cos(a)*l*.8));F.push(grade(spike(b,e,fat(.021),V(.015,-.05,-.01),.6,6),P.fur[0],P.fur[1],1.1));}});c.fix(merge(F),vc(st),'upperChest',.002);}
 collar(c,st,out,lin(st,P.lining),{h:.12,r:.092});
 // 護臂與爪
 for(const s of['left','right']){const a=c.at(s+'LowerArm'),b=c.at(s+'Hand'),d=b.clone().sub(a);tube(c,[a.clone().addScaledVector(d,.42),a.clone().addScaledVector(d,.7),a.clone().addScaledVector(d,.99)],s+'LowerArm',st.game?.085:.066,st.game?.056:.043,toon({color:'#1a1820',side:T.DoubleSide,rimK:st.rimK*1.6},st),{bul:.06});for(const t of[.47,.9])tube(c,[a.clone().addScaledVector(d,t),a.clone().addScaledVector(d,t+.035),a.clone().addScaledVector(d,t+.07)],s+'LowerArm',lerp(.068,.05,t)*(st.game?1.3:1),lerp(.068,.048,t)*(st.game?1.3:1),toon({color:P.trim,side:T.DoubleSide,emi:st.glowTrim?P.trim:'#000',emiK:1.2},st));
  const F=[];const dn=d.clone().normalize(),o1=V(0,1,0).cross(dn).normalize(),o2=dn.clone().cross(o1);const NF=few(14,.6);for(let i=0;i<NF;i++){const q=i/NF*2*PI,di=o1.clone().multiplyScalar(Math.cos(q)).addScaledVector(o2,Math.sin(q));const p0=a.clone().addScaledVector(d,.42).addScaledVector(di,.052);F.push(grade(spike(p0,p0.clone().addScaledVector(dn,-.10-.05*r()).addScaledVector(di,.055),.022,V(0,0,0),.5,6),P.fur[0],P.fur[1]));}c.fix(merge(F),vc(st),s+'LowerArm',.0016);
  for(const f of['Thumb','Index','Middle','Ring','Little']){const q=c.at(s+f+'Distal'),p=c.at(s+f+(f==='Thumb'?'Proximal':'Intermediate')),k=q.clone().sub(p).normalize();const pal=c.at(s+'MiddleProximal').sub(c.at(s+'Hand')).normalize();const bend=pal.clone().sub(k.clone().multiplyScalar(pal.dot(k))).multiplyScalar(-.02);const g=grade(spike(q.clone().addScaledVector(k,-.004),q.clone().addScaledVector(k,.082),.0125,bend,.8,7),'#17141c',st.bg===2||st.bg===1?P.fx:'#f6f0e0',.8);c.fix(g,vc(st,{emi:st.bg===1||st.bg===2?P.fx:'#000',emiK:.25}),s+f+'Distal',.0014);}}
 // 尾巴
 {const b=c.at('hips',0,-.02,-.09),cu=new T.CatmullRomCurve3([b,b.clone().add(V(-.12,-.10,-.16)),b.clone().add(V(-.36,-.12,-.20)),b.clone().add(V(-.56,.10,-.18)),b.clone().add(V(-.60,.38,-.16))]);const F=[];const NT=few(120,.45);for(let i=0;i<NT;i++){const t=.04+.9*i/NT,p=cu.getPointAt(t),d=cu.getTangentAt(t),q=i*2.4,o1=V(0,1,.3).cross(d).normalize(),o2=d.clone().cross(o1);const di=o1.multiplyScalar(Math.cos(q)).addScaledVector(o2,Math.sin(q));const w=.028+.072*Math.sin(Math.pow(t,.8)*PI);F.push(grade(spike(p.clone().addScaledVector(di,w*.35),p.clone().addScaledVector(di,w*1.25).addScaledVector(d,.15+.06*r()),fat(.034),V(0,0,0),.5,6),t>.72?P.fur[1]:P.hair[0],t>.6?'#ffffff':P.hair[1],1));}c.fix(merge(F),vc(st),'hips',.002);}
 const f=P.fx;const e=c.at('leftHand');pointsFx(c,c.at('hips'),f,46,[1.7,1.9,.9],3,.035);
 return c;}

export async function seer(st){const P=st.seer,c=await Char.load('HairSample_Female',st,1.06);c.style();c.root=new T.Group();
 // 移除原本的貓耳
 for(const o of c.meshes){const m=[].concat(o.material)[0].name;if(/HAIR_02/.test(m))o.visible=false;else if(/HAIR/.test(m)){const ix=o.geometry.index,p=o.geometry.attributes.position,b=new T.Box3(),q=V();for(let i=0;i<ix.count;i++)b.expandByPoint(q.fromBufferAttribute(p,ix.getX(i)));if(b.max.y>1.625&&Math.abs((b.min.x+b.max.x)/2)>.06&&b.min.y>1.5)o.visible=false;}}
 c.tint(/HAIR/,P.hair,.05,.26);c.tint(/EyeIris/,P.eye,.02,.5,{emi:P.eye[1],emiK:.4});c.tint(/FaceBrow/,[P.hair[0],P.hair[1]]);c.tint(/Tops/,P.dress,.45,1);c.tint(/Shoes/,['#1a1420','#4a3a50','#a08aa0'],.3,1);
 const R=c.rest,r=rnd(17);
 const sk=clothMat(st,{grad:P.skirt,trim:P.trim,tw:12,edges:[],motif:'moon',stars:70,seed:4,dark:'#000',light:P.fx});
 for(const g of c.coat({top:R.hips.y+.085,panels:[[0,2*PI]],nu:110,hem:()=>.035,gap:()=>0,flare:.36,off:.022,fold:.034,nf:13,wind:[-.13,.03,-.06]}))c.skin(g,[sk,lin(st,P.lining)],'skirt');
 const ck=clothMat(st,{grad:P.coat,trim:P.trim,tw:20,motif:'moon',seed:8,stars:26,dark:P.lining,light:'#fff'});
 for(const g of c.coat({top:R.neck.y-.055,panels:[[0,PI],[PI,2*PI]],nu:54,hem:(a)=>.12+.10*Math.cos(a)+.05*Math.sin(a*3),gap:t=>.62+.18*Math.min(1,t)+.42*Math.max(0,t-1),flare:.60,off:.034,fold:.05,nf:9,wind:[-.42,.16,-.20]}))c.skin(g,[ck,lin(st,P.lining)],'skirt');
 belts(c,st,R.hips.y+.095,P.trim,0);
 c.rot('hips',0,.16,-.03);c.rot('spine',-.02,-.05,.04);c.rot('chest',-.03,-.06,.02);c.rot('neck',.04,-.05,.02);c.rot('head',.03,-.08,.09);
 c.aim('rightUpperArm','rightLowerArm',[-.52,-.72,.46]);c.aim('rightLowerArm','rightHand',[-.30,.36,.88],-1.5);c.rot('rightHand',-.1,0,-.3);c.curl('right',[-.05,.22,.18,.1],1.3);
 c.aim('leftUpperArm','leftLowerArm',[.70,-.68,.15]);c.aim('leftLowerArm','leftHand',[.72,-.30,.50],.5);c.curl('left',[.0,.18,.12,.1],1.4);c.rot('leftHand',.2,0,.25);
 c.aim('leftUpperLeg','leftLowerLeg',[.05,-1,.05]);c.aim('rightUpperLeg','rightLowerLeg',[-.04,-1,.10]);
 c.expr({relaxed:.0,happy:.18});c.commit([-1,.25,-.4,.16]);
 // 高領披肩
 const n=c.at('neck');const cape=(rx,rz,y0,y1,mat,li,pts=0)=>c.fix(surf(80,12,(u,v)=>{const a=lerp(.30,2*PI-.30,u),t=v;const jag=pts?(.045*Math.abs(((u*pts)%1)-.5)*2-.02):0;const q=Math.pow(t,.7);return V(n.x+Math.sin(a)*lerp(.062,rx,q),n.y+lerp(y0,y1,Math.pow(t,1.5))+jag*t+.02*Math.cos(a)*t*-1,n.z-.008+Math.cos(a)*lerp(.066,rz,q)*(Math.cos(a)>0?1.08:1));}),[mat,li],'upperChest');
 const cp=clothMat(st,{grad:[P.coat[0],P.coat[1]],trim:P.trim,tw:26,te:0,motif:'moon',seed:12,dark:P.lining,light:'#fff'});cape(.265,.165,.0,-.19,cp,lin(st,P.lining),10);collar(c,st,cp,lin(st,P.lining),{h:.085,r:.07});
 {const g=new T.OctahedronGeometry(.026);g.scale(.8,1.3,.5);g.translate(n.x,n.y-.055,n.z+.085);c.fix(g,toon({color:P.fx,emi:P.fx,emiK:.8},st),'upperChest',.0015);}
 // 喇叭袖
 for(const s of['left','right']){const a=c.at(s+'LowerArm'),b=c.at(s+'Hand'),d=b.clone().sub(a);const dn=d.clone().normalize(),o1=V(0,-1,0).addScaledVector(dn,dn.y).normalize(),o2=dn.clone().cross(o1);const m=clothMat(st,{grad:[P.coat[2],P.coat[0]],trim:P.trim,tw:18,edges:[],motif:'moon',seed:3,dark:P.lining,light:'#fff'});c.fix(surf(40,12,(u,v)=>{const an=u*2*PI,k=Math.cos(an),t=v;const rr=lerp(.048,.075,t)+.0*t,drop=(k>0?k:0)*.15*t*t;return a.clone().addScaledVector(d,.12+.80*t).addScaledVector(o1,k*rr+drop).addScaledVector(o2,Math.sin(an)*rr*(1+.25*t));}),[m,lin(st,P.lining)],s+'LowerArm');}
 // 頭後光環（月相）與髮飾
 {const h=c.at('head',0,.115,-.10),gold=toon({color:P.trim,emi:P.trim,emiK:st.glowTrim?1.4:.35},st);const G=[new T.TorusGeometry(.255,.0055,8,90),new T.TorusGeometry(.228,.0025,6,90)];for(let i=0;i<9;i++){const a=(i-4)*.36,p=V(Math.sin(a)*.255,Math.cos(a)*.255,0);const big=i===4?1.7:1;const s=new T.Shape();s.absarc(0,0,.026*big,-PI/2+.5,PI*1.5-.5,false);s.absarc(0,.012*big,.021*big,PI*1.5-.35,-PI/2+.35,true);const g=(i%2===0||i===4)?new T.ExtrudeGeometry(s,{depth:.006,bevelEnabled:false,curveSegments:20}):new T.OctahedronGeometry(.013);if(i%2)g.scale(1,2,1);g.rotateZ(-a);g.translate(p.x,p.y,0);G.push(g.index?g.toNonIndexed():g);}for(let i=0;i<24;i++){const a=i/24*2*PI;const g=new T.ConeGeometry(.0035,.045,5);g.translate(0,.29,0);g.rotateZ(a);G.push(g);}const g=merge(G.map(x=>x.index?x.toNonIndexed():x));g.rotateX(-.12);g.translate(h.x,h.y,h.z);c.fix(g,gold,'head',.0012);}
 {const h=c.at('head');const s=new T.Shape();s.absarc(0,0,.024,-.4,PI+.4,true);s.absarc(0,.010,.020,PI+.2,-.2,false);const g=new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false,curveSegments:24});g.translate(h.x,h.y+.165,h.z+.118);c.fix(g,toon({color:P.trim,emi:P.trim,emiK:.4},st),'head',.0012);}
 // 水晶球與魔法陣
 const hd=c.at('rightMiddleProximal');const op=hd.clone().add(V(-.005,.135,.03));c.orb=op;
 const ball=new T.Mesh(new T.SphereGeometry(.078,40,30),new T.ShaderMaterial({transparent:true,uniforms:{c:{value:K(P.fx)},d:{value:K(P.lining)}},vertexShader:`varying vec3 n,v,p;void main(){p=position;n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying vec3 n,v,p;uniform vec3 c,d;void main(){float f=1.-dot(normalize(n),normalize(v));float s=sin(p.x*60.+sin(p.y*50.)*2.+p.z*40.)*.5+.5;vec3 k=mix(d*.9,c,pow(f,1.6)+.25*s);k+=c*pow(f,4.)*2.;vec2 h=normalize(n).xy-vec2(-.38,.42);k+=vec3(1.6)*step(length(h*vec2(1.,1.3)),.17);k+=vec3(1.1)*step(length(normalize(n).xy-vec2(.35,-.45)),.07);gl_FragColor=vec4(k,.94);}`}));ball.position.copy(op);c.root.attach(ball);
 const ct=circleTex();for(const[s,y,k,tx]of[[.44,-.065,1.0,.18],[.27,.0,1.2,.5]]){const m=new T.Mesh(new T.PlaneGeometry(s,s),add(P.fx,k,ct));m.position.copy(op).add(V(0,y,0));m.rotation.set(-PI/2+tx,0,.3);c.root.attach(m);}
 c.big=()=>{const m=new T.Mesh(new T.PlaneGeometry(2.1,2.1),add(P.fx,.38,ct));m.position.set(0,1.2,-.7);c.root.attach(m);};
 {const m=new T.Mesh(new T.PlaneGeometry(1.7,1.7),add(P.fx,.8,ct));m.rotation.x=-PI/2;m.position.set(0,.015,0);c.root.attach(m);}
 pointsFx(c,op,P.fx,26,[.5,.6,.4],8,.03);pointsFx(c,c.at('hips'),P.fx,34,[1.6,2,.8],5,.03);
 const pl=new T.PointLight(K(P.fx),.12,1.2,1.6);pl.position.copy(op).add(V(0,.02,.12));c.root.attach(pl);
 return c;}

export async function hunter(st){const P=st.hunter,c=await Char.load('Sakurada_Fumiriya',st,1.0);c.style();c.root=new T.Group();
 c.tint(/HAIR/,P.hair,.25,.9);c.tint(/EyeIris/,P.eye,.02,.5,{emi:P.eye[1],emiK:.3});c.tint(/FaceBrow/,[P.hair[0],P.hair[0]]);c.tint(/Tops/,P.top,.08,.95);c.tint(/AccessoryNeck/,[P.scarf[1],P.scarf[0]],.1,.8);c.tint(/Bottoms/,['#0a0a10','#22222e','#50505e'],0,.3);c.tint(/Shoes/,['#0a0806','#2a1c16','#6a4a38'],0,.4);
 const R=c.rest,r=rnd(23);
 const m=clothMat(st,{grad:P.coat,trim:P.trim,tw:15,motif:'dia',seed:15,dark:'#000',light:P.trim});
 for(const g of c.coat({top:R.neck.y-.02,panels:[[0,PI-.015],[PI+.015,2*PI]],nu:46,hem:(a)=>R.leftLowerLeg.y-.22-.10*Math.cos(a)*-1-.03*Math.sin(a*2),gap:t=>.44+.10*Math.min(1,t)+.30*Math.max(0,t-1),flare:.34,off:.022,fold:.018,nf:8,wind:[.30,.12,-.12]}))c.skin(g,[m,lin(st,P.lining)],'skirt');
 belts(c,st,R.hips.y+.075,P.trim,-.014);
 c.rot('hips',0,.24,.02);c.rot('spine',.02,-.10,.0);c.rot('chest',.02,-.12,.0);c.rot('neck',.05,-.02,-.02);c.rot('head',.05,.02,-.05);
 c.aim('rightUpperArm','rightLowerArm',[-.50,-.80,.30]);c.aim('rightLowerArm','rightHand',[-.16,.86,.50],-.4);c.curl('right',[.9,1.2,.8,.7],0);
 c.aim('leftUpperArm','leftLowerArm',[.62,-.76,.06]);c.aim('leftLowerArm','leftHand',[-.42,-.62,.52],.3);c.curl('left',[.5,.9,.6,.4],.3);
 c.aim('leftUpperLeg','leftLowerLeg',[.18,-.97,.12]);c.aim('leftLowerLeg','leftFoot',[.06,-1,-.06]);c.aim('rightUpperLeg','rightLowerLeg',[-.14,-.98,.02]);c.aim('rightLowerLeg','rightFoot',[-.08,-1,-.08]);
 c.expr({angry:.35,happy:.22});c.commit([1,.1,-.3,.08]);
 const n=c.at('neck');
 // 袖子（原模型是短袖）與護腕
 for(const s of['left','right']){const a=c.at(s+'UpperArm'),e=c.at(s+'LowerArm'),b=c.at(s+'Hand');const sl=clothMat(st,{grad:[P.coat[0],P.coat[1]],seed:6,dark:'#000',light:P.trim});
  tube(c,[a.clone().lerp(e,-.16),a.clone().lerp(e,.5),a.clone().lerp(e,1.04)],s+'UpperArm',.086,.064,[sl,lin(st,P.lining)],{bul:.06,cap:1});tube(c,[e.clone().lerp(b,-.10),e.clone().lerp(b,.3),e.clone().lerp(b,.62)],s+'LowerArm',.066,.056,[sl,lin(st,P.lining)],{bul:.1});
  tube(c,[e.clone().lerp(b,.45),e.clone().lerp(b,.7),e.clone().lerp(b,1.0)],s+'LowerArm',.062,.040,toon({color:'#5a3826',side:T.DoubleSide,rimK:st.rimK*.3},st));for(const t of[.5,.68,.9])tube(c,[e.clone().lerp(b,t),e.clone().lerp(b,t+.02),e.clone().lerp(b,t+.04)],s+'LowerArm',lerp(.069,.043,(t-.45)/.55),lerp(.068,.042,(t-.45)/.55),toon({color:P.trim,side:T.DoubleSide,emi:st.glowTrim?P.trim:'#000'},st),{lw:.0012});}
 for(const s of['left','right']){const a=c.at(s+'LowerLeg'),b=c.at(s+'Foot');tube(c,[a.clone().lerp(b,.10).add(V(0,0,-.01)),a.clone().lerp(b,.5).add(V(0,0,-.014)),a.clone().lerp(b,.96)],s+'LowerLeg',.070,.052,toon({color:'#4a2c1e',side:T.DoubleSide,rimK:st.rimK*.25},st),{bul:.10});for(const t of[.12,.5,.85])tube(c,[a.clone().lerp(b,t).add(V(0,0,-.012)),a.clone().lerp(b,t+.02).add(V(0,0,-.012)),a.clone().lerp(b,t+.045).add(V(0,0,-.012))],s+'LowerLeg',.079-.020*t+.004*Math.sin(t*3),.079-.021*t,toon({color:P.trim,side:T.DoubleSide,emi:st.glowTrim?P.trim:'#000'},st),{lw:.0012});}
 // 單肩披風
 {const cm=clothMat(st,{grad:[P.coat[0],P.coat[2]],trim:P.trim,tw:16,motif:'dia',seed:11,dark:'#000',light:P.trim});c.fix(surf(70,16,(u,v)=>{const a=lerp(.42,PI*1.32,u),q=Math.pow(v,.65);const L=.30+.16*Math.sin(cl(u)*PI)+.02*Math.sin(u*40)*v;return V(n.x+Math.sin(a)*lerp(.07,.25,q)+.10*v*v,n.y+.005-L*Math.pow(v,1.5),n.z-.01+Math.cos(a)*lerp(.075,.165,q)-.06*v*v*(u>.5?1:0));}),[cm,lin(st,P.lining)],'upperChest');collar(c,st,m,lin(st,P.lining),{h:.115,r:.084});}
 // 圍巾
 {const s=toon({color:P.scarf[0],side:T.DoubleSide,shade:P.scarf[1]},st);const g=new T.TorusGeometry(.078,.034,12,40);g.rotateX(PI/2-.18);g.scale(1.12,1,1.05);g.translate(n.x,n.y+.022,n.z+.012);c.fix(g,s,'neck');for(const[k,L,w]of[[0,.60,.045],[1,.46,.036]]){c.fix(surf(6,40,(u,v)=>{const x=.05+L*v,y=.02+(k?-.30*v-.05*Math.sin(v*6):.10*v+.07*Math.sin(v*5.2)),wv=lerp(w*.55,w*1.35,v)*(v>.9?1-(v-.9)*3*Math.abs(u-.5)*2:1);return V(n.x+x+(v>.9?(Math.abs(u-.5)*2)*.03:0),n.y+y+(u-.5)*2*wv,n.z-.09-.08*v+.035*Math.sin(v*8+u*1.2+k*2));}),s,'neck');}}
 // 獵人帽
 {const hq=new T.Quaternion();c.raw.head.getWorldQuaternion(hq);const q=hq.multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),PI)).multiply(new T.Quaternion().setFromEuler(new T.Euler(.06,0,-.10)));const h=c.at('head');const hp=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(h);const hm=toon({color:P.coat[1],side:T.DoubleSide},st);
  c.fix(surf(64,10,(u,v)=>{const a=u*2*PI,rr=lerp(.118,.262,v);const y=.178+.055*v*v*Math.abs(Math.sin(a))**1.5-.045*v*v*Math.max(0,Math.cos(a))-.015*v;return hp(Math.sin(a)*rr*1.0,y,Math.cos(a)*rr*1.08+.0);}),hm,'head');
  c.fix(surf(48,12,(u,v)=>{const a=u*2*PI;const t=v;const y=.172+.150*Math.min(1,t*1.35)-.03*Math.pow(Math.max(0,t-.74)/.26,1)*(1.4*Math.abs(Math.cos(a))+.2);const rr=t<.74?lerp(.126,.104,t/.74):lerp(.104,.0,(t-.74)/.26);return hp(Math.sin(a)*rr,y,Math.cos(a)*rr*1.14);}),hm,'head');
  c.fix(surf(48,2,(u,v)=>{const a=u*2*PI,rr=.129-.004*v;return hp(Math.sin(a)*rr,.182+.032*v,Math.cos(a)*rr*1.14);}),toon({color:P.scarf[0],side:T.DoubleSide},st),'head',.001);
  c.fix(grade(spike(hp(.118,.20,-.03),hp(.215,.40,-.17),.024,V(.03,.0,-.03),.25,8),P.scarf[1],P.trim,.8),vc(st),'head',.0015);}
 // 十字弓
 {const hd=c.at('rightMiddleProximal').lerp(c.at('rightHand'),.35);const G=new T.Group();const mk=(g,m,lw)=>{for(const x of[m,...(lw===0?[]:[(()=>{const q=new T.MeshBasicMaterial({color:K(st.line),side:T.BackSide});q.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.0022;');};return q;})()])]){const o=new T.Mesh(g,x);o.castShadow=true;G.add(o);}};
  const wd=toon({color:'#5a3424'},st),mt=toon({color:'#8a93a8',rimK:st.rimK*2},st),tr=toon({color:P.trim,emi:st.glowTrim?P.trim:'#000',emiK:1.2},st);
  const box=(w,h,d,x,y,z,m,rz=0)=>{const g=new T.BoxGeometry(w,h,d);g.rotateZ(rz);g.translate(x,y,z);mk(g,m);};box(.034,.62,.04,0,.16,0,wd);box(.046,.16,.055,0,-.20,.004,wd);box(.022,.52,.014,0,.22,.026,mt);box(.05,.035,.05,0,.42,0,tr);box(.05,.02,.05,0,.08,0,tr);
  const lp=[],cv=s=>new T.CatmullRomCurve3([V(0,.43,0),V(s*.12,.455,0),V(s*.23,.42,0),V(s*.32,.31,0),V(s*.345,.335,0)]);for(const s of[1,-1]){const t=new T.TubeGeometry(cv(s),30,.0135,8);mk(t,mt);const g=new T.ConeGeometry(.02,.07,6);g.translate(s*.345,.37,0);mk(g,tr);const sp=grade(spike(V(s*.15,.45,0),V(s*.24,.53,0),.018,V(0,0,0),.4,6),'#8a93a8','#ffffff');mk(sp,mt);}
  mk(new T.TubeGeometry(new T.CatmullRomCurve3([V(-.32,.31,.01),V(0,.12,.034),V(.32,.31,.01)],false,'catmullrom',0),40,.0022,5),glow(P.fx,1.2),0);const bolt=new T.CylinderGeometry(.006,.006,.44,8);bolt.translate(0,.36,.042);mk(bolt,glow(P.fx,1.5),0);const tip=new T.ConeGeometry(.020,.075,4);tip.translate(0,.61,.042);mk(tip,glow(P.fx,2.2),0);
  G.position.copy(hd);G.rotation.set(.12,.42,.36);c.root.attach(G);const s=new T.Sprite(new T.SpriteMaterial({color:K(P.fx),blending:T.AdditiveBlending,transparent:true,opacity:0}));c.root.attach(s);}
 pointsFx(c,c.at('hips'),P.fx,34,[1.6,2,.8],12,.028);
 return c;}
export function place(c,scene,x,z,ry,y=0){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;c.vrm.scene.removeFromParent();const base=c.vrm.scene;g.add(base,c.root);scene.add(g,c.rig);g.updateMatrixWorld(true);c.holder=g;}
export function lights(scene,st,o={}){scene.add(new T.AmbientLight(K(st.amb[0]),st.amb[1]));const k=new T.DirectionalLight(K(st.key[0]),st.key[1]);k.position.set(-1.6,2.4,3.2);scene.add(k);const b=new T.DirectionalLight(K(st.back[0]),st.back[1]*.4);b.position.set(2.5,2,-2.5);scene.add(b);return k;}
export {clothMat,lin,vc,glow,add,tube,belts,collar,pointsFx,circleTex,DIRS,T,V,K,maker,buildVillage,STYLES,rnd};
