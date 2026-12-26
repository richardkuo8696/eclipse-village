import * as THREE from 'three';
import {S,E,C,B,F,cut,mir,field,mesh} from './clay.js';
export function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};}
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const cache={};
export function buildVillage(M,shape={}){const R=rng(77),W=new THREE.Group(),lights=[];const wob=shape.crooked??.5;
 const put=(g,geo,slot,p,r=[0,0,0],s=1)=>{const m=new THREE.Mesh(geo,M(slot));if(p)m.position.set(...p);m.rotation.set(...r);typeof s==='number'?m.scale.setScalar(s):m.scale.set(...s);m.castShadow=m.receiveShadow=true;m.userData.slot=slot;g.add(m);return m;};
 const sdf=(key,prims,k,res)=>cache[key]??=mesh(field(prims,k),res);
 const inst=(g,geo,slot,list)=>{const m=new THREE.InstancedMesh(geo,M(slot),list.length),o=new THREE.Object3D(),c=new THREE.Color();list.forEach((q,i)=>{o.position.set(...q.p);if(q.q)o.quaternion.copy(q.q);else o.rotation.set(...(q.r??[0,0,0]));Array.isArray(q.s)?o.scale.set(...q.s):o.scale.setScalar(q.s??1);o.updateMatrix();m.setMatrixAt(i,o.matrix);const v=q.v??1;m.setColorAt(i,c.setRGB(v,v,v));});m.castShadow=m.receiveShadow=true;m.userData.slot=slot;g.add(m);return m;};
 const beam=(g,a,b,r=.075,slot='wood')=>{const A=V(...a),Bb=V(...b),d=Bb.clone().sub(A),l=d.length();const m=put(g,new THREE.CapsuleGeometry(r,l,6,12),slot,A.clone().add(Bb).multiplyScalar(.5).toArray());m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());m.scale.z=.8;return m;};
 const tile=sdf('tile',[F([-.2,-.05,-.24,.2,.05,.24],(x,y,z)=>{const a=B(0,0,-.05,.18,.04,.19,.035).d(x,y,z),e=Math.max(Math.hypot(x,z-.05)-.18,Math.abs(y)-.04)-.0;return Math.min(a,e)-.008;})],.03,26);
 const stone=[0,1,2].map(i=>sdf('stone'+i,[B(0,0,0,.2,.1,.17,.09),S(.05*i,.0,.03,.12)],.12,20));
 function house({w=1.5,d=1.3,h=1.7,H=1.6,roof='roofA',wall='wallA',win=1,dorm=false,seed=1}){const g=new THREE.Group(),r=rng(seed*991+7);const ov=.38,sagf=.16;
  const ry=(u,v)=>h-.12+H*Math.pow(1-Math.min(1,Math.abs(u)),1.22)+sagf*v*v*(1-Math.abs(u)*.5)+(Math.abs(u)>.9?(Math.abs(u)-.9)*.6:0);
  const wf=field([F([-w-.1,0,-d-.1,w+.1,h+H,d+.1],(x,y,z)=>{const bul=1+.07*Math.sin(Math.min(1,y/h)*2.4)-.05*(1-Math.min(1,y/h));const px=Math.abs(x)/bul-w+.22,pz=Math.abs(z)/bul-d+.22;const b=Math.hypot(Math.max(px,0),Math.max(pz,0))+Math.min(Math.max(px,pz),0)-.22;const rf=(y-(ry(x/(w+ov),z/(d+ov))-.1))*.62;return Math.max(b,rf,-y)*.9;})],.05);
  const wm=put(g,mesh(wf,58),wall);
  // 屋頂底板
  const nu=40,nv=16,p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv*2-1;p.push(u*(w+ov),ry(u,v)-.03,v*(d+ov));}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ix.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2);}const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));rg.setIndex(ix);rg.computeVertexNormals();put(g,rg,roof+'D');
  // 圓瓦
  const L=[];const rows=9;for(const sd of[1,-1])for(let i=0;i<rows;i++){const u0=1-(i+.35)/rows;const n=Math.round((d+ov)*2/.33);for(let j=0;j<=n;j++){const v=((j+(i%2?.5:0))/n)*2-1;if(v>1.04)continue;const u=u0*sd,e=.02;const a=V(u*(w+ov),ry(u,v),v*(d+ov)),b=V((u0+e)*sd*(w+ov),ry((u0+e)*sd,v),v*(d+ov));const dn=b.sub(a).normalize(),sz=V(0,2*sagf*v/(d+ov),1).normalize(),nn=sd>0?sz.clone().cross(dn):dn.clone().cross(sz);nn.normalize();const xx=V().crossVectors(nn,dn).normalize();const m=new THREE.Matrix4().makeBasis(xx,nn,dn);const q=new THREE.Quaternion().setFromRotationMatrix(m).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.13+(r()-.5)*.08,(r()-.5)*.12,0)));a.addScaledVector(nn,.045);L.push({p:a.toArray(),q,s:[1.03,1.25,1.12+.1*r()],v:.78+r()*.36});}}
  for(let j=0;j<=10;j++){const v=j/5-1;L.push({p:[0,ry(0,v)+.05,v*(d+ov)],r:[0,Math.PI/2,0],s:[1.05,2.3,.8],v:.8+r()*.3});}
  inst(g,tile,roof,L);
  // 木構
  const f=d+.045,W0=w-.12;for(const z of[f,-f]){for(const s of[1,-1]){beam(g,[s*W0*.97,.1,z],[s*W0*1.05,h-.08,z],.095);}
   beam(g,[-W0*1.05,h-.05,z],[W0*1.05,h-.05,z],.09);beam(g,[-W0*.48,h+H*.44,z],[W0*.48,h+H*.44,z],.065);
   beam(g,[-W0*.62,h,z],[-W0*.3,h+H*.42,z],.055);beam(g,[W0*.62,h,z],[W0*.3,h+H*.42,z],.055);}
  for(const s of[1,-1]){beam(g,[s*(w+.045),h*.52,-d+.2],[s*(w+.045),h*.52,d-.2],.07);beam(g,[s*(w+.045),.1,0],[s*(w+.045),h-.1,0],.07);}
  // 門
  const arch=(ww,hh,dep,bev)=>{const s=new THREE.Shape();s.moveTo(-ww,0);s.lineTo(-ww,hh-ww);s.absarc(0,hh-ww,ww,Math.PI,0,true);s.lineTo(ww,0);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:dep,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:4,curveSegments:18});};
  const dx=-w*.36;put(g,arch(.36,1.16,.05,.04),'door',[dx,.06,f-.02]);for(const o of[-.12,.12])put(g,new THREE.CapsuleGeometry(.012,.9,4,8),'woodD',[dx+o,.55,f+.075]);
  put(g,new THREE.SphereGeometry(.045,14,12),'gold',[dx+.22,.56,f+.1]);for(const y of[.3,.86]){const b=put(g,new THREE.CapsuleGeometry(.022,.36,4,8),'metal',[dx-.12,y,f+.08],[0,0,Math.PI/2]);}
  const st=[];for(let i=0;i<=8;i++){const a=Math.PI*i/8;st.push({p:[dx-Math.cos(a)*.47,.86+Math.sin(a)*.47,f+.02],r:[0,0,Math.PI/2-a+Math.PI/2],s:[.62,.95,.7],v:.85+r()*.3});}for(const s of[1,-1])for(let k=0;k<3;k++)st.push({p:[dx+s*.47,.14+k*.26,f+.02],r:[0,0,Math.PI/2],s:[.65,.95,.7],v:.85+r()*.3});inst(g,stone[0],'stone',st);
  put(g,sdf('step',[B(0,0,0,.55,.07,.26,.06)],.02,30),'stone',[dx,.05,f+.25]);
  // 窗
  const window=(x,y,s,par=g,z=f,ro=0)=>{const q=new THREE.Group();q.position.set(x,y,z);q.rotation.y=ro;q.scale.setScalar(s);par.add(q);put(q,arch(.24,.64,.01,.015),'glow',[0,-.3,0]).castShadow=false;
   for(const s2 of[1,-1])beam(q,[s2*.27,-.3,.04],[s2*.27,.09,.04],.042);const tor=put(q,new THREE.TorusGeometry(.27,.042,10,24,Math.PI),'wood',[0,.09,.04]);beam(q,[0,-.28,.05],[0,.33,.05],.022);beam(q,[-.24,.03,.05],[.24,.03,.05],.022);beam(q,[-.33,-.34,.08],[.33,-.34,.08],.055);
   const fl=[];for(let i=0;i<9;i++)fl.push({p:[-.28+i*.07,-.24+r()*.05,.12+r()*.05],s:.055+r()*.03});inst(q,new THREE.IcosahedronGeometry(1,2),'leaf',fl);inst(q,new THREE.IcosahedronGeometry(1,2),'flower',fl.filter((_,i)=>i%2===0).map(o=>({p:[o.p[0],o.p[1]+.06,o.p[2]+.03],s:.045})));};
  window(w*.45,h*.56,1.05);window(0,h+H*.2,.82);for(const s of[1,-1])window(s*(w+.03),h*.6,.9,g,.55,s*Math.PI/2);
  // 煙囪與煙
  const cx=w*.5,cz=-d*.35,cy=ry(cx/(w+ov),cz/(d+ov));put(g,sdf('chim',[B(0,0,0,.2,.55,.2,.09),B(0,.5,0,.27,.09,.27,.07)],.05,34),'stone',[cx,cy+.25,cz],[0,0,-.05*wob]);
  for(let i=0;i<4;i++)put(g,new THREE.IcosahedronGeometry(.13+.06*i,3),'smoke',[cx+.1*i+.12*Math.sin(i*2),cy+1.0+i*.36,cz],[0,0,0],[1,.85,1]).castShadow=false;
  // 常春藤與門燈
  const iv=[];for(let i=0;i<170;i++){const t=r(),sp=.12+.2*(1-t);iv.push({p:[w*.93-sp*r()+.07,.05+t*h*.98,f+r()*.09],r:[r(),r()*3,r()*3],s:[.06+.03*r(),.045,.022+.02*r()],v:.6+r()*.7});}inst(g,new THREE.IcosahedronGeometry(1,2),'leaf',iv);
  put(g,new THREE.SphereGeometry(.075,16,12),'lamp',[dx+.62,1.18,f+.18],[0,0,0],[1,1.25,1]).castShadow=false;beam(g,[dx+.62,1.36,f],[dx+.62,1.32,f+.18],.018,'metal');put(g,new THREE.ConeGeometry(.12,.1,16),'metal',[dx+.62,1.31,f+.18]);
  return g;}
 const place=(g,x,z,ry,s=1,lean=0)=>{g.position.set(x,0,z);g.rotation.set(0,ry,lean*wob);g.scale.multiplyScalar(s);const t=shape.tall??1;g.scale.y*=t;W.add(g);return g;};
 place(house({seed:1,roof:'roofA',wall:'wallA',h:1.75,H:1.85}),-6.3,-3.6,.62,1.15,.05);
 place(house({seed:2,roof:'roofB',wall:'wallB',w:1.35,h:2.3,H:1.8}),-2.7,-7.6,.18,1.12,-.05);
 place(house({seed:3,roof:'roofC',wall:'wallA',w:1.7,h:1.7,H:1.7}),6.2,-4.6,-.6,1.15,-.05);
 place(house({seed:4,roof:'roofA',wall:'wallB',w:1.3,h:2.1,H:1.9}),3.2,-9.2,-.2,1.1,.05);
 place(house({seed:5,roof:'roofB',wall:'wallA'}),-10.6,-8,.8,1.25,.04);place(house({seed:6,roof:'roofC',wall:'wallB'}),10.6,-9.2,-.8,1.3,-.04);
 // 鐘塔
 {const g=new THREE.Group();put(g,mesh(field([C([0,0,0],[0,5.2,0],1.0,.78),E(0,0,0,1.25,.5,1.25),E(0,5.3,0,.98,.16,.98)],.3),64),'wallB');
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;beam(g,[.7*Math.cos(a),5.3,.7*Math.sin(a)],[.66*Math.cos(a),6.6,.66*Math.sin(a)],.1);}
  put(g,mesh(field([F([-.5,5.5,-.5,.5,6.5,.5],(x,y,z)=>{const t=(y-5.7)/.7;return Math.max(Math.hypot(x,z)-(.42-.28*Math.sqrt(Math.max(0,Math.min(1,t)))),5.7-y,y-6.42)*.8;}),S(0,5.68,0,.09)],.05),44),'gold');
  const L=[];const r=rng(5);for(let i=0;i<9;i++){const t=i/9,rad=1.18*Math.pow(1-t,.85)+.05,n=Math.max(5,Math.round(rad*17));for(let j=0;j<n;j++){const a=(j+(i%2)/2)/n*6.283;const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(.95+.12*t,a,0,'YXZ'));L.push({p:[Math.sin(a)*rad,6.62+t*2.3,Math.cos(a)*rad],q,s:[1.05,1.3,1.15],v:.78+r()*.35});}}inst(g,tile,'roofC',L);put(g,new THREE.ConeGeometry(1.12,2.3,30),'roofCD',[0,7.75,0]);put(g,new THREE.SphereGeometry(.13,16,12),'gold',[0,9.0,0]);
  const cl=put(g,new THREE.CylinderGeometry(.5,.5,.1,32),'clock',[0,4.2,.82],[Math.PI/2-.04,0,0]);put(g,new THREE.TorusGeometry(.5,.07,12,36),'wood',[0,4.2,.88]);beam(g,[0,4.2,.93],[0,4.52,.93],.025,'metal');beam(g,[0,4.2,.93],[.2,4.12,.93],.025,'metal');
  place(g,.4,-12.5,0,1.15,.03);}
 // 地面、石板
 {const g=new THREE.PlaneGeometry(90,90,150,150);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);const far=Math.max(0,r-13);p.setY(i,-.06+.09*Math.sin(x*.7)*Math.cos(z*.6)*Math.min(1,Math.max(0,(r-4.5)/3))+Math.min(2.2,far*far*.02));}g.computeVertexNormals();put(W,g,'grass').castShadow=false;}
 {const L=[[],[],[]],r=rng(21);const pt=(x,z,s)=>L[Math.floor(r()*3)].push({p:[x,-.045+r()*.015,z],r:[0,r()*6.28,0],s:[s*(.95+r()*.3),.75,s*(.95+r()*.3)],v:.75+r()*.45});
  for(let k=1;k<14;k++){const rad=k*.37,n=Math.round(rad*6.283/.41);for(let i=0;i<n;i++){const a=(i+r()*.25)/n*6.283;if(k>10&&r()<(k-10)*.24)continue;pt(Math.cos(a)*rad*1.12,Math.sin(a)*rad,1);}}
  for(let i=0;i<120;i++){const t=r();pt((r()-.5)*1.7+Math.sin(t*5)*.4,4.6+t*7,1);if(i<60)pt(.7+(r()-.5)*1.4,-4.8-t*5.5,1);}
  L.forEach((l,i)=>inst(W,stone[i],'cobble',l));}
 const free=(x,z)=>Math.hypot(x/1.12,z)>5.1&&Math.abs(x-.3)>1.3;
 {const r=rng(9),bl=mesh(field([C([0,0,0],[.05,.32,.02],.045,.008),C([.06,0,.02],[.17,.24,.05],.04,.008),C([-.05,0,.02],[-.15,.22,.0],.04,.008)],.02),30),L=[],Fw=[];for(let i=0;i<1500;i++){const x=(r()-.5)*26,z=(r()-.5)*24-1;if(!free(x,z))continue;L.push({p:[x,-.05,z],r:[0,r()*6.28,0],s:.6+r()*.8,v:.7+r()*.6});if(r()<.16)Fw.push({p:[x+.1,.16+r()*.08,z],s:[.06,.045,.06]});}inst(W,bl,'blade',L);inst(W,new THREE.IcosahedronGeometry(1,2),'flower',Fw);}
 // 樹
 const puff=(x,z,s,sl='leafT')=>{const r=rng(Math.round(x*13+z*7+900)),P=[];for(let i=0;i<11;i++){const a=r()*6.28,q=.75*Math.sqrt(r());P.push(S(Math.cos(a)*q,2.2+r()*1.05,Math.sin(a)*q,.42+r()*.24));}const g=new THREE.Group();const tg=mesh(field(P,.12),46);put(g,tg,sl);{const L=[],a=tg.attributes.position,n=tg.attributes.normal;for(let i=0;i<520;i++){const k=Math.floor(r()*a.count),N=V(n.getX(k),n.getY(k),n.getZ(k));L.push({p:[a.getX(k)+N.x*.03,a.getY(k)+N.y*.03,a.getZ(k)+N.z*.03],q:new THREE.Quaternion().setFromUnitVectors(V(0,0,1),N.add(V((r()-.5),(r()-.5)-.3,(r()-.5))).normalize()),s:[.11+r()*.05,.085,.035],v:.72+r()*.55+.15*N.y});}inst(g,new THREE.IcosahedronGeometry(1,2),sl,L);}put(g,mesh(field([C([0,0,0],[.08,1.1,0],.22,.14),C([.08,1.1,0],[-.05,2.1,0],.14,.11),C([.06,1.2,0],[.6,1.95,.1],.09,.06),...[0,2,4].map(a=>C([0,.06,0],[Math.cos(a)*.42,.0,Math.sin(a)*.42],.12,.04))],.12),44),'bark');place(g,x,z,r()*6,s,.06*(r()-.5));};
 const pine=(x,z,s)=>{const g=new THREE.Group(),P=[];for(let i=0;i<4;i++)P.push(F([-1,.4+i*.62,-1,1,1.7+i*.62,1],((i)=>(X,Y,Q)=>{const y=(Y-(.6+i*.62))/1.0,rr=(.88-.19*i)*Math.pow(Math.max(0,1-y),.8)+.05*Math.sin(Math.atan2(Q,X)*8+i);return Math.max((Math.hypot(X,Q)-rr)*.6,.6+i*.62-Y);})(i)));put(g,mesh(field(P,.1),56),'pine');put(g,new THREE.CylinderGeometry(.13,.2,1,14),'bark',[0,.4,0]);place(g,x,z,x,s);};
 puff(-8.6,-.6,1.15);puff(8.7,-1.0,1.25,'leafT2');puff(-4.7,-10.5,1.3,'leafT2');puff(7.4,-9.5,1.3);
 for(const[x,z,s]of[[-13,-3,1.9],[-14.5,-9,2.2],[-8,-13,2],[-5,-15,2.2],[5.5,-14.5,2.3],[9,-14,2],[13.5,-4,2],[14.5,-10,2.3],[-11,1.5,1.6],[11.8,.6,1.7],[-1.8,-17,2.2],[17,-13,2.6],[-18,-13,2.6]])pine(x,z,s);
 // 遠山
 const r2=rng(4);for(let i=0;i<9;i++)put(W,new THREE.SphereGeometry(1,40,24),'hill',[-32+i*8+r2()*3,-1.5,-27-r2()*7],[0,0,0],[7+r2()*3,4+r2()*4.5,4]).castShadow=false;
 // 營火
 {const g=new THREE.Group();const st=[];for(let i=0;i<12;i++){const a=i/12*6.283;st.push({p:[Math.cos(a)*.66,.07,Math.sin(a)*.66],r:[0,-a+1.57,0],s:[.85,1.5,.95],v:.8+r2()*.4});}inst(g,stone[1],'stone',st);
  for(let i=0;i<6;i++){const a=i/6*6.283;beam(g,[Math.cos(a)*.46,.08,Math.sin(a)*.46],[Math.cos(a+.5)*.05,.55,Math.sin(a+.5)*.05],.085,'bark');}
  const flame=(s,x,z,sl)=>put(g,mesh(field([S(0,.32*s,0,.26*s),C([0,.4*s,0],[.07*s,.95*s,0],.2*s,.02),C([.1*s,.3*s,.05],[.24*s,.68*s,.05],.12*s,.012),C([-.12*s,.3*s,.02],[-.22*s,.6*s,0],.12*s,.012)],.12*s),44),sl,[x,.12,z]).castShadow=false;flame(1.25,0,0,'flameO');flame(.85,.02,.17,'flameM');flame(.5,.0,.3,'flameI');
  const sp=[];for(let i=0;i<26;i++)sp.push({p:[(r2()-.5)*1.3,1.1+r2()*2.2,(r2()-.5)*1],s:.012+r2()*.018});inst(g,new THREE.IcosahedronGeometry(1,1),'flameM',sp).castShadow=false;W.add(g);W.userData.fire=g;}
 // 水井
 {const g=new THREE.Group(),st=[];for(let k=0;k<4;k++)for(let i=0;i<13;i++){const a=(i+k%2/2)/13*6.283;st.push({p:[Math.cos(a)*.66,.1+k*.2,Math.sin(a)*.66],r:[0,-a+1.57,0],s:[.86,1.12,.8],v:.75+r2()*.45});}inst(g,stone[0],'stone',st);put(g,new THREE.CylinderGeometry(.55,.55,.05,24),'water',[0,.55,0]);
  for(const s of[1,-1])beam(g,[s*.66,.5,0],[s*.62,1.95,0],.07);beam(g,[-.62,1.5,0],[.62,1.5,0],.05);
  const L=[];for(const s of[1,-1])for(let i=0;i<4;i++)for(let j=0;j<6;j++)L.push({p:[-.86+j*.34+(i%2)*.12,2.38-i*.17,s*(.08+i*.2)],r:[s*.72,s<0?Math.PI:0,0],s:1.05,v:.8+r2()*.35});for(const q of L){q.q=new THREE.Quaternion().setFromEuler(new THREE.Euler(.72,q.p[2]<0?Math.PI:0,0,'YXZ'));}inst(g,tile,'roofB',L);
  put(g,mesh(field([C([0,1.02,0],[0,1.2,0],.13,.16),cut(C([0,1.12,0],[0,1.5,0],.1,.14))],.03),30),'wood');put(g,new THREE.CylinderGeometry(.012,.012,.4,6),'rope',[0,1.35,0]);place(g,4.4,-1.7,-.35,1);}
 // 路燈、旗串
 const lamp=(x,z,s=1)=>{const g=new THREE.Group();put(g,mesh(field([C([0,0,0],[.04,1.2,0],.1,.06),C([.04,1.2,0],[0,2.3,0],.06,.05),C([0,2.3,0],[.22,2.52,0],.045,.04),C([.22,2.52,0],[.42,2.42,0],.04,.03),E(0,0,0,.22,.12,.22)],.06),60),'metal');put(g,new THREE.SphereGeometry(.13,20,14),'lamp',[.42,2.18,0],[0,0,0],[1,1.3,1]).castShadow=false;put(g,new THREE.ConeGeometry(.19,.16,18),'metal',[.42,2.4,0]);place(g,x,z,x>0?Math.PI:0,s);lights.push(V(x+(x>0?-.42:.42)*s,2.18*s,z));};
 lamp(-4.7,.7);lamp(5.6,.9);lamp(-1.5,-5.6);
 // 木桶、南瓜、蘑菇、木箱、柵欄
 const barrel=mesh(field([F([-.36,0,-.36,.36,.82,.36],(x,y,z)=>Math.max(Math.hypot(x,z)-(.25+.09*Math.sin(Math.min(1,Math.max(0,y/.82))*3.14)),-y+.01,y-.81))],.02),40);
 const bar=(x,z,s=1)=>{put(W,barrel,'wood',[x,0,z],[0,x,0],s);for(const y of[.2,.62])put(W,new THREE.TorusGeometry(.322*s,.02*s,8,30),'metal',[x,y*s,z],[Math.PI/2,0,0]);};bar(-4.6,-2.1,1.1);bar(-3.9,-2.5,.95);bar(5.8,-2.2,1);
 const pk=mesh(field([F([-.36,0,-.36,.36,.5,.36],(x,y,z)=>{const a=Math.atan2(z,x),r=1-.09*Math.pow(Math.abs(Math.cos(a*4)),6);return E(0,.23,0,.33,.23,.33).d(x/r,y,z/r)*.85;})],.02),50),pks=mesh(field([C([0,.4,0],[.06,.57,.03],.045,.03)],.02),16);
 for(const[x,z,s]of[[-3.6,2.7,1.15],[-4.15,2.35,.8],[-3.95,3.05,.6],[4.2,2.5,1.05],[4.75,2.9,.7],[-5.1,-1.3,.9]]){put(W,pk,'pumpkin',[x,-.03,z],[0,x*3,0],s);put(W,pks,'leaf',[x,-.03,z],[0,x*3,0],s);}
 const mushS=mesh(field([C([0,0,0],[0,.22,0],.06,.045)],.02),16),mushC=mesh(field([E(0,.22,0,.17,.13,.17),cut(B(0,.1,0,.3,.1,.3,.02))],.03),30);for(const[x,z,s]of[[4.9,2.2,1],[5.15,2.45,.7],[-5.2,2.2,1.1],[-5.45,1.95,.7],[-2.9,3.6,.6]]){put(W,mushS,'mushS',[x,-.04,z],[0,0,0],s);put(W,mushC,'mushC',[x,-.04,z],[.08,x,0],s);}
 for(const[x0,z0,x1,z1,n]of[[-9.5,2.2,-6.2,1.0,7],[6.8,1.1,10.5,2.0,7],[-5.0,-5.2,-4.3,-5.9,2]]){for(let i=0;i<=n;i++){const t=i/n;const x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;beam(W,[x,0,z],[x+(r2()-.5)*.08,.72+r2()*.12,z],.07);}for(const y of[.3,.56])beam(W,[x0,y,z0],[x1,y+.03,z1],.045);}
 {const cr=(a,b,n)=>{const A=V(...a),Q=V(...b),pts=[];for(let i=0;i<=n;i++){const t=i/n,p=A.clone().lerp(Q,t);p.y-=Math.sin(t*Math.PI)*.75;pts.push(p);}put(W,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.014,6),'rope');inst(W,new THREE.SphereGeometry(.062,14,10),'lamp',pts.slice(1,-1).map(p=>({p:[p.x,p.y-.08,p.z],s:[1,1.25,1]}))).castShadow=false;};cr([-4.9,3.4,-2.6],[4.6,3.5,-3.2],15);}
 // 雲
 const r3=rng(31);for(let i=0;i<7;i++){const P=[];for(let j=0;j<7;j++)P.push(E((j-3)*.75+(r3()-.5)*.4,r3()*.35,(r3()-.5)*.5,.7+r3()*.35,.4+r3()*.35*(1-Math.abs(j-3)/4),.6));put(W,mesh(field(P,.3),48),'cloud',[[-26,-19,-12,-7,17,22,28][i],[9,12.5,8,14.5,12,8.5,13][i],-26-r3()*4],[0,0,0],1.1+r3()*.8).castShadow=false;}
 W.userData.lights=lights;return W;}
