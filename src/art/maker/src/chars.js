import * as THREE from 'three';
import {S,E,C,B,F,cut,mir,field,mesh,front} from './clay.js';
const Z=new THREE.Vector3(0,0,1);
function kit(M,shape){const root=new THREE.Group(),body=new THREE.Group(),head=new THREE.Group();root.add(body,head);
 const add=(g,slot,prims,k,res=64)=>{const f=field(prims,k),m=new THREE.Mesh(mesh(f,res),M(slot));m.castShadow=m.receiveShadow=true;m.userData.slot=slot;g.add(m);return f;};
 const ball=(g,slot,p,r,sc=[1,1,1],n)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),M(slot));m.position.copy(p);m.scale.set(...sc);if(n)m.quaternion.setFromUnitVectors(Z,n);m.userData.slot=slot;m.userData.small=true;g.add(m);return m;};
 const eye=(f,x,y,r,iris,lid)=>{const{p,n}=front(f,x,y);n.x*=.6;n.y*=.5;n.normalize();const at=(d,ox=0,oy=0)=>p.clone().addScaledVector(n,d).add(new THREE.Vector3(ox,oy,0));
  if(shape.eye==='bead'){ball(head,'pupil',at(r*.1),r*.78,[.85,1.1,.55],n);ball(head,'spark',at(r*.5,-r*.25,r*.38),r*.2);ball(head,'spark',at(r*.5,r*.25,-r*.3),r*.1);return;}
  if(shape.eye==='hollow'){ball(head,'pupil',at(0),r*1.25,[1,1.15,.3],n);ball(head,iris,at(r*.3),r*.6,[1,1,.35],n);ball(head,'pupil',at(r*.45),r*.22,[1,1,.5],n);return;}
  ball(head,'white',at(-r*.12),r*1.08,[.92,1.12,.5],n);ball(head,iris,at(r*.16),r*.74,[.95,1.1,.42],n);ball(head,'pupil',at(r*.29),r*.47,[.95,1.1,.42],n);
  ball(head,'spark',at(r*.52,-r*.24,r*.36),r*.19,[1,1,.5],n);ball(head,'spark',at(r*.47,r*.22,-r*.3),r*.1,[1,1,.5],n);};
 const line=(f,slot,pts,r,off=.004,res=40)=>{const q=pts.map(([x,y])=>{const a=front(f,x,y);return a.p.addScaledVector(a.n,off).toArray();});const pr=[];for(let i=0;i+1<q.length;i++)pr.push(C(q[i],q[i+1],r*(i===0?.6:1),r*(i+2===q.length?.6:1)));return add(head,slot,pr,.01,res);};
 const done=(neck)=>{const st=shape.stretch??1,w=shape.wide??1,hs=shape.head??1;body.scale.set(w,st,w);head.position.y=neck*st-neck*hs;head.scale.setScalar(hs);return root;};
 return{root,body,head,add,ball,eye,line,done};}

export function villager(M,shape={}){const K=kit(M,shape),{body,head,add,ball,eye,line}=K;
 add(body,'boot',mir(E(.17,.1,.07,.14,.11,.21)).concat(mir(C([.16,.12,0],[.16,.27,0],.125,.135))),.05,56);
 add(body,'pants',mir(C([.155,.28,0],[.14,.52,0],.13,.17)).concat([E(0,.55,0,.29,.17,.24)]),.08,48);
 add(body,'shirt',[C([0,.66,0],[0,.98,0],.29,.2),...[1,-1].map(s=>C([s*.2,.98,0],[s*.39,.78,s>0?.08:.02],.115,.115)),C([.39,.78,.08],[.42,.72,.3],.115,.13),C([-.39,.78,.02],[-.47,.6,.1],.115,.13)],.07,72);
 add(body,'vest',[C([0,.62,0],[0,.97,-.01],.325,.225),cut(B(0,.8,.32,.085,.5,.24,.05)),cut(S(0,.23,0,.26)),...mir(cut(S(.36,.93,.03,.13)))],.05,76);
 add(body,'leather',[F([-.36,.5,-.36,.36,.66,.36],(x,y,z)=>Math.hypot(Math.hypot(x,z)-.318,Math.max(Math.abs(y-.575)-.03,0))-.024)],.02,70);
 ball(body,'gold',new THREE.Vector3(0,.575,.335),.05,[1.2,1,.5]);
 for(const y of[.7,.8,.9])ball(body,'gold',new THREE.Vector3(.125,y,.315-(y-.7)*.22),.021);
 add(body,'skin',[S(.425,.7,.41,.085),C([.42,.72,.43],[.36,.72,.47],.035),S(-.5,.52,.13,.085),C([-.48,.5,.17],[-.45,.46,.2],.032)],.04,44);
 add(body,'scarf',[F([-.3,.94,-.3,.3,1.14,.3],(x,y,z)=>Math.hypot(Math.hypot(x,z*1.05)-.185,(y-1.04-.02*Math.sin(x*14))*1)-.078),C([.12,1,.2],[.17,.78,.31],.055,.075)],.05,64);
 const f=add(head,'skin',[E(0,1.44,0,.4,.375,.36),...mir(E(.2,1.33,.14,.17,.15,.18)),...mir(E(.4,1.42,-.01,.075,.1,.05)),E(0,1.38,.36,.052,.045,.05)],.07,84);
 for(const s of[1,-1])eye(f,s*.15,1.45,.088,'irisBrown');
 line(f,'hair',[[.08,1.605],[.16,1.632],[.235,1.6]],.022,.012);line(f,'hair',[[-.08,1.62],[-.16,1.64],[-.235,1.595]],.022,.012);
 line(f,'mouth',[[-.055,1.272],[0,1.258],[.055,1.275]],.012,.001);
 for(const s of[1,-1]){const q=front(f,s*.25,1.335);ball(head,'blush',q.p.addScaledVector(q.n,-.006),.062,[1,.7,.2],q.n);}
 add(head,'hair',[E(0,1.53,-.05,.435,.36,.4),...[[-.3,1.62,.24],[-.16,1.7,.34],[.02,1.68,.37],[.19,1.7,.33],[.32,1.6,.22]].map(([x,y,z],i)=>C([x*.8,y+.1,z*.7],[x*1.02,y-.02,z*1.03],.1,.045)),...mir(C([.38,1.55,.03],[.4,1.4,.09],.07,.03)),cut(E(0,1.33,.33,.36,.34,.32)),cut(B(0,1.0,0,.6,.26,.6,.05)),cut(B(0,2.12,0,.7,.33,.7,.05))],.05,88);
 add(head,'cap',[E(-.03,1.83,-.05,.42,.17,.4),E(-.17,1.88,-.03,.29,.15,.3),E(0,1.755,.0,.41,.07,.4),E(.02,1.76,.33,.27,.04,.18),S(-.08,2.02,-.05,.04)],.07,72);
 // 提燈
 const L=new THREE.Vector3(.42,.4,.46);add(body,'metal',[C([.42,.7,.45],[.42,.6,.46],.012),E(.42,.565,.46,.1,.035,.1),E(.42,.265,.46,.115,.035,.115),S(.42,.605,.46,.03),...[0,1,2,3].map(i=>{const a=i*1.571+.785;return C([.42+.095*Math.cos(a),.27,.46+.095*Math.sin(a)],[.42+.085*Math.cos(a),.56,.46+.085*Math.sin(a)],.013)})],.015,72);
 ball(body,'lamp',L.clone().setY(.41),.068,[1,1.5,1]);K.root.userData.light=L;return K.done(1.08);}

export function seer(M,shape={}){const K=kit(M,shape),{body,head,add,ball,eye,line}=K;
 const fold=(x,z,y)=>.028*Math.sin(Math.atan2(z,x)*9+y*2)*Math.max(0,1-y/1.0);
 add(body,'cloak',[F([-.62,0,-.62,.62,1.15,.62],(x,y,z)=>{const t=Math.min(1,Math.max(0,y/1.08));const r=.52-.34*Math.pow(t,.72)+.05*Math.pow(1-t,6)+fold(x,z,y);const d=(Math.hypot(x,z)-r)*.8;return Math.max(d,-y+.02,y-1.1);}),...mir(C([.2,.95,.02],[.36,.72,.24],.12,.15))],.08,110);
 add(body,'dress',[F([-.3,0,-.1,.3,1.06,.62],(x,y,z)=>{const t=Math.min(1,Math.max(0,y/1.08));const r=.5-.33*Math.pow(t,.72);return Math.max((Math.hypot(x,z)-r-.03)*.8,Math.abs(x)-.06-.13*(1-t),-z,-y+.015,y-1.03);})],.02,90);
 add(body,'gold',[...mir(F([0,0,0,.33,1.04,.64],(x,y,z)=>{const t=Math.min(1,Math.max(0,y/1.08));const r=.5-.33*Math.pow(t,.72)+.03,xx=.06+.13*(1-t);const zz=Math.sqrt(Math.max(0,r*r-xx*xx));return Math.max(Math.hypot(x-xx,z-zz)*.8-.02,y-1.02,-y+.02);}))],.01,110);
 add(body,'cuff',mir(F([.2,.55,.18,.55,.87,.5],(x,y,z)=>{const ax=x-.375,ay=y-.7,az=z-.27;const n=[-.12,-.35,.93],h=ax*n[0]+ay*n[1]+az*n[2];const r=Math.sqrt(Math.max(0,ax*ax+ay*ay+az*az-h*h));return Math.hypot(r-.13,h)-.035;})),.02,72);
 add(body,'skin',mir(E(.24,.635,.47,.07,.055,.1)).concat(mir(C([.23,.66,.52],[.17,.7,.6],.026,.022)),mir(C([.22,.62,.53],[.14,.62,.6],.026,.022)),mir(C([.3,.68,.36],[.25,.65,.45],.06,.06))),.03,60);
 const orb=new THREE.Vector3(0,.76,.56);ball(body,'orb',orb,.168);ball(body,'orbCore',orb,.075);K.root.userData.light=orb;
 const f=add(head,'skin',[E(0,1.42,0,.355,.35,.33),...mir(E(.17,1.32,.13,.15,.13,.16)),E(0,1.365,.335,.04,.035,.04),E(0,1.19,.12,.13,.08,.12)],.07,80);
 for(const s of[1,-1]){eye(f,s*.135,1.425,.082,'irisViolet');line(f,'lash',[[s*.075,1.512],[s*.14,1.527],[s*.205,1.507],[s*.245,1.475]],.012,.03);line(f,'hairDark',[[s*.07,1.622],[s*.14,1.615],[s*.205,1.578]],.013,.01);}
 line(f,'lip',[[-.042,1.262],[0,1.25],[.042,1.262]],.017,.001);
 for(const s of[1,-1]){const q=front(f,s*.21,1.32);ball(head,'blush',q.p.addScaledVector(q.n,-.006),.055,[1,.7,.2],q.n);}
 add(head,'hairDark',[E(0,1.52,-.02,.385,.33,.36),...mir(C([.06,1.76,.22],[.3,1.5,.24],.1,.075)),...mir(C([.3,1.5,.24],[.31,1.2,.22],.075,.06)),...mir(C([.31,1.2,.22],[.25,.98,.28],.062,.03)),cut(E(0,1.36,.33,.24,.28,.32))],.05,92);
 add(head,'cloak',[E(0,1.48,-.06,.5,.5,.46),C([0,1.86,-.12],[.02,2.13,-.3],.2,.07),C([.02,2.13,-.3],[.12,2.14,-.46],.07,.035),E(0,1.1,-.02,.36,.12,.32),cut(E(0,1.42,.32,.365,.42,.46)),cut(S(0,1.4,.02,.36))],.1,110);
 add(head,'gold',[F([-.45,.95,-.2,.45,1.95,.55],(()=>{const a=field([E(0,1.48,-.06,.5,.5,.46),C([0,1.86,-.12],[.02,2.13,-.3],.2,.07)],.1),b=E(0,1.42,.32,.365,.42,.46).d;return(x,y,z)=>Math.max(Math.hypot(a(x,y,z),b(x,y,z))-.024,-y+1.16);})())],.01,110);
 // 額飾新月與胸針
 const q=front(f,0,1.62);const moon=new THREE.Vector3(0,1.655,.375);add(head,'gold',[F([-.09,1.56,.33,.09,1.75,.42],(x,y,z)=>Math.max(Math.hypot(x,y-1.655)-.075,-(Math.hypot(x,y-1.69)-.062),Math.abs(z-moon.z)-.014)-.008)],.01,50);
 ball(body,'gem',new THREE.Vector3(0,1.035,.215),.052,[1,1.15,.7]);
 for(const[x,y,s]of[[.3,.35,.03],[-.34,.28,.026],[.39,.18,.022],[-.25,.5,.02],[-.42,.12,.03],[.27,.55,.018]]){const z=Math.sqrt(Math.max(.01,Math.pow(.52-.34*Math.pow(y/1.08,.72)+.03,2)-x*x));ball(body,'gold',new THREE.Vector3(x,y,z),s,[1,1,.5]);}
 return K.done(1.08);}

export function wolf(M,shape={}){const K=kit(M,shape),{body,head,add,ball,eye,line}=K;
 const tuft=(a,b,r)=>C(a,b,r,.008);
 add(body,'fur',[C([0,.72,0],[0,1.22,.04],.34,.42),...mir(E(.3,1.4,.02,.23,.21,.22)),
  ...mir(C([.42,1.36,.03],[.62,.98,.08],.17,.14)),...mir(C([.62,.98,.08],[.66,.68,.26],.14,.17)),...mir(E(.67,.58,.32,.17,.15,.17)),
  ...mir(C([.21,.62,0],[.27,.38,.09],.2,.145)),...mir(C([.27,.38,.09],[.26,.15,-.02],.125,.11)),...mir(E(.27,.1,.1,.17,.11,.25)),
  ...mir(tuft([.62,1,0],[.72,.88,-.16],.09)),...mir(tuft([.5,1.42,-.02],[.68,1.5,-.12],.1)),...mir(tuft([.68,.78,.18],[.84,.72,.08],.08)),
  C([0,.62,-.3],[.24,.6,-.66],.1,.16),C([.24,.6,-.66],[.5,.92,-.8],.17,.14),tuft([.5,.92,-.8],[.56,1.2,-.72],.14)],.1,118);
 add(body,'furLight',[E(0,1.0,.24,.27,.36,.24),C([0,1.0,.27],[0,1.32,.27],.21,.21),...[-.16,0,.16].map(x=>tuft([x,1.0,.4],[x*1.2,.76-.06*(x===0),.45],.08)),...[-.2,-.07,.07,.2].map(x=>tuft([x,1.26,.36],[x*1.25,1.08,.485],.075)),E(0,1.36,.3,.25,.12,.18)],.05,84);
 add(body,'coat',[C([0,.74,-.01],[0,1.24,.02],.385,.46),...mir(E(.32,1.4,.01,.26,.235,.25)),cut(E(0,.95,.48,.27,.75,.42)),cut(S(0,.3,0,.38)),cut(E(0,1.62,.1,.3,.24,.36)),...mir(cut(C([.55,1.25,.03],[.9,.9,.08],.17))),...[-.36,-.2,.2,.36].map((x,i)=>cut(C([x,.4,.3*(i%2?1:-1)],[x*1.05,.72,.3*(i%2?1:-1)],.09,.02)))],.07,110);
 add(body,'claw',[1,-1].flatMap(s=>[-.09,0,.09].map(o=>C([s*.67+o,.52,.44],[s*.665+o*1.15,.41,.53],.04,.008))).concat([1,-1].flatMap(s=>[-.085,0,.085].map(o=>C([s*.27+o,.09,.32],[s*.27+o*1.1,.035,.4],.038,.01)))),.01,130);
 const f=add(head,'fur',[E(0,1.8,.12,.37,.33,.33),C([0,1.72,.36],[0,1.69,.62],.18,.115),...mir(E(.115,1.67,.54,.09,.08,.1)),
  ...mir(C([.22,1.98,.06],[.33,2.32,.0],.15,.035)),...mir(E(.15,1.93,.32,.13,.075,.1)),
  ...mir(tuft([.28,1.76,.1],[.55,1.68,.02],.13)),...mir(tuft([.27,1.65,.12],[.47,1.5,.08],.12)),...mir(tuft([.28,1.86,.08],[.54,1.88,-.04],.1)),
  tuft([0,2.05,.14],[-.06,2.27,.22],.09),tuft([.08,2.05,.1],[.12,2.22,.12],.08),tuft([-.1,2.05,.08],[-.18,2.2,.1],.08),C([0,1.45,-.02],[0,1.7,.02],.28,.3)],.07,120);
 add(head,'furLight',[E(0,1.6,.5,.135,.07,.17),...mir(E(.1,1.645,.57,.085,.062,.09)),C([0,1.57,.42],[0,1.5,.36],.1,.06)],.05,60);
 add(head,'earIn',mir(C([.235,2.04,.155],[.31,2.24,.06],.075,.02)),.02,60);
 ball(head,'nose',new THREE.Vector3(0,1.765,.715),.075,[1.25,.85,.8]);
 for(const s of[1,-1])eye(f,s*.155,1.845,.082,'irisAmber');
 for(const s of[1,-1])line(f,'furDark',[[s*.05,1.885],[s*.14,1.945],[s*.25,1.985]],.028,.035);
 add(head,'mouth',[...mir(C([0,1.625,.688],[.09,1.592,.655],.012)),...mir(C([.09,1.592,.655],[.18,1.635,.52],.012))],.01,56);
 add(head,'tooth',mir(C([.098,1.605,.655],[.1,1.525,.665],.026,.004)),.004,50);
 add(body,'rope',[C([-.36,1.22,.32],[.02,.98,.51],.016),C([.02,.98,.51],[.34,1.25,.32],.016)],.02,60);
 ball(body,'tooth',new THREE.Vector3(.02,.95,.52),.045,[.7,1.5,.7]);
 return K.done(1.5);}
