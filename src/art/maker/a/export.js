// 把角色壓成遊戲用模型：看不見的面移除、減面、貼圖合成一張、骨架統一（節點名稱＝VRM humanoid，靜止姿勢無旋轉、面向 +Z）
import * as T from 'three';import{MeshoptSimplifier as S}from'/node_modules/meshoptimizer/meshopt_simplifier.js';import{GRADS,gradRow,V}from'./build.js';
const KEEP=['hips','spine','chest','upperChest','neck','head',...['left','right'].flatMap(s=>['Shoulder','UpperArm','LowerArm','Hand','UpperLeg','LowerLeg','Foot','Toes'].map(x=>s+x))];
const PAR=n=>{const s=n.startsWith('left')?'left':n.startsWith('right')?'right':'';const b=n.slice(s.length);return{hips:null,spine:'hips',chest:'spine',upperChest:'chest',neck:'upperChest',head:'neck'}[n]??({Shoulder:'upperChest',UpperArm:s+'Shoulder',LowerArm:s+'UpperArm',Hand:s+'LowerArm',UpperLeg:'hips',LowerLeg:s+'UpperLeg',Foot:s+'LowerLeg',Toes:s+'Foot'}[b]);};
const b64=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);};
const sizeOf=n=>/Face_00_SKIN/.test(n)?300:/EyeIris/.test(n)?128:/EyeHighlight/.test(n)?56:/EyeWhite/.test(n)?40:/Eyeline|Eyelash|FaceBrow/.test(n)?128:/FaceMouth/.test(n)?72:/HAIR/.test(n)?230:/Body_00_SKIN/.test(n)?200:/Tops/.test(n)?300:/Bottoms|Shoes|Accessory/.test(n)?150:230;
export async function pack(c,o={}){
 await S.ready;const names=KEEP.filter(n=>c.raw[n]);const BI=new Map(names.map((n,i)=>[c.raw[n],i]));const anc=b=>{let q=b;while(q&&!BI.has(q))q=q.parent;return q?BI.get(q):0;};
 c.vrm.scene.updateMatrixWorld(true);c.rig.updateMatrixWorld(true);c.root.updateMatrixWorld(true);
 const restInv=names.map(n=>c.inv[c.H.indexOf(n)]),cur=names.map((n,i)=>c.raw[n].matrixWorld.clone().multiply(restInv[i])); // 靜止 → 目前姿勢
 const own=new Set(c.meshes),src=[];
 const push=(o,m,bone)=>{if(m.isOutline||/Outline/.test(m.name)||m.isSpriteMaterial||(m.transparent&&m.blending===T.AdditiveBlending)||o.isSprite||o.userData.skip)return;if(/EyeExtra/.test(m.name))return;src.push({o,m,bone});};
 for(const m of c.meshes)if(m.visible)push(m,[].concat(m.material)[0]);
 c.vrm.scene.traverse(x=>{if(x.isMesh&&!own.has(x))push(x,x.material,anc(x.parent));});c.rig.traverse(x=>{if(x.isMesh)push(x,x.material);});
 c.root.traverse(x=>{if(!x.isMesh)return;let q=x,b='rightHand';while(q){if(q.userData?.bone){b=q.userData.bone;break;}q=q.parent;}push(x,x.material,names.indexOf(b));});
 // 三組：臉（可動表情）、身體、座位色
 const G={Face:[],Body:[],Seat:[]};for(const s of src){const n=s.m.name||'';const g=/^[FM]00_000_00_|Facebaked/.test(n)||/Facebaked/.test(s.o.name)?'Face':s.m.userData.seat?'Seat':'Body';G[g].push(s);}
 const tiles=new Map(),out={joints:names.map(n=>({n,p:PAR(n)&&names.includes(PAR(n))?PAR(n):PAR(n)==='upperChest'?'chest':PAR(n),t:c.rest[n].toArray()})),meshes:[]};
 const em=c.vrm.expressionManager,base=Object.fromEntries(em.expressions.map(e=>[e.expressionName,em.getValue(e.expressionName)]));
 const setE=x=>{for(const k in base)em.setValue(k,0);for(const k in x)em.setValue(k,x[k]);em.update();};
 const collect=(list,morph)=>{const P=[],N=[],U=[],J=[],W=[],I=[],TI=[],PO=[];const v=V(),nn=V(),M=new T.Matrix4(),Mi=new T.Matrix4(),n3=new T.Matrix3();const verts=[],GP=[],GN=[];
  for(const{o,m,bone}of list){const g=o.geometry,pos=g.attributes.position,uv=g.attributes.uv,ix=g.index?g.index.array:Uint32Array.from({length:pos.count},(_,i)=>i);const rv=m.side===T.BackSide,dbl=m.side===T.DoubleSide&&!own.has(o);
   let tile;const plain=!m.map;if(plain&&m.vertexColors)tile='grad';else if(plain){tile='grad';}else{tile=m.map.uuid;if(!tiles.has(tile))tiles.set(tile,{map:m.map,name:m.name,color:m.color,u0:9,v0:9,u1:-9,v1:-9,uses:0,mask:m.transparent||m.alphaTest>0});}
   const row=plain&&!m.vertexColors?(()=>{const col=m.uniforms?.c?m.uniforms.c.value:m.color.clone();const mx=Math.max(1,col.r,col.g,col.b);const h='#'+col.clone().multiplyScalar(1/mx).getHexString();return gradRow(h,h);})():0;
   for(const rev of dbl?[false,true]:[rv]){const map=new Map();const gn=(m.name||(plain?m.vertexColors?'fur':'plain':'cloth'))+(rev?'lining':'');const gk=/HAIR|SKIN/.test(gn)?gn:gn+GN.length;let gi=GN.keys_?.get(gk);if(gi===undefined){gi=GN.length;GN.push(gn);(GN.keys_??=new Map()).set(gk,gi);}for(let i=0;i<ix.length;i+=3){const t=rev?[ix[i],ix[i+2],ix[i+1]]:[ix[i],ix[i+1],ix[i+2]];for(const k of t){let a=map.get(k);if(a===undefined){a=P.length/3;map.set(k,a);
     o.getVertexPosition(k,v);if(!o.isSkinnedMesh||true)v.applyMatrix4(o.isSkinnedMesh&&o.bindMode===T.DetachedBindMode?new T.Matrix4():o.matrixWorld);
     const w={};if(o.isSkinnedMesh){for(let q=0;q<4;q++){const s=g.attributes.skinWeight.getComponent(k,q);if(s>0){const b=anc(o.skeleton.bones[g.attributes.skinIndex.getComponent(k,q)]);w[b]=(w[b]??0)+s;}}}else w[bone]=1;
     let e=Object.entries(w).map(([b,s])=>[+b,s]).sort((x,y)=>y[1]-x[1]).slice(0,4);const sm=e.reduce((x,y)=>x+y[1],0);e=e.map(([b,s])=>[b,s/sm]);while(e.length<4)e.push([0,0]);
     M.elements.fill(0);for(const[b,s]of e)for(let q=0;q<16;q++)M.elements[q]+=cur[b].elements[q]*s;Mi.copy(M).invert();PO.push(v.x,v.y,v.z);v.applyMatrix4(Mi);P.push(v.x,v.y,v.z);
     // 法線
     nn.fromBufferAttribute(g.attributes.normal,k);if(o.isSkinnedMesh){const a4=new T.Vector4(nn.x,nn.y,nn.z,0),R=new T.Vector4();const bm=a4.clone().applyMatrix4(o.bindMatrix);const tmp=new T.Matrix4();for(let q=0;q<4;q++){const s=g.attributes.skinWeight.getComponent(k,q);if(!s)continue;const bi=g.attributes.skinIndex.getComponent(k,q);tmp.multiplyMatrices(o.skeleton.bones[bi].matrixWorld,o.skeleton.boneInverses[bi]);R.addScaledVector(bm.clone().applyMatrix4(tmp),s);}nn.set(R.x,R.y,R.z);}else nn.applyMatrix3(n3.getNormalMatrix(o.matrixWorld));nn.transformDirection(Mi);if(rev){nn.negate();if(m.side===T.BackSide){P[a*3]+=nn.x*.005;P[a*3+1]+=nn.y*.005;P[a*3+2]+=nn.z*.005;}}N.push(nn.x,nn.y,nn.z);
     let x=0,y=0;if(tile==='grad'){x=m.vertexColors?uv.getX(k):row;y=m.vertexColors?uv.getY(k):.5;}else{x=uv.getX(k);y=uv.getY(k);if(m.map.flipY)y=1-y;const t=tiles.get(tile);if(x<-.01||x>1.01)x-=Math.floor(x);if(y<-.01||y>1.01)y-=Math.floor(y);t.u0=Math.min(t.u0,x);t.u1=Math.max(t.u1,x);t.v0=Math.min(t.v0,y);t.v1=Math.max(t.v1,y);}
     U.push(x,y);TI.push(tile);GP.push(gi);for(const[b,s]of e){J.push(b);W.push(s);}verts.push([o,k,Mi.clone()]);}I.push(a);}}}}
  const D={P:new Float32Array(P),PO:new Float32Array(PO),N:new Float32Array(N),U:new Float32Array(U),J:new Uint8Array(J),W:new Float32Array(W),I:new Uint32Array(I),TI,GP,GN,morph:{}};
  if(morph){for(const[k,e]of Object.entries({blink:{blink:1},aa:{...base,aa:1}})){setE(e);const d=new Float32Array(P.length);verts.forEach(([o,i,mi],a)=>{o.getVertexPosition(i,v);v.applyMatrix4(o.matrixWorld).applyMatrix4(mi);d[a*3]=v.x-P[a*3];d[a*3+1]=v.y-P[a*3+1];d[a*3+2]=v.z-P[a*3+2];});D.morph[k]=d;}setE(base);}
  return D;};
 const parts={};for(const k in G)if(G[k].length)parts[k]=collect(G[k],k==='Face');
 // 從四面八方看，移除永遠看不到的面
 const vis=Object.fromEntries(Object.entries(parts).map(([k,d])=>[k,new Uint8Array(d.I.length/3)]));{
  const R=new T.WebGLRenderer({antialias:false}),Z=640;R.outputColorSpace=T.LinearSRGBColorSpace;const rt=new T.WebGLRenderTarget(Z,Z);const cam=new T.OrthographicCamera(-1.15,1.15,1.15,-1.15,.1,12),buf=new Uint8Array(Z*Z*4);
  for(const key of['PO','P']){const sc=new T.Scene();let off=1;const offs={};for(const k in parts){const d=parts[k],n=d.I.length,p=new Float32Array(n*3),col=new Float32Array(n*3);for(let i=0;i<n;i++){p.set(d[key].subarray(d.I[i]*3,d.I[i]*3+3),i*3);const id=off+(i/3|0);col[i*3]=(id&255)/255;col[i*3+1]=(id>>8&255)/255;col[i*3+2]=(id>>16&255)/255;}offs[k]=off;off+=n/3;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(col,3));const me=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.FrontSide,toneMapped:false}));me.frustumCulled=false;sc.add(me);}
   for(const el of[-.9,-.35,.05,.45,1.0])for(let i=0;i<14;i++){const a=i/14*6.283+el;cam.position.set(Math.sin(a)*Math.cos(el)*5,.95+Math.sin(el)*5,Math.cos(a)*Math.cos(el)*5);cam.lookAt(0,.95,0);R.setRenderTarget(rt);R.setClearColor(0,1);R.clear();R.render(sc,cam);R.readRenderTargetPixels(rt,0,0,Z,Z,buf);for(let q=0;q<buf.length;q+=4){const id=buf[q]|buf[q+1]<<8|buf[q+2]<<16;if(!id)continue;for(const k in offs){const t=id-offs[k];if(t>=0&&t<vis[k].length){vis[k][t]=1;break;}}}}}
  R.dispose();}
 // 合成貼圖
 const A=o.atlas??1024,list=[...tiles.values()].map(t=>{const n=t.name||'';let s=(t.map.userData.px??sizeOf(n))*(o.texK??1);const du=Math.min(1,t.u1)-Math.max(0,t.u0),dv=Math.min(1,t.v1)-Math.max(0,t.v0);const k=Math.sqrt(du*dv)||1;return Object.assign(t,{du,dv,w0:s*Math.max(.35,Math.min(2,du/k)),h0:s*Math.max(.35,Math.min(2,dv/k))});});
 const gh=64,gw=4*GRADS.length;let kk=2.4;for(;;kk*=.96){let x=4,y=gh+8,row=0,ok=gw+8<A;for(const t of list.sort((a,b)=>b.h0-a.h0)){t.w=Math.round(t.w0*kk);t.h=Math.round(t.h0*kk);if(x+t.w+8>A){x=4;y+=row+8;row=0;}t.x=x;t.y=y;x+=t.w+8;row=Math.max(row,t.h);if(y+t.h+4>A||t.w+8>A)ok=false;}if(ok)break;}
 const cv=document.createElement('canvas');cv.width=cv.height=A;const g=cv.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';
 GRADS.forEach((q,i)=>{const l=g.createLinearGradient(0,2,0,gh);l.addColorStop(0,q.a);l.addColorStop(1,q.b);g.fillStyle=l;g.fillRect(i*4,0,4,gh+2);});
 for(const t of list){const im=t.map.image,iw=im.width,ih=im.height,u0=Math.max(0,t.u0),v0=Math.max(0,t.v0);const tc=document.createElement('canvas');tc.width=t.w+6;tc.height=t.h+6;const q=tc.getContext('2d');q.imageSmoothingQuality='high';const sx=u0*iw,sy=v0*ih,sw=t.du*iw,sh=t.dv*ih,ex=3*sw/t.w,ey=3*sh/t.h;
  // 逐步縮小，避免鋸齒
  let S0=im,ax=sx-ex,ay=sy-ey,aw=sw+2*ex,ah=sh+2*ey;while(aw>tc.width*2.2){const h=document.createElement('canvas');h.width=Math.ceil(aw/2);h.height=Math.ceil(ah/2);h.getContext('2d').drawImage(S0,ax,ay,aw,ah,0,0,h.width,h.height);S0=h;ax=ay=0;aw=h.width;ah=h.height;}
  if(!t.map.flipYDone){}q.drawImage(S0,ax,ay,aw,ah,0,0,tc.width,tc.height);if(t.color&&t.color.getHexString()!=='ffffff'){q.globalCompositeOperation='source-atop';q.globalCompositeOperation='multiply';q.fillStyle='#'+t.color.getHexString();const cp=document.createElement('canvas');cp.width=tc.width;cp.height=tc.height;cp.getContext('2d').drawImage(tc,0,0);q.fillRect(0,0,tc.width,tc.height);q.globalCompositeOperation='destination-in';q.drawImage(cp,0,0);}
  g.drawImage(tc,t.x-3,t.y-3);}
 out.tex=cv.toDataURL('image/png');out.stat=[];
 const bud=o.budget??{Face:1500,Body:6300,Seat:400};
 for(const k in parts){const d=parts[k];const ix=[];const vs=vis[k];const near=new Uint8Array(d.P.length/3);for(let t=0;t<vs.length;t++)if(vs[t])for(let j=0;j<3;j++)near[d.I[t*3+j]]=1;for(let t=0;t<vs.length;t++){const a=d.I[t*3],b=d.I[t*3+1],e=d.I[t*3+2];if(vs[t]||(k==='Face'||near[a]+near[b]+near[e]===3))ix.push(a,b,e);}
  const n=d.P.length/3,uv=new Float32Array(n*2);for(let i=0;i<n;i++){if(d.TI[i]==='grad'){uv[i*2]=(d.U[i*2]*4+2)/A;uv[i*2+1]=(2+d.U[i*2+1]*(gh-4))/A;}else{const t=tiles.get(d.TI[i]);uv[i*2]=(t.x+(d.U[i*2]-Math.max(0,t.u0))/t.du*t.w)/A;uv[i*2+1]=(t.y+(d.U[i*2+1]-Math.max(0,t.v0))/t.dv*t.h)/A;}}
  // 合併相同頂點
  const key=new Map(),re=new Uint32Array(n),rep=[];for(let i=0;i<n;i++){const s=d.GP[i]+'|'+[d.P[i*3],d.P[i*3+1],d.P[i*3+2]].map(x=>Math.round(x*2e4)).join()+'|'+[d.N[i*3],d.N[i*3+1],d.N[i*3+2]].map(x=>Math.round(x*6)).join()+'|'+Math.round(uv[i*2]*4096)+','+Math.round(uv[i*2+1]*4096);let r=key.get(s);if(r===undefined){r=i;key.set(s,i);}re[i]=r;}
  let I=new Uint32Array(ix.map(i=>re[i]));const at=new Float32Array(n*5);for(let i=0;i<n;i++){at.set(d.N.subarray(i*3,i*3+3),i*5);at[i*5+3]=uv[i*2];at[i*5+4]=uv[i*2+1];}
  const before=I.length/3,want=bud[k];const grp=new Map();for(let t=0;t<I.length;t+=3){const g=d.GP[I[t]];if(!grp.has(g))grp.set(g,[]);grp.get(g).push(I[t],I[t+1],I[t+2]);}
  const gs=[...grp].map(([g,a])=>{const n=d.GN[g];return{n,I:new Uint32Array(a),k:n==='fur'&&a.length<=130?60:/HAIR/.test(n)?.55:/EyeIris|EyeWhite|Eyeline|lash|Brow/.test(n)?.8:/Mouth/.test(n)?.35:/Face_00/.test(n)?1.6:/Body_00_SKIN/.test(n)?.8:/lining/.test(n)?.7:1};});
  for(const g of gs){const u=[...new Set(g.I)],m=new Map(u.map((x,i)=>[x,i]));g.u=u;g.L=g.I.map(x=>m.get(x));g.P=new Float32Array(u.length*3);g.A=new Float32Array(u.length*5);u.forEach((x,i)=>{g.P.set(d.P.subarray(x*3,x*3+3),i*3);g.A.set(at.subarray(x*5,x*5+5),i*5);});}
  const run=e=>gs.map(g=>S.simplifyWithAttributes(g.L,g.P,3,g.A,5,k==='Face'?[.1,.1,.1,.6,.6]:[.03,.03,.03,.25,.25],null,0,e/g.k,['ErrorAbsolute'])[0].map(x=>g.u[x]));
  if(o.debug)for(const e of[.003,.01,.03])out.stat.push('e'+e+' '+run(e).map((r,i)=>gs[i].n.slice(7,18)+r.length/3).join(' '));
  let lo=1e-5,hi=1,err=0,res=gs.map(g=>g.I);if(before>want){for(let q=0;q<13;q++){const m=Math.sqrt(lo*hi),r=run(m),c=r.reduce((a,x)=>a+x.length/3,0);if(c>want)lo=m;else{hi=m;res=r;err=m;}}}
  I=new Uint32Array(res.reduce((a,x)=>a+x.length,0));{let q=0;for(const r of res){I.set(r,q);q+=r.length;}}out.stat.push(gs.map((g,i)=>[g.n.replace(/^[FM]00_\d+_/,'').slice(0,14),g.I.length/3+'>'+res[i].length/3]).reduce((a,[n,v])=>a+' '+n+':'+v,''));
  const used=new Map(),ord=[];const fi=Uint32Array.from(I,i=>{let r=used.get(i);if(r===undefined){r=ord.length;used.set(i,r);ord.push(i);}return r;});const take=(a,s)=>{const r=new a.constructor(ord.length*s);ord.forEach((i,j)=>r.set(a.subarray(i*s,i*s+s),j*s));return b64(r);};
  out.stat.push(`${k} ${d.I.length/3}→${before}→${fi.length/3} err ${err.toFixed(4)} v${ord.length}`);out.meshes.push({name:k,n:ord.length,P:take(d.P,3),N:take(d.N,3),U:take(uv,2),J:take(d.J,4),W:take(d.W,4),I:b64(fi),morph:Object.fromEntries(Object.entries(d.morph).map(([m,a])=>[m,take(a,3)]))});}
 return out;}
