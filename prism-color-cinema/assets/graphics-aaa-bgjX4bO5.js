var pa=Object.defineProperty;var ma=(t,e,n)=>e in t?pa(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var k=(t,e,n)=>ma(t,typeof e!="symbol"?e+"":e,n);import{R as fa,r as fe,j as ne}from"./react-CAH2-Xdv.js";import{S as Mt,A as mo,D as Un,C as ye,V as Xe,N as va,P as ga,a as fo,b as In,B as wa,M as E,c as dn,d as vo,T as un,e as _t,f as Ma,R as xa,U as Sa,g as ao,L as ya,h as ba,i as go,j as Dn,F as kn,k as Ue,l as X,H as Ca,m as Ra,G as ut,n as ve,I as Bt,O as so,o as Tt,p as An,q as ro,r as Da,s as on,t as En,u as wo,v as ka,w as Aa,x as io,W as Ea,y as Pa,z as Ta,E as Ga,J as _a,K as Ba,Q as La,X as Ia,Y as Na,Z as Fa,_ as Oa}from"./three-OQilSmmG.js";const Zt=[.3127,.329],Ha=[.32168,.33767];function Mo(t){const[e,n]=t;return[e/n,1,(1-e-n)/n]}const Ve=Mo(Zt),Qt=Mo(Ha);function z(t,e){return[t[0][0]*e[0]+t[0][1]*e[1]+t[0][2]*e[2],t[1][0]*e[0]+t[1][1]*e[1]+t[1][2]*e[2],t[2][0]*e[0]+t[2][1]*e[1]+t[2][2]*e[2]]}function V(t,e){return[[t[0][0]*e[0][0]+t[0][1]*e[1][0]+t[0][2]*e[2][0],t[0][0]*e[0][1]+t[0][1]*e[1][1]+t[0][2]*e[2][1],t[0][0]*e[0][2]+t[0][1]*e[1][2]+t[0][2]*e[2][2]],[t[1][0]*e[0][0]+t[1][1]*e[1][0]+t[1][2]*e[2][0],t[1][0]*e[0][1]+t[1][1]*e[1][1]+t[1][2]*e[2][1],t[1][0]*e[0][2]+t[1][1]*e[1][2]+t[1][2]*e[2][2]],[t[2][0]*e[0][0]+t[2][1]*e[1][0]+t[2][2]*e[2][0],t[2][0]*e[0][1]+t[2][1]*e[1][1]+t[2][2]*e[2][1],t[2][0]*e[0][2]+t[2][1]*e[1][2]+t[2][2]*e[2][2]]]}function st(t){const[e,n,o]=t[0],[a,r,s]=t[1],[l,i,c]=t[2],u=r*c-s*i,f=-(a*c-s*l),h=a*i-r*l,v=-(n*c-o*i),g=e*c-o*l,M=-(e*i-n*l),b=n*s-o*r,y=-(e*s-o*a),d=e*r-n*a,m=e*u+n*f+o*h;if(Math.abs(m)<1e-15)throw new Error("Singular 3x3 color matrix");const w=1/m;return[[u*w,v*w,b*w],[f*w,g*w,y*w],[h*w,M*w,d*w]]}function $t(t,e,n,o){const[a,r]=t,[s,l]=e,[i,c]=n,u=[[a/r,s/l,i/c],[1,1,1],[(1-a-r)/r,(1-s-l)/l,(1-i-c)/c]],[f,h,v]=z(st(u),o);return[[u[0][0]*f,u[0][1]*h,u[0][2]*v],[u[1][0]*f,u[1][1]*h,u[1][2]*v],[u[2][0]*f,u[2][1]*h,u[2][2]*v]]}const xo=["sRGB","DisplayP3","Rec2020","ACEScg"],oe={sRGB:{whiteName:"D65",whiteXy:[.3127,.329],whiteXyz:Ve,rXy:[.64,.33],gXy:[.3,.6],bXy:[.15,.06],pointersPct:69.4,hexColor:"#E5E7EB"},DisplayP3:{whiteName:"D65",whiteXy:[.3127,.329],whiteXyz:Ve,rXy:[.68,.32],gXy:[.265,.69],bXy:[.15,.06],pointersPct:86.9,hexColor:"#EC4899"},Rec2020:{whiteName:"D65",whiteXy:[.3127,.329],whiteXyz:Ve,rXy:[.708,.292],gXy:[.17,.797],bXy:[.131,.046],pointersPct:99.9,hexColor:"#06B6D4"},ACEScg:{whiteName:"D60",whiteXy:[.32168,.33767],whiteXyz:Qt,rXy:[.713,.293],gXy:[.165,.83],bXy:[.128,.044],pointersPct:100,hexColor:"#F59E0B"}},re={sRGB:$t(oe.sRGB.rXy,oe.sRGB.gXy,oe.sRGB.bXy,Ve),DisplayP3:$t(oe.DisplayP3.rXy,oe.DisplayP3.gXy,oe.DisplayP3.bXy,Ve),Rec2020:$t(oe.Rec2020.rXy,oe.Rec2020.gXy,oe.Rec2020.bXy,Ve),ACEScg:$t(oe.ACEScg.rXy,oe.ACEScg.gXy,oe.ACEScg.bXy,Qt)},it={sRGB:st(re.sRGB),DisplayP3:st(re.DisplayP3),Rec2020:st(re.Rec2020),ACEScg:st(re.ACEScg)},cn=[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],Ua=st(cn);function So(t,e){const n=z(cn,t),o=z(cn,e),a=[[o[0]/n[0],0,0],[0,o[1]/n[1],0],[0,0,o[2]/n[2]]];return V(Ua,V(a,cn))}const Kt=So(Qt,Ve),ln=So(Ve,Qt),yo=[[1,0,0],[0,1,0],[0,0,1]],pt={sRGB:V(it.ACEScg,V(ln,re.sRGB)),DisplayP3:V(it.ACEScg,V(ln,re.DisplayP3)),Rec2020:V(it.ACEScg,V(ln,re.Rec2020)),ACEScg:yo},ze={sRGB:V(it.sRGB,V(Kt,re.ACEScg)),DisplayP3:V(it.DisplayP3,V(Kt,re.ACEScg)),Rec2020:V(it.Rec2020,V(Kt,re.ACEScg)),ACEScg:yo},Pn={R:[.7347,.2653],G:[0,1],B:[1e-4,-.077]},bo=$t(Pn.R,Pn.G,Pn.B,Qt),Xa=st(bo),an=V(it.ACEScg,bo),sn=V(Xa,re.ACEScg);V(sn,pt.sRGB),V(sn,pt.DisplayP3),V(sn,pt.Rec2020),V(sn,pt.ACEScg);V(ze.sRGB,an),V(ze.DisplayP3,an),V(ze.Rec2020,an),V(ze.ACEScg,an);const Co=.0078125,Xn=10.5402377416545,zn=.0729055341958355,za=Xn*Co+zn,Va=(Math.log2(65504)+9.72)/17.52;function Tn(t){return t<=Co?Xn*t+zn:(Math.log2(t)+9.72)/17.52}function Gn(t){return t<=za?(t-zn)/Xn:t<Va?Math.pow(2,t*17.52-9.72):65504}function $s(t){return[Tn(t[0]),Tn(t[1]),Tn(t[2])]}function qs(t){return[Gn(t[0]),Gn(t[1]),Gn(t[2])]}const Wa=2610/16384,ja=2523/4096*128,Ya=3424/4096,$a=2413/4096*32,qa=2392/4096*32;function U(t,e=0,n=1){return t<e?e:t>n?n:t}function p(t,e){const n=10**e;return Math.round(t*n)/n}function _n(t){return Math.cbrt(t)}function Y(t){const e=t<0?-1:1,n=Math.abs(t);return n<=.04045?e*(n/12.92):e*Math.pow((n+.055)/1.055,2.4)}function ge(t){const e=t<0?-1:1,n=Math.abs(t);return n<=.0031308?e*(12.92*n):e*(1.055*Math.pow(n,1/2.4)-.055)}function mt(t){const e=U(t/1e4,0,1);if(e<=0)return 0;const n=Math.pow(e,Wa);return U(Math.pow((Ya+$a*n)/(1+qa*n),ja),0,1)}function Ka(t,e){return e==="ACEScg"?t:[ge(t[0]),ge(t[1]),ge(t[2])]}function Za(t,e,n){return n||e==="ACEScg"?t:[Y(t[0]),Y(t[1]),Y(t[2])]}const Ro=[[.8189330101,.3618667424,-.1288597137],[.0329845436,.9293118715,.0361456387],[.0482003018,.2643662691,.633851707]],Do=[[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]];st(Ro);st(Do);function Nn(t,e=Zt){const n=t[0]+t[1]+t[2];return n<=1e-12?[e[0],e[1],0]:[t[0]/n,t[1]/n,t[1]]}function rt(t){const[e,n,o]=z(Ro,t);return z(Do,[_n(e),_n(n),_n(o)])}function Fn(t){const[e,n,o]=t,a=Math.hypot(n,o);let r=(Math.atan2(o,n)*180/Math.PI+360)%360;return a<1e-7&&(r=0),[e,a,r]}function On(t){const e=Math.pow(.20689655172413793,3),n=1/(3*Math.pow(6/29,2)),o=l=>l>e?Math.cbrt(l):n*l+4/29,a=o(t[0]/Ve[0]),r=o(t[1]/Ve[1]),s=o(t[2]/Ve[2]);return[116*r-16,500*(a-r),200*(r-s)]}function Qa(t,e){const[n,o,a]=t,[r,s,l]=e,i=Math.PI/180,c=180/Math.PI,u=Math.hypot(o,a),f=Math.hypot(s,l),h=.5*(u+f),v=Math.pow(h,7),g=Math.pow(25,7),M=.5*(1-Math.sqrt(v/(v+g))),b=(1+M)*o,y=(1+M)*s,d=Math.hypot(b,a),m=Math.hypot(y,l),w=($,je)=>{if(Math.abs($)<1e-12&&Math.abs(je)<1e-12)return 0;const Ce=Math.atan2(je,$)*c;return Ce<0?Ce+360:Ce},x=w(b,a),C=w(y,l),D=r-n,I=m-d;let H=0;if(d*m!==0){const $=C-x;Math.abs($)<=180?H=$:$>180?H=$-360:H=$+360}const K=2*Math.sqrt(d*m)*Math.sin(.5*H*i),J=.5*(n+r),_=.5*(d+m);let N=x+C;if(d*m!==0){const $=x+C;Math.abs(x-C)<=180?N=.5*$:$<360?N=.5*($+360):N=.5*($-360)}const B=1-.17*Math.cos((N-30)*i)+.24*Math.cos(2*N*i)+.32*Math.cos((3*N+6)*i)-.2*Math.cos((4*N-63)*i),P=30*Math.exp(-Math.pow((N-275)/25,2)),G=Math.pow(_,7),R=2*Math.sqrt(G/(G+g)),A=Math.pow(J-50,2),T=1+.015*A/Math.sqrt(20+A),de=1+.045*_,Be=1+.015*_*B,be=-Math.sin(2*P*i)*R,ke=D/T,Le=I/de,Te=K/Be;return Math.sqrt(Math.max(0,ke*ke+Le*Le+Te*Te+be*Le*Te))}function Ja(t,e){return Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])*100}const ko=[[380,.1741,.005],[390,.1738,.0049],[400,.1733,.0048],[410,.1726,.0048],[420,.1714,.0051],[430,.1689,.0069],[440,.1644,.0109],[450,.1566,.0177],[460,.144,.0297],[470,.1241,.0578],[480,.0913,.1327],[490,.0454,.295],[500,.0082,.5384],[510,.0139,.7502],[520,.0743,.8338],[530,.1547,.8059],[540,.2296,.7543],[550,.3016,.6923],[560,.3731,.6245],[570,.4441,.5547],[580,.5125,.4866],[590,.5752,.4242],[600,.627,.3725],[610,.6658,.334],[620,.6915,.3083],[630,.7079,.292],[640,.719,.2809],[650,.726,.274],[660,.73,.27],[670,.732,.268],[680,.7334,.2666],[690,.7344,.2656],[700,.7347,.2653]];function Ao(t){let e=0;for(let n=0;n<t.length;n++){const[o,a]=t[n],[r,s]=t[(n+1)%t.length];e+=o*s-r*a}return Math.abs(e)*.5}const es=Ao(ko.map(t=>[t[1],t[2]])),Hn=[["Dark Skin",[115/255,82/255,68/255]],["Light Skin",[194/255,150/255,130/255]],["Blue Sky",[98/255,122/255,157/255]],["Foliage",[87/255,108/255,67/255]],["Blue Flower",[133/255,128/255,177/255]],["Bluish Green",[103/255,189/255,170/255]],["Orange",[214/255,126/255,44/255]],["Purplish Blue",[80/255,91/255,166/255]],["Moderate Red",[193/255,90/255,99/255]],["Purple",[94/255,60/255,108/255]],["Yellow Green",[157/255,188/255,64/255]],["Orange Yellow",[224/255,163/255,46/255]],["Blue",[56/255,61/255,150/255]],["Green",[70/255,148/255,73/255]],["Red",[175/255,54/255,60/255]],["Yellow",[231/255,199/255,31/255]],["Magenta",[187/255,86/255,149/255]],["Cyan",[8/255,133/255,161/255]],["White 9.5",[243/255,243/255,242/255]],["Neutral 8",[200/255,200/255,200/255]],["Neutral 6.5",[160/255,160/255,160/255]],["Neutral 5",[122/255,122/255,121/255]],["Neutral 3.5",[85/255,85/255,85/255]],["Black 2",[52/255,52/255,52/255]]],Vn={SDR_100:[100,18,1.25,.003],HDR_PQ_1000:[1e3,20,1.18,.003],HDR_PQ_4000:[4e3,22,1.15,.003]};function Lt(t,e){if(t<=0)return 0;const[n,o,a,r]=Vn[e],s=.18/(.18+r),l=.18*Math.pow(n*s/o-1,1/a),i=Math.pow(t,a),c=Math.pow(l,a);return n*(i/(i+c))*(t/(t+r))}function hn(t,e){const[n]=Vn[e],o=Math.max(t[0],0),a=Math.max(t[1],0),r=Math.max(t[2],0),s=.2722287168*o+.6740817658*a+.0536895174*r;if(s<=1e-9)return[[0,0,0],[0,0,0]];const l=e==="SDR_100"?.18:.1,i=s/(s+3.5)*l,c=o*(1-i)+s*i,u=a*(1-i)+s*i,f=r*(1-i)+s*i,h=Lt(c,e),v=Lt(u,e),g=Lt(f,e);if(e==="SDR_100"){const w=z(ze.sRGB,[h/n,v/n,g/n]),x=[ge(U(w[0],0,1)),ge(U(w[1],0,1)),ge(U(w[2],0,1))];return[x,x]}const M=z(ze.Rec2020,[h,v,g]),b=[mt(Math.max(M[0],0)),mt(Math.max(M[1],0)),mt(Math.max(M[2],0))],y=e==="HDR_PQ_1000"?200:260,d=z(ze.sRGB,[h/y,v/y,g/y]),m=[ge(U(d[0],0,1)),ge(U(d[1],0,1)),ge(U(d[2],0,1))];return[b,m]}const ts={exposureEv:0,temperatureK:6500,tint:0,lift:[0,0,0],gamma:[1,1,1],gain:[1,1,1],saturation:1,contrast:1,workingSpace:"ACEScg",targetDisplay:"SDR_100"},Ks=[{id:"aces-neutral",labelEn:"ACES 2.0 Reference",labelVi:"Chuan ACES 2.0",grade:{...ts,lift:[0,0,0],gamma:[1,1,1],gain:[1,1,1]}},{id:"teal-amber",labelEn:"Teal & Amber Blockbuster",labelVi:"Dien anh Teal & Ho phach",grade:{exposureEv:.15,temperatureK:7400,tint:-.04,lift:[-.04,.01,.05],gamma:[1.04,1,.94],gain:[1.14,1.02,.86],saturation:1.24,contrast:1.14,workingSpace:"ACEScg",targetDisplay:"SDR_100"}},{id:"kodak-2383",labelEn:"Kodak 2383 Print Film",labelVi:"Phim nhua Kodak 2383",grade:{exposureEv:.05,temperatureK:6150,tint:-.08,lift:[-.03,0,.02],gamma:[1.06,1.01,.93],gain:[1.08,1.03,.91],saturation:1.18,contrast:1.24,workingSpace:"ACEScg",targetDisplay:"SDR_100"}},{id:"bleach-bypass",labelEn:"Bleach Bypass Noir",labelVi:"Bleach Bypass Tuong phan cao",grade:{exposureEv:-.15,temperatureK:5600,tint:.04,lift:[-.05,-.04,-.02],gamma:[.95,.96,1],gain:[1.16,1.14,1.12],saturation:.42,contrast:1.46,workingSpace:"ACEScg",targetDisplay:"SDR_100"}},{id:"hdr-dolby-4000",labelEn:"HDR 4000 Specular Master",labelVi:"Master HDR 4000 nits",grade:{exposureEv:.35,temperatureK:6850,tint:-.02,lift:[-.01,0,.01],gamma:[1.03,1.01,.98],gain:[1.12,1.06,.98],saturation:1.28,contrast:1.12,workingSpace:"Rec2020",targetDisplay:"HDR_PQ_4000"}}];function Wn(t){const e=Math.pow(2,t.exposureEv),n=U((t.temperatureK-6500)/3500,-1.2,1.5);let o=1+.24*n+.08*t.tint,a=1-.14*t.tint,r=1-.26*n+.08*t.tint;const s=(o+a+r)/3;o/=s,a/=s,r/=s;const l=[Math.max(.05,t.gain[0]*e*o),Math.max(.05,t.gain[1]*e*a),Math.max(.05,t.gain[2]*e*r)],i=[t.lift[0]*.25,t.lift[1]*.25,t.lift[2]*.25],c=[U(t.contrast/Math.max(t.gamma[0],.15),.25,4),U(t.contrast/Math.max(t.gamma[1],.15),.25,4),U(t.contrast/Math.max(t.gamma[2],.15),.25,4)];return[l,i,c,t.saturation]}function pn(t,e,n,o,a){let r=Math.max(t[0]*e[0]+n[0],0),s=Math.max(t[1]*e[1]+n[1],0),l=Math.max(t[2]*e[2]+n[2],0);const i=.18;r=r>0?i*Math.pow(r/i,o[0]):0,s=s>0?i*Math.pow(s/i,o[1]):0,l=l>0?i*Math.pow(l/i,o[2]):0;const c=.2722287168*r+.6740817658*s+.0536895174*l;return r=Math.max(c+a*(r-c),0),s=Math.max(c+a*(s-c),0),l=Math.max(c+a*(l-c),0),[r,s,l]}function Zs(t,e,n,o=!1){const a=Za(t,e,o),r=z(re[e],a);let s,l;s=r,l=z(ln,s);const i=e==="ACEScg"!=(n==="ACEScg"),c=Nn(s,Zt),u=rt(s),f=Fn(u),h=On(s),v=[];let g=[0,0,0],M=[0,0,0],b=!0;for(const y of xo){const d=y==="ACEScg"?l:s,m=z(it[y],d),w=Ka(m,y),x=Math.min(m[0],m[1],m[2]),C=Math.max(m[0],m[1],m[2]),D=x>=-1e-4&&(y==="ACEScg"?!0:C<=1.0001),I=y==="ACEScg"?x:Math.min(x,1-C);v.push({space:y,linearRgb:[p(m[0],6),p(m[1],6),p(m[2],6)],encodedRgb:[p(w[0],6),p(w[1],6),p(w[2],6)],inGamut:D,gamutMargin:p(I,6)}),y===n&&(g=m,M=w,b=D)}return{sourceSpace:e,targetSpace:n,bradfordAdapted:i,xyzD65:[p(s[0],6),p(s[1],6),p(s[2],6)],xyzD60:[p(l[0],6),p(l[1],6),p(l[2],6)],cieXyY:[p(c[0],6),p(c[1],6),p(c[2],6)],oklab:[p(u[0],6),p(u[1],6),p(u[2],6)],oklch:[p(f[0],6),p(f[1],6),p(f[2],4)],cielabD65:[p(h[0],4),p(h[1],4),p(h[2],4)],targetLinearRgb:[p(g[0],6),p(g[1],6),p(g[2],6)],targetEncodedRgb:[p(M[0],6),p(M[1],6),p(M[2],6)],targetInGamut:b,projections:v}}function ns(t,e=9){let n=re[t];t==="ACEScg"&&(n=V(Kt,n));const o=1e-4,a=1/e,r=a*a*a;let s=0;for(let l=0;l<e;l++){const i=(l+.5)*a;for(let c=0;c<e;c++){const u=(c+.5)*a;for(let f=0;f<e;f++){const h=(f+.5)*a,v=rt(z(n,[h,u,i])),g=rt(z(n,[h+o,u,i])),M=rt(z(n,[h,u+o,i])),b=rt(z(n,[h,u,i+o])),y=(g[0]-v[0])/o,d=(g[1]-v[1])/o,m=(g[2]-v[2])/o,w=(M[0]-v[0])/o,x=(M[1]-v[1])/o,C=(M[2]-v[2])/o,D=(b[0]-v[0])/o,I=(b[1]-v[1])/o,H=(b[2]-v[2])/o,K=y*(x*H-I*C)-w*(d*H-I*m)+D*(d*C-x*m);s+=Math.abs(K)*r}}}return s*1e3}function os(t,e,n,o){const a=(u,f,h)=>(u[0]-h[0])*(f[1]-h[1])-(f[0]-h[0])*(u[1]-h[1]),r=a(t,e,n),s=a(t,n,o),l=a(t,o,e),i=r<-1e-12||s<-1e-12||l<-1e-12,c=r>1e-12||s>1e-12||l>1e-12;return!(i&&c)}function as(t,e){const n=oe[t],o=oe[e],a=30;let r=0,s=0;for(let l=0;l<a;l++)for(let i=0;i<a-l;i++){const c=(l+.3333333333333333)/a,u=(i+1/3)/a,f=1-c-u;if(f<0)continue;const h=[c*o.rXy[0]+u*o.gXy[0]+f*o.bXy[0],c*o.rXy[1]+u*o.gXy[1]+f*o.bXy[1]];s++,os(h,n.rXy,n.gXy,n.bXy)&&r++}return s>0?100*r/s:0}function Qs(t=xo,e=9){const n=t.map(a=>{const r=oe[a],s=Ao([r.rXy,r.gXy,r.bXy]),l=s/es*100,i=ns(a,e),c=re[a];return{space:a,whitePointName:r.whiteName,whitePointXy:[...r.whiteXy],primariesXy:{R:[...r.rXy],G:[...r.gXy],B:[...r.bXy]},cieXyArea:p(s,6),cie1931CoveragePct:p(l,2),pointersGamutCoveragePct:r.pointersPct,oklabVolumeMilli:p(i,2),rgbToXyzMatrix:c.map(u=>u.map(f=>p(f,6)))}}),o=[];for(const a of t)for(const r of t)a!==r&&o.push({source:a,target:r,coverageOfTargetPct:p(as(a,r),2)});return{spaces:n,pairwiseOverlaps:o,spectralLocusXy:ko}}function ss(){const t=[];for(let e=0;e<34;e++){const n=-6.5+e*.5,o=.18*Math.pow(2,n),a=Lt(o,"SDR_100"),r=Lt(o,"HDR_PQ_1000"),s=Lt(o,"HDR_PQ_4000");t.push({ev:p(n,2),sceneLinear:p(o,6),sdr100Nits:p(a,4),sdr100Signal:p(ge(U(a/100,0,1)),6),hdr1000Nits:p(r,4),hdr1000Pq:p(mt(r),6),hdr4000Nits:p(s,4),hdr4000Pq:p(mt(s),6)})}return t}function rs(t,e,n,o,a){const r=[["Shadow Floor",[.025,.028,.036]],["Foliage Mid",[.11,.19,.09]],["Cinema Skin",[.42,.27,.19]],["Neutral 18%",[.18,.18,.18]],["Cyan Sky",[.28,.58,.82]],["Specular Key",[1.65,1.48,1.25]]],s=[];let l=0,i=0;for(let c=0;c<48;c++){const u=Math.floor(c/8),f=c%8/7,[h,v]=r[u],g=.84+.32*f+.05*Math.sin(c*.65),M=[v[0]*g,v[1]*g,v[2]*g],b=pn(M,t,e,n,o),[y]=hn(b,a),d=y[0]*100,m=y[1]*100,w=y[2]*100,x=.2126*d+.7152*m+.0722*w;Math.max(d,m,w)>=98.5&&l++,Math.min(d,m,w)<=2&&i++,s.push({column:c,zone:h,rIre:p(d,2),gIre:p(m,2),bIre:p(w,2),lumaIre:p(x,2)})}return[s,p(100*l/s.length,2),p(100*i/s.length,2)]}function Js(t,e=!0,n=9){const[o,a,r,s]=Wn(t),l=[],i=[],c=[];let u=0;for(let d=0;d<Hn.length;d++){const[m,w]=Hn[d],x=[Y(w[0]),Y(w[1]),Y(w[2])],C=z(re.sRGB,x),D=Nn(C,Zt),I=rt(C),H=Fn(I),K=On(C),J=z(pt.sRGB,x),_=pn(J,o,a,r,s),N=z(ze.sRGB,_),B=Math.min(N[0],N[1],N[2])<-.005||Math.max(N[0],N[1],N[2])>1.05;B&&u++;const[,P]=hn(_,t.targetDisplay),G=[Y(P[0]),Y(P[1]),Y(P[2])],R=z(re.sRGB,G),A=Nn(R,Zt),T=rt(R),de=Fn(T),Be=On(R),be=Qa(K,Be),ke=Ja(I,T);i.push(be),c.push(ke),l.push({index:d+1,name:m,referenceSrgb:[p(w[0],5),p(w[1],5),p(w[2],5)],gradedSrgb:[p(P[0],5),p(P[1],5),p(P[2],5)],referenceXyY:[p(D[0],5),p(D[1],5),p(D[2],5)],gradedXyY:[p(A[0],5),p(A[1],5),p(A[2],5)],referenceOklch:[p(H[0],5),p(H[1],5),p(H[2],2)],gradedOklch:[p(de[0],5),p(de[1],5),p(de[2],2)],deltaE2000:p(be,4),deltaEOklab:p(ke,4),outOfGamut:B})}const f=[...i].sort((d,m)=>d-m),h=Math.min(f.length-1,Math.ceil(.95*f.length)-1),v=ss(),[g,M,b]=rs(o,a,r,s,t.targetDisplay),y=[];if(e){const d=n-1,m=pt[t.workingSpace];let w=0;for(let x=0;x<n;x++){const C=x/d;for(let D=0;D<n;D++){const I=D/d;for(let H=0;H<n;H++){const K=H/d,J=[Y(K),Y(I),Y(C)],_=z(m,J),N=pn(_,o,a,r,s),B=z(ze.sRGB,N),P=Math.min(B[0],B[1],B[2])<-.005||Math.max(B[0],B[1],B[2])>1.05,[G,R]=hn(N,t.targetDisplay),A=[Y(R[0]),Y(R[1]),Y(R[2])],T=rt(z(re.sRGB,A));y.push({index:w++,srcRgb:[p(K,4),p(I,4),p(C,4)],gradedRgb:[p(G[0],5),p(G[1],5),p(G[2],5)],previewSrgb:[p(R[0],5),p(R[1],5),p(R[2],5)],oklabPos:[p(T[0],5),p(T[1],5),p(T[2],5)],outOfGamut:P})}}}}return{grade:t,cdlSlope:[p(o[0],5),p(o[1],5),p(o[2],5)],cdlOffset:[p(a[0],5),p(a[1],5),p(a[2],5)],cdlPower:[p(r[0],5),p(r[1],5),p(r[2],5)],cdlSaturation:p(s,5),meanDeltaE2000:p(i.reduce((d,m)=>d+m,0)/i.length,4),maxDeltaE2000:p(Math.max(...i),4),p95DeltaE2000:p(f[h],4),meanDeltaEOklab:p(c.reduce((d,m)=>d+m,0)/c.length,4),outOfGamutPatchCount:u,highlightClipPct:M,shadowCrushPct:b,patches:l,toneCurve:v,paradeScopes:g,lattice:y}}function is(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;")}function cs(t){const e=t.replace(/[^A-Za-z0-9 _.-]/g,"_").trim();return e.length>0?e:"Prism_ACES20_Master_Grade"}function ls(t,e,n,o,a){const r=is(t);return`<?xml version="1.0" encoding="UTF-8"?>
<ColorDecisionList xmlns="urn:ASC:CDL:v1.01">
  <Description>${r}</Description>
  <ColorDecision>
    <ColorCorrection id="${r}">
      <SOPNode>
        <Slope>${e[0].toFixed(6)} ${e[1].toFixed(6)} ${e[2].toFixed(6)}</Slope>
        <Offset>${n[0].toFixed(6)} ${n[1].toFixed(6)} ${n[2].toFixed(6)}</Offset>
        <Power>${o[0].toFixed(6)} ${o[1].toFixed(6)} ${o[2].toFixed(6)}</Power>
      </SOPNode>
      <SatNode>
        <Saturation>${a.toFixed(6)}</Saturation>
      </SatNode>
    </ColorCorrection>
  </ColorDecision>
</ColorDecisionList>
`}function ds(t){let e=2166136261,n=16777619;for(let o=0;o<t.length;o++){const a=t.charCodeAt(o);e^=a,e=Math.imul(e,16777619),n^=a^o&255,n=Math.imul(n,2246822507)}return(e>>>0).toString(16).padStart(8,"0")+(n>>>0).toString(16).padStart(8,"0")}function er(t,e,n){const o=cs(t),[a,r,s,l]=Wn(n),i=pt[n.workingSpace],[c,u,f]=i[0],[h,v,g]=i[1],[M,b,y]=i[2],d=n.targetDisplay,[m,w,x,C]=Vn[d],D=.18/(.18+C),I=Math.pow(.18*Math.pow(m*D/w-1,1/x),x),H=d==="SDR_100"?.18:.1,K=d==="SDR_100",J=K?ze.sRGB:ze.Rec2020,[_,N,B]=J[0],[P,G,R]=J[1],[A,T,de]=J[2],[Be,be,ke]=a,[Le,Te,$]=r,[je,Ce,ie]=s,Ye=1/m,$e=.18,Qe=1/$e,L=e-1,W=new Float64Array(e),O=new Float64Array(e);for(let ue=0;ue<e;ue++)O[ue]=ue/L,W[ue]=Y(O[ue]);const Z=["# Created by Prism Color Cinema v3.0 (ACES 2.0 Mastering Studio)",`TITLE "${o}"`,`# WorkingSpace: ${n.workingSpace} | TargetDisplay: ${d}`,`LUT_3D_SIZE ${e}`,"DOMAIN_MIN 0.000000 0.000000 0.000000","DOMAIN_MAX 1.000000 1.000000 1.000000"];let Ae=0,q=0;const we=e*e*e;for(let ue=0;ue<e;ue++){const ft=W[ue],lt=O[ue];for(let vt=0;vt<e;vt++){const Nt=W[vt],Ft=O[vt];for(let gt=0;gt<e;gt++){const St=W[gt],Jt=O[gt],Ot=c*St+u*Nt+f*ft,Ht=h*St+v*Nt+g*ft,Ut=M*St+b*Nt+y*ft;let Me=Ot*Be+Le,he=Ht*be+Te,Re=Ut*ke+$;Me=Me>0?$e*Math.pow(Me*Qe,je):0,he=he>0?$e*Math.pow(he*Qe,Ce):0,Re=Re>0?$e*Math.pow(Re*Qe,ie):0;const ee=.2722287168*Me+.6740817658*he+.0536895174*Re;Me=Math.max(ee+l*(Me-ee),0),he=Math.max(ee+l*(he-ee),0),Re=Math.max(ee+l*(Re-ee),0);const Ie=.2722287168*Me+.6740817658*he+.0536895174*Re;let Je=0,et=0,pe=0;if(Ie>1e-9){const De=Ie/(Ie+3.5)*H,xe=1-De;Me=Me*xe+Ie*De,he=he*xe+Ie*De,Re=Re*xe+Ie*De;const Ge=Math.pow(Me,x),bt=Math.pow(he,x),en=Math.pow(Re,x);Je=m*(Ge/(Ge+I))*(Me/(Me+C)),et=m*(bt/(bt+I))*(he/(he+C)),pe=m*(en/(en+I))*(Re/(Re+C))}let yt,wt,dt;if(K){const De=(_*Je+N*et+B*pe)*Ye,xe=(P*Je+G*et+R*pe)*Ye,Ge=(A*Je+T*et+de*pe)*Ye;(De>.999||xe>.999||Ge>.999||De<0||xe<0||Ge<0)&&q++,yt=ge(U(De,0,1)),wt=ge(U(xe,0,1)),dt=ge(U(Ge,0,1))}else{const De=_*Je+N*et+B*pe,xe=P*Je+G*et+R*pe,Ge=A*Je+T*et+de*pe;(De<0||xe<0||Ge<0||De>m||xe>m||Ge>m)&&q++,yt=mt(De),wt=mt(xe),dt=mt(Ge)}Ae+=Math.hypot(yt-Jt,wt-Ft,dt-lt),Z.push(`${yt.toFixed(6)} ${wt.toFixed(6)} ${dt.toFixed(6)}`)}}}const xt=Z.join(`
`)+`
`,qe=[...Z.slice(0,24),`# ... (${we-24} triplets omitted) ...`,...Z.slice(-6)].join(`
`)+`
`;return{title:o,lutSize:e,entryCount:we,lineCount:Z.length,fingerprintHex:ds(xt),meanRgbShift:p(Ae/we,6),clippedEntryPct:p(100*q/we,2),cubePreview:qe,cubeContent:xt,ascCdlXml:ls(o,a,r,s,l)}}function us(t,e=7){let n=re[t];t==="ACEScg"&&(n=V(Kt,n));const o=[],a=[],r=(i,c,u)=>{const f=z(n,[i,c,u]),[h,v,g]=rt(f);return[v*4.2,(h-.5)*2.8,g*4.2]},s=(i,c,u)=>{const f=z(n,[i,c,u]),h=z(it.sRGB,f);return[ge(U(h[0],0,1)),ge(U(h[1],0,1)),ge(U(h[2],0,1))]},l=[(i,c)=>[i,c,0],(i,c)=>[i,c,1],(i,c)=>[i,0,c],(i,c)=>[i,1,c],(i,c)=>[0,i,c],(i,c)=>[1,i,c]];for(const i of l)for(let c=0;c<e;c++){const u=c/e,f=(c+1)/e;for(let h=0;h<e;h++){const v=h/e,g=(h+1)/e,M=i(u,v),b=i(f,v),y=i(f,g),d=i(u,g),m=[M,b,y,M,y,d];for(const w of m){const x=r(w[0],w[1],w[2]),C=s(w[0],w[1],w[2]);o.push(x[0],x[1],x[2]),a.push(C[0],C[1],C[2])}}}return{positions:new Float32Array(o),colors:new Float32Array(a)}}function tr(t){const e=Math.round(U(t[0],0,1)*255).toString(16).padStart(2,"0"),n=Math.round(U(t[1],0,1)*255).toString(16).padStart(2,"0"),o=Math.round(U(t[2],0,1)*255).toString(16).padStart(2,"0");return`#${e}${n}${o}`.toUpperCase()}function nr(t){let e=0;const n=[],o=t.split(/\r?\n/);for(const a of o){const r=a.trim();if(!r||r.startsWith("#"))continue;if(r.startsWith("LUT_3D_SIZE")){e=Number.parseInt(r.split(/\s+/)[1]??"0",10);continue}if(r.startsWith("TITLE")||r.startsWith("DOMAIN_MIN")||r.startsWith("DOMAIN_MAX")||r.startsWith("LUT_1D_SIZE"))continue;const s=r.split(/\s+/);s.length===3&&n.push([Number(s[0]),Number(s[1]),Number(s[2])])}if(e<2||n.length!==e*e*e)throw new Error(`Invalid .cube 3D LUT payload: size=${e}, entries=${n.length}`);return{lutSize:e,table:n}}function or(t,e,n){if(e<2||t.length!==e*e*e)throw new Error("LUT table length must equal lutSize ** 3");const o=e-1,a=U(n[0],0,1)*o,r=U(n[1],0,1)*o,s=U(n[2],0,1)*o,l=Math.floor(a),i=Math.floor(r),c=Math.floor(s),u=Math.min(l+1,e-1),f=Math.min(i+1,e-1),h=Math.min(c+1,e-1),v=a-l,g=r-i,M=s-c,b=e,y=e*e,d=(_,N,B)=>t[B*y+N*b+_],m=d(l,i,c),w=d(u,i,c),x=d(l,f,c),C=d(u,f,c),D=d(l,i,h),I=d(u,i,h),H=d(l,f,h),K=d(u,f,h),J=[0,0,0];for(let _=0;_<3;_++){const N=m[_]+(w[_]-m[_])*v,B=x[_]+(C[_]-x[_])*v,P=D[_]+(I[_]-D[_])*v,G=H[_]+(K[_]-H[_])*v,R=N+(B-N)*g,A=P+(G-P)*g;J[_]=R+(A-R)*M}return J}function ar(t,e){const[n,o,a,r]=Wn(e),s=[Y(U(t[0],0,1)),Y(U(t[1],0,1)),Y(U(t[2],0,1))],l=z(pt[e.workingSpace],s),i=pn(l,n,o,a,r),[c]=hn(i,e.targetDisplay);return[c[0],c[1],c[2]]}const hs=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,ps=`
  precision highp float;

  uniform float uWipeX;
  uniform float uTime;
  uniform vec3 uCdlSlope;
  uniform vec3 uCdlOffset;
  uniform vec3 uCdlPower;
  uniform float uCdlSat;
  uniform float uHalation;
  uniform float uFilmGrain;
  uniform float uTargetMode; // 0.0 = SDR 100, 1.0 = HDR PQ 1000, 2.0 = HDR PQ 4000
  uniform float uSelectedPatch; // 0..23
  uniform vec3 uMacbethLinear[24];

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
      mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // Exact AMPAS S-2016-001 ACEScct log encoding for RAW left side of wipe bar
  float acescctEncScalar(float x) {
    if (x <= 0.0078125) return 10.54023774 * x + 0.07290553;
    return (log2(x) + 9.72) / 17.52;
  }

  vec3 acescctEncodeVec(vec3 c) {
    return vec3(acescctEncScalar(c.r), acescctEncScalar(c.g), acescctEncScalar(c.b));
  }

  // Exact ACES 2.0 Michaelis-Menten + shadow-toe tone scale matching Python & TS twin
  float aces20ToneScalar(float x, float peakNits, float midNits, float pExp) {
    if (x <= 0.0) return 0.0;
    float toe = 0.003;
    float gMid = 0.18 / (0.18 + toe);
    float sigma = 0.18 * pow((peakNits * gMid) / midNits - 1.0, 1.0 / pExp);
    float xp = pow(x, pExp);
    float sp = pow(sigma, pExp);
    return peakNits * (xp / (xp + sp)) * (x / (x + toe));
  }

  vec3 linearToSrgb(vec3 c) {
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
  }

  // Procedural Hollywood DI Reference Mastering Plate in linear scene-referred sRGB/AP1
  // Includes: nocturnal alpine fjord & studio architecture + sculpted skin-tone portrait bust
  // + HDR tungsten/cyan specular lamps (>4.0 linear) + 24-patch MacBeth ColorChecker strip
  vec3 renderCinemaPlateLinear(vec2 uv, out float hdrGlowMask, out bool isSelectedBorder) {
    hdrGlowMask = 0.0;
    isSelectedBorder = false;

    // Lower 20% strip: Calibrated 24-Patch MacBeth ColorChecker (2 rows x 12 columns)
    if (uv.y < 0.205) {
      vec2 stripUv = vec2(uv.x, uv.y / 0.205);
      // Dark anodized frame around strip
      if (stripUv.y > 0.94 || stripUv.y < 0.05 || stripUv.x < 0.015 || stripUv.x > 0.985) {
        return vec3(0.015, 0.016, 0.018);
      }
      vec2 gridUv = vec2((stripUv.x - 0.015) / 0.97, (stripUv.y - 0.05) / 0.89);
      float colF = floor(clamp(gridUv.x, 0.0, 0.9999) * 12.0);
      float rowF = 1.0 - floor(clamp(gridUv.y, 0.0, 0.9999) * 2.0); // top row = 0..11, bottom = 12..23
      vec2 cellUv = fract(vec2(gridUv.x * 12.0, gridUv.y * 2.0));
      int pIdx = int(rowF * 12.0 + colF);

      // Clean dark bevel gutter between ColorChecker tiles
      float border = step(0.06, cellUv.x) * step(cellUv.x, 0.94) * step(0.09, cellUv.y) * step(cellUv.y, 0.91);
      bool isSel = abs(float(pIdx) - uSelectedPatch) < 0.5;
      if (isSel && border < 0.5) {
        isSelectedBorder = true;
        return vec3(1.6, 1.05, 0.18);
      }
      if (border < 0.5) {
        return vec3(0.018, 0.019, 0.022);
      }

      // Fetch exact linear Macbeth color
      vec3 patchCol = vec3(0.18);
      for (int i = 0; i < 24; i++) {
        if (i == pIdx) {
          patchCol = uMacbethLinear[i];
          break;
        }
      }
      // Subtle matte ColorChecker paper vignette inside each tile
      float vgn = 0.96 + 0.04 * (1.0 - length(cellUv - 0.5) * 1.1);
      return patchCol * vgn;
    }

    // Upper 79.5% frame: High-Dynamic-Range Cinema Mastering Plate (2.39:1 feel)
    vec2 fuv = vec2(uv.x, (uv.y - 0.205) / 0.795);

    // 1. Nocturnal Nordic/Alpine Twilight-Cyan Atmospheric Backdrop (ZERO orange sunset monoculture!)
    float skyT = clamp((fuv.y - 0.28) / 0.72, 0.0, 1.0);
    vec3 skyDeep = vec3(0.018, 0.038, 0.088);
    vec3 skyMid  = vec3(0.045, 0.115, 0.205);
    vec3 skyHor  = vec3(0.145, 0.245, 0.315);
    vec3 col = mix(skyHor, mix(skyMid, skyDeep, pow(skyT, 0.85)), smoothstep(0.0, 0.78, skyT));

    // Soft atmospheric cloud wisps
    float cl = vnoise(vec2(fuv.x * 5.2 + uTime * 0.012, fuv.y * 8.5)) * 0.65
             + vnoise(vec2(fuv.x * 11.4 - uTime * 0.008, fuv.y * 16.0)) * 0.35;
    col += vec3(0.08, 0.14, 0.20) * smoothstep(0.45, 0.85, cl) * smoothstep(0.25, 0.65, fuv.y) * 0.65;

    // Distant sculpted alpine ridge silhouette
    float ridge1 = 0.38 + 0.11 * sin(fuv.x * 4.4 + 0.6) + 0.055 * sin(fuv.x * 10.2 - 1.1) + 0.02 * vnoise(vec2(fuv.x * 18.0, 2.0));
    if (fuv.y < ridge1) {
      float ridgeShade = clamp((ridge1 - fuv.y) * 5.5, 0.0, 1.0);
      vec3 rock = mix(vec3(0.045, 0.068, 0.095), vec3(0.022, 0.032, 0.048), ridgeShade);
      // Snow peak highlight along top edge
      float snow = smoothstep(0.04, 0.0, ridge1 - fuv.y) * smoothstep(0.42, 0.52, ridge1);
      col = mix(rock, vec3(0.55, 0.64, 0.74), snow * 0.72);
    }

    // Reflective calm nocturnal fjord water plane below horizon (y < 0.30) — smooth horizontal ripples (zero checkerboard!)
    if (fuv.y < 0.30) {
      float depth = clamp((0.30 - fuv.y) / 0.30, 0.0, 1.0);
      float w1 = sin(fuv.y * 140.0 - uTime * 1.15 + vnoise(vec2(fuv.x * 16.0, fuv.y * 28.0)) * 3.5);
      float w2 = sin(fuv.y * 240.0 + uTime * 0.85 + fuv.x * 6.0);
      float shimmer = 0.55 + 0.30 * w1 + 0.15 * w2;
      col = mix(vec3(0.042, 0.088, 0.135), vec3(0.011, 0.020, 0.034), pow(depth, 0.78));
      col += vec3(0.016, 0.035, 0.056) * shimmer * (1.0 - depth * 0.7);
      // Soft vertical specular reflection columns from practical architectural lights
      float streakWarm = exp(-pow((fuv.x - 0.19) * 16.0, 2.0)) * (0.55 + 0.45 * shimmer);
      float streakCyan = exp(-pow((fuv.x - 0.80) * 14.0, 2.0)) * (0.55 + 0.45 * shimmer);
      col += vec3(1.10, 0.58, 0.16) * streakWarm * (1.0 - depth * 0.42) * 0.65;
      col += vec3(0.16, 0.72, 1.05) * streakCyan * (1.0 - depth * 0.42) * 0.58;
    }

    // 2. Architectural Modernist Waterfront Pavilion (left wing) with warm 3200K tungsten glazing
    if (fuv.x > 0.06 && fuv.x < 0.29 && fuv.y > 0.295 && fuv.y < 0.51) {
      vec2 bUv = vec2((fuv.x - 0.06) / 0.23, (fuv.y - 0.295) / 0.215);
      col = vec3(0.028, 0.032, 0.038);
      float winMask = step(0.10, bUv.x) * step(bUv.x, 0.90) * step(0.16, bUv.y) * step(bUv.y, 0.80);
      float mullion = step(0.07, fract(bUv.x * 4.0)) * step(0.11, fract(bUv.y * 2.0));
      if (winMask * mullion > 0.5) {
        vec3 warmGlow = mix(vec3(1.35, 0.72, 0.24), vec3(2.95, 1.72, 0.68), bUv.y);
        col = warmGlow;
        hdrGlowMask = max(hdrGlowMask, 0.9);
      }
    }

    // 3. Hollywood DI / VFX Lookdev Calibration Rail + Trio (Chrome HDR Ball, 18% Gray Ball, Cinema Skin-Tone Ball)
    // Sleek dark anodized calibration shelf rail grounding the 3 spheres
    if (fuv.x > 0.30 && fuv.x < 0.72 && fuv.y > 0.14 && fuv.y < 0.21) {
      float shelfGrad = clamp((fuv.y - 0.14) / 0.07, 0.0, 1.0);
      col = mix(vec3(0.018, 0.020, 0.024), vec3(0.065, 0.070, 0.080), shelfGrad);
      // Subtle top bevel gleam
      if (fuv.y > 0.198) col += vec3(0.16, 0.17, 0.19);
    }

    // Sphere evaluator helper (aspect-corrected 16:9 UV space)
    vec3 keyDir = normalize(vec3(-0.62, 0.48, 0.62)); // Warm 3600K cinema key
    vec3 rimDir = normalize(vec3(0.76, 0.34, 0.55));  // Cool cyan-D65 rim
    vec3 viewDir = vec3(0.0, 0.0, 1.0);

    // Sphere A (Left-Center): Chrome HDR Mirror Reference Ball (reflects sky, tungsten key, cyan rim)
    vec2 pChrome = (fuv - vec2(0.39, 0.355)) * vec2(1.77, 1.0);
    float dChrome = length(pChrome);
    if (dChrome < 0.145) {
      vec2 np = pChrome / 0.145;
      vec3 N = normalize(vec3(np.x, np.y, sqrt(max(0.005, 1.0 - dot(np, np)))));
      vec3 R = reflect(-viewDir, N);
      vec3 envRefl = R.y >= 0.0
        ? mix(vec3(0.14, 0.24, 0.34), vec3(0.02, 0.045, 0.11), pow(clamp(R.y, 0.0, 1.0), 0.6))
        : mix(vec3(0.06, 0.07, 0.09), vec3(0.015, 0.018, 0.024), pow(clamp(-R.y, 0.0, 1.0), 0.5));
      float specWarm = pow(max(dot(R, keyDir), 0.0), 28.0);
      float specCyan = pow(max(dot(R, rimDir), 0.0), 24.0);
      float horizonStrip = exp(-abs(R.y) * 14.0);
      col = envRefl * 0.95 + vec3(0.35, 0.45, 0.58) * horizonStrip * 0.45;
      col += vec3(5.2, 3.1, 1.3) * specWarm + vec3(0.55, 2.8, 4.4) * specCyan;
      hdrGlowMask = max(hdrGlowMask, specWarm * 1.4);
    }

    // Sphere B (Center): Calibrated Cinema Skin-Tone Porcelain Lookdev Sphere (warm key + subsurface scatter + cyan rim)
    vec2 pSkin = (fuv - vec2(0.51, 0.38)) * vec2(1.77, 1.0);
    float dSkin = length(pSkin);
    if (dSkin < 0.17) {
      vec2 np = pSkin / 0.17;
      vec3 N = normalize(vec3(np.x, np.y, sqrt(max(0.005, 1.0 - dot(np, np)))));
      float ndlKey = max(dot(N, keyDir), 0.0);
      float ndlRim = pow(max(dot(N, rimDir), 0.0), 2.8);
      float fres = pow(1.0 - max(N.z, 0.0), 3.2);
      vec3 H = normalize(keyDir + viewDir);
      float spec = pow(max(dot(N, H), 0.0), 26.0) * 0.38;
      vec3 skinAlbedo = vec3(0.49, 0.285, 0.195);
      float sss = smoothstep(0.0, 0.42, ndlKey) * (1.0 - smoothstep(0.32, 0.85, ndlKey));
      col = skinAlbedo * (0.09 + ndlKey * vec3(1.52, 1.24, 1.02));
      col += vec3(0.28, 0.085, 0.038) * sss;
      col += vec3(1.35, 1.05, 0.78) * spec;
      col += vec3(0.16, 0.68, 1.02) * (ndlRim * 0.58 + fres * 0.34);
    }

    // Sphere C (Right-Center): Calibrated Matte 18% Middle-Gray Diffuse Reference Ball
    vec2 pGray = (fuv - vec2(0.63, 0.355)) * vec2(1.77, 1.0);
    float dGray = length(pGray);
    if (dGray < 0.145) {
      vec2 np = pGray / 0.145;
      vec3 N = normalize(vec3(np.x, np.y, sqrt(max(0.005, 1.0 - dot(np, np)))));
      float ndlKey = max(dot(N, keyDir), 0.0);
      float ndlRim = pow(max(dot(N, rimDir), 0.0), 2.2);
      vec3 grayAlbedo = vec3(0.18, 0.18, 0.18);
      col = grayAlbedo * (0.14 + ndlKey * vec3(1.48, 1.32, 1.15));
      col += vec3(0.12, 0.48, 0.72) * ndlRim * 0.36;
    }

    // 4. Calibrated HDR Practical Specular Lamps (Tungsten Amber Left + Cyan Neon Right, >4.5 linear!)
    float dLampWarm = length((fuv - vec2(0.19, 0.66)) * vec2(1.77, 1.0));
    float dLampCyan = length((fuv - vec2(0.81, 0.62)) * vec2(1.77, 1.0));
    float dLampSpec = length((fuv - vec2(0.74, 0.75)) * vec2(1.77, 1.0));

    float warmCore = exp(-dLampWarm * dLampWarm * 220.0);
    float warmHalo = exp(-dLampWarm * 11.0);
    float cyanCore = exp(-dLampCyan * dLampCyan * 200.0);
    float cyanHalo = exp(-dLampCyan * 10.0);
    float specCore = exp(-dLampSpec * dLampSpec * 320.0);

    col += vec3(5.6, 3.1, 0.95) * warmCore + vec3(0.82, 0.34, 0.08) * warmHalo * 0.46;
    col += vec3(0.85, 3.6, 5.2) * cyanCore + vec3(0.07, 0.44, 0.74) * cyanHalo * 0.42;
    col += vec3(4.2, 4.1, 4.0) * specCore;

    hdrGlowMask = max(hdrGlowMask, clamp(warmHalo * 1.1 + warmCore * 2.0 + specCore, 0.0, 2.0));

    // 5. Subtle 18% Middle-Gray Reference Step-Wedge Strip on top-right corner
    if (fuv.x > 0.72 && fuv.x < 0.96 && fuv.y > 0.86 && fuv.y < 0.94) {
      float stepIdx = floor(((fuv.x - 0.72) / 0.24) * 6.0);
      float evVal = -2.0 + stepIdx * 1.0; // -2, -1, 0 (0.18), +1, +2, +3 EV
      col = vec3(0.18 * pow(2.0, evVal));
    }

    return max(col, vec3(0.0));
  }

  void main() {
    float hdrGlowMask = 0.0;
    bool isSelectedBorder = false;
    vec3 linSrgb = renderCinemaPlateLinear(vUv, hdrGlowMask, isSelectedBorder);

    // Exact sRGB linear -> ACEScg (AP1 D60 Bradford adapted) 3x3 matrix
    mat3 mSrgbToAces = mat3(
      0.613097, 0.070194, 0.020616,
      0.339523, 0.916354, 0.109570,
      0.047379, 0.013452, 0.869815
    );
    // Exact ACEScg (AP1 D60) -> sRGB linear (D65 Bradford adapted) 3x3 matrix
    mat3 mAcesToSrgb = mat3(
      1.705051, -0.130256, -0.024003,
      -0.621792, 1.140805, -0.128969,
      -0.083259, -0.010548, 1.152972
    );

    vec3 acesIn = max(mSrgbToAces * linSrgb, vec3(0.0));

    // LEFT OF WIPE: Flat ACEScct Log-C Raw Negative (ungraded camera latitude)
    vec3 logRaw = clamp(acescctEncodeVec(acesIn), 0.0, 1.0);
    // Subtle flat studio log viewing lift so RAW clearly contrasts against graded right side
    vec3 rawDisplay = mix(vec3(0.11, 0.115, 0.12), logRaw, 0.92);

    // RIGHT OF WIPE: Live GPU ASC-CDL 1.2 + Halation + ACES 2.0 Tone Scale + 35mm Grain
    vec3 cdl = max(acesIn * uCdlSlope + uCdlOffset, vec3(0.0));
    float pivot = 0.18;
    cdl = vec3(
      cdl.r > 0.0 ? pivot * pow(cdl.r / pivot, uCdlPower.r) : 0.0,
      cdl.g > 0.0 ? pivot * pow(cdl.g / pivot, uCdlPower.g) : 0.0,
      cdl.b > 0.0 ? pivot * pow(cdl.b / pivot, uCdlPower.b) : 0.0
    );
    float ap1Luma = dot(cdl, vec3(0.2722287, 0.6740818, 0.0536895));
    cdl = max(vec3(ap1Luma) + uCdlSat * (cdl - vec3(ap1Luma)), vec3(0.0));

    // Physically inspired 35mm red-amber halation scatter around bright HDR emitters
    if (uHalation > 0.001 && hdrGlowMask > 0.01) {
      cdl += vec3(0.85, 0.19, 0.03) * hdrGlowMask * uHalation * 0.42;
    }

    // ACES 2.0 path-to-white chroma compression
    float l2 = dot(cdl, vec3(0.2722287, 0.6740818, 0.0536895));
    float desatStr = uTargetMode < 0.5 ? 0.18 : 0.10;
    float dmix = (l2 / (l2 + 3.5)) * desatStr;
    cdl = mix(cdl, vec3(l2), dmix);

    float peakNits = uTargetMode < 0.5 ? 100.0 : (uTargetMode < 1.5 ? 1000.0 : 4000.0);
    float midNits  = uTargetMode < 0.5 ? 18.0  : (uTargetMode < 1.5 ? 20.0   : 22.0);
    float pExp     = uTargetMode < 0.5 ? 1.25  : (uTargetMode < 1.5 ? 1.18   : 1.15);
    float normDiv  = uTargetMode < 0.5 ? 100.0 : (uTargetMode < 1.5 ? 200.0  : 260.0);

    vec3 toneNits = vec3(
      aces20ToneScalar(cdl.r, peakNits, midNits, pExp),
      aces20ToneScalar(cdl.g, peakNits, midNits, pExp),
      aces20ToneScalar(cdl.b, peakNits, midNits, pExp)
    );
    vec3 dispLin = clamp(mAcesToSrgb * (toneNits / normDiv), 0.0, 1.0);
    vec3 gradedDisplay = linearToSrgb(dispLin);

    // Subtle 35mm monochromatic optical silver-halide film grain
    if (uFilmGrain > 0.001) {
      float g = (hash12(floor(vUv * vec2(720.0, 405.0)) + floor(uTime * 12.0)) - 0.5) * uFilmGrain * 0.085;
      gradedDisplay = clamp(gradedDisplay + vec3(g), 0.0, 1.0);
    }

    // Single-Pass Zero-FBO Wipe Bar evaluation: left = Log-C Raw, right = ACES 2.0 Graded
    float wipeMask = step(uWipeX, vUv.x);
    vec3 finalCol = mix(rawDisplay, gradedDisplay, wipeMask);

    // Highlight selected ColorChecker patch border crisply regardless of wipe side
    if (isSelectedBorder) {
      finalCol = vec3(0.98, 0.68, 0.14);
    }

    // Crisp 2px Kodak-Amber Wipe Hairline + Diamond Center Grip
    float distWipe = abs(vUv.x - uWipeX);
    float divider = 1.0 - smoothstep(0.0015, 0.0032, distWipe);
    float gripDist = abs(vUv.x - uWipeX) * 1.77 + abs(vUv.y - 0.58);
    float gripOuter = 1.0 - smoothstep(0.022, 0.027, gripDist);
    float gripInner = 1.0 - smoothstep(0.011, 0.015, gripDist);

    finalCol = mix(finalCol, vec3(0.96, 0.64, 0.12), divider * 0.95);
    finalCol = mix(finalCol, vec3(0.96, 0.64, 0.12), gripOuter * 0.95);
    finalCol = mix(finalCol, vec3(0.09, 0.09, 0.11), gripInner * 0.9);

    // Subtle anti-reflective matte 4K OLED reference screen glass sheen
    float fresnel = pow(1.0 - max(dot(normalize(vNormalView), normalize(vViewDir)), 0.0), 4.0);
    finalCol += vec3(0.06, 0.07, 0.085) * fresnel;

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;function ms(){const t=Hn.map(([,n])=>new Xe(Y(n[0]),Y(n[1]),Y(n[2]))),e=new Mt({vertexShader:hs,fragmentShader:ps,uniforms:{uWipeX:{value:.44},uTime:{value:0},uCdlSlope:{value:new Xe(1.08,1.01,.92)},uCdlOffset:{value:new Xe(-.005,0,.005)},uCdlPower:{value:new Xe(1.06,1.1,1.14)},uCdlSat:{value:1.14},uHalation:{value:.35},uFilmGrain:{value:.22},uTargetMode:{value:0},uSelectedPatch:{value:1},uMacbethLinear:{value:t}},toneMapped:!1});return e.userData.tvtCustomShader="OpticalBrdfWipeGLSL",e}const fs=`
  attribute vec3 color;
  varying vec3 vColor;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vLocalY;

  void main() {
    vColor = color;
    vLocalY = position.y;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,vs=`
  precision highp float;

  uniform vec3 uAccentColor;
  uniform float uOpacity;
  uniform float uRimPower;
  uniform float uHighlight;

  varying vec3 vColor;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vLocalY;

  void main() {
    vec3 N = normalize(vNormalView);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, uRimPower);

    // Soft perceptual spectral tint blended with space accent rim
    vec3 glassCol = mix(vColor * 0.72 + uAccentColor * 0.28, uAccentColor * 1.25, fresnel * 0.78);
    // Subtle luminance latitude band cue
    float latLine = smoothstep(0.96, 0.995, abs(sin(vLocalY * 7.5)));
    glassCol += uAccentColor * latLine * 0.16;

    float alpha = clamp(uOpacity * (0.28 + 0.95 * fresnel + uHighlight * 0.25), 0.02, 0.62);
    gl_FragColor = vec4(glassCol, alpha);
  }
`;function gs(t,e,n=2.4){const o=new Mt({vertexShader:fs,fragmentShader:vs,uniforms:{uAccentColor:{value:new ye(t)},uOpacity:{value:e},uRimPower:{value:n},uHighlight:{value:0}},transparent:!0,depthWrite:!1,side:Un,blending:va});return o.userData.tvtCustomShader="GamutFresnelHullGLSL",o}const ws=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,Ms=`
  precision highp float;

  uniform vec3 uBeamColor;
  uniform float uIntensity;
  uniform float uTime;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    // vUv.y = 1 near projector lens aperture, 0 at cinema screen wall
    float axial = pow(clamp(vUv.y, 0.0, 1.0), 1.45) * smoothstep(0.0, 0.22, vUv.y);
    float edgeSoft = pow(clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0), 1.5);
    float dust = 0.88 + 0.12 * sin(vUv.y * 28.0 - uTime * 0.9 + vUv.x * 18.0);
    float alpha = clamp(axial * edgeSoft * uIntensity * dust, 0.0, 0.24);
    gl_FragColor = vec4(uBeamColor, alpha);
  }
`;function xs(){const t=new Mt({vertexShader:ws,fragmentShader:Ms,uniforms:{uBeamColor:{value:new ye("#b8d9ff")},uIntensity:{value:.14},uTime:{value:0}},transparent:!0,depthWrite:!1,side:Un,blending:mo});return t.userData.tvtCustomShader="OpticalFilmGateProjectionGLSL",t}const Ss=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ys=`
  precision highp float;

  uniform vec3 uBiasColor;
  uniform float uIntensity;

  varying vec2 vUv;

  float dither(vec2 p) {
    return (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  }

  void main() {
    vec2 c = (vUv - 0.5) * vec2(2.0, 2.0);
    float d = length(c * vec2(0.95, 1.15));
    float halo = exp(-d * d * 2.15) * (1.0 - smoothstep(0.68, 1.02, d));
    vec3 col = uBiasColor * halo * uIntensity + dither(vUv * 512.0);
    float alpha = clamp(halo * 0.58, 0.0, 0.65);
    gl_FragColor = vec4(col, alpha);
  }
`;function bs(){const t=new Mt({vertexShader:Ss,fragmentShader:ys,uniforms:{uBiasColor:{value:new ye("#b8c8dc")},uIntensity:{value:.55}},transparent:!0,depthWrite:!1,blending:mo});return t.userData.tvtCustomShader="DarkroomBiasHaloGLSL",t}const Cs=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,Rs=`
  precision highp float;

  uniform vec3 uRingColor;
  uniform float uGlowStrength;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    float ndotv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndotv, 1.6);
    float tick = 0.85 + 0.15 * sin(vUv.x * 6.2831853 * 24.0);
    vec3 col = uRingColor * (0.55 + 0.85 * rim) * tick * uGlowStrength;
    gl_FragColor = vec4(col, 1.0);
  }
`;function Bn(t){const e=new Mt({vertexShader:Cs,fragmentShader:Rs,uniforms:{uRingColor:{value:new ye(t)},uGlowStrength:{value:1.15}}});return e.userData.tvtCustomShader="ConsoleTrackballGlowGLSL",e}function co(t,e,n,o,a,r=.025){const s=new fo,l=[],i=new In(42,24,16),c=new Mt({side:wa,depthWrite:!1,uniforms:{uZenith:{value:new ye(e)},uHorizon:{value:new ye(n)},uGround:{value:new ye(o)}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      varying vec3 vWorldDir;
      void main() {
        float h = vWorldDir.y;
        vec3 col = h >= 0.0
          ? mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.55))
          : mix(uHorizon * 0.72, uGround, pow(clamp(-h, 0.0, 1.0), 0.45));
        gl_FragColor = vec4(col, 1.0);
      }
    `});s.add(new E(i,c)),l.push(i,c);const u=new dn(1,1);l.push(u);for(const h of a){const v=new ye(h.colorHex).multiplyScalar(h.intensity),g=new vo({color:v,side:Un,toneMapped:!1}),M=new E(u,g);M.position.set(h.position[0],h.position[1],h.position[2]),M.scale.set(h.size[0],h.size[1],1),M.lookAt(h.lookAt[0],h.lookAt[1],h.lookAt[2]),s.add(M),l.push(g)}const f=t.fromScene(s,r);for(const h of l)h.dispose();return f}class Ds{constructor(e){k(this,"targets");k(this,"activeMode",null);k(this,"isDisposed",!1);const n=new ga(e);n.compileEquirectangularShader(),this.targets={"d65-mastering":co(n,"#0c0d10","#181a1f","#0a0a0c",[{position:[-6,18,2],lookAt:[-2,0,0],size:[3.2,22],colorHex:"#e8f2ff",intensity:4.4},{position:[6,18,2],lookAt:[2,0,0],size:[3,22],colorHex:"#dcecff",intensity:3.8},{position:[16,6,11],lookAt:[0,1,0],size:[11,3.6],colorHex:"#f5a536",intensity:2.3},{position:[-18,7,-10],lookAt:[0,1,0],size:[14,3.6],colorHex:"#55c2e6",intensity:2}],.022),"tungsten-print":co(n,"#120d0a","#221811","#0c0907",[{position:[-5,18,2],lookAt:[-2,0,0],size:[4,22],colorHex:"#ffd196",intensity:4.5},{position:[6,18,2],lookAt:[2,0,0],size:[3.6,20],colorHex:"#ffb969",intensity:3.6},{position:[17,6,10],lookAt:[0,1,0],size:[14,4.2],colorHex:"#ff9e3d",intensity:2.8},{position:[-18,8,-10],lookAt:[0,1,0],size:[12,4],colorHex:"#7b8ba6",intensity:1.5}],.026)},n.dispose()}applyToScene(e,n,o,a,r){this.isDisposed||(this.activeMode!==n&&(e.environment=this.targets[n].texture,this.activeMode=n),n==="d65-mastering"?(e.environmentIntensity=.98,o&&(o.color.set("#edf4ff"),o.intensity=2.35,o.position.set(5.5,9.2,6.4)),a&&(a.color.set("#b6c6dc"),a.groundColor.set("#1a191b"),a.intensity=.72),r&&(r.toneMappingExposure=1.06)):(e.environmentIntensity=1.06,o&&(o.color.set("#ffd199"),o.intensity=2.55,o.position.set(-4.8,8.8,6.2)),a&&(a.color.set("#f2c89b"),a.groundColor.set("#1c1410"),a.intensity=.78),r&&(r.toneMappingExposure=1.1)))}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets["d65-mastering"].dispose(),this.targets["tungsten-print"].dispose())}}class ks{constructor(){k(this,"resources",new Set);k(this,"trackedTextures",0)}track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof un&&(this.trackedTextures+=1)),e}trackMany(e){for(const n of e)this.track(n)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function qt(t,e,n,o){const a=(t%n+n)%n,r=(e%n+n)%n;let s=a*374761393+r*668265263+o*1442695041|0;return s=(s^s>>>13)*1274126177|0,s=s^s>>>16,(s>>>0)/4294967295}function lo(t){return t*t*t*(t*(t*6-15)+10)}function jn(t,e,n,o){const a=Math.max(1,Math.round(n)),r=t*a,s=e*a,l=Math.floor(r),i=Math.floor(s),c=lo(r-l),u=lo(s-i),f=qt(l,i,a,o),h=qt(l+1,i,a,o),v=qt(l,i+1,a,o),g=qt(l+1,i+1,a,o),M=f+(h-f)*c,b=v+(g-v)*c;return M+(b-M)*u}function It(t,e,n,o,a,r=.5){let s=0,l=.5,i=0,c=n;for(let u=0;u<o;u++)s+=l*jn(t,e,c,a+u*97),i+=l,c*=2,l*=r;return i>0?s/i:0}function F(t){const e=Math.round(t*255);return e<0?0:e>255?255:e}function ct(t){return t<0?0:t>1?1:t}function Ln(t,e,n){return t+(e-t)*n}function We(t){return new Uint8Array(new ArrayBuffer(t*t*4))}function As(t,e,n){const o=We(e),a=e-1,r=(e&a)===0,s=Math.min(n,.65),l=(i,c)=>{const u=r?i&a:(i%e+e)%e,f=r?c&a:(c%e+e)%e;return t[f*e+u]};for(let i=0;i<e;i++)for(let c=0;c<e;c++){const u=l(c-1,i-1),f=l(c,i-1),h=l(c+1,i-1),v=l(c-1,i),g=l(c+1,i),M=l(c-1,i+1),b=l(c,i+1),y=l(c+1,i+1),d=(h+2*g+y-(u+2*v+M))*s,m=(M+2*b+y-(u+2*f+h))*s,w=-d,x=-m,C=1,D=1/Math.hypot(w,x,C),I=(i*e+c)*4;o[I]=F(w*D*.5+.5),o[I+1]=F(x*D*.5+.5),o[I+2]=F(C*D*.5+.5),o[I+3]=255}return o}function rn(t,e,n,o,a){const r=new Ma(t,e,e,xa,Sa);return r.colorSpace=n,r.wrapS=ao,r.wrapT=ao,r.repeat.set(Math.max(.35,o),Math.max(.35,a)),r.magFilter=ya,r.minFilter=ba,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}function mn(t,e,n,o,a,r,s){const l=Math.max(.35,r.repeatX??1),i=Math.max(.35,r.repeatY??1),c=Math.min(.65,r.normalStrength??.55),u=As(o,e,c),f=rn(n,e,go,l,i),h=rn(u,e,Dn,l,i),v=rn(a,e,Dn,l,i),g=s?rn(s,e,Dn,l,i):void 0,M=[f,h,v];g&&M.push(g),r.registry&&r.registry.trackMany(M);const b={id:t,size:e,map:f,normalMap:h,roughnessMap:v,metalnessMap:g,setRepeat(y,d){const m=Math.max(.35,y),w=Math.max(.35,d);for(const x of M)x.repeat.set(m,w);return b},dispose(){for(const y of M)y.dispose()}};return b}function ht(t,e=1.4){t.computeVertexNormals();const n=t.getAttribute("position"),o=t.getAttribute("normal");if(!n||!o)return;const a=new Float32Array(n.count*2),r=1/Math.max(.25,e);for(let s=0;s<n.count;s++){const l=n.getX(s),i=n.getY(s),c=n.getZ(s),u=Math.abs(o.getX(s)),f=Math.abs(o.getY(s)),h=Math.abs(o.getZ(s));f>=u&&f>=h?(a[s*2]=l*r,a[s*2+1]=c*r):u>=h?(a[s*2]=c*r,a[s*2+1]=i*r):(a[s*2]=l*r,a[s*2+1]=i*r)}t.setAttribute("uv",new _t(a,2))}function Es(t={}){const e=t.size??256,n=t.seed??202,o=We(e),a=We(e),r=new Float32Array(e*e);for(let s=0;s<e;s++){const l=s/e,i=l*4%1,c=i<.012||i>.988?1:0;for(let u=0;u<e;u++){const f=u/e,h=f*4%1,v=h<.012||h>.988?1:0,g=Math.max(v,c),M=It(f,l,10,4,n+11,.52),y=.145+(It(f,l,3,3,n+47,.5)-.5)*.045+(M-.5)*.035,d=ct(y-g*.05),m=(s*e+u)*4;o[m]=F(d),o[m+1]=F(d*1.01),o[m+2]=F(d*1.04),o[m+3]=255;const w=F(ct(.56+(1-M)*.16+g*.18));a[m]=w,a[m+1]=w,a[m+2]=w,a[m+3]=255,r[s*e+u]=ct(.55+(M-.5)*.22-g*.35)}}return mn("darkroom-concrete",e,o,r,a,{normalStrength:.48,...t})}function uo(t={}){const e=t.size??256,n=t.seed??303,o=t.preset??"anodized-obsidian",a=t.flutedRibs??(o==="fluted-bronze"?16:0),s={"fluted-bronze":{base:[.68,.5,.28],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.5],metal:.94,roughBase:.24},"brushed-titanium":{base:[.56,.59,.63],metal:.92,roughBase:.28},"anodized-obsidian":{base:[.16,.17,.19],metal:.84,roughBase:.34}}[o],l=We(e),i=We(e),c=We(e),u=new Float32Array(e*e);for(let f=0;f<e;f++){const h=f/e;for(let v=0;v<e;v++){const g=v/e,M=It(g*10,h*.4,8,3,n,.52),b=jn(g*36,h*1.5,4,n+41),y=a>0?.5+.5*Math.cos(g*a*Math.PI*2):.5,d=It(g,h,4,3,n+83,.5),m=.88+M*.16+(y-.5)*.12-(1-d)*.05,w=(f*e+v)*4;l[w]=F(s.base[0]*m),l[w+1]=F(s.base[1]*m),l[w+2]=F(s.base[2]*m),l[w+3]=255;const x=F(ct(s.roughBase+(M-.5)*.12+(b-.5)*.06+(1-y)*.06));i[w]=x,i[w+1]=x,i[w+2]=x,i[w+3]=255;const C=F(ct(s.metal-(1-d)*.06));c[w]=C,c[w+1]=C,c[w+2]=C,c[w+3]=255,u[f*e+v]=ct(.45+y*.36+(M-.5)*.14)}}return mn(`brushed-metal-${o}`,e,l,u,i,{normalStrength:a>0?.58:.46,...t},c)}function Ps(t={}){const e=t.size??256,n=t.seed??606,o=t.preset??"walnut-slat",a=t.planks??6,s={"smoked-oak":{light:[.28,.21,.16],dark:[.13,.095,.075],rough:.58},"walnut-slat":{light:[.34,.23,.15],dark:[.15,.1,.07],rough:.48}}[o],l=We(e),i=We(e),c=new Float32Array(e*e);for(let u=0;u<e;u++){const f=u/e;for(let h=0;h<e;h++){const v=h/e,g=Math.floor(v*a),M=v*a%1,b=M<.03||M>.97?1:0,y=qt(g,5,32,n)*3.7,d=It(v*1.4,f*.4,4,3,n+g*13,.5),m=(v*a*1.2+d*2.1+y)*Math.PI*2,w=.5+.5*Math.sin(m),x=jn(v*32,f*4,4,n+71),C=ct(Math.pow(w,.78)*.78+x*.22),D=(u*e+h)*4;l[D]=F(Ln(s.dark[0],s.light[0],C)*(1-b*.5)),l[D+1]=F(Ln(s.dark[1],s.light[1],C)*(1-b*.5)),l[D+2]=F(Ln(s.dark[2],s.light[2],C)*(1-b*.5)),l[D+3]=255;const I=F(ct(s.rough+(1-C)*.16+b*.2));i[D]=I,i[D+1]=I,i[D+2]=I,i[D+3]=255,c[u*e+h]=ct(.55+(C-.5)*.2-b*.42)}}return mn(`wood-${o}`,e,l,c,i,{normalStrength:.52,...t})}function Ts(t={}){const e=t.size??256,n=t.seed??707,o=t.holesPerTile??6,a=We(e),r=We(e),s=We(e),l=new Float32Array(e*e);for(let i=0;i<e;i++){const c=i/e,u=c*o%1-.5;for(let f=0;f<e;f++){const h=f/e,v=h*o%1-.5,g=Math.hypot(v,u),M=It(h*2,c*12,6,3,n,.5),b=g<.12,y=!b&&g<.175,d=(i*e+f)*4;if(b)a[d]=F(.03),a[d+1]=F(.035),a[d+2]=F(.04),a[d+3]=255,r[d]=r[d+1]=r[d+2]=F(.84),r[d+3]=255,s[d]=s[d+1]=s[d+2]=F(.25),s[d+3]=255,l[i*e+f]=.12;else if(y)a[d]=F(.48),a[d+1]=F(.5),a[d+2]=F(.53),a[d+3]=255,r[d]=r[d+1]=r[d+2]=F(.24),r[d+3]=255,s[d]=s[d+1]=s[d+2]=F(.92),s[d+3]=255,l[i*e+f]=.35+(g-.12)/.055*.45;else{const m=.12+M*.035;a[d]=F(m),a[d+1]=F(m*1.02),a[d+2]=F(m*1.06),a[d+3]=255;const w=F(.36+M*.1);r[d]=r[d+1]=r[d+2]=w,r[d+3]=255;const x=F(.82);s[d]=s[d+1]=s[d+2]=x,s[d+3]=255,l[i*e+f]=.82+(M-.5)*.04}}}return mn("optical-breadboard",e,a,l,r,{normalStrength:.54,...t},s)}const Gt={DUAL_HERO:{pos:[.35,2.52,6.75],target:[.22,2.02,-1.05]},WALL_WIPE:{pos:[-1.85,2.34,2.45],target:[-1.95,2.28,-1.65]},GAMUT_MACRO:{pos:[4.65,2.75,2.35],target:[2.72,2.15,-.58]},LUT_WARP:{pos:[1.35,3.62,1.85],target:[2.72,2.15,-.58]}};function Eo(t,e,n,o=40,a=16){const r=new dn(t,e,o,a),s=r.getAttribute("position");for(let l=0;l<s.count;l++){const c=s.getX(l)/n,u=Math.sin(c)*n,f=n-Math.cos(c)*n;s.setXYZ(l,u,s.getY(l),f)}return r.computeVertexNormals(),r}function Gs(t,e,n,o=.12){const a=Eo(t+o*2,e+o*2,n+.08,36,12);return a.translate(0,0,-.055),a}function _s(t,e,n,o){t.background=new ye("#141518"),t.fog=new kn("#141518",.032);const a=new Ds(e),r=256,s=Es({size:r,repeatX:5,repeatY:4,registry:n}),l=Ps({size:r,preset:"walnut-slat",repeatX:1,repeatY:2,registry:n}),i=uo({size:r,preset:"anodized-obsidian",repeatX:2,repeatY:2,registry:n}),c=uo({size:r,preset:"fluted-bronze",repeatX:3,repeatY:1,registry:n}),u=Ts({size:r,repeatX:3,repeatY:3,registry:n}),f=n.track(new Ue({map:s.map,normalMap:s.normalMap,normalScale:new X(.22,.22),roughnessMap:s.roughnessMap,roughness:.78,metalness:.14})),h=n.track(new Ue({map:l.map,normalMap:l.normalMap,normalScale:new X(.24,.24),roughnessMap:l.roughnessMap,roughness:.62,metalness:.06})),v=n.track(new Ue({map:i.map,normalMap:i.normalMap,normalScale:new X(.22,.22),roughnessMap:i.roughnessMap,metalnessMap:i.metalnessMap,roughness:.38,metalness:.85})),g=n.track(new Ue({map:c.map,normalMap:c.normalMap,normalScale:new X(.24,.24),roughnessMap:c.roughnessMap,metalnessMap:c.metalnessMap,roughness:.3,metalness:.92})),M=n.track(new Ue({map:u.map,normalMap:u.normalMap,normalScale:new X(.24,.24),roughnessMap:u.roughnessMap,metalnessMap:u.metalnessMap,roughness:.42,metalness:.82})),b=n.track(new Ue({color:"#16171a",roughness:.94,metalness:.04})),y=n.track(new Ue({color:"#e6f0ff",emissive:new ye("#c8dfff"),emissiveIntensity:1.4,roughness:.2,metalness:.1})),d=new Ca("#b6c6dc","#1a191b",.72);t.add(d);const m=new Ra("#edf4ff",2.35);m.position.set(5.5,9.2,6.4),m.castShadow=!0;const w=o?512:2048;m.shadow.mapSize.set(w,w),m.shadow.camera.near=1,m.shadow.camera.far=26,m.shadow.camera.left=-8.5,m.shadow.camera.right=8.5,m.shadow.camera.top=7.5,m.shadow.camera.bottom=-3.5,m.shadow.bias=-5e-4,t.add(m),a.applyToScene(t,"d65-mastering",m,d,e);const x=new ut;t.add(x);const C=n.track(new dn(24,18,1,1)),D=new E(C,f);D.rotation.x=-Math.PI/2,D.receiveShadow=!0,x.add(D);const I=n.track(new ve(10.8,.015,.06)),H=new E(I,g);H.position.set(.3,.008,.65);const K=new E(I,g);K.position.set(.3,.008,-2.55),x.add(H,K);const J=n.track(new ve(16.5,6.4,.25)),_=new E(J,b);_.position.set(.4,3.2,-3.25),_.receiveShadow=!0,x.add(_);const N=n.track(new ve(.24,6.4,10.5)),B=new E(N,b);B.position.set(-7.6,3.2,1.4);const P=new E(N,b);P.position.set(8.3,3.2,1.4),x.add(B,P);const G=52,R=n.track(new ve(.11,5.8,.14));ht(R,1.6);const A=new Bt(R,h,G);A.castShadow=!1,A.receiveShadow=!0;const T=new so;for(let S=0;S<G;S++){const Ee=-7.2+S/(G-1)*15.1;T.position.set(Ee,3.05,-3.08),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.updateMatrix(),A.setMatrixAt(S,T.matrix)}A.instanceMatrix.needsUpdate=!0,x.add(A);const de=n.track(new ve(16.6,.24,11)),Be=new E(de,b);Be.position.set(.4,6.15,.8),x.add(Be);const be=n.track(new ve(11.4,.16,.22)),ke=new E(be,v);ke.position.set(.3,5.82,-.6);const Le=new E(be,v);Le.position.set(.3,5.82,2),x.add(ke,Le);const Te=n.track(new ve(3.8,.045,.14)),$=new E(Te,y);$.position.set(-2.1,5.72,-.6);const je=new E(Te,y);je.position.set(2.7,5.72,-.6),x.add($,je);const Ce=new ut;Ce.position.set(-1.95,5.38,2),x.add(Ce);const ie=n.track(new Tt(.08,.11,.48,16)),Ye=new E(ie,v);Ye.position.set(0,.24,0),Ce.add(Ye);const $e=n.track(new ve(.76,.34,.92));ht($e,.9);const Qe=new E($e,v);Qe.position.set(0,-.05,0),Ce.add(Qe);const L=[new X(0,0),new X(.14,0),new X(.145,.12),new X(.165,.16),new X(.165,.29),new X(.135,.33),new X(.115,.33),new X(.115,.26)],W=n.track(new An(L,28)),O=new E(W,g);O.rotation.x=-Math.PI/2-.56,O.position.set(0,-.1,-.42),Ce.add(O);const Z=n.track(new Tt(.12,1.55,4.45,28,1,!0)),Ae=n.track(xs()),q=new E(Z,Ae);q.position.set(-1.95,3.76,.22),q.rotation.x=.88,t.add(q);const we=new ut;we.position.set(-1.95,2.34,-1.78),we.rotation.y=.14,t.add(we);const xt=n.track(new dn(7.2,4.4)),qe=n.track(bs()),ue=new E(xt,qe);ue.position.set(0,0,-.32),we.add(ue);const ft=5.15,lt=2.95,vt=11.5,Nt=n.track(Gs(ft,lt,vt,.13)),Ft=new E(Nt,v);Ft.castShadow=!0,Ft.receiveShadow=!0,we.add(Ft);const gt=n.track(new ve(ft+.18,.045,.08)),St=new E(gt,g);St.position.set(0,lt*.5+.13,.02);const Jt=new E(gt,g);Jt.position.set(0,-lt*.5-.13,.02),we.add(St,Jt);const Ot=n.track(new ve(.22,.82,.34));ht(Ot,.8);const Ht=new E(Ot,v);Ht.position.set(-1.65,-lt*.5-.52,-.05),Ht.castShadow=!0;const Ut=new E(Ot,v);Ut.position.set(1.65,-lt*.5-.52,-.05),Ut.castShadow=!0;const Me=n.track(new ve(4.4,.14,.72));ht(Me,1);const he=new E(Me,v);he.position.set(0,-2.27,-.04),he.receiveShadow=!0,we.add(Ht,Ut,he);const Re=n.track(Eo(ft,lt,vt,40,16)),ee=n.track(ms()),Ie=new E(Re,ee);Ie.position.set(0,0,.02),Ie.name="cinema-wall-4k",we.add(Ie);const Je=2.72,et=-.58,pe=new ut;pe.position.set(Je,0,et),t.add(pe);const yt=[new X(0,0),new X(1.62,0),new X(1.58,.11),new X(1.42,.16),new X(1.36,.56),new X(1.48,.64),new X(1.48,.76),new X(0,.76)],wt=n.track(new An(yt,48));ht(wt,1.2);const dt=new E(wt,v);dt.castShadow=!0,dt.receiveShadow=!0,pe.add(dt);const De=n.track(new Tt(1.42,1.44,.04,48)),xe=new E(De,M);xe.position.set(0,.78,0),xe.receiveShadow=!0,pe.add(xe);const Ge=n.track(new ro(1.46,.036,14,64)),bt=new E(Ge,g);bt.rotation.x=Math.PI/2,bt.position.set(0,.75,0),pe.add(bt);const en=n.track(new Tt(.11,.16,.14,24)),Yn=new E(en,g);Yn.position.set(0,.85,0);const To=n.track(new Tt(.018,.024,.34,16)),$n=new E(To,v);$n.position.set(0,1.02,0),pe.add(Yn,$n);const Go=n.track(new Da(1.88,36)),_o=n.track(new vo({color:"#07080a",transparent:!0,opacity:.45,depthWrite:!1})),fn=new E(Go,_o);fn.rotation.x=-Math.PI/2,fn.position.set(0,.005,0),pe.add(fn);const tt=new ut;tt.position.set(0,2.18,0),tt.scale.setScalar(.84),pe.add(tt);const Bo=n.track(new on().setFromPoints([new Xe(0,-1.48,0),new Xe(0,1.48,0)])),Lo=n.track(new En({color:"#d1d5db",transparent:!0,opacity:.55}));tt.add(new wo(Bo,Lo));const Io={sRGB:{hex:"#e5e7eb",opacity:.16,rim:2.2},DisplayP3:{hex:"#ec4899",opacity:.2,rim:2.4},Rec2020:{hex:"#06b6d4",opacity:.22,rim:2.6},ACEScg:{hex:"#f59e0b",opacity:.26,rim:2.8}},Ct={},vn={};for(const S of["sRGB","DisplayP3","Rec2020","ACEScg"]){const{positions:ce,colors:Ee}=us(S,10),_e=n.track(new on);_e.setAttribute("position",new _t(ce,3)),_e.setAttribute("color",new _t(Ee,3)),_e.computeVertexNormals();const Pe=Io[S],jt=n.track(gs(Pe.hex,Pe.opacity,Pe.rim)),He=new E(_e,jt);He.renderOrder=S==="ACEScg"?4:S==="Rec2020"?3:S==="DisplayP3"?2:1,Ct[S]=He,vn[S]=jt,tt.add(He)}const Xt=new ut;tt.add(Xt);const Se=9,Rt=Se*Se*Se,No=n.track(new ka(.038,0)),Fo=n.track(new Ue({color:"#ffffff",roughness:.28,metalness:.15})),Ne=new Bt(No,Fo,Rt);Ne.instanceMatrix.setUsage(Aa);const qn=new ye("#888888");for(let S=0;S<Rt;S++)Ne.setColorAt(S,qn);Ne.instanceColor&&(Ne.instanceColor.needsUpdate=!0),Xt.add(Ne);const Kn=3*(Se-1)*Se*Se*2,Oo=new Float32Array(Kn*3),Ho=new Float32Array(Kn*3),gn=n.track(new on);gn.setAttribute("position",new _t(Oo,3)),gn.setAttribute("color",new _t(Ho,3));const Uo=n.track(new En({vertexColors:!0,transparent:!0,opacity:.26})),Dt=new io(gn,Uo);Xt.add(Dt);const zt=new ut;tt.add(zt);const Xo=n.track(new In(.056,14,10)),zo=n.track(new Ue({color:"#ffffff",roughness:.22,metalness:.1})),Fe=new Bt(Xo,zo,24);Fe.name="macbeth-beacons";for(let S=0;S<24;S++)Fe.setColorAt(S,qn);Fe.instanceColor&&(Fe.instanceColor.needsUpdate=!0),zt.add(Fe);const Vo=new Float32Array(144),Zn=n.track(new on);Zn.setAttribute("position",new _t(Vo,3));const Wo=n.track(new En({color:"#f59e0b",transparent:!0,opacity:.85})),tn=new io(Zn,Wo);zt.add(tn);const Oe=new ut;Oe.position.set(-.25,0,2.38),t.add(Oe);const wn=n.track(new ve(.32,.72,.92));ht(wn,.8);const Mn=new E(wn,v);Mn.position.set(-1.55,.36,0),Mn.castShadow=!0;const xn=new E(wn,v);xn.position.set(1.55,.36,0),xn.castShadow=!0,Oe.add(Mn,xn);const Qn=n.track(new ve(3.85,.1,1.18));ht(Qn,1.2);const nn=new E(Qn,v);nn.position.set(0,.76,0),nn.castShadow=!0,nn.receiveShadow=!0,Oe.add(nn);const jo=n.track(new ve(3.52,.04,.86)),Sn=new E(jo,M);Sn.position.set(0,.83,-.04),Sn.rotation.x=.08,Oe.add(Sn);const Jn=n.track(new ve(3.75,.075,.16));ht(Jn,1.1);const eo=new E(Jn,h);eo.position.set(0,.835,.49),Oe.add(eo);const Yo=[new X(.18,0),new X(.24,0),new X(.25,.045),new X(.21,.06),new X(.17,.042)],$o=n.track(new An(Yo,32)),qo=n.track(new In(.155,24,18)),Ko=n.track(new ro(.215,.014,10,36)),Zo=n.track(new Ue({color:"#c7cbd1",roughness:.18,metalness:.72})),Vt=[n.track(Bn("#38bdf8")),n.track(Bn("#f59e0b")),n.track(Bn("#f97316"))],to=[],Qo=[-1.02,0,1.02],Jo=["trackball-lift","trackball-gamma","trackball-gain"];for(let S=0;S<3;S++){const ce=Qo[S],Ee=new E($o,g);Ee.position.set(ce,.84,.06),Ee.rotation.x=.08,Oe.add(Ee);const _e=new E(Ko,Vt[S]);_e.position.set(ce,.895,.06),_e.rotation.x=Math.PI/2+.08,Oe.add(_e);const Pe=new E(qo,Zo);Pe.position.set(ce,.915,.06),Pe.name=Jo[S],Pe.castShadow=!0,Oe.add(Pe),to.push(Pe)}const ea=n.track(new Tt(.042,.048,.075,18)),yn=new Bt(ea,g,12);for(let S=0;S<12;S++){const ce=-1.48+S*.27;T.position.set(ce,.885,-.31),T.rotation.set(.08,0,0),T.scale.set(1,1,1),T.updateMatrix(),yn.setMatrixAt(S,T.matrix)}yn.instanceMatrix.needsUpdate=!0,Oe.add(yn);const ta=n.track(new ve(.062,.025,.048)),na=n.track(new Ue({color:"#22252b",emissive:new ye("#f59e0b"),emissiveIntensity:.22,roughness:.45,metalness:.3})),bn=new Bt(ta,na,24);for(let S=0;S<2;S++)for(let ce=0;ce<12;ce++){const Ee=S*12+ce;T.position.set(-1.42+ce*.258,.865-S*.005,-.18+S*.085),T.rotation.set(.08,0,0),T.scale.set(1,1,1),T.updateMatrix(),bn.setMatrixAt(Ee,T.matrix)}bn.instanceMatrix.needsUpdate=!0,Oe.add(bn);const Ke=new so,Wt=new ye,nt=new Float32Array(Rt*3),ot=new Float32Array(Rt*3),Cn=S=>[S[1]*3.85,(S[0]-.5)*2.55,S[2]*3.85];return{pmrem:a,keyLight:m,hemiLight:d,wallMesh:Ie,wallMaterial:ee,biasHaloMaterial:qe,projectorBeamMesh:q,projectorBeamMaterial:Ae,trackballRingMats:Vt,trackballMeshes:to,gamutTurntable:tt,hullMeshes:Ct,hullMaterials:vn,latticeInstanced:Ne,latticeLines:Dt,latticeGroup:Xt,patchInstanced:Fe,patchShiftLines:tn,patchGroup:zt,syncGradeState:(S,ce,Ee,_e,Pe,jt,He,oa)=>{a.applyToScene(t,jt,m,d,oa);const kt=t.background instanceof ye?t.background:null;jt==="d65-mastering"?(kt==null||kt.set("#141518"),t.fog instanceof kn&&t.fog.color.set("#141518"),qe.uniforms.uBiasColor.value.set("#bcd2ea"),qe.uniforms.uIntensity.value=.56,Ae.uniforms.uBeamColor.value.set("#b8d9ff"),Ae.uniforms.uIntensity.value=.14):(kt==null||kt.set("#1e1510"),t.fog instanceof kn&&t.fog.color.set("#1e1510"),qe.uniforms.uBiasColor.value.set("#ff9f43"),qe.uniforms.uIntensity.value=.92,Ae.uniforms.uBeamColor.value.set("#ffc67a"),Ae.uniforms.uIntensity.value=.22),ee.uniforms.uWipeX.value=ce,ee.uniforms.uCdlSlope.value.set(...S.cdlSlope),ee.uniforms.uCdlOffset.value.set(...S.cdlOffset),ee.uniforms.uCdlPower.value.set(...S.cdlPower),ee.uniforms.uCdlSat.value=S.cdlSaturation,ee.uniforms.uHalation.value=Ee,ee.uniforms.uFilmGrain.value=_e,ee.uniforms.uTargetMode.value=S.grade.targetDisplay==="SDR_100"?0:S.grade.targetDisplay==="HDR_PQ_1000"?1:2,ee.uniforms.uSelectedPatch.value=Pe;const[aa,sa,ra]=S.grade.lift,[ia,ca,la]=S.grade.gamma,[da,ua,ha]=S.grade.gain;Vt[0].uniforms.uRingColor.value.setRGB(Math.min(1,Math.max(.15,.32+aa*2.4)),Math.min(1,Math.max(.15,.68+sa*2.4)),Math.min(1,Math.max(.2,.92+ra*2.4))),Vt[1].uniforms.uRingColor.value.setRGB(Math.min(1,Math.max(.2,.92+(ia-1)*1.4)),Math.min(1,Math.max(.2,.62+(ca-1)*1.4)),Math.min(1,Math.max(.12,.14+(la-1)*1.4))),Vt[2].uniforms.uRingColor.value.setRGB(Math.min(1,Math.max(.2,.94+(da-1)*1.2)),Math.min(1,Math.max(.2,.56+(ua-1)*1.2)),Math.min(1,Math.max(.12,.22+(ha-1)*1.2))),Ct.sRGB.visible=He.sRGB,Ct.DisplayP3.visible=He.DisplayP3,Ct.Rec2020.visible=He.Rec2020,Ct.ACEScg.visible=He.ACEScg;for(const ae of["sRGB","DisplayP3","Rec2020","ACEScg"])vn[ae].uniforms.uHighlight.value=ae===S.grade.workingSpace?1:0;if(Xt.visible=He.lattice,zt.visible=He.patches,q.visible=He.projectorBeam,S.lattice.length===Rt){for(let Q=0;Q<Rt;Q++){const te=S.lattice[Q],[j,me,Yt]=Cn(te.oklabPos),Ze=Q*3;nt[Ze]=j,nt[Ze+1]=me,nt[Ze+2]=Yt;const at=Math.min(1,te.previewSrgb[0]*1.08+.05),no=Math.min(1,te.previewSrgb[1]*1.08+.05),oo=Math.min(1,te.previewSrgb[2]*1.08+.05);ot[Ze]=at,ot[Ze+1]=no,ot[Ze+2]=oo,Ke.position.set(j,me,Yt),Ke.rotation.set(0,0,0);const Rn=te.outOfGamut?1.22:.92;Ke.scale.set(Rn,Rn,Rn),Ke.updateMatrix(),Ne.setMatrixAt(Q,Ke.matrix),Wt.setRGB(at,no,oo),Ne.setColorAt(Q,Wt)}Ne.instanceMatrix.needsUpdate=!0,Ne.instanceColor&&(Ne.instanceColor.needsUpdate=!0);const ae=Dt.geometry.getAttribute("position").array,se=Dt.geometry.getAttribute("color").array;let le=0;const Et=(Q,te)=>{const j=Q*3,me=te*3;ae[le]=nt[j],ae[le+1]=nt[j+1],ae[le+2]=nt[j+2],se[le]=ot[j],se[le+1]=ot[j+1],se[le+2]=ot[j+2],le+=3,ae[le]=nt[me],ae[le+1]=nt[me+1],ae[le+2]=nt[me+2],se[le]=ot[me],se[le+1]=ot[me+1],se[le+2]=ot[me+2],le+=3},Pt=(Q,te,j)=>j*Se*Se+te*Se+Q;for(let Q=0;Q<Se;Q++)for(let te=0;te<Se;te++)for(let j=0;j<Se;j++){const me=Pt(j,te,Q);j+1<Se&&Et(me,Pt(j+1,te,Q)),te+1<Se&&Et(me,Pt(j,te+1,Q)),Q+1<Se&&Et(me,Pt(j,te,Q+1))}Dt.geometry.getAttribute("position").needsUpdate=!0,Dt.geometry.getAttribute("color").needsUpdate=!0}const At=tn.geometry.getAttribute("position").array;for(let ae=0;ae<S.patches.length;ae++){const se=S.patches[ae],le=se.referenceOklch[2]*Math.PI/180,Et=se.gradedOklch[2]*Math.PI/180,[Pt,Q,te]=Cn([se.referenceOklch[0],se.referenceOklch[1]*Math.cos(le),se.referenceOklch[1]*Math.sin(le)]),[j,me,Yt]=Cn([se.gradedOklch[0],se.gradedOklch[1]*Math.cos(Et),se.gradedOklch[1]*Math.sin(Et)]);Ke.position.set(j,me,Yt),Ke.rotation.set(0,0,0);const Ze=ae===Pe?1.85:1;Ke.scale.set(Ze,Ze,Ze),Ke.updateMatrix(),Fe.setMatrixAt(ae,Ke.matrix),ae===Pe?Wt.set("#f59e0b"):Wt.setRGB(se.gradedSrgb[0],se.gradedSrgb[1],se.gradedSrgb[2]),Fe.setColorAt(ae,Wt);const at=ae*6;At[at]=Pt,At[at+1]=Q,At[at+2]=te,At[at+3]=j,At[at+4]=me,At[at+5]=Yt}Fe.instanceMatrix.needsUpdate=!0,Fe.instanceColor&&(Fe.instanceColor.needsUpdate=!0),tn.geometry.getAttribute("position").needsUpdate=!0},updateAnimatedUniforms:(S,ce,Ee,_e)=>{ee.uniforms.uTime.value=S,Ae.uniforms.uTime.value=S,Ee&&(tt.rotation.y+=.14*ce*_e)},dispose(){a.dispose()}}}const ho=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Bs(t){let e="unknown",n="unknown";if(t)try{const a=t.getExtension("WEBGL_debug_renderer_info");if(a){const r=t.getParameter(a.UNMASKED_RENDERER_WEBGL),s=t.getParameter(a.UNMASKED_VENDOR_WEBGL);typeof r=="string"&&(e=r),typeof s=="string"&&(n=s)}else{const r=t.getParameter(t.RENDERER),s=t.getParameter(t.VENDOR);typeof r=="string"&&(e=r),typeof s=="string"&&(n=s)}}catch{}return!t||ho.test(e)||ho.test(n)?{tier:"balanced-swiftshader",rendererString:e,vendorString:n,maxDpr:1,shadowMapSize:512,minFrameIntervalMs:145,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:n,maxDpr:2,shadowMapSize:2048,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function Ls(){return{vec3A:new Xe,vec3B:new Xe,vec3C:new Xe,vec2A:new X,mat4A:new Ia,quatA:new La,colorA:new ye,raycaster:new Ba}}function Is(t,e=.05){return!Number.isFinite(t)||t<=0?0:t>e?e:t}function Ns(t,e){return 1-Math.exp(-Math.max(0,t)*Math.max(0,e))}function po(t,e,n,o){const a=Ns(n,o);return t.x+=(e.x-t.x)*a,t.y+=(e.y-t.y)*a,t.z+=(e.z-t.z)*a,t}const Po=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap"];function Fs(t){const e=t.getIndex();if(e)return Math.floor(e.count/3);const n=t.getAttribute("position");return n?Math.floor(n.count/3):0}function Os(t,e,n){const o=new Set,a=new Set;let r=0,s=!1;t.environment instanceof un&&a.add(t.environment.uuid),t.traverse(c=>{var u,f;if(c.visible&&(c instanceof Na&&c.castShadow&&(s=!0),c instanceof E)){(c.castShadow||c.receiveShadow)&&(s=!0);const h=Fs(c.geometry);r+=c instanceof Bt?h*c.count:h;const v=Array.isArray(c.material)?c.material:[c.material];for(const g of v){if(!g)continue;if(g instanceof Mt||(u=g.userData)!=null&&u.tvtCustomShader){const b=typeof((f=g.userData)==null?void 0:f.tvtCustomShader)=="string"?g.userData.tvtCustomShader:g.uuid;o.add(b)}const M=g;for(const b of Po){const y=M[b];y instanceof un&&a.add(y.uuid)}}}});const l=e.info.render.triangles,i=e.info.render.calls;return{mode:n.mode??"threejs",sceneHasEnvironment:t.environment!==null&&t.environment!==void 0,totalTriangles:l>0?l:r,drawCalls:i,activeCustomShaders:o.size,pbrTextureCount:a.size,hasShadows:e.shadowMap.enabled&&s,hasRaycast:n.hasRaycast,renderTier:n.renderTier,fpsRolling:Math.min(60,Math.round(n.fpsRolling)),disposed:n.disposed}}function Hs(t){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=t)}class Us{constructor(e){k(this,"container");k(this,"scene");k(this,"camera");k(this,"renderer");k(this,"tierProfile");k(this,"registry",new ks);k(this,"scratch",Ls());k(this,"swiftshaderMinFrameIntervalMs");k(this,"swiftshaderMaxDpr");k(this,"onResizeCallback");k(this,"onHudFrameStats");k(this,"gl2",null);k(this,"activeTier");k(this,"hasRaycast");k(this,"rafId",null);k(this,"timerId",null);k(this,"pendingSync",null);k(this,"pendingSyncSinceMs",0);k(this,"frameCallback",null);k(this,"lastTimestampMs",0);k(this,"elapsedSec",0);k(this,"frameCounter",0);k(this,"cpuFrameMsEma",4.5);k(this,"fpsClamped",60);k(this,"isDocumentHidden",!1);k(this,"isInViewport",!0);k(this,"isDisposed",!1);k(this,"resizeObserver",null);k(this,"intersectionObserver",null);k(this,"hwDprScale",1);k(this,"isModalPaused",!1);k(this,"resizeRafId",null);k(this,"scrollingUntilMs",0);k(this,"hwSlowStreak",0);k(this,"handleModalPause",e=>{var o;const n=!!((o=e.detail)!=null&&o.paused);n!==this.isModalPaused&&(this.isModalPaused=n,!n&&!this.isDisposed&&this.handleVisibilityChange())});k(this,"handleScrollBurst",()=>{this.scrollingUntilMs=performance.now()+220});k(this,"handleVisibilityChange",()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback?(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)):this.isDocumentHidden&&this.clearPendingSchedules())});k(this,"tick",e=>{var c,u;if(this.rafId=null,this.isDisposed||this.isModalPaused)return;const n=this.lastTimestampMs>0?e-this.lastTimestampMs:0;if(this.activeTier==="high-gpu"&&e>=this.scrollingUntilMs&&this.frameCounter>=6&&n>24&&n<400?(this.hwSlowStreak+=1,this.hwSlowStreak>=6&&(this.hwSlowStreak=0,this.stepDownHardwareQuality())):this.hwSlowStreak>0&&(this.hwSlowStreak-=1),this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame(e);return}if(this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.activeTier==="balanced-swiftshader"&&!this.checkWebgl2FenceReady(e)){this.scheduleNextFrame(35);return}const o=Math.max(0,e-this.lastTimestampMs);this.lastTimestampMs=e;const a=Is(o*.001,.05);this.elapsedSec+=a,(c=this.frameCallback)==null||c.call(this,a,this.elapsedSec,this.scratch);const r=performance.now();this.renderer.render(this.scene,this.camera);const s=Math.max(.4,performance.now()-r);this.insertWebgl2Fence(e),this.frameCounter+=1,this.frameCounter===3?this.cpuFrameMsEma=Math.min(s,18):this.frameCounter>3&&(this.cpuFrameMsEma=this.cpuFrameMsEma*.85+s*.15);const l=1e3/Math.max(this.cpuFrameMsEma,16.667);this.fpsClamped=Math.min(60,Math.max(1,Math.round(l))),(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%8===0)&&(this.publishTelemetrySnapshot(),(u=this.onHudFrameStats)==null||u.call(this,this.fpsClamped,this.cpuFrameMsEma,this.activeTier));const i=this.activeTier==="balanced-swiftshader"?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(i)});this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??145,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,this.onHudFrameStats=e.onHudFrameStats,this.renderer=new Ea({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const n=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext&&(this.gl2=n),this.tierProfile=Bs(n),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=go,this.renderer.toneMapping=Pa,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?Ta:Ga,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",this.container.replaceChildren(o),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){var l;if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),n=Math.max(1,Math.floor(e.width||this.container.clientWidth||1040)),o=Math.max(1,Math.floor(e.height||this.container.clientHeight||600)),a=typeof window<"u"&&window.devicePixelRatio||1,r=this.activeTier==="high-gpu"?Math.min(a,this.tierProfile.maxDpr):Math.min(a,this.swiftshaderMaxDpr),s=this.activeTier==="high-gpu"?Math.max(.85,Math.min(r,this.isIntegratedHardwareGpu()?1.25:1.5)*this.hwDprScale):r;this.renderer.setPixelRatio(s),this.renderer.setSize(n,o,!1),this.invalidateShadows(),this.camera.aspect=n/o,this.camera.updateProjectionMatrix(),(l=this.onResizeCallback)==null||l.call(this,n,o,r)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}requestImmediateRender(){this.isDisposed||!this.frameCallback||(this.clearPendingSchedules(),this.scheduleNextFrame(0))}publishTelemetrySnapshot(){const e=Os(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsClamped,disposed:this.isDisposed,mode:"threejs"});return Hs(e),e}isIntegratedHardwareGpu(){return/intel|uhd|iris|radeon\s+graphics|radeon\(tm\)\s+vega|vega\s+\d|mali|adreno|powervr/i.test(this.tierProfile.rendererString||"")}stepDownHardwareQuality(){this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const e=this;if(e.postProcessor){e.postProcessor.dispose(),e.postProcessor=null;return}const n=this.hwDprScale>.86?.85:this.hwDprScale>.73?.72:this.hwDprScale;n<this.hwDprScale&&(this.hwDprScale=n,this.resize())}attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.addEventListener("tvt:pause-bg-webgl",this.handleModalPause),window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0}))),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const n=e[0];n&&(this.isInViewport=n.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback?(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)):this.isInViewport||this.clearPendingSchedules())},{threshold:.05}),this.intersectionObserver.observe(this.container))}clearPendingSchedules(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null)}scheduleNextFrame(e){this.isDisposed||this.rafId!==null||this.timerId!==null||(e>0?this.timerId=window.setTimeout(()=>{this.timerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}checkWebgl2FenceReady(e){return!this.gl2||!this.pendingSync?!0:this.gl2.getSyncParameter(this.pendingSync,this.gl2.SYNC_STATUS)===this.gl2.SIGNALED||e-this.pendingSyncSinceMs>600?(this.gl2.deleteSync(this.pendingSync),this.pendingSync=null,!0):!1}insertWebgl2Fence(e){if(!this.gl2||this.activeTier!=="balanced-swiftshader")return;this.pendingSync&&(this.gl2.deleteSync(this.pendingSync),this.pendingSync=null);const n=this.gl2.fenceSync(this.gl2.SYNC_GPU_COMMANDS_COMPLETE,0);n&&(this.gl2.flush(),this.pendingSync=n,this.pendingSyncSinceMs=e)}dispose(){var e,n;this.isDisposed||(this.isDisposed=!0,this.clearPendingSchedules(),this.gl2&&this.pendingSync&&(this.gl2.deleteSync(this.pendingSync),this.pendingSync=null),typeof document<"u"&&(document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.removeEventListener("tvt:pause-bg-webgl",this.handleModalPause),window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null)),(e=this.resizeObserver)==null||e.disconnect(),this.resizeObserver=null,(n=this.intersectionObserver)==null||n.disconnect(),this.intersectionObserver=null,this.registry.disposeAll(),this.scene.traverse(o=>{var a;if(o instanceof E||o instanceof wo||o instanceof _a){(a=o.geometry)==null||a.dispose();const r=Array.isArray(o.material)?o.material:[o.material];for(const s of r){if(!s)continue;const l=s;for(const i of Po){const c=l[i];c instanceof un&&c.dispose()}s.dispose()}}}),this.renderer.dispose(),this.container.replaceChildren(),this.publishTelemetrySnapshot())}}const Xs=fa.forwardRef(({pipeline:t,cameraPreset:e,cameraResetSignal:n,lightingMode:o,wipeX:a,halation:r,filmGrain:s,selectedPatchIdx:l,isPlaying:i,layers:c,fpsPillRef:u,calloutRef:f,onWipeChange:h,onSelectPatch:v,onFocusTrackball:g,t:M},b)=>{const y=fe.useRef(null),d=fe.useRef(null),m=fe.useRef(null),w=fe.useRef(null),x=fe.useRef(new Xe(...Gt.DUAL_HERO.pos)),C=fe.useRef(new Xe(...Gt.DUAL_HERO.target)),D=fe.useRef(!1),I=fe.useRef(i);I.current=i;const H=fe.useRef(h);H.current=h;const K=fe.useRef(v);K.current=v;const J=fe.useRef(g);J.current=g;const[_,N]=fe.useState(!1);return fe.useImperativeHandle(b,()=>({zoomBy(B){const P=d.current,G=w.current;if(!P||!G)return;D.current=!1;const R=P.scratch.vec3A.copy(P.camera.position).sub(G.target),A=Math.min(11.5,Math.max(2.3,R.length()*B));R.setLength(A),P.camera.position.copy(G.target).add(R),G.update(),P.requestImmediateRender()},resetCamera(){var P;const B=Gt.DUAL_HERO;x.current.set(...B.pos),C.current.set(...B.target),D.current=!0,(P=d.current)==null||P.requestImmediateRender()}})),fe.useEffect(()=>{var Qe;const B=y.current;if(!B)return;const P=new fo,G=new Fa(41,16/10,.1,48);G.position.set(...Gt.DUAL_HERO.pos);let R;try{R=new Us({container:B,scene:P,camera:G,hasRaycast:!0,swiftshaderMinFrameIntervalMs:145,swiftshaderMaxDpr:1,onHudFrameStats:(L,W,O)=>{if(u.current){const Z=O==="high-gpu"?"GPU":"SW";u.current.textContent=`${L} FPS · ${W.toFixed(1)}ms | ${Z}`}}})}catch{N(!0);return}d.current=R;const A=new Oa(G,R.renderer.domElement);A.enableDamping=!0,A.dampingFactor=.08,A.enableZoom=!1,A.minDistance=2.3,A.maxDistance=11.5,A.maxPolarAngle=Math.PI*.49,A.minPolarAngle=.18,A.target.set(...Gt.DUAL_HERO.target),A.update(),w.current=A;const T=_s(P,R.renderer,R.registry,R.renderTier==="balanced-swiftshader");m.current=T,T.syncGradeState(t,a,r,s,l,o,c,R.renderer);const de=R.renderer.domElement,Be=L=>{if(!(L.ctrlKey||L.metaKey||L.altKey))return;L.preventDefault(),D.current=!1;const W=L.deltaY>0?1.1:.9,O=R.scratch.vec3A.copy(G.position).sub(A.target),Z=Math.min(11.5,Math.max(2.3,O.length()*W));O.setLength(Z),G.position.copy(A.target).add(O),A.update(),R.requestImmediateRender()};de.addEventListener("wheel",Be,{passive:!1});let be=!1,ke=0,Le=0;const Te=(L,W)=>{const O=de.getBoundingClientRect();R.scratch.vec2A.set((L-O.left)/Math.max(O.width,1)*2-1,-((W-O.top)/Math.max(O.height,1))*2+1),R.scratch.raycaster.setFromCamera(R.scratch.vec2A,G)},$=L=>{D.current=!1,ke=L.clientX,Le=L.clientY,Te(L.clientX,L.clientY);const W=R.scratch.raycaster.intersectObject(T.wallMesh,!1);if(W.length>0&&W[0].uv){const O=W[0].uv,Z=Number(T.wallMaterial.uniforms.uWipeX.value);O.y>=.21&&Math.abs(O.x-Z)<.12&&(be=!0,A.enabled=!1,H.current(Math.max(.05,Math.min(.95,O.x))))}},je=L=>{if(!be)return;Te(L.clientX,L.clientY);const W=R.scratch.raycaster.intersectObject(T.wallMesh,!1);W.length>0&&W[0].uv&&H.current(Math.max(.05,Math.min(.95,W[0].uv.x)))},Ce=L=>{if(be){be=!1,A.enabled=!0;return}if(Math.hypot(L.clientX-ke,L.clientY-Le)>7)return;Te(L.clientX,L.clientY);const O=R.scratch.raycaster.intersectObject(T.patchInstanced,!1);if(O.length>0&&typeof O[0].instanceId=="number"){K.current(O[0].instanceId);return}const Z=R.scratch.raycaster.intersectObject(T.wallMesh,!1);if(Z.length>0&&Z[0].uv){const q=Z[0].uv;if(q.y<.205&&q.x>.015&&q.x<.985){const we=(q.x-.015)/.97,xt=(q.y/.205-.05)/.89,qe=Math.min(11,Math.max(0,Math.floor(we*12))),ue=1-Math.min(1,Math.max(0,Math.floor(xt*2)));K.current(ue*12+qe)}else q.y>=.21&&H.current(Math.max(.05,Math.min(.95,q.x)));return}const Ae=R.scratch.raycaster.intersectObjects(T.trackballMeshes,!1);if(Ae.length>0){const q=Ae[0].object.name;q==="trackball-lift"?J.current("lift"):q==="trackball-gamma"?J.current("gamma"):q==="trackball-gain"&&J.current("gain")}};de.addEventListener("pointerdown",$),window.addEventListener("pointermove",je),window.addEventListener("pointerup",Ce);const ie=typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let Ye=(ie==null?void 0:ie.matches)??!1;const $e=L=>{Ye=L.matches};return(Qe=ie==null?void 0:ie.addEventListener)==null||Qe.call(ie,"change",$e),R.start((L,W)=>{const O=Ye?.18:1;if(D.current){const Z=Ye?16:8.5;po(G.position,x.current,Z,L),po(A.target,C.current,Z,L),G.position.distanceTo(x.current)<.015&&A.target.distanceTo(C.current)<.015&&(G.position.copy(x.current),A.target.copy(C.current),D.current=!1)}T.updateAnimatedUniforms(W,L,I.current,O),A.update()}),()=>{var L;de.removeEventListener("wheel",Be),de.removeEventListener("pointerdown",$),window.removeEventListener("pointermove",je),window.removeEventListener("pointerup",Ce),(L=ie==null?void 0:ie.removeEventListener)==null||L.call(ie,"change",$e),A.dispose(),T.dispose(),R.dispose(),d.current=null,m.current=null,w.current=null}},[]),fe.useEffect(()=>{var P;const B=Gt[e];x.current.set(...B.pos),C.current.set(...B.target),D.current=!0,(P=d.current)==null||P.requestImmediateRender()},[e,n]),fe.useEffect(()=>{const B=m.current,P=d.current;if(!(!B||!P)&&(B.syncGradeState(t,a,r,s,l,o,c,P.renderer),P.invalidateShadows(),P.requestImmediateRender(),f.current)){const G=t.patches[l]??t.patches[0];f.current.textContent=`#${String(G.index).padStart(2,"0")} ${G.name} · dE00 ${G.deltaE2000.toFixed(2)} · Wipe ${Math.round(a*100)}%`}},[t,a,r,s,l,o,c,f]),_?ne.jsx("div",{className:"webgl-fallback-box",children:ne.jsx("p",{children:M.fallbackViewportNote})}):ne.jsxs("div",{className:"di-stage-shell",children:[ne.jsx("div",{ref:y,className:"di-canvas-mount"}),ne.jsxs("div",{className:"stage-hud-top-left","aria-live":"polite",children:[ne.jsx("span",{className:"stage-chip chip-log",children:"ACEScct RAW"}),ne.jsx("span",{className:"stage-chip chip-aces",children:"ACES 2.0 GRADED"}),ne.jsxs("div",{ref:f,className:"stage-chip chip-callout","data-testid":"stage-callout",children:["#02 Light Skin · dE00 0.00 · Wipe ",Math.round(a*100),"%"]})]}),ne.jsxs("div",{className:"stage-hud-bottom",children:[ne.jsxs("div",{className:"stage-gamut-legend",children:[ne.jsxs("span",{className:"stage-pill",children:[ne.jsx("i",{className:"swatch-dot",style:{backgroundColor:oe.ACEScg.hexColor}}),"ACEScg AP1"]}),ne.jsxs("span",{className:"stage-pill",children:[ne.jsx("i",{className:"swatch-dot",style:{backgroundColor:oe.Rec2020.hexColor}}),"Rec.2020"]}),ne.jsxs("span",{className:"stage-pill",children:[ne.jsx("i",{className:"swatch-dot",style:{backgroundColor:oe.DisplayP3.hexColor}}),"Display P3"]}),ne.jsxs("span",{className:"stage-pill",children:[ne.jsx("i",{className:"swatch-dot",style:{backgroundColor:oe.sRGB.hexColor}}),"sRGB"]})]}),ne.jsx("span",{className:"stage-hint",children:M.viewportHint})]})]})});Xs.displayName="DiTheaterViewport";export{sn as A,Ks as C,ts as D,oe as S,Zt as W,ko as a,Ha as b,qs as c,or as d,er as e,ar as f,$s as g,xo as h,Qs as i,Js as j,Xs as k,z as m,nr as p,tr as r,Zs as t};
