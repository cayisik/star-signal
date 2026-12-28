// Procedural accretion disk. Run from the repository root with Node and cwebp.
import {spawnSync} from 'node:child_process';
const w=2600,h=1120, rgb=new Uint8ClampedArray(w*h*3);
const {sin,cos,exp,abs,floor,pow,hypot,atan2}=Math;
let seed=7799;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const map=Float32Array.from({length:65536},rnd);
function noise(x,y){
  const a=floor(x),b=floor(y),u=x-a,v=y-b,k=a+257*b;
  return (1-u)*((1-v)*map[k&65535]+v*map[k+257&65535])+u*((1-v)*map[k+1&65535]+v*map[k+258&65535]);
}
const bell=x=>exp(-x*x);
for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const u=(i-w*.66)/253, v=(j-h*.486)/253;
  const x=u*.956-v*.293,y=u*.293+v*.956;
  const r=hypot(x,y),a=atan2(y,x);
  let gas=0,dust=0;
  for(let f=1;f<=128;f*=2){
    gas+=(noise(x*f,(y+.3*sin(x))*f*2)-.5)/pow(f,.42);
    dust+=(noise((cos(a)+r)*f*3,(r+.022*sin(a*8+r*11))*f*30)-.5)/pow(f,.38);
  }
  const radial=r-1.01;
  const diskR=hypot(x,(y+.045)*7.8);
  let streak=0;
  for(let n=1;n<100;n*=2)streak+=(noise(x*n+.84*diskR,(diskR+.05*gas)*n*12)-.5)/pow(n,.38);
  const front=1/(1+exp(-42*(y+.05)));
  const ring=(bell(radial*65)*320+bell(radial*17)*108+bell(radial*5)*44)*(.8+.4*sin(a-1.1));
  const halo=radial>0?exp(-radial*2.4)*exp(dust*1.45)*(.7-.46*sin(a)) * 132:0;
  const disk=bell((diskR-1.7)/1.45)*exp(streak*1.34)*181*(.4+.6*front)*(r>1||y>0?1:.07);
  const beam=bell((y+.04)/.018)*bell(x/3)*180+bell((y+.04)/.084)*bell(x/3)*56;
  const shadow=r<1?pow(r,48):1;
  const glow=(bell(radial*1.5)*28+bell(y*.95)*bell(x*.36)*50)*exp(gas*1.34)*shadow;
  const hot=ring+halo+disk+beam+glow;
  const sky=shadow*(rnd()<.008?pow(rnd(),7)*260:0)+rnd()*4;
  const light=(hot*(.75+.4*rnd()))*(1-.14*x);
  const k=(j*w+i)*3;
  rgb[k]=5+sky+light*1.49;
  rgb[k+1]=6+sky+light*(.36+.0021*light);
  rgb[k+2]=8+sky+light*(.08+.00155*light);
}
const output=spawnSync('cwebp',['-quiet','-q','90','-o','web/horizon.webp','--','-'],{input:Buffer.concat([Buffer.from('P6\n'+w+' '+h+'\n255\n'),Buffer.from(rgb)])});
if(output.status)throw Error(output.stderr);
