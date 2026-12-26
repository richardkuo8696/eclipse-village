// 圓潤造型產生器：把多個基本形平滑融合成一個曲面（SDF + surface nets）
import * as THREE from 'three';
const len=Math.hypot, mn=Math.min, mx=Math.max;
export const S=(x,y,z,r)=>({b:[x-r,y-r,z-r,x+r,y+r,z+r],d:(a,b,c)=>len(a-x,b-y,c-z)-r});
export const E=(x,y,z,rx,ry,rz)=>({b:[x-rx,y-ry,z-rz,x+rx,y+ry,z+rz],d:(a,b,c)=>{const p=(a-x)/rx,q=(b-y)/ry,s=(c-z)/rz;const k0=len(p,q,s),k1=len(p/rx,q/ry,s/rz);return k1<1e-6?-mn(rx,ry,rz):k0*(k0-1)/k1;}});
export const C=(a,b,r1,r2=r1)=>{const[ax,ay,az]=a,[bx,by,bz]=b,dx=bx-ax,dy=by-ay,dz=bz-az,l=dx*dx+dy*dy+dz*dz||1e-9;const r=mx(r1,r2);
 return{b:[mn(ax,bx)-r,mn(ay,by)-r,mn(az,bz)-r,mx(ax,bx)+r,mx(ay,by)+r,mx(az,bz)+r],d:(x,y,z)=>{let t=((x-ax)*dx+(y-ay)*dy+(z-az)*dz)/l;t=t<0?0:t>1?1:t;return len(x-ax-t*dx,y-ay-t*dy,z-az-t*dz)-(r1+(r2-r1)*t);}}};
export const B=(x,y,z,hx,hy,hz,r)=>({b:[x-hx,y-hy,z-hz,x+hx,y+hy,z+hz],d:(a,b,c)=>{const p=Math.abs(a-x)-hx+r,q=Math.abs(b-y)-hy+r,s=Math.abs(c-z)-hz+r;return len(mx(p,0),mx(q,0),mx(s,0))+mn(mx(p,q,s),0)-r;}});
export const F=(b,d)=>({b,d});
export const cut=p=>({...p,cut:true});
export const mir=p=>[p,{...p,b:[-p.b[3],p.b[1],p.b[2],-p.b[0],p.b[4],p.b[5]],d:(x,y,z)=>p.d(-x,y,z)}];
export function field(prims,k=.06){prims=prims.flat();const add=prims.filter(p=>!p.cut),sub=prims.filter(p=>p.cut);
 const f=(x,y,z)=>{let d=1e3;for(const p of add){const e=p.d(x,y,z),kk=p.k??k,h=mx(kk-Math.abs(d-e),0)/kk;d=mn(d,e)-h*h*kk*.25;}
  for(const p of sub){const e=-p.d(x,y,z),kk=p.k??.03,h=mx(kk-Math.abs(d-e),0)/kk;d=mx(d,e)+h*h*kk*.25;}return d;};
 const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const p of add)for(let i=0;i<3;i++){b[i]=mn(b[i],p.b[i]-k*.5);b[i+3]=mx(b[i+3],p.b[i+3]+k*.5);}f.b=b;return f;}
export function mesh(f,res=70){const b=f.b,ext=mx(b[3]-b[0],b[4]-b[1],b[5]-b[2]),h=ext/res,o=[b[0]-2*h,b[1]-2*h,b[2]-2*h];
 const nx=Math.ceil((b[3]-b[0])/h)+5,ny=Math.ceil((b[4]-b[1])/h)+5,nz=Math.ceil((b[5]-b[2])/h)+5;
 const g=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)g[id(i,j,k)]=f(o[0]+i*h,o[1]+j*h,o[2]+k*h);
 const vi=new Int32Array(nx*ny*nz).fill(-1),pos=[],nor=[],idx=[];
 const ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;const v=[];for(let c=0;c<8;c++){const q=g[id(i+(c&1),j+(c>>1&1),k+(c>>2))];v.push(q);if(q<0)m|=1<<c;}
  if(m===0||m===255)continue;let x=0,y=0,z=0,n=0;for(const[a,c]of ed){if((v[a]<0)===(v[c]<0))continue;const t=v[a]/(v[a]-v[c]);x+=(a&1)+t*((c&1)-(a&1));y+=(a>>1&1)+t*((c>>1&1)-(a>>1&1));z+=(a>>2)+t*((c>>2)-(a>>2));n++;}
  let px=o[0]+(i+x/n)*h,py=o[1]+(j+y/n)*h,pz=o[2]+(k+z/n)*h,gx,gy,gz;const e=h*.35;
  for(let s=0;s<3;s++){gx=f(px+e,py,pz)-f(px-e,py,pz);gy=f(px,py+e,pz)-f(px,py-e,pz);gz=f(px,py,pz+e)-f(px,py,pz-e);const l=len(gx,gy,gz)||1;gx/=l;gy/=l;gz/=l;if(s<2){let d=f(px,py,pz);d=mx(-h*.5,mn(h*.5,d));px-=gx*d;py-=gy*d;pz-=gz*d;}}
  vi[id(i,j,k)]=pos.length/3;pos.push(px,py,pz);nor.push(gx,gy,gz);}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d);};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=g[id(i,j,k)]<0;
  if(s!==(g[id(i+1,j,k)]<0))quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],!s);
  if(s!==(g[id(i,j+1,k)]<0))quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],!s);
  if(s!==(g[id(i,j,k+1)]<0))quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],!s);}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setIndex(idx);return G;}
// 由正前方找到曲面深度，方便貼眼睛鼻子
export function front(f,x,y){let z=f.b[5]+.1;for(let i=0;i<80;i++){const d=f(x,y,z);if(d<.0008)break;z-=mx(d*.7,.0006);if(z<f.b[2])break;}
 const e=.004,n=new THREE.Vector3(f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)).normalize();return{p:new THREE.Vector3(x,y,z),n};}
