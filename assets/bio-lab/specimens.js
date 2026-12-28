/* Original raster optics. One model-world coordinate = 1 micrometre; dimensions are representative, not measured specimen data. */
(()=>{'use strict';
const TAU=Math.PI*2,C=(v,l=0,h=1)=>Math.max(l,Math.min(h,v)),G=(v,w)=>Math.exp(-v*v/(w*w));const colors={diatom:[209,216,188],onion:[230,208,201],leaf:[201,216,163],blood:[243,223,218],infusoria:[211,221,194],bacteria:[224,217,229]};
const hash=(x,y,t=0)=>{let n=Math.imul(x+71,0x7feb352d)^Math.imul(y+211,0x846ca68b)^Math.imul(t+17,1999993);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296};
function noises(u,k){return .48+.31*Math.sin(u*14+k)+.20*Math.cos(u*29+k)}
function noise(x,y,n){const i=Math.floor(x/n),j=Math.floor(y/n);let a=x/n-i,b=y/n-j;a=a*a*(3-2*a);b=b*b*(3-2*b);return (hash(i,j)*(1-a)+hash(i+1,j)*a)*(1-b)+(hash(i,j+1)*(1-a)+hash(i+1,j+1)*a)*b}
function canvas(w,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const cache={};function raster(type,varn=0){
 const key=type+varn;if(cache[key])return cache[key];let w=type==='paramecium'?470:type==='diatom'?380:type==='white'||type==='centric'?166:100,h=type==='paramecium'?210:type==='diatom'?135:type==='rod'?52:w;
 const c=canvas(w,h),ctx=c.getContext('2d'),im=ctx.createImageData(w,h);let a=im.data;
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){
 let u=(xx/w-.5)*2.25,v=(yy/h-.5)*2.25;let rad=Math.hypot(u,v),n=(noise(xx,yy,7)-.5),fine=hash(xx,yy,varn)-.5,r,g,b,op=0,p=0;
 if(type==='diatom'){const bend=varn%2?.125*Math.sin(u*3.15):.025*Math.sin(u*5),vv=v-bend,q=Math.sqrt(u*u+vv*vv/Math.max(.24,1-.72*u*u));let ribPhase=u*(varn%2?43:35)*Math.PI+3.0*u*vv*vv+1.1*Math.abs(vv)*Math.sin(3.4*u);let ribs=(.5+.5*Math.cos(ribPhase))**5;let pores=(.5+.5*Math.cos(vv*20*Math.PI+.6*Math.sin(3*u)))**3;let raphe=vv-.042*Math.sin(u*4.0);let central=G(u,.11)*G(vv,.20);let pigment=G((Math.abs(vv)-.51),.16)*(1-.60*G(u,.2))*(.60+.40*noises(u,varn));p=35*G(q-.925,.024)-72*G(q-.987,.026)+43*G(q-1.026,.026)-49*ribs*(.46+.54*pores)*(1-.80*G(raphe,.105))-39*G(raphe,.026)+28*G(raphe+.046,.026)+25*central+12*vv+n*13+fine*5;
 r=209-39*pigment+p;g=205-62*pigment+p;b=164-84*pigment+p;op=C((1.075-q)*20)*(.75+.17*G(q-.97,.07));}
 if(type==='centric'){let a=Math.atan2(v,u),q=rad+.012*Math.sin(a*14);let spokes=(.5+.5*Math.cos(a*54+q*.6))**6;let pores=(.5+.5*Math.cos(q*90+.6*Math.cos(a*8)))**4;let core=G(q,.25),band=G(q-.72,.28);p=-42*spokes*(.4+.6*pores)*band+23*G(q-.91,.024)-58*G(q-.97,.03)+29*G(q-1.01,.024)-21*G(q-.25,.023)+n*12+fine*6;r=200+p-10*core;g=194+p-12*core;b=147+p-19*core;op=C((1.06-q)*23)*.83}
 if(type==='red'){rad=Math.hypot(u*1.025,v*(1-.04*u));let ann=G(rad-.72,.30);p=8*n+4*fine+5*u-7*v+11*G(rad-1.04,.038)-12*G(rad-.968,.043);r=202-ann*15+p;g=139-ann*50+p;b=142-ann*42+p;op=C((1.07-rad)*11)*(.43+.52*ann);}
 if(type==='white'){rad+=.018*Math.sin(Math.atan2(v,u)*12);let nuc=Math.max(G(Math.hypot(u+.33,v-.16),.30),G(Math.hypot(u-.16,v-.34),.27),G(Math.hypot(u-.32,v+.17),.29));p=11*n+10*fine-17*G(rad-.92,.05);r=179-93*C(nuc*1.47)+p;g=167-98*C(nuc*1.47)+p;b=190-44*C(nuc*1.47)+p;op=C((1.015-rad)*15)*.95;}
 if(type==='organelle'){rad=Math.hypot(u,v);p=18*G(rad-.79,.12)-19*G(rad-.98,.06)+7*Math.sin(u*15+v*2.8+1.9*Math.sin(v*2))+21*n+9*v+10*G(u+.29,.22)*G(v+.26,.25);r=71+p;g=121+p;b=54+p;op=C((1.08-rad)*8.5)*.86;}
 if(type==='nucleus'){p=24*n+9*fine-28*G(rad-.89,.075)+11*G(rad-1,.05)-36*G(Math.hypot(u-.22,v+.15),.22);r=156+p;g=98+p;b=148+p;op=C((1.06-rad)*9)*.68;}
 if(type==='rod'){rad=Math.hypot(Math.max(0,Math.abs(u)-.60)*2.65,v);p=9*n+6*v+7*G(rad-.85,.11);r=102+p;g=83+p;b=149+p;op=C((1.02-rad)*6)*.75;}
 if(type==='paramecium'){rad=Math.sqrt(u*u+(v+.16*(u*u-.38))**2/Math.max(.44,1-.4*u));let thr=(.5+.5*Math.sin(Math.atan2(v,u)*134+rad*5))**2;let vac=0;for(const ct of [[-.52,.27,.14],[.53,-.29,.12],[.14,-.44,.1],[-.29,-.19,.09]]){const d=Math.hypot(u-ct[0],(v-ct[1])*.35);vac+=17*G(d-ct[2],.009)-18*G(d-ct[2]-.011,.011)}p=31*n+9*fine+vac-33*G(rad-.97,.022)+26*G(rad-1.018,.02)-27*G(Math.hypot(u/.25,(v-.05)/.31)-.86,.09)-20*G(v-.31-.10*Math.cos(u*6),.045)*G(u+.14,.48);r=177+p;g=188+p;b=149+p;op=Math.max(C((1-rad)*28)*.74,G(rad-1,.025)*.83,G(rad-1.057,.045)*thr*.83);}
 let i=(yy*w+xx)*4;a[i]=r;a[i+1]=g;a[i+2]=b;a[i+3]=255*C(op);
 }ctx.putImageData(im,0,0);return cache[key]=c
}
function mote(c,key,x,y,w,h){let col=key==='blood'?'119,83,92':key==='bacteria'?'118,103,142':key==='onion'?'137,108,119':'105,130,82';c.save();c.strokeStyle='rgba('+col+',.11)';c.fillStyle='rgba('+col+',.09)';c.lineWidth=.18;for(let j=Math.floor(y/9)-1;j<(y+h)/9+1;j++)for(let i=Math.floor(x/9)-1;i<(x+w)/9+1;i++){if(hash(i,j,53)>.37)continue;let xx=(i+hash(i,j,31))*9,yy=(j+hash(i,j,42))*9,rr=.25+hash(i,j,63)*.7;c.beginPath();c.ellipse(xx,yy,rr*1.42,rr,hash(i,j)*3,0,TAU);c.fill();c.stroke()}c.restore()}
function bg(key){if(cache['bg'+key])return cache['bg'+key];let c=canvas(420),ct=c.getContext('2d'),im=ct.createImageData(c.width,c.height),base=colors[key];for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){let n=13*(noise(x,y,61)-.5)+7*(noise(x,y,12)-.5)+3*(hash(x,y,8)-.5);let i=4*(y*c.width+x);for(let j=0;j<3;j++)im.data[i+j]=base[j]+n;im.data[i+3]=255}ct.putImageData(im,0,0);return cache['bg'+key]=c}
function organism(c,type,x,y,l,w,ang=0,kind=0){c.save();c.translate(x,y);c.rotate(ang);c.drawImage(raster(type,kind),-l*.5625,-w*.5625,l*1.125,w*1.125);c.restore()}
const gy=(x,j,h)=>j*h+h*(.042*Math.sin(x/30+j*1.5)+.033*Math.cos(x/17-j*.9));function tissue(c,leaf,box,t){
 const w=leaf?56:162,h=leaf?27:55;const gx=(i,j)=>w*(i+(j%2)*.45+(hash(i,j,33)-.5)*.28);
 for(let j=Math.floor(box.y/h)-2;j<=Math.ceil(box.Y/h)+1;j++)for(let i=Math.floor(box.x/w)-2;i<=Math.ceil(box.X/w)+1;i++){
 let a=gx(i,j),b=gx(i+1,j),mid=(a+b)/2;let pts=[];for(let k=0;k<=7;k++){let x=a+(b-a)*k/7;pts.push([x,gy(x,j,h)])}for(let k=7;k>=0;k--){let x=a+(b-a)*k/7;pts.push([x,gy(x,j+1,h)])}
 c.beginPath();pts.forEach(([x,y],n)=>n?c.lineTo(x,y):c.moveTo(x,y));c.closePath();let d=hash(i,j,2);c.fillStyle=leaf?'rgba('+[126+Math.round(d*22),160+Math.round(d*25),68+Math.round(d*20),.48]+')':'rgba('+[171+Math.round(d*20),111+Math.round(d*30),143+Math.round(d*25),.34]+')';c.fill();c.lineWidth=leaf?.58:.95;c.strokeStyle=leaf?'#6d864fb0':'#916d839e';c.stroke();c.lineWidth=leaf?.18:.28;c.strokeStyle='#fcf2cdba';c.stroke();
 if(!leaf){let px=a+(b-a)*(.23+.54*hash(i,j)),py=gy(px,j,h)+h*(hash(i,j,9)>.5?.24:.77);organism(c,'nucleus',px,py,14,9,(d-.5)*.8);continue}
 const px=mid,py=(gy(px,j,h)+gy(px,j+1,h))/2;const path=pts.map(([x,y])=>[px+(x-px)*.90,py+(y-py)*.82]);let cumulative=[0];for(let k=0;k<path.length;k++){const s=path[k],e=path[(k+1)%path.length];cumulative.push(cumulative[k]+Math.hypot(e[0]-s[0],e[1]-s[1]))}let len=cumulative.at(-1),num=Math.round(len/(4.9+hash(i,j,17)));
 for(let k=0;k<num;k++){let loc=(((k+.44*hash(i,j,k))/num)*len+t*(.9+.22*d))%len;let n=0;while(n+1<cumulative.length-1&&cumulative[n+1]<loc)n++;const s=path[n],e=path[(n+1)%path.length],q=(loc-cumulative[n])/(cumulative[n+1]-cumulative[n]);const xx=s[0]+(e[0]-s[0])*q,yy=s[1]+(e[1]-s[1])*q;organism(c,'organelle',xx,yy,4.2+1.1*hash(i,j,k+70),2.7,Math.atan2(e[1]-s[1],e[0]-s[0])+(hash(i,j,k+1)-.5)*.44)}
 }
}
function field(c,key,state,time=0){
 const sz=c.canvas.width,f=1800/state.obj,p=sz/f,x=state.x-f/2,y=state.y-f/2;let b={x,y,X:x+f,Y:y+f},t=time/1000;c.save();c.setTransform(p,0,0,p,-x*p,-y*p);c.drawImage(bg(key),0,0,900,900);
 if(key==='leaf'||key==='onion')tissue(c,key==='leaf',b,t);
 else if(key==='infusoria'){for(const [i,a] of [[450,450,.22],[328,220,-.77],[635,605,-1.45],[433,745,.65],[663,249,-.27],[112,558,1.4]].entries())organism(c,'paramecium',a[0]+7*Math.sin(t*.20+i),a[1]+3*Math.sin(t*.25+i*2),138,46,a[2]+.03*Math.sin(t*.25+i));}
 else{const spacing={diatom:63,blood:8.9,bacteria:6.1}[key],m=key==='diatom'?2:1;
 for(let j=Math.floor(y/spacing)-m;j<=Math.ceil(b.Y/spacing)+m;j++)for(let i=Math.floor(x/spacing)-m;i<=Math.ceil(b.X/spacing)+m;i++){
 if(hash(i,j,10)<({diatom:.20,blood:.35,bacteria:.43})[key])continue;let xx=(i+.18+.66*hash(i,j,1))*spacing,yy=(j+.2+.66*hash(i,j,2))*spacing,angle=hash(i,j,4)*Math.PI;
 if(key==='diatom'){let l=27+64*hash(i,j,11);organism(c,'diatom',xx,yy,l,l*(.18+.13*hash(i,j)),angle,(i+j)&1)}
 else if(key==='blood')organism(c,'red',xx,yy,6.7+1.3*hash(i,j,9),6.2+hash(i,j,5),angle);
 else organism(c,'rod',xx,yy,1.8+2*hash(i,j,3),.76+.23*hash(i,j,8),angle)
 }if(key==='diatom'){for(const a of [[453,445,77,18,.52],[439,480,40,9,-.9]])organism(c,'diatom',...a);for(const a of [[418,425,27],[720,610,34],[270,700,19],[540,307,32],[687,190,24]])organism(c,'centric',a[0],a[1],a[2],a[2],0)}if(key==='blood')for(const a of [[460,456],[104,246],[645,312],[770,845],[854,160],[260,680],[201,72],[355,306]])organism(c,'white',...a,13.1,12.6,.35);
 }
 mote(c,key,x,y,f,f);c.restore();
}
BioStation.microField=field;BioStation.thumbs=()=>document.querySelectorAll('[data-thumb]').forEach(im=>{const k=im.dataset.thumb,cn=canvas(88);field(cn.getContext('2d'),k,{x:450,y:450,obj:k==='bacteria'||k==='blood'?40:k==='infusoria'?10:12},0);im.src=cn.toDataURL('image/webp',.80)});
})();
