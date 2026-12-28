// Generate the atlas light field with node tools/galaxy.mjs (requires cwebp).
import {spawnSync} from 'node:child_process';
const w=2400,h=1600, rgb=new Uint8ClampedArray(w*h*3);
const {sin,cos,hypot,exp,pow,floor,abs,atan2,log}=Math;
let seed=1299;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const table=Float32Array.from({length:65536},rnd);
function noise(x,y){
 const i=floor(x),j=floor(y),a=x-i,b=y-j,k=i+j*257;
 return (1-b)*((1-a)*table[k&65535]+a*table[k+1&65535])+b*((1-a)*table[k+257&65535]+a*table[k+258&65535]);
}
const bell=x=>exp(-x*x);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const u=(x-w/2)/1000,v=(y-h/2)/1000,X=u*.925-v*.38,Y=u*.38+v*.925;
 const d=hypot(X,Y),r=hypot(X,Y*2.25),a=atan2(Y*2.25,X),theta=a+log(.1+r)*3.65;
 let f=0;
 for(let s=7;s<3500;s*=2)f+=(noise((X+.12*sin(3*r))*s,Y*s*2.4)-.5)*pow(7/s,.32);
 const arm=pow(.52+.48*sin(theta*3+f*1.8),3)+.22*pow(.5+.5*cos(theta*7+3*f),2);
 const dust=exp(1.52*f)*(.19+arm)*bell(r*1.47)*(.55+r);
 const stars=rnd()<.038?pow(rnd(),9)*370:0;
 const gas=dust*(92+stars*3)*(.54+rnd()*.86);
 const warm=bell(r*3.8),core=bell(d*6)*115+bell(r*6)*215;
 const ring=abs(d-.083), disk=abs(Y+.006*sin(X*14));
 const band=(bell(disk/(.004+abs(X)*.045))*220+bell(disk/.002)*180)*bell(X*3.2);
 const glow=bell(ring*70)*134+bell(ring*300)*280+bell(ring*21)*50;
 const shadow=d<.083?pow(d/.083,22)*.55:1;
 const light=(core+glow)*shadow+band;
 const grain=rnd()*3+stars*.45;
 const i=(y*w+x)*3;
 rgb[i]=5+grain+gas*(.47+.86*warm)*shadow+light;
 rgb[i+1]=9+grain+gas*(.68+.23*warm)*shadow+light*.62;
 rgb[i+2]=17+grain+gas*(1-.48*warm)*shadow+light*.32;
}
const p=spawnSync('cwebp',['-quiet','-q','89','-o','web/galaxy.webp','--','-'],{input:Buffer.concat([Buffer.from('P6\n'+w+' '+h+'\n255\n'),Buffer.from(rgb)])});
if(p.status)throw Error(p.stderr);
