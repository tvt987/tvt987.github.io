import{R as Co,r as Z,j as I}from"./react-vendor-Bg9W9dCp.js";import{P as Do,F as po,S as Kt,a as Qe,b as We,C as R,B as jt,M as D,c as Dt,d as st,D as Tt,T as vt,e as Ut,R as Vt,U as _t,f as Pt,L as Ot,g as Xt,h as Zt,N as wt,V as H,i as ht,A as Yt,j as Po,k as Me,l as qt,W as ko,m as Wo,n as To,o as Ro,p as vo,q as Ao,r as Fo,s as zo,t as Go,u as Io,Q as $t,v as kt,E as Eo,w as Ho,x as No,O as Lo,I as j,y as Bo,z as Rt,G as He,H as At,J as Ft,K as Uo,X as Vo,Y as Ue,Z as Pe,_ as Ye,$ as J,a0 as wo,a1 as Qt,a2 as _o,a3 as Jt,a4 as Oo,a5 as eo,a6 as to,a7 as Xo,a8 as oo,a9 as Zo}from"./three-vendor-CjV70nC_.js";const It={dawnToNoon:8.5,noonToGolden:16,goldenToNight:18.75},Yo={dawn:6,noon:12.5,golden:17.25,night:20.5},Ko={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function M(o){const e=o.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function Be(o){const e=Math.round(Ee(o.r)*255),t=Math.round(Ee(o.g)*255),s=Math.round(Ee(o.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${s.toString(16).padStart(2,"0")}`}function Ee(o){return o<0?0:o>1?1:o}function xo(o){const e=Ee(o);return e*e*(3-2*e)}function lt(o,e,t){return o+(e-o)*t}function Ze(o,e,t){return{r:o.r+(e.r-o.r)*t,g:o.g+(e.g-o.g)*t,b:o.b+(e.b-o.b)*t}}function le(o,e,t){return e===o?t<o?0:1:xo((t-o)/(e-o))}const at=[{hour:4.5,zenith:M("#070d1c"),midSky:M("#0f1a33"),horizon:M("#1c2a48"),sun:M("#6c84b8"),ambientSky:M("#1a2a4c"),ambientGround:M("#111622"),cloudTint:M("#243352"),waterDeep:M("#06101f"),waterShallow:M("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:M("#223868"),midSky:M("#676898"),horizon:M("#f0a173"),sun:M("#ffbe88"),ambientSky:M("#95a3cb"),ambientGround:M("#473b36"),cloudTint:M("#f6c3a4"),waterDeep:M("#11263d"),waterShallow:M("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:M("#1f5aa8"),midSky:M("#5d96d6"),horizon:M("#c8dff2"),sun:M("#fff0d6"),ambientSky:M("#a6c9ee"),ambientGround:M("#59564e"),cloudTint:M("#f6f8fc"),waterDeep:M("#0e3252"),waterShallow:M("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:M("#1450a3"),midSky:M("#4c8fd8"),horizon:M("#c9e4f7"),sun:M("#fff9ee"),ambientSky:M("#b8d7f5"),ambientGround:M("#68645a"),cloudTint:M("#ffffff"),waterDeep:M("#0c385a"),waterShallow:M("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.5,zenith:M("#0e4b96"),midSky:M("#3d86cf"),horizon:M("#c4def2"),sun:M("#fff2d6"),ambientSky:M("#b0d2f0"),ambientGround:M("#565b53"),cloudTint:M("#ffffff"),waterDeep:M("#073252"),waterShallow:M("#177291"),sunIntensity:3.85,hemiIntensity:1.02,envIntensity:1.12,exposure:1.07,fogDensity:42e-5},{hour:17.25,zenith:M("#23345e"),midSky:M("#7d566d"),horizon:M("#f39c55"),sun:M("#ffb464"),ambientSky:M("#c49888"),ambientGround:M("#503d32"),cloudTint:M("#ffc184"),waterDeep:M("#10243b"),waterShallow:M("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:M("#0d1936"),midSky:M("#21315c"),horizon:M("#6f4f5c"),sun:M("#d87b56"),ambientSky:M("#465a8a"),ambientGround:M("#222129"),cloudTint:M("#7d5e72"),waterDeep:M("#091529"),waterShallow:M("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:M("#050a18"),midSky:M("#0c1730"),horizon:M("#202f4d"),sun:M("#7b96cc"),ambientSky:M("#263a66"),ambientGround:M("#141720"),cloudTint:M("#223254"),waterDeep:M("#040c1a"),waterShallow:M("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:M("#050916"),midSky:M("#0a142a"),horizon:M("#192742"),sun:M("#6d88bf"),ambientSky:M("#1f3159"),ambientGround:M("#10131c"),cloudTint:M("#1d2c4a"),waterDeep:M("#040b17"),waterShallow:M("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function jo(o){return o<It.dawnToNoon?o<4.75?"night":"dawn":o<It.noonToGolden?"noon":o<It.goldenToNight?"golden":"night"}function ao(o,e="vernal",t=10.77){const s=(o%24+24)%24;let a=at[0],n=at[at.length-1];for(let he=0;he<at.length-1;he++){const ge=at[he],Le=at[he+1];if(s>=ge.hour&&s<=Le.hour){a=ge,n=Le;break}}const r=Math.max(n.hour-a.hour,1e-4),i=s<at[0].hour?0:xo((s-a.hour)/r),l=Ko[e]*Math.PI/180,c=t*Math.PI/180,u=(s-12.15)*15*Math.PI/180,h=Math.sin(c)*Math.sin(l)+Math.cos(c)*Math.cos(l)*Math.cos(u),d=Math.max(-1,Math.min(1,h)),m=Math.asin(d),p=m*180/Math.PI,f=Math.max(Math.cos(m),1e-4),x=Math.max(-1,Math.min(1,(Math.sin(l)-Math.sin(c)*d)/(Math.cos(c)*f)));let w=Math.acos(x)*180/Math.PI;u>0&&(w=360-w);const g=w*Math.PI/180,C=Math.max(m,-12*Math.PI/180),v=Math.cos(C)*Math.sin(g),P=Math.sin(C),k=-Math.cos(C)*Math.cos(g),T=Math.hypot(v,P,k)||1,E=[v/T,P/T,k/T],N=g+Math.PI*.78,y=34*Math.PI/180,L=Math.cos(y)*Math.sin(N),B=Math.sin(y),Y=-Math.cos(y)*Math.cos(N),_=Math.hypot(L,B,Y)||1,K=[L/_,B/_,Y/_],q=Ee((p+4)/72),oe=le(5.2,6.1,s)*(1-le(6.8,8.2,s)),ue=le(15.6,17.2,s)*(1-le(17.7,18.8,s)),Te=Ee(Math.max(oe,ue)),Se=le(4.7,5.4,s)*(1-le(5.7,6.4,s)),me=le(17.9,18.65,s)*(1-le(19.1,20.1,s)),Re=Ee(Math.max(Se,me)),Ae=Ee(Math.max(1-le(5.1,6.2,s),le(18,19.6,s))),fe=Ee(Math.max(1-le(5.8,7.2,s),.18+.82*le(16.2,18.9,s))),pe=Ee(Math.max(1-le(4.8,5.7,s),le(18.6,20.2,s))),be=Ee(Math.max(1-le(5,6.1,s),le(17.6,19.5,s))),Fe=Ze(a.zenith,n.zenith,i),ve=Ze(a.midSky,n.midSky,i),ne=Ze(a.horizon,n.horizon,i),Ce=Ze(a.sun,n.sun,i),ze=Ze(a.ambientSky,n.ambientSky,i),Oe=Ze(a.ambientGround,n.ambientGround,i),Ne=Ze(a.cloudTint,n.cloudTint,i),Ge=Ze(a.waterDeep,n.waterDeep,i),b=Ze(a.waterShallow,n.waterShallow,i),O=e==="summer"?.03:e==="winter"?-.03:0,z=lt(a.envIntensity,n.envIntensity,i)+O,F=Math.max(.65,Math.min(1.15,z)),U=lt(a.sunIntensity,n.sunIntensity,i),De=lt(.05,.72,Ae),Ke=lt(a.hemiIntensity,n.hemiIntensity,i),we=lt(a.exposure,n.exposure,i),ee=lt(a.fogDensity,n.fogDensity,i),xe=.55+.65*Te+.35*Ae;return{hours:s,season:e,activeKeyframe:jo(s),sunElevationDeg:p,sunAzimuthDeg:w,sunDirection:E,moonDirection:K,sunAltitudeFactor:q,goldenFactor:Te,blueHourFactor:Re,nightFactor:Ae,interiorWarmthFactor:fe,starVisibility:pe,cityGlowIntensity:be,sunIntensity:U,moonIntensity:De,hemiIntensity:Ke,envIntensity:F,exposure:we,fogDensity:ee,specularGlitterStrength:xe,zenithColorHex:Be(Fe),midSkyColorHex:Be(ve),horizonColorHex:Be(ne),fogColorHex:Be(ne),sunColorHex:Be(Ce),moonColorHex:"#9bb8eb",ambientSkyHex:Be(ze),ambientGroundHex:Be(Oe),cloudTintHex:Be(Ne),cityGlowColorHex:"#ff9d52",waterDeepHex:Be(Ge),waterShallowHex:Be(b)}}function $o(o,e,t,s,a,n=.035){const r=new Kt,i=[],l=new Qe(48,32,20),c=new We({side:jt,depthWrite:!1,uniforms:{uZenith:{value:new R(e)},uHorizon:{value:new R(t)},uGround:{value:new R(s)}},vertexShader:`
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
    `}),u=new D(l,c);r.add(u),i.push(l,c);const h=new Dt(1,1);i.push(h);for(const m of a){const p=new R(m.colorHex).multiplyScalar(m.intensity),f=new st({color:p,side:Tt,toneMapped:!1}),x=new D(h,f);x.position.set(m.position[0],m.position[1],m.position[2]),x.scale.set(m.size[0],m.size[1],1),x.lookAt(m.lookAt[0],m.lookAt[1],m.lookAt[2]),r.add(x),i.push(f)}const d=o.fromScene(r,n);for(const m of i)m.dispose();return d}class qo{renderer;defaultSeason;targets={};lastKeyframe=null;lastShadowHours=null;lastShadowSeason=null;isDisposed=!1;constructor(e,t="vernal"){this.renderer=e,this.defaultSeason=t}ensureKeyframe(e,t=this.defaultSeason){const s=this.targets[e];if(s)return s;const a=new Do(this.renderer);a.compileEquirectangularShader();const n=this.bakeKeyframe(a,e,t);return a.dispose(),this.targets[e]=n,n}bakeKeyframe(e,t,s){const a=ao(Yo[t],s),[n,r,i]=a.sunDirection,l=[n*24,Math.max(r*24,3.2),i*24],c=[];if(t==="night"){const[u,h,d]=a.moonDirection;c.push({position:[u*24,h*24,d*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?c.push({position:l,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[l[0]*.9,3,l[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-l[0],11,-l[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[l[0]*.85,3.2,l[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-l[0],12,-l[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return $o(e,a.zenithColorHex,a.horizonColorHex,a.ambientGroundHex,c,.032)}getKeyframeTexture(e){return this.ensureKeyframe(e).texture}applyToScene(e,t,s,a="vernal",n){const r=ao(s,a);if(!this.isDisposed&&this.lastKeyframe!==r.activeKeyframe&&(e.environment=this.ensureKeyframe(r.activeKeyframe,a).texture,this.lastKeyframe=r.activeKeyframe),e.environmentIntensity=r.envIntensity,t.toneMappingExposure=r.exposure,n){const i=n.sunDistance??180;if(n.sunLight){const[l,c,u]=r.sunDirection;n.sunLight.position.set(l*i,Math.max(c*i,12),u*i),n.sunLight.color.set(r.sunColorHex),n.sunLight.intensity=r.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-s)>.001||this.lastShadowSeason!==a)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=s,this.lastShadowSeason=a)}if(n.moonLight){const[l,c,u]=r.moonDirection;n.moonLight.position.set(l*i,c*i,u*i),n.moonLight.color.set(r.moonColorHex),n.moonLight.intensity=r.moonIntensity}n.hemiLight&&(n.hemiLight.color.set(r.ambientSkyHex),n.hemiLight.groundColor.set(r.ambientGroundHex),n.hemiLight.intensity=r.hemiIntensity),n.fog&&(n.fog.color.set(r.fogColorHex),n.fog instanceof po&&(n.fog.density=r.fogDensity))}return r}dispose(){if(!this.isDisposed){this.isDisposed=!0;for(const e of Object.values(this.targets))e?.dispose()}}}class Qo{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof vt&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function Ve(o,e,t,s){const a=(o%t+t)%t,n=(e%t+t)%t;let r=a*374761393+n*668265263+s*1442695041|0;return r=(r^r>>>13)*1274126177|0,r=r^r>>>16,(r>>>0)/4294967295}function so(o){return o*o*o*(o*(o*6-15)+10)}function go(o,e,t,s){const a=Math.max(1,Math.round(t)),n=o*a,r=e*a,i=Math.floor(n),l=Math.floor(r),c=so(n-i),u=so(r-l),h=Ve(i,l,a,s),d=Ve(i+1,l,a,s),m=Ve(i,l+1,a,s),p=Ve(i+1,l+1,a,s),f=h+(d-h)*c,x=m+(p-m)*c;return f+(x-f)*u}function Je(o,e,t,s,a,n=.5){let r=0,i=.5,l=0,c=t;for(let u=0;u<s;u++)r+=i*go(o,e,c,a+u*97),l+=i,c*=2,i*=n;return l>0?r/l:0}function Jo(o,e,t,s){const a=Math.max(1,Math.round(t)),n=o*a,r=e*a,i=Math.floor(n),l=Math.floor(r);let c=9,u=9,h=0;for(let d=-1;d<=1;d++)for(let m=-1;m<=1;m++){const p=i+m,f=l+d,x=Ve(p,f,a,s+17),w=Ve(p,f,a,s+53),g=p+x-n,C=f+w-r,v=Math.hypot(g,C);v<c?(u=c,c=v,h=Ve(p,f,a,s+131)):v<u&&(u=v)}return{f1:Math.min(1,c),f2MinusF1:Math.min(1,u-c),cellId:h}}function X(o){const e=Math.round(o*255);return e<0?0:e>255?255:e}function _e(o){return o<0?0:o>1?1:o}function ut(o,e,t){return o+(e-o)*t}function ke(o){return new Uint8Array(new ArrayBuffer(o*o*4))}function ea(o,e,t){const s=ke(e),a=e-1,n=(e&a)===0,r=(i,l)=>{const c=n?i&a:(i%e+e)%e,u=n?l&a:(l%e+e)%e;return o[u*e+c]};for(let i=0;i<e;i++)for(let l=0;l<e;l++){const c=r(l-1,i-1),u=r(l,i-1),h=r(l+1,i-1),d=r(l-1,i),m=r(l+1,i),p=r(l-1,i+1),f=r(l,i+1),x=r(l+1,i+1),w=(h+2*m+x-(c+2*d+p))*t,g=(p+2*f+x-(c+2*u+h))*t,C=-w,v=-g,P=1,k=1/Math.hypot(C,v,P),T=(i*e+l)*4;s[T]=X(C*k*.5+.5),s[T+1]=X(v*k*.5+.5),s[T+2]=X(P*k*.5+.5),s[T+3]=255}return s}function dt(o,e,t,s,a){const n=new Ut(o,e,e,Vt,_t);return n.colorSpace=t,n.wrapS=Pt,n.wrapT=Pt,n.repeat.set(s,a),n.magFilter=Ot,n.minFilter=Xt,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}function zt(o,e,t,s,a,n,r,i,l=!1){const c=n.repeatX??1,u=n.repeatY??1,h=n.normalStrength??2.4,d=ea(s,e,h),m=dt(t,e,Zt,c,u),p=dt(d,e,wt,c,u),f=dt(a,e,wt,c,u),x=r?dt(r,e,wt,c,u):void 0,w=i?dt(i,e,Zt,c,u):void 0,g=[m,p,f];x&&g.push(x),w&&g.push(w),n.registry&&n.registry.trackMany(g);const C={id:o,size:e,map:m,normalMap:p,roughnessMap:f,metalnessMap:x,emissiveMap:w,heightData:l?s:void 0,setRepeat(v,P){for(const k of g)k.repeat.set(v,P);return C},dispose(){for(const v of g)v.dispose()}};return C}function ta(o={}){const e=o.size??512,t=o.seed??101,s=ke(e),a=ke(e),n=new Float32Array(e*e);for(let r=0;r<e;r++){const i=r/e;for(let l=0;l<e;l++){const c=l/e,u=Je(c,i,4,4,t,.55)*.18,h=.5+.35*Math.sin((i*14+u*10)*Math.PI*2)+.15*Math.sin((i*34-u*16)*Math.PI*2),d=Je(c,i,16,4,t+31,.52),m=Jo(c*2,i*.65,18,t+73),p=m.f1<.14?(.14-m.f1)/.14:0,f=c*2%1,x=i*4%1,w=f<.008||x<.01?1:0,g=_e(h*.65+d*.35),C=ut(.76,.91,g)-p*.16-w*.18,v=ut(.71,.87,g)-p*.15-w*.17,P=ut(.62,.78,g)-p*.13-w*.15,k=_e(.58+(g-.5)*.22-p*.42-w*.52),T=_e(.42+(1-g)*.18+p*.28+w*.3),E=(r*e+l)*4;s[E]=X(C),s[E+1]=X(v),s[E+2]=X(P),s[E+3]=255;const N=X(T);a[E]=N,a[E+1]=N,a[E+2]=N,a[E+3]=255,n[r*e+l]=k}}return zt("italian-travertine",e,s,n,a,{normalStrength:2.2,...o})}function oa(o={}){const e=o.size??512,t=o.seed??202,s=ke(e),a=ke(e),n=new Float32Array(e*e),r=8;for(let i=0;i<e;i++){const l=i/e,c=Math.floor(l*r),u=l*r%1,h=Ve(c,3,64,t)*.08-.04,d=u<.025||u>.975?1:0;for(let m=0;m<e;m++){const p=m/e,f=Je(p,l,12,5,t+11,.55),x=Je(p,l,3,3,t+47,.5),w=Je(p*.5,l*4,8,3,t+89+c*7,.5),g=(p*2+.25)%1-.5,C=(l*4+.5)%1-.5,v=Math.hypot(g,C*.5),P=v<.032?1-v/.032:0,k=.52+h+(x-.5)*.14+(f-.5)*.12,T=_e(k-d*.14-P*.22),E=_e(.55+(f-.5)*.24+(w-.5)*.1-d*.35-P*.55),N=_e(.68+(1-f)*.2+d*.12),y=(i*e+m)*4;s[y]=X(T*.99),s[y+1]=X(T*.98),s[y+2]=X(T*.95),s[y+3]=255;const L=X(N);a[y]=L,a[y+1]=L,a[y+2]=L,a[y+3]=255,n[i*e+m]=E}}return zt("architectural-concrete",e,s,n,a,{normalStrength:2.6,...o})}function Et(o={}){const e=o.size??512,t=o.seed??303,s=o.preset??"fluted-bronze",a=o.flutedRibs??(s==="fluted-bronze"?24:0),r={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[s],i=ke(e),l=ke(e),c=ke(e),u=new Float32Array(e*e);for(let h=0;h<e;h++){const d=h/e;for(let m=0;m<e;m++){const p=m/e,f=Je(p*12,d*.35,8,4,t,.52),x=go(p*48,d*1.5,4,t+41),w=a>0?.5+.5*Math.cos(p*a*Math.PI*2):.5,g=Je(p,d,4,3,t+83,.5),C=.86+f*.18+(w-.5)*.14-(1-g)*.06,v=(h*e+m)*4;i[v]=X(r.base[0]*C),i[v+1]=X(r.base[1]*C),i[v+2]=X(r.base[2]*C),i[v+3]=255;const P=_e(r.roughBase+(f-.5)*.14+(x-.5)*.08+(1-w)*.08),k=X(P);l[v]=k,l[v+1]=k,l[v+2]=k,l[v+3]=255;const T=X(_e(r.metal-(1-g)*.08));c[v]=T,c[v+1]=T,c[v+2]=T,c[v+3]=255,u[h*e+m]=_e(.45+w*.42+(f-.5)*.14)}}return zt(`brushed-metal-${s}`,e,i,u,l,{normalStrength:a>0?3.2:1.6,...o},c)}function aa(o={}){const e=o.size??512,t=o.seed??404,s=o.cols??4,a=o.rows??4,n=o.includeEmissive??!0,r=ke(e),i=ke(e),l=ke(e),c=n?ke(e):void 0,u=new Float32Array(e*e);for(let h=0;h<e;h++){const d=h/e,m=Math.floor(d*a),p=d*a%1;for(let f=0;f<e;f++){const x=f/e,w=Math.floor(x*s),g=x*s%1,C=g<.055||g>.945,v=p<.045||p>.955,P=p<.2,k=C||v,T=Je(x,d,6,3,t+19,.45),N=Ve(w,m,Math.max(s,a),t+61)>.36?1:0,y=(h*e+f)*4;if(k){r[y]=X(.16),r[y+1]=X(.14),r[y+2]=X(.12),r[y+3]=255;const L=X(.32);i[y]=L,i[y+1]=L,i[y+2]=L,i[y+3]=255;const B=X(.88);l[y]=B,l[y+1]=B,l[y+2]=B,l[y+3]=255,u[h*e+f]=.88}else if(P){r[y]=X(.18+T*.05),r[y+1]=X(.22+T*.05),r[y+2]=X(.26+T*.05),r[y+3]=255;const L=X(.24);i[y]=L,i[y+1]=L,i[y+2]=L,i[y+3]=255;const B=X(.45);l[y]=B,l[y+1]=B,l[y+2]=B,l[y+3]=255,u[h*e+f]=.56}else{r[y]=X(.11+T*.04),r[y+1]=X(.18+T*.05),r[y+2]=X(.24+T*.06),r[y+3]=255;const L=X(.06+T*.04);i[y]=L,i[y+1]=L,i[y+2]=L,i[y+3]=255;const B=X(.15);if(l[y]=B,l[y+1]=B,l[y+2]=B,l[y+3]=255,u[h*e+f]=.25+T*.04,c&&N){const Y=_e(.4+.6*((p-.2)/.75)),_=Ve(w+7,m+3,32,t+97);c[y]=X(ut(.95,1,_)*Y*.85),c[y+1]=X(ut(.68,.86,_)*Y*.85),c[y+2]=X(ut(.38,.65,_)*Y*.85),c[y+3]=255}}c&&(k||P||!N)&&(c[y]=0,c[y+1]=0,c[y+2]=0,c[y+3]=255)}}return zt("curtain-wall-mullion",e,r,u,i,{normalStrength:3.4,...o},l,c)}const sa=`
  uniform float uTime;
  uniform float uWaveScale;
  uniform float uWaveSpeed;

  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDistToCam;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float dist = length(cameraPosition - worldPos.xyz);
    vDistToCam = dist;

    // Gentle distance-damped Gerstner swell so horizon never detaches
    float damp = 1.0 / (1.0 + dist * 0.012);
    float t = uTime * uWaveSpeed;
    float s = uWaveScale;
    float w1 = sin(dot(worldPos.xz * s, vec2(0.82, 0.57)) * 1.15 + t * 1.35) * 0.065;
    float w2 = sin(dot(worldPos.xz * s, vec2(-0.48, 0.88)) * 1.85 - t * 1.65) * 0.04;
    worldPos.y += (w1 + w2) * damp;

    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,na=`
  uniform float uTime;
  uniform float uWaveScale;
  uniform float uWaveSpeed;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDirection;
  uniform vec3 uMoonColor;
  uniform float uNightFactor;
  uniform vec3 uHorizonColor;
  uniform vec3 uZenithColor;
  uniform vec3 uWaterDeepColor;
  uniform vec3 uWaterShallowColor;
  uniform float uSpecularGlitter;
  uniform float uFogDensity;
  uniform float uShorelineZ;
  uniform float uShorelineWidth;
  uniform int uReflectorCount;
  uniform vec4 uReflectors[12];
  uniform vec3 uReflectorColors[12];
  uniform vec4 uBoatPos[3];

  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDistToCam;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  // Analytic 4-octave Gerstner wave gradient (zero 3x finite-difference FBM overhead on SwiftShader!)
  vec2 evaluateWaveGradient(vec2 xz, float t) {
    vec2 p = xz * uWaveScale;
    vec2 g = vec2(0.0);
    vec2 d1 = vec2(0.84, 0.54);
    g += d1 * (cos(dot(p, d1) * 1.4 + t * 1.45) * 0.28 * 1.4);
    vec2 d2 = vec2(-0.52, 0.85);
    g += d2 * (cos(dot(p, d2) * 2.3 - t * 1.85) * 0.19 * 2.3);
    vec2 d3 = vec2(0.28, -0.96);
    g += d3 * (cos(dot(p, d3) * 4.1 + t * 2.45) * 0.11 * 4.1);
    vec2 d4 = vec2(-0.91, -0.41);
    g += d4 * (cos(dot(p, d4) * 6.8 - t * 3.10) * 0.06 * 6.8);
    return g * uWaveScale;
  }

  float ggxSpecular(vec3 N, vec3 V, vec3 L, float rough) {
    vec3 H = normalize(V + L);
    float NdotH = max(dot(N, H), 0.0);
    float NdotL = max(dot(N, L), 0.0);
    float NdotV = max(dot(N, V), 0.001);
    float a = rough * rough;
    float a2 = a * a;
    float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
    float D = a2 / (3.14159265 * denom * denom + 1e-5);
    float k = (rough + 1.0) * (rough + 1.0) * 0.125;
    float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
    return D * G * 0.25;
  }

  void main() {
    float t = uTime * uWaveSpeed;
    vec3 V = normalize(cameraPosition - vWorldPos);
    float distAtten = 1.0 / (1.0 + vDistToCam * 0.0075);

    vec2 waveGrad = evaluateWaveGradient(vWorldPos.xz, t);

    // Kelvin V-wakes from up to 3 moving waterbus/yachts
    float wakeFoam = 0.0;
    for (int i = 0; i < 3; i++) {
      vec4 boat = uBoatPos[i];
      if (boat.w > 0.01) {
        vec2 rel = vWorldPos.xz - boat.xy;
        float c = cos(boat.z);
        float s = sin(boat.z);
        // Local coordinates: along > 0 is behind the boat stern
        float along = -(rel.x * c + rel.y * s);
        float across = -rel.x * s + rel.y * c;
        if (along > 0.0 && along < 42.0) {
          float wedgeHalf = 0.85 + along * 0.353; // ~19.47 deg Kelvin half-angle
          float armDist = abs(abs(across) - wedgeHalf);
          float decay = exp(-along * 0.065) * boat.w;
          float crest = exp(-armDist * armDist * 0.95) * decay;
          float ripple = sin(along * 1.45 - armDist * 2.8 - uTime * 4.5);
          waveGrad += vec2(sign(across) * crest * ripple * 0.55, crest * ripple * 0.35);
          float sternTrail = exp(-(across * across) / (0.6 + along * 0.09)) * exp(-along * 0.12) * boat.w;
          wakeFoam = max(wakeFoam, clamp(crest * 0.85 + sternTrail * 0.95, 0.0, 1.0));
        }
      }
    }

    vec3 N = normalize(vec3(-waveGrad.x * 0.34 * distAtten, 1.0, -waveGrad.y * 0.34 * distAtten));
    float NdotV = max(dot(N, V), 0.001);

    // Grazing Schlick Fresnel (F0 = 0.02 for water)
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

    // Sky reflection gradient matched 1:1 with AtmosphericSkyGLSL
    vec3 R = reflect(-V, N);
    float rY = clamp(R.y, 0.0, 1.0);
    vec3 skyRefl = mix(uHorizonColor, uZenithColor, pow(rY, 0.58));

    // Analytic vertical tower/bridge/skyline reflection lobes uReflectors[12]
    vec3 skylineRefl = vec3(0.0);
    vec2 viewDirXZ = normalize(vWorldPos.xz - cameraPosition.xz + vec2(1e-5));
    for (int i = 0; i < 12; i++) {
      if (i >= uReflectorCount) break;
      vec4 ref = uReflectors[i];
      vec2 toRef = ref.xy - vWorldPos.xz;
      float fwd = dot(toRef, viewDirXZ);
      if (fwd > 1.0) {
        float lat = abs(toRef.x * (-viewDirXZ.y) + toRef.y * viewDirXZ.x);
        float wobble = (N.x * 5.2 + N.z * 3.8) * (0.4 + fwd * 0.012);
        float width = max(ref.z, 1.5) * (1.0 + fwd * 0.004);
        float horizLobe = exp(-pow((lat + wobble) / width, 2.0));
        float streakRange = max(ref.w * 28.0, 12.0);
        float vertLobe = exp(-fwd / streakRange) * smoothstep(0.0, 4.0, fwd);
        float shimmer = 0.65 + 0.35 * sin(vWorldPos.z * 0.9 + vWorldPos.x * 0.4 + uTime * 2.2 + float(i));
        skylineRefl += uReflectorColors[i] * horizLobe * vertLobe * shimmer * (0.35 + 0.95 * uNightFactor);
      }
    }

    // Water body absorption (shallow coastal / quay turquoise -> deep river indigo)
    float shoreDist = abs(vWorldPos.z - uShorelineZ);
    float shallowMask = 1.0 - smoothstep(0.0, max(uShorelineWidth * 3.5, 1.0), shoreDist);
    vec3 waterBody = mix(uWaterDeepColor, uWaterShallowColor, shallowMask * 0.65 + (1.0 - fresnel) * 0.2);

    // GGX sun & moon specular glitter path (single-pass HDR sparkle)
    vec3 sunDir = normalize(uSunDirection);
    float sunVis = smoothstep(-0.04, 0.06, sunDir.y);
    float sunTight = ggxSpecular(N, V, sunDir, 0.042);
    float sunBroad = ggxSpecular(N, V, sunDir, 0.16);
    vec3 sunGlitter = uSunColor * (sunTight * 1.45 + sunBroad * 0.55) * sunVis * uSpecularGlitter;

    vec3 moonDir = normalize(uMoonDirection);
    float moonTight = ggxSpecular(N, V, moonDir, 0.055);
    float moonBroad = ggxSpecular(N, V, moonDir, 0.18);
    vec3 moonGlitter = uMoonColor * (moonTight * 0.95 + moonBroad * 0.35) * uNightFactor * 0.9;

    // Shoreline quay & wake cellular lacy foam (fast 1-sample noise for SwiftShader)
    float foamNoise = vnoise(vWorldPos.xz * 0.45 + vec2(t * 0.25, -t * 0.18));
    float shoreBand = 1.0 - smoothstep(0.0, max(uShorelineWidth, 0.5), shoreDist);
    float shoreFoam = smoothstep(0.36, 0.72, shoreBand * (0.65 + foamNoise * 0.65));
    float totalFoam = clamp(max(shoreFoam * 0.72, wakeFoam * (0.55 + foamNoise * 0.55)), 0.0, 1.0);
    vec3 foamColor = mix(uHorizonColor * 0.62 + vec3(0.35), vec3(0.95, 0.96, 0.98), 0.55 - 0.35 * uNightFactor);

    vec3 color = mix(waterBody, skyRefl, clamp(fresnel * 1.12, 0.06, 0.96));
    color += skylineRefl * (0.35 + 0.65 * fresnel);
    color += sunGlitter + moonGlitter;
    color = mix(color, foamColor, totalFoam);

    // Horizon-matched atmospheric distance blend (eliminates fog horizon seams 100%)
    float fogFactor = 1.0 - exp(-pow(vDistToCam * uFogDensity, 1.45));
    color = mix(color, uHorizonColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ia(o={}){const e=[],t=[],s=o.reflectors??[];for(let r=0;r<12;r++){const i=s[r];i?(e.push(new ht(i.x,i.z,i.width,i.heightWeight)),t.push(new R(i.colorHex))):(e.push(new ht(0,0,1,0)),t.push(new R(0)))}const a=[new ht(0,0,0,0),new ht(0,0,0,0),new ht(0,0,0,0)],n=new We({vertexShader:sa,fragmentShader:na,uniforms:{uTime:{value:0},uWaveScale:{value:o.waveScale??.22},uWaveSpeed:{value:o.waveSpeed??1},uSunDirection:{value:new H(-.85,.24,-.45).normalize()},uSunColor:{value:new R("#ffb464")},uMoonDirection:{value:new H(.55,.56,.62).normalize()},uMoonColor:{value:new R("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new R("#f39c55")},uZenithColor:{value:new R("#23345e")},uWaterDeepColor:{value:new R("#10243b")},uWaterShallowColor:{value:new R("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:o.shorelineZ??0},uShorelineWidth:{value:o.shorelineWidth??3.5},uReflectorCount:{value:Math.min(s.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:a}}});return n.userData.tvtCustomShader="WaterFresnelGLSL",n}function no(o,e,t,s){const a=o.uniforms;if(a.uTime.value=t,a.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),a.uSunColor.value.set(e.sunColorHex),a.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),a.uMoonColor.value.set(e.moonColorHex),a.uNightFactor.value=e.nightFactor,a.uHorizonColor.value.set(e.horizonColorHex),a.uZenithColor.value.set(e.zenithColorHex),a.uWaterDeepColor.value.set(e.waterDeepHex),a.uWaterShallowColor.value.set(e.waterShallowHex),a.uSpecularGlitter.value=e.specularGlitterStrength,a.uFogDensity.value=e.fogDensity,s){const n=a.uBoatPos.value;for(let r=0;r<3;r++){const i=s[r];i?n[r].set(i[0],i[1],i[2],i[3]):n[r].set(0,0,0,0)}}}const ra=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,la=`
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDirection;
  uniform vec3 uZenithColor;
  uniform vec3 uMidSkyColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uCloudTint;
  uniform vec3 uCityGlowColor;
  uniform float uCityGlowIntensity;
  uniform float uStarVisibility;
  uniform float uGoldenFactor;
  uniform float uCloudCoverage;

  varying vec3 vWorldDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm3(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = rot * p * 2.04;
      amp *= 0.5;
    }
    return sum;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = max(dir.y, 0.0);

    // 3-stop Rayleigh vertical sky dome
    vec3 lowToMid = mix(uHorizonColor, uMidSkyColor, smoothstep(0.0, 0.28, y));
    vec3 sky = mix(lowToMid, uZenithColor, smoothstep(0.18, 0.88, y));

    // Mie forward-scattering solar aureole (Henyey-Greenstein approximation)
    vec3 sunDir = normalize(uSunDirection);
    float sunVis = smoothstep(-0.08, 0.04, sunDir.y);
    float mu = max(dot(dir, sunDir), 0.0);
    float g = 0.78;
    float miePhase = (1.0 - g * g) / (4.0 * 3.14159265 * pow(max(1.0 + g * g - 2.0 * g * mu, 0.02), 1.5));
    float horizonBoost = 1.0 + uGoldenFactor * 1.35 * exp(-y * 5.0);
    sky += uSunColor * miePhase * 0.19 * horizonBoost * sunVis;

    // Crisp solar disc with soft corona halo (single-pass HDR glow)
    float sunDisc = smoothstep(0.9986, 0.99965, mu);
    float sunCorona = pow(mu, 96.0) * 0.75 + pow(mu, 16.0) * 0.22;
    sky += uSunColor * (sunDisc * 4.5 + sunCorona * (0.85 + uGoldenFactor * 0.6)) * sunVis;

    // Subtle lunar glow at night
    vec3 moonDir = normalize(uMoonDirection);
    float moonMu = max(dot(dir, moonDir), 0.0);
    float moonDisc = smoothstep(0.9992, 0.9998, moonMu);
    float moonHalo = pow(moonMu, 64.0) * 0.28;
    sky += vec3(0.75, 0.86, 1.0) * (moonDisc * 2.2 + moonHalo) * uStarVisibility;

    // 2-layer animated 3-octave FBM clouds with solar silver-lining (SwiftShader 60 FPS safe)
    if (dir.y > 0.015 && uCloudCoverage > 0.01) {
      vec2 cloudUv = dir.xz / (dir.y + 0.16);
      float layer1 = fbm3(cloudUv * 0.95 + vec2(uTime * 0.008, uTime * 0.004));
      float layer2 = fbm3(cloudUv * 2.15 - vec2(uTime * 0.013, -uTime * 0.006));
      float density = smoothstep(0.50 - uCloudCoverage * 0.18, 0.82, layer1 * 0.68 + layer2 * 0.32);
      float horizonFade = smoothstep(0.015, 0.18, dir.y);
      float silverLining = pow(mu, 7.0) * 0.65 * sunVis;
      vec3 cloudColor = uCloudTint * (0.85 + layer2 * 0.18) + uSunColor * silverLining;
      sky = mix(sky, cloudColor, density * horizonFade * 0.72 * uCloudCoverage);
    }

    // Crisp procedural starfield at night
    if (uStarVisibility > 0.02 && dir.y > 0.04) {
      vec2 starGrid = floor((dir.xz / (dir.y + 0.45)) * 185.0);
      float rnd = hash21(starGrid);
      if (rnd > 0.992) {
        float twinkle = 0.6 + 0.4 * sin(uTime * (2.5 + rnd * 6.0) + rnd * 62.8);
        float starAlpha = smoothstep(0.04, 0.32, dir.y) * uStarVisibility * twinkle;
        vec3 starTint = mix(vec3(0.82, 0.90, 1.0), vec3(1.0, 0.93, 0.82), fract(rnd * 17.3));
        sky += starTint * starAlpha * 1.45;
      }
    }

    // Metropolitan horizon skyglow band at blue-hour / night
    float cityBand = exp(-y * 13.5) * uCityGlowIntensity;
    float azMod = 0.72 + 0.28 * sin(atan(dir.z, dir.x) * 3.0 + 0.8);
    sky += uCityGlowColor * cityBand * azMod * 0.36;

    // Crisp Pacific marine gradient below horizon plane so distant ocean meets sky seamlessly
    if (dir.y < 0.0) {
      vec3 marineMist = mix(uHorizonColor, mix(uZenithColor, uHorizonColor, 0.42) * 0.72, clamp(-dir.y * 3.8, 0.0, 1.0));
      sky = marineMist;
    }

    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ca(o=.62){const e=new We({side:jt,depthWrite:!1,vertexShader:ra,fragmentShader:la,uniforms:{uTime:{value:0},uSunDirection:{value:new H(-.85,.24,-.45).normalize()},uSunColor:{value:new R("#ffb464")},uMoonDirection:{value:new H(.55,.56,.62).normalize()},uZenithColor:{value:new R("#23345e")},uMidSkyColor:{value:new R("#7d566d")},uHorizonColor:{value:new R("#f39c55")},uCloudTint:{value:new R("#ffc184")},uCityGlowColor:{value:new R("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:o}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function io(o,e,t){const s=o.uniforms;s.uTime.value=t,s.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),s.uSunColor.value.set(e.sunColorHex),s.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),s.uZenithColor.value.set(e.zenithColorHex),s.uMidSkyColor.value.set(e.midSkyColorHex),s.uHorizonColor.value.set(e.horizonColorHex),s.uCloudTint.value.set(e.cloudTintHex),s.uCityGlowColor.value.set(e.cityGlowColorHex),s.uCityGlowIntensity.value=e.cityGlowIntensity,s.uStarVisibility.value=e.starVisibility,s.uGoldenFactor.value=e.goldenFactor}const ua=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vViewTangent;

  void main() {
    vUv = uv;
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif
    vec4 wp = modelMatrix * localPos;
    vWorldPos = wp.xyz;

    vec3 N = normalize(mat3(modelMatrix) * localNormal);
    vWorldNormal = N;

    // Deterministic architectural tangent basis (works without precomputed geometry tangents)
    vec3 refUp = abs(N.y) > 0.92 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 T = normalize(cross(refUp, N));
    vec3 B = cross(N, T);

    vec3 viewWorld = normalize(wp.xyz - cameraPosition);
    vViewTangent = vec3(dot(viewWorld, T), dot(viewWorld, B), dot(viewWorld, N));

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ha=`
  uniform vec2 uGridScale;
  uniform float uRoomDepth;
  uniform float uSeed;
  uniform float uOccupancyRatio;
  uniform float uNightWarmth;
  uniform float uMullionWidth;
  uniform float uTransomWidth;
  uniform vec3 uMullionColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uZenithColor;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uOverlayTint;
  uniform float uOverlayStrength;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vViewTangent;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7) + uSeed * 0.13);
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  vec3 kelvinPalette(float t) {
    // 2700K cozy amber -> 3400K champagne -> 4500K crisp architectural white
    vec3 warm2700 = vec3(1.00, 0.72, 0.42);
    vec3 mid3400 = vec3(1.00, 0.85, 0.65);
    vec3 crisp4500 = vec3(0.92, 0.94, 1.00);
    return t < 0.5 ? mix(warm2700, mid3400, t * 2.0) : mix(mid3400, crisp4500, (t - 0.5) * 2.0);
  }

  void main() {
    vec2 scaled = vUv * uGridScale;
    vec2 roomId = floor(scaled);
    vec2 cellUv = fract(scaled);

    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = max(dot(N, V), 0.001);

    // Physical exterior curtain-wall mullions & slab spandrel band
    bool isMullion =
      cellUv.x < uMullionWidth ||
      cellUv.x > (1.0 - uMullionWidth) ||
      cellUv.y < uTransomWidth ||
      cellUv.y > (1.0 - uTransomWidth);
    bool isSpandrel = cellUv.y < 0.14;

    vec3 sunDir = normalize(uSunDirection);
    float diff = max(dot(N, sunDir), 0.0);

    // Schlick Fresnel F0 = 0.06 for architectural Low-E glass
    float fresnel = 0.06 + 0.94 * pow(1.0 - NdotV, 5.0);
    vec3 R = reflect(-V, N);
    vec3 envRefl = mix(uHorizonColor, uZenithColor, pow(clamp(R.y, 0.0, 1.0), 0.55));
    vec3 H = normalize(V + sunDir);
    float sunSpec = pow(max(dot(N, H), 0.0), 92.0) * smoothstep(-0.02, 0.08, sunDir.y);
    vec3 extReflection = envRefl * 0.92 + uSunColor * sunSpec * 1.4;

    vec3 finalCol = vec3(0.0);

    if (isMullion) {
      finalCol = uMullionColor * (0.38 + diff * 0.75) + uHorizonColor * 0.08;
    } else if (isSpandrel) {
      vec3 spandrelBase = vec3(0.09, 0.11, 0.14);
      finalCol = mix(spandrelBase, extReflection, clamp(fresnel * 0.85, 0.12, 0.78));
    } else {
      // Normalize UV inside clear glazing opening
      vec2 winUv = vec2(
        (cellUv.x - uMullionWidth) / max(1.0 - 2.0 * uMullionWidth, 0.01),
        (cellUv.y - 0.14) / max(0.86 - uTransomWidth, 0.01)
      );

      float rSeed1 = hash21(roomId);
      float rSeed2 = hash21(roomId + vec2(17.3, 41.7));
      float rSeed3 = hash21(roomId + vec2(83.1, 11.9));

      // Occupancy threshold responds organically to dusk/night progression
      float effectiveOcc = clamp(uOccupancyRatio * (0.35 + 0.85 * uNightWarmth), 0.08, 0.96);
      float roomLit = smoothstep(1.0 - effectiveOcc - 0.08, 1.0 - effectiveOcc + 0.08, rSeed1);
      vec3 lightKelvin = kelvinPalette(rSeed2);

      // Exact tangent-space ray-box 5-plane intersection
      vec3 rd = normalize(vViewTangent);
      // Ensure ray enters room along -Z in tangent space
      float rz = min(rd.z, -0.08);
      vec3 ro = vec3(winUv.x, winUv.y, 0.0);
      vec3 ray = vec3(rd.x, rd.y, rz);

      float tx = ray.x > 0.0 ? (1.0 - ro.x) / max(ray.x, 1e-4) : -ro.x / min(ray.x, -1e-4);
      float ty = ray.y > 0.0 ? (1.0 - ro.y) / max(ray.y, 1e-4) : -ro.y / min(ray.y, -1e-4);
      float tz = -uRoomDepth / ray.z;
      float tHit = min(min(tx, ty), tz);
      vec3 hit = ro + ray * tHit;
      float depthNorm = clamp(-hit.z / max(uRoomDepth, 0.01), 0.0, 1.0);

      vec3 interior = vec3(0.0);
      if (tz <= tx && tz <= ty) {
        // Back wall: travertine/plaster wash + framed art + sofa silhouette band
        float wallWash = 0.55 + 0.45 * smoothstep(0.0, 0.95, hit.y);
        vec3 wallBase = mix(vec3(0.24, 0.21, 0.18), vec3(0.42, 0.37, 0.31), rSeed3);
        float artFrame =
          step(0.32, hit.x) * step(hit.x, 0.68) * step(0.42, hit.y) * step(hit.y, 0.78);
        float sofaBand = 1.0 - smoothstep(0.18, 0.28, hit.y);
        wallBase = mix(wallBase, vec3(0.14, 0.13, 0.15), artFrame * 0.42);
        wallBase = mix(wallBase, vec3(0.11, 0.10, 0.09), sofaBand * 0.55);
        interior = wallBase * wallWash;
      } else if (ty <= tx && ty <= tz) {
        if (ray.y > 0.0) {
          // Ceiling: perimeter cove glow + 2 recessed warm architectural downlights
          float cove = smoothstep(0.36, 0.48, max(abs(hit.x - 0.5), abs(depthNorm - 0.5)));
          float d1 = length(vec2(hit.x - 0.30, depthNorm - 0.48));
          float d2 = length(vec2(hit.x - 0.70, depthNorm - 0.48));
          float downlights = smoothstep(0.13, 0.03, d1) + smoothstep(0.13, 0.03, d2);
          interior = vec3(0.36, 0.33, 0.30) + vec3(0.85) * (cove * 0.65 + downlights * 1.65);
        } else {
          // Floor: smoked oak planks + reflected overhead glow pool
          float centerPool = smoothstep(0.65, 0.1, length(vec2(hit.x - 0.5, depthNorm - 0.5)));
          interior = vec3(0.16, 0.12, 0.09) * (0.65 + centerPool * 0.75);
        }
      } else {
        // Left / right side walls with smooth light falloff
        float grad = 0.45 + 0.55 * hit.y;
        interior = vec3(0.28, 0.25, 0.22) * grad;
      }

      // Depth occlusion + seeded interior illumination intensity
      float depthAo = 1.0 - depthNorm * 0.38;
      float brightness = mix(0.14, 1.28 * (0.45 + 0.85 * uNightWarmth), roomLit);
      interior *= lightKelvin * brightness * depthAo;

      // Sheer architectural drapes framing window edges
      float drapeWidth = 0.08 + rSeed3 * 0.16;
      float drapeMask = smoothstep(drapeWidth, 0.0, winUv.x) + smoothstep(1.0 - drapeWidth, 1.0, winUv.x);
      float drapeFold = 0.78 + 0.22 * sin(winUv.x * 78.0);
      vec3 drapeCol = mix(vec3(0.18, 0.16, 0.15), lightKelvin * 0.62, roomLit * 0.65) * drapeFold;
      interior = mix(interior, drapeCol, clamp(drapeMask * 0.68, 0.0, 0.78));

      // Analytic interior overlay tint (lives behind glass mullions, never exterior neon brick!)
      if (uOverlayStrength > 0.001) {
        interior = mix(interior, uOverlayTint * (0.55 + 0.65 * (1.0 - depthNorm)), uOverlayStrength);
      }

      // Composite interior transmission + Schlick exterior reflection
      vec3 glassTint = vec3(0.84, 0.90, 0.95);
      finalCol = mix(interior * glassTint, extReflection, clamp(fresnel * (1.0 - roomLit * 0.28 * uNightWarmth), 0.06, 0.92));
    }

    gl_FragColor = vec4(finalCol, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Ht(o={}){const e=new We({vertexShader:ua,fragmentShader:ha,uniforms:{uGridScale:{value:new Me(o.gridCols??6,o.gridRows??12)},uRoomDepth:{value:o.roomDepth??.68},uSeed:{value:o.seed??42},uOccupancyRatio:{value:o.occupancyRatio??.68},uNightWarmth:{value:.72},uMullionWidth:{value:o.mullionWidth??.045},uTransomWidth:{value:o.transomWidth??.04},uMullionColor:{value:new R(o.mullionColorHex??"#2b241d")},uHorizonColor:{value:new R("#f39c55")},uZenithColor:{value:new R("#23345e")},uSunDirection:{value:new H(-.85,.24,-.45).normalize()},uSunColor:{value:new R("#ffb464")},uOverlayTint:{value:new R("#d4a853")},uOverlayStrength:{value:0}}});return e.userData.tvtCustomShader="InteriorParallaxGLSL",e}function mt(o,e,t){const s=o.uniforms;s.uNightWarmth.value=e.interiorWarmthFactor,s.uHorizonColor.value.set(e.horizonColorHex),s.uZenithColor.value.set(e.zenithColorHex),s.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),s.uSunColor.value.set(e.sunColorHex),t&&(t.tintHex&&s.uOverlayTint.value.set(t.tintHex),t.strength!==void 0&&(s.uOverlayStrength.value=t.strength))}const da={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},ma=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,fa=`
  uniform float uTime;
  uniform int uFieldMode;
  uniform vec3 uPrimaryColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;
  uniform float uStressScale;
  uniform vec3 uPulseOrigin;
  uniform float uPulseRadius;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  // Perceptually smooth engineering Von Mises stress palette (sapphire -> teal -> amber -> crimson)
  vec3 vonMisesPalette(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 c0 = vec3(0.08, 0.24, 0.62);
    vec3 c1 = vec3(0.06, 0.68, 0.62);
    vec3 c2 = vec3(0.95, 0.72, 0.14);
    vec3 c3 = vec3(0.94, 0.16, 0.18);
    if (t < 0.35) return mix(c0, c1, t / 0.35);
    if (t < 0.72) return mix(c1, c2, (t - 0.35) / 0.37);
    return mix(c2, c3, (t - 0.72) / 0.28);
  }

  float hexLattice(vec2 p) {
    p *= 10.0;
    vec2 r = vec2(1.0, 1.7320508);
    vec2 h = r * 0.5;
    vec2 a = mod(p, r) - h;
    vec2 b = mod(p - h, r) - h;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    float edge = max(abs(gv.x), dot(abs(gv), normalize(r)));
    return smoothstep(0.42, 0.49, edge);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - abs(dot(N, V)), 2.4);

    vec3 col = uPrimaryColor;
    float alpha = uOpacity;

    if (uFieldMode == 0) {
      // Fresnel cyber / energy containment barrier with hex lattice & shockwave pulse
      float grid = hexLattice(vUv * 2.5);
      float distPulse = abs(length(vWorldPos - uPulseOrigin) - uPulseRadius);
      float shock = exp(-distPulse * distPulse * 1.4);
      float scan = 0.5 + 0.5 * sin(vWorldPos.y * 4.5 - uTime * 3.2);
      col = mix(uPrimaryColor, uAccentColor, fresnel * 0.75 + shock * 0.9);
      col *= 0.85 + grid * 0.95 + shock * 1.85;
      alpha = clamp((fresnel * 0.75 + grid * 0.25 + shock * 0.65 + scan * 0.08) * uOpacity, 0.06, 0.95);
    } else if (uFieldMode == 1) {
      // Von Mises FEA continuous stress field with pulsing yield iso-contours
      float stress = clamp(
        (0.5 + 0.5 * sin(vUv.x * 6.28318 + 0.6) * cos(vUv.y * 3.14159)) * uStressScale,
        0.0,
        1.0
      );
      float contour = smoothstep(0.88, 0.98, abs(sin(stress * 31.4159)));
      float yieldPulse = smoothstep(0.76, 0.96, stress) * (0.65 + 0.35 * sin(uTime * 5.2));
      col = vonMisesPalette(stress) + vec3(1.0, 0.94, 0.82) * (contour * 0.38 + yieldPulse * 0.45);
      alpha = clamp(uOpacity * (0.72 + fresnel * 0.28), 0.2, 1.0);
    } else if (uFieldMode == 2) {
      // Animated optical / CFD streamline velocity ribbon
      float flow = fract(vUv.x * 3.0 - uTime * 1.35);
      float head = smoothstep(0.0, 0.75, flow) * smoothstep(1.0, 0.84, flow);
      float edgeTaper = sin(vUv.y * 3.14159);
      col = mix(uPrimaryColor, uAccentColor, head) * (0.75 + head * 1.55);
      alpha = clamp(edgeTaper * (0.28 + head * 0.72) * uOpacity, 0.0, 0.95);
    } else {
      // Helical magnetic-confinement tokamak plasma filaments
      float helix1 = 0.5 + 0.5 * sin(vUv.x * 25.1327 + vUv.y * 12.566 - uTime * 3.6);
      float helix2 = 0.5 + 0.5 * sin(vUv.x * 37.699 - vUv.y * 18.849 + uTime * 4.8);
      float core = pow(helix1 * 0.6 + helix2 * 0.4, 1.6);
      col = mix(uPrimaryColor, uAccentColor, core) * (1.1 + core * 1.6 + fresnel * 0.8);
      alpha = clamp((0.35 + fresnel * 0.55 + core * 0.45) * uOpacity, 0.08, 0.96);
    }

    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Nt(o={}){const e=o.mode??"fresnel-barrier",t=o.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),s=new We({transparent:!0,depthWrite:e==="von-mises-fea",side:Tt,blending:t?Yt:Po,vertexShader:ma,fragmentShader:fa,uniforms:{uTime:{value:0},uFieldMode:{value:da[e]},uPrimaryColor:{value:new R(o.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new R(o.accentColorHex??"#f59e0b")},uOpacity:{value:o.opacity??.85},uStressScale:{value:o.stressScale??1},uPulseOrigin:{value:new H(0,0,0)},uPulseRadius:{value:0}}});return s.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,s}function Lt(o,e,t){const s=o.uniforms;s.uTime.value=e}const pa={wavefield:0,shakemap:1,vs30:2,xray:3},ce=64,$=44,ye=17.5,xt=16.5;function St(o,e,t){let s=o*374761393+e*668265263+t*1442695041|0;return s=(s^s>>>13)*1274126177|0,s=s^s>>>16,(s>>>0)/4294967295}function ro(o){return o*o*o*(o*(o*6-15)+10)}function yo(o,e,t){const s=Math.floor(o),a=Math.floor(e),n=ro(o-s),r=ro(e-a),i=St(s,a,t),l=St(s+1,a,t),c=St(s,a+1,t),u=St(s+1,a+1,t);return i+(l-i)*n+(c-i)*r+(i-l-c+u)*n*r}function pt(o,e,t,s){let a=0,n=.5,r=0,i=1;for(let l=0;l<t;l++)a+=n*yo(o*i,e*i,s+l*79),r+=n,i*=2.02,n*=.5;return r>0?a/r:0}function qe(o,e,t){const s=e-o;if(Math.abs(s)<1e-6)return t>=e?1:0;const a=Math.max(0,Math.min(1,(t-o)/s));return a*a*(3-2*a)}function te(o,e){const t=xt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8;if(o>t){const f=o-t,x=qe(0,7.5,f)*2.55,w=(pt(o*.18,e*.18,2,311)-.5)*.25;return .72-x+w}const s=t-o,n=.72+qe(0,1.35,s)*.42,r=qe(-6.5,-24,o),i=pt(o*.075+4.2,e*.075-1.8,4,107),l=1-Math.abs(pt(o*.11-2.1,e*.11+3.4,3,219)*2-1),c=r*(1.2+i*3.6+l*l*2.45),h=qe(-12.5,-21,e)*qe(2,-14,o)*(1.1+i*2.1),d=Math.hypot((o-8.4)*.13,(e-.6)*.095),m=qe(.75,1.55,d),p=(pt(o*.16,e*.16,2,419)-.5)*.22*m;return n+c+h+p}function Mo(o,e){const t=xt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8,s=qe(-16,-4.5,o),a=1-.25*qe(t,t+10,o),n=.82+.18*Math.exp(-Math.pow((o-6)/14,2)-Math.pow((e+1)/16,2));return Math.max(.05,Math.min(1,s*a*n))}function va(o=256,e){const t=new Uint8Array(new ArrayBuffer(o*o*4)),s=$*.5,a=o+2,n=new Float32Array(a*a),r=ce/Math.max(1,o-1),i=$/Math.max(1,o-1);for(let d=0;d<a;d++){const p=(.5-(d-1)/Math.max(1,o-1))*$;for(let f=0;f<a;f++){const w=((f-1)/Math.max(1,o-1)-.5)*ce;n[d*a+f]=te(w,p)}}for(let d=0;d<o;d++){const p=(.5-d/(o-1))*$,f=d+1;for(let x=0;x<o;x++){const g=(x/(o-1)-.5)*ce,C=x+1,v=n[f*a+C],P=n[f*a+C+1]-n[f*a+C-1],k=n[(f+1)*a+C]-n[(f-1)*a+C],T=Math.min(1,Math.hypot(P/(2*r),k/(2*i))*1.35),E=Mo(g,p);let N=0;const y=g>-8.5&&g<xt-.6,L=Math.abs(p)<s-2.2;if(y&&L&&v>.92&&T<.22){const _=Math.abs((g+24)%4.5-2.25),K=Math.abs((p+24)%4.5-2.25),q=_>1.92||K>1.92;N=g>xt-2.4?.95:q?.72:.42}const B=Math.max(0,Math.min(1,(v+2.2)/9.2)),Y=(d*o+x)*4;t[Y]=Math.round(B*255),t[Y+1]=Math.round(T*255),t[Y+2]=Math.round(E*255),t[Y+3]=Math.round(N*255)}}const l=new Ut(t,o,o,Vt,_t);l.colorSpace=wt,l.wrapS=qt,l.wrapT=qt,l.magFilter=Ot,l.minFilter=Xt,l.generateMipmaps=!0,l.needsUpdate=!0;const c=new Uint8Array(new ArrayBuffer(o*o*4)),u=new Float32Array(o*o);for(let d=0;d<o;d++){const m=d/(o-1);for(let p=0;p<o;p++){const f=p/(o-1),x=pt(f*6+1.3,m*6-2.7,3,701),w=1-Math.abs(yo(f*11,m*11,733)*2-1);u[d*o+p]=Math.max(0,Math.min(1,x*.62+w*w*.38))}}for(let d=0;d<o;d++){const m=Math.min(o-1,d+1);for(let p=0;p<o;p++){const f=Math.min(o-1,p+1),x=u[d*o+p],w=u[d*o+f]-x,g=u[m*o+p]-x,C=Math.max(0,Math.min(1,Math.hypot(w,g)*(o*.12))),v=(d*o+p)*4;c[v]=Math.round(x*255),c[v+1]=Math.round(C*255),c[v+2]=Math.round(Math.max(0,Math.min(1,(x-.58)*2.5))*255),c[v+3]=255}}const h=new Ut(c,o,o,Vt,_t);return h.colorSpace=wt,h.wrapS=Pt,h.wrapT=Pt,h.magFilter=Ot,h.minFilter=Xt,h.generateMipmaps=!0,h.needsUpdate=!0,e&&e.trackMany([l,h]),{terrainDataTex:l,headlandDataTex:h}}const wa=`
  uniform float uElapsed;
  uniform vec3 uHypocenter;
  uniform float uVpWorld;
  uniform float uVsWorld;
  uniform float uWaveAmp;
  uniform float uVs30Amp;
  uniform vec2 uBlockHalfSize;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vPWave;
  varying float vSWave;
  varying float vDistHyp;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);

    // Keep outer cutaway perimeter 100% watertight against side cliff faces
    vec2 edgeDist = uBlockHalfSize - abs(position.xz);
    float edgeFade = smoothstep(0.0, 2.0, min(edgeDist.x, edgeDist.y));

    // Smooth analytic basin softness for vertex displacement (alluvial plain amplifies ringing)
    float basinSoft = smoothstep(-16.0, -4.0, position.x) * (1.0 - 0.35 * smoothstep(15.5, 24.0, position.x));
    float ampFactor = 1.0 + basinSoft * max(0.0, uVs30Amp - 0.85) * 1.15;

    float dHyp = length(wp.xyz - uHypocenter);
    vDistHyp = dHyp;

    float pRadius = max(0.01, uElapsed * uVpWorld);
    float sRadius = max(0.01, uElapsed * uVsWorld);

    // Compressional P-wave leading front
    float pDelta = pRadius - dHyp;
    float pEnv = pDelta > 0.0 ? (1.0 - exp(-pDelta * 0.95)) * exp(-pDelta * 0.16) : 0.0;
    float pPulse = pEnv * sin(pDelta * 2.1);

    // Transverse destructive S-wave shear packet with alluvial basin ringing
    float sDelta = sRadius - dHyp;
    float sDecay = mix(0.11, 0.055, basinSoft);
    float sEnv = sDelta > 0.0 ? (1.0 - exp(-sDelta * 0.72)) * exp(-sDelta * sDecay) : 0.0;
    float sPulse = sEnv * sin(sDelta * 1.35 + 0.45);

    vPWave = clamp(pEnv * (0.55 + 0.45 * abs(sin(pDelta * 2.1))), 0.0, 1.0);
    vSWave = clamp(sEnv * (0.55 + 0.45 * abs(sin(sDelta * 1.35))) * ampFactor, 0.0, 1.4);

    // Flatten S-wave vertical displacement slightly over paved urban plaza so streets stay crisp
    float urbanFlatten = 1.0 - 0.62 * smoothstep(-7.0, 2.0, position.x) * (1.0 - smoothstep(14.5, 18.0, position.x));
    float dispY = (pPulse * 0.14 + sPulse * 0.34 * ampFactor) * uWaveAmp * edgeFade * urbanFlatten;
    wp.y += dispY;

    // Slight normal tilt coupled to S-wave gradient for crisp specular ripple glint
    vec3 nWorld = normalize(mat3(modelMatrix) * normal);
    vec2 radialDir = normalize(wp.xz - uHypocenter.xz + vec2(1e-4));
    float slopeKick = sEnv * cos(sDelta * 1.35) * uWaveAmp * 0.24 * edgeFade;
    vWorldNormal = normalize(nWorld + vec3(radialDir.x * slopeKick, 0.0, radialDir.y * slopeKick));
    vWorldPos = wp.xyz;

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,xa=`
  uniform sampler2D uTerrainData;
  uniform float uElapsed;
  uniform vec3 uHypocenter;
  uniform vec2 uStationXZ;
  uniform float uVpWorld;
  uniform float uVsWorld;
  uniform float uVs30Amp;
  uniform float uMmiPeak;
  uniform float uFaultStrikeRad;
  uniform float uFaultHalfLen;
  uniform int uOverlayMode;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vPWave;
  varying float vSWave;
  varying float vDistHyp;

  vec3 shakeMapPalette(float mmiNorm) {
    float t = clamp(mmiNorm, 0.0, 1.0);
    vec3 c1 = vec3(0.08, 0.56, 0.56); // MMI III-IV teal
    vec3 c2 = vec3(0.92, 0.78, 0.16); // MMI V-VI gold
    vec3 c3 = vec3(0.95, 0.44, 0.10); // MMI VII orange
    vec3 c4 = vec3(0.88, 0.11, 0.28); // MMI VIII-X crimson
    if (t < 0.35) return mix(c1, c2, t / 0.35);
    if (t < 0.68) return mix(c2, c3, (t - 0.35) / 0.33);
    return mix(c3, c4, (t - 0.68) / 0.32);
  }

  void main() {
    vec4 data = texture2D(uTerrainData, vUv);
    float elevNorm = data.r;
    float slope = data.g;
    float softness = data.b;
    float urban = data.a;

    // 1. Physically Calibrated Linear-Space Pacific Coastal Albedos (zero washed-out chalky sRGB!)
    vec3 seabedCol = vec3(0.015, 0.055, 0.095);
    vec3 sandCoast = vec3(0.38, 0.32, 0.21);
    vec3 alluvialPark = vec3(0.068, 0.165, 0.072);
    vec3 hillForest = vec3(0.046, 0.125, 0.052);
    vec3 highRidge = vec3(0.14, 0.185, 0.088);
    vec3 graniteCliff = vec3(0.21, 0.195, 0.165);

    vec3 baseCol = mix(seabedCol, sandCoast, smoothstep(0.16, 0.26, elevNorm));
    baseCol = mix(baseCol, alluvialPark, smoothstep(0.25, 0.33, elevNorm));
    baseCol = mix(baseCol, hillForest, smoothstep(0.35, 0.58, elevNorm));
    baseCol = mix(baseCol, highRidge, smoothstep(0.66, 0.90, elevNorm));
    baseCol = mix(baseCol, graniteCliff, smoothstep(0.24, 0.62, slope));

    // Crisp coastal urban grid & architectural travertine harbor promenade (linear space)
    if (urban > 0.1) {
      vec3 urbanBlock = vec3(0.24, 0.265, 0.285);
      vec3 asphaltRoad = vec3(0.058, 0.068, 0.082);
      vec3 seawallDeck = vec3(0.36, 0.35, 0.32);
      vec3 cityCol = urban > 0.85 ? seawallDeck : (urban > 0.60 ? asphaltRoad : urbanBlock);
      baseCol = mix(baseCol, cityCol, smoothstep(0.15, 0.45, urban));
    }

    // Subtle topographic contour hairlines on foothills
    float contourWave = abs(fract(elevNorm * 14.0) - 0.5);
    float contourLine = (1.0 - smoothstep(0.0, 0.04, contourWave)) * smoothstep(0.36, 0.46, elevNorm);
    baseCol = mix(baseCol, baseCol * 0.78, contourLine * 0.35);

    // Surface fault rupture scar trace projected from hypocenter
    vec2 fRel = vWorldPos.xz - uHypocenter.xz;
    vec2 fDir = vec2(sin(uFaultStrikeRad), cos(uFaultStrikeRad));
    float alongF = dot(fRel, fDir);
    float acrossF = abs(fRel.x * (-fDir.y) + fRel.y * fDir.x);
    float faultMask =
      exp(-acrossF * acrossF * 2.8) * (1.0 - smoothstep(uFaultHalfLen - 1.5, uFaultHalfLen + 1.5, abs(alongF)));
    vec3 faultGlow = vec3(1.0, 0.44, 0.08) * faultMask * (0.62 + 0.38 * sin(uElapsed * 4.0 - abs(alongF) * 0.5));

    // 2. Crisp Physically Lit Shading synced to SkyDiurnalPMREM
    vec3 N = normalize(vWorldNormal);
    vec3 L = normalize(uSunDirection);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotL = max(dot(N, L), 0.0);
    float hemi = 0.5 + 0.5 * N.y;
    vec3 ambient = mix(uAmbientGround, uAmbientSky, hemi) * (0.38 + 0.20 * (1.0 - uNightFactor));
    vec3 H = normalize(V + L);
    float spec = pow(max(dot(N, H), 0.0), 46.0) * (urban > 0.5 ? 0.18 : 0.04) * smoothstep(-0.02, 0.08, L.y);

    vec3 lit = baseCol * (ambient + uSunColor * NdotL * (0.88 - 0.52 * uNightFactor)) + uSunColor * spec;

    // Night coastal urban streetlamp glow on roads
    if (uNightFactor > 0.05 && urban > 0.60 && urban < 0.85) {
      lit += vec3(1.0, 0.62, 0.22) * uNightFactor * 0.24;
    }

    // 3. Crisp Ground-Hugging Radial P-Wave (Cyan) & S-Wave (Amber) Rings — zero chalky pink plaza wash!
    float pRadius = max(0.01, uElapsed * uVpWorld);
    float sRadius = max(0.01, uElapsed * uVsWorld);
    float rRadius = max(0.01, uElapsed * uVsWorld * 0.90);
    float pRing = exp(-pow((vDistHyp - pRadius) / 0.48, 2.0)) * step(0.15, uElapsed);
    float sRing = exp(-pow((vDistHyp - sRadius) / 0.68, 2.0)) * step(0.15, uElapsed);
    float rRing = exp(-pow((vDistHyp - rRadius) / 0.52, 2.0)) * step(0.25, uElapsed) * softness;

    // Keep architectural travertine plaza & downtown crisp (suppress broad diffuse wash over paved blocks)
    float plazaPreserve = 1.0 - 0.85 * smoothstep(0.22, 0.48, urban);
    vec3 pWaveCol = vec3(0.05, 0.80, 0.96) * (pRing * 1.18 + vPWave * 0.03 * plazaPreserve);
    vec3 sWaveCol = mix(vec3(0.98, 0.58, 0.06), vec3(1.0, 0.72, 0.14), clamp(softness * 0.65, 0.0, 1.0));
    vec3 sWaveGlow = sWaveCol * (sRing * 1.12 + vSWave * 0.025 * plazaPreserve);
    vec3 rayleighGlow = vec3(0.96, 0.42, 0.08) * (rRing * 0.34 * plazaPreserve);

    // Subtle concentric alluvial basin ringing lines without pink-chalk tint
    float basinRinging =
      softness * plazaPreserve * (1.0 - smoothstep(sRadius - 4.0, sRadius + 0.6, vDistHyp)) *
      smoothstep(0.72, 0.98, 0.5 + 0.5 * sin(vDistHyp * 2.4 - uElapsed * 5.2)) *
      exp(-max(0.0, sRadius - vDistHyp) * 0.18) *
      clamp(uVs30Amp - 0.85, 0.0, 1.0);
    sWaveGlow += vec3(0.98, 0.64, 0.12) * basinRinging * 0.22;

    vec3 col = lit + faultGlow * 0.55;

    // 4. Analytical Overlay Modes
    if (uOverlayMode == 0) {
      // Standard Wavefield mode: vivid coastal clarity + sharp P / S / Rayleigh wavefront rings
      col += pWaveCol * 0.85 + sWaveGlow * 0.82 + rayleighGlow * 0.48;
    } else if (uOverlayMode == 1) {
      // ShakeMap MMI Isoseismal Contours
      float mmiLocal = clamp(uMmiPeak - 1.55 * log(1.0 + vDistHyp * 0.11) + (softness - 0.5) * 1.15, 2.0, 10.0);
      float mmiNorm = (mmiLocal - 2.0) / 8.0;
      vec3 smCol = shakeMapPalette(mmiNorm);
      float isoBand = 1.0 - smoothstep(0.0, 0.075, abs(fract(mmiLocal) - 0.5));
      col = mix(lit, smCol * (0.62 + 0.45 * NdotL), 0.56);
      col = mix(col, vec3(1.0, 0.98, 0.92), isoBand * 0.48);
      col += pWaveCol * 0.42 + sWaveGlow * 0.45;
    } else if (uOverlayMode == 2) {
      // Vs30 Alluvial Basin Amplification Heatmap
      vec3 rockCol = vec3(0.09, 0.36, 0.46);
      vec3 stiffCol = vec3(0.90, 0.68, 0.16);
      vec3 softCol = vec3(0.88, 0.15, 0.28);
      vec3 vsCol = softness < 0.5
        ? mix(rockCol, stiffCol, softness * 2.0)
        : mix(stiffCol, softCol, (softness - 0.5) * 2.0);
      float isoSoil = 1.0 - smoothstep(0.0, 0.06, abs(fract(softness * 6.0) - 0.5));
      col = mix(lit, vsCol * (0.65 + 0.4 * NdotL), 0.62);
      col = mix(col, vec3(0.98, 0.96, 0.90), isoSoil * 0.35);
      col += sWaveGlow * 0.52;
    } else {
      // Crustal X-Ray Mode: darken surface relief into dark observatory slate so wavefronts + fault shine
      vec3 slateRelief = mix(vec3(0.07, 0.11, 0.17), vec3(0.16, 0.24, 0.34), elevNorm * 0.7 + slope * 0.3);
      col = slateRelief * (0.68 + 0.35 * NdotL) + faultGlow * 1.2 + pWaveCol * 1.25 + sWaveGlow * 1.15;
    }

    // Subtle station radar ring around urban monitoring site
    float stationDist = length(vWorldPos.xz - uStationXZ);
    float stationRing = exp(-pow((stationDist - 3.2) / 0.16, 2.0));
    col += vec3(0.10, 0.82, 0.76) * stationRing * 0.38;

    // Analytic distance atmospheric haze locked 1:1 to AtmosphericSkyGLSL uHorizonColor
    float distCam = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(distCam * uFogDensity, 1.45));
    col = mix(col, uHorizonColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ga(o){const e=new We({vertexShader:wa,fragmentShader:xa,uniforms:{uTerrainData:{value:o},uElapsed:{value:11.5},uHypocenter:{value:new H(-12,-5,2)},uStationXZ:{value:new Me(7.5,-1.8)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uWaveAmp:{value:.65},uVs30Amp:{value:1.49},uMmiPeak:{value:7.8},uFaultStrikeRad:{value:.18},uFaultHalfLen:{value:11},uBlockHalfSize:{value:new Me(ce*.5,$*.5)},uOverlayMode:{value:0},uSunDirection:{value:new H(-.6,.55,.45).normalize()},uSunColor:{value:new R("#ffe2b5")},uAmbientSky:{value:new R("#b6c8de")},uAmbientGround:{value:new R("#63584b")},uHorizonColor:{value:new R("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="SeismicWavefieldGLSL",e}const ya=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ma=`
  uniform float uElapsed;
  uniform vec3 uHypocenter;
  uniform float uVpWorld;
  uniform float uVsWorld;
  uniform float uFaultDipRad;
  uniform float uFaultThrow;
  uniform float uFaultHalfLen;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // 2-octave fine geological grain (SwiftShader 60 FPS safe!)
    vec2 strataCoord = vec2((vWorldPos.x + vWorldPos.z) * 0.24, vWorldPos.y * 0.55);
    float grain1 = vnoise(strataCoord * 2.2);
    float grain2 = vnoise(strataCoord * 6.5);
    float rockGrain = grain1 * 0.65 + grain2 * 0.35;

    // Dipping active fault plane crossing the cutaway block
    vec2 faultNorm = vec2(sin(uFaultDipRad), cos(uFaultDipRad));
    vec2 relXY = vec2(vWorldPos.x - uHypocenter.x, vWorldPos.y - uHypocenter.y);
    float dFault = dot(relXY, faultNorm);
    float faultSign = smoothstep(-0.28, 0.28, dFault);

    // Visible tectonic offset of sedimentary beds across the dipping fault plane
    float foldWave = sin(vWorldPos.x * 0.14 + vWorldPos.z * 0.08) * 0.55 + (grain1 - 0.5) * 0.35;
    float yStrata = vWorldPos.y + foldWave + (faultSign - 0.5) * uFaultThrow;

    // Alluvial basin pocket is deepest beneath the eastern coastal plain & twin towers
    float basinPocket = smoothstep(-14.0, 6.0, vWorldPos.x) * (1.0 - 0.35 * smoothstep(16.0, 28.0, vWorldPos.x));
    float alluviumBottom = -1.10 - basinPocket * 3.15;
    float sandstoneBottom = -7.8;
    float graniteBottom = -13.2;

    // Museum-grade linear-space geological lithology with sharp sedimentary bedding & unconformity contacts
    float bedStripes = 0.5 + 0.5 * sin(yStrata * 6.4 + grain1 * 1.5);
    float fineLaminae = 0.5 + 0.5 * sin(yStrata * 16.5 + grain2 * 0.9);
    vec3 colAlluvium = mix(vec3(0.36, 0.24, 0.11), vec3(0.50, 0.35, 0.17), bedStripes * 0.55 + fineLaminae * 0.25 + rockGrain * 0.2);
    vec3 colSandstone = mix(vec3(0.24, 0.10, 0.048), vec3(0.38, 0.175, 0.085), bedStripes * 0.65 + fineLaminae * 0.2 + rockGrain * 0.15);
    vec3 colGranite = mix(vec3(0.075, 0.095, 0.125), vec3(0.145, 0.175, 0.215), rockGrain * 0.75 + fineLaminae * 0.25);
    vec3 colBasalt = mix(vec3(0.022, 0.032, 0.048), vec3(0.052, 0.068, 0.095), rockGrain);

    vec3 strataCol = colBasalt;
    strataCol = mix(strataCol, colGranite, smoothstep(graniteBottom - 0.26, graniteBottom + 0.26, yStrata));
    strataCol = mix(strataCol, colSandstone, smoothstep(sandstoneBottom - 0.24, sandstoneBottom + 0.24, yStrata));
    strataCol = mix(strataCol, colAlluvium, smoothstep(alluviumBottom - 0.22, alluviumBottom + 0.22, yStrata));

    // Crisp dark geological unconformity contact lines between major formations
    float seam1 = exp(-pow((yStrata - alluviumBottom) / 0.11, 2.0));
    float seam2 = exp(-pow((yStrata - sandstoneBottom) / 0.12, 2.0));
    float seam3 = exp(-pow((yStrata - graniteBottom) / 0.14, 2.0));
    strataCol *= 1.0 - (seam1 + seam2 + seam3) * 0.44;

    // Dipping fault fracture gouge & glowing slip-zone projected cleanly onto South/North cutaway cross-sections
    vec3 N = normalize(vWorldNormal);
    float isCrossSection = step(0.5, abs(N.z));
    float faultSeam = exp(-pow(dFault / 0.24, 2.0));
    float faultHalo = exp(-pow(dFault / 0.85, 2.0));
    float zSpanSide = 1.0 - smoothstep(uFaultHalfLen - 2.0, uFaultHalfLen + 4.0, abs(vWorldPos.z - uHypocenter.z));
    float faultVis = max(isCrossSection, zSpanSide);
    float dSlice = mix(length(vWorldPos - uHypocenter), length(vWorldPos.xy - uHypocenter.xy), isCrossSection);
    float hypFocus = exp(-dSlice * 0.22);
    float hypCore = exp(-dSlice * 0.78);
    strataCol = mix(strataCol, vec3(0.08, 0.06, 0.06), faultSeam * 0.86 * faultVis);

    vec3 L = normalize(uSunDirection);
    float NdotL = max(dot(N, L), 0.0);
    float sideFill = max(dot(N, normalize(vec3(0.32, 0.42, 0.85))), 0.0);
    vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.5 + 0.5 * N.y) * 0.62;
    vec3 col = strataCol * (ambient + uSunColor * (NdotL * 0.68 + sideFill * 0.44) * (1.0 - 0.42 * uNightFactor));

    // Glowing subterranean fault slip + crisp hypocenter star + expanding Indigo P-wave & Crimson S-wave body arcs!
    float pRadius = max(0.01, uElapsed * uVpWorld);
    float sRadius = max(0.01, uElapsed * uVsWorld);
    float pArc = exp(-pow((dSlice - pRadius) / 0.62, 2.0)) * step(0.15, uElapsed);
    float sArc = exp(-pow((dSlice - sRadius) / 0.92, 2.0)) * step(0.15, uElapsed);

    col += vec3(1.0, 0.48, 0.10) * (faultSeam * 0.95 + faultHalo * 0.28) * faultVis * (0.55 + hypFocus * 1.45);
    col += vec3(1.0, 0.88, 0.52) * hypCore * isCrossSection * 1.65;
    col += vec3(0.06, 0.82, 0.98) * pArc * 1.28;
    col += vec3(1.0, 0.62, 0.08) * sArc * 1.26;

    // Crisp coastal atmospheric haze gradient locked 1:1 to AtmosphericSkyGLSL uHorizonColor
    float distCam = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(max(0.0, distCam - 36.0) * uFogDensity, 1.38));
    col = mix(col, uHorizonColor, clamp(fogFactor, 0.0, 0.92));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Sa(){const o=new We({vertexShader:ya,fragmentShader:Ma,uniforms:{uElapsed:{value:11.5},uHypocenter:{value:new H(-12,-5,2)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uFaultDipRad:{value:78*Math.PI/180},uFaultThrow:{value:.65},uFaultHalfLen:{value:12},uSunDirection:{value:new H(-.6,.55,.45).normalize()},uSunColor:{value:new R("#ffe2b5")},uAmbientSky:{value:new R("#b6c8de")},uAmbientGround:{value:new R("#63584b")},uHorizonColor:{value:new R("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return o.userData.tvtCustomShader="TerrainSplatFogGLSL",o}const ba=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ca=`
  uniform sampler2D uHeadlandData;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 data = texture2D(uHeadlandData, vUv * 2.5);
    float h = data.r;
    float slope = data.g;

    // Soft Pacific coastal mountain palette receding naturally in coastal blue haze (Rule 2 linear space!)
    vec3 coastalPine = vec3(0.055, 0.115, 0.095);
    vec3 cliffStone = vec3(0.145, 0.175, 0.21);
    vec3 ridgeMist = vec3(0.22, 0.275, 0.33);

    vec3 albedo = mix(coastalPine, ridgeMist, smoothstep(0.42, 0.88, h));
    albedo = mix(albedo, cliffStone, smoothstep(0.28, 0.70, slope));

    vec3 N = normalize(vWorldNormal);
    vec3 L = normalize(uSunDirection);
    float NdotL = max(dot(N, L), 0.0);
    vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.5 + 0.5 * N.y) * 0.46;
    vec3 col = albedo * (ambient + uSunColor * NdotL * (0.82 - 0.52 * uNightFactor));

    // Distance atmospheric aerial perspective locked 1:1 to AtmosphericSkyGLSL uHorizonColor
    float distCam = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(distCam * max(uFogDensity * 2.2, 0.0022), 1.35));
    col = mix(col, uHorizonColor, clamp(fogFactor * 0.84, 0.0, 0.90));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Da(o){const e=new We({vertexShader:ba,fragmentShader:Ca,uniforms:{uHeadlandData:{value:o},uSunDirection:{value:new H(-.6,.55,.45).normalize()},uSunColor:{value:new R("#fff6e5")},uAmbientSky:{value:new R("#b6d4f0")},uAmbientGround:{value:new R("#5d6159")},uHorizonColor:{value:new R("#cde2f3")},uFogDensity:{value:4e-4},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="TerrainSplatFogGLSL:Headland",e}const Pa=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ka=`
  uniform float uTime;
  uniform vec3 uWaterShallowColor;
  uniform vec3 uWaterDeepColor;
  uniform vec3 uSunColor;
  uniform vec3 uHorizonColor;
  uniform float uNightFactor;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // vUv.y = 1.0 at waterline, 0.0 at curved seabed floor
    float depthFrac = clamp(1.0 - vUv.y, 0.0, 1.0);
    vec3 col = mix(uWaterShallowColor * 1.18, uWaterDeepColor * 0.82, smoothstep(0.0, 0.92, depthFrac));

    // Gentle sunlit Beer-Lambert subsurface caustic shimmer in upper 1.2m
    float caustic =
      (0.5 + 0.5 * sin(vWorldPos.x * 2.4 + uTime * 1.6 + vUv.y * 5.0)) *
      (0.5 + 0.5 * cos(vWorldPos.x * 3.9 - uTime * 1.1));
    col += uSunColor * caustic * (1.0 - depthFrac) * 0.14 * (1.0 - 0.7 * uNightFactor);

    // Crisp seafoam waterline meniscus rim at top edge (vUv.y -> 1.0)
    float meniscus = smoothstep(0.91, 0.995, vUv.y);
    col = mix(col, mix(uHorizonColor, vec3(0.94, 0.98, 1.0), 0.65), meniscus * 0.72);

    float alpha = mix(0.84, 0.94, depthFrac);
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Wa(){const o=new We({vertexShader:Pa,fragmentShader:ka,transparent:!0,depthWrite:!1,side:Tt,uniforms:{uTime:{value:0},uWaterShallowColor:{value:new R("#1f7996")},uWaterDeepColor:{value:new R("#0b3b5e")},uSunColor:{value:new R("#fff6e5")},uHorizonColor:{value:new R("#cde2f3")},uNightFactor:{value:0}}});return o.userData.tvtCustomShader="BayWaterCutawayGLSL",o}function Ta(o,e){for(const t of o){const s=t.uniforms;s.uSunDirection&&s.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),s.uSunColor&&s.uSunColor.value.set(e.sunColorHex),s.uAmbientSky&&s.uAmbientSky.value.set(e.ambientSkyHex),s.uAmbientGround&&s.uAmbientGround.value.set(e.ambientGroundHex),s.uHorizonColor&&s.uHorizonColor.value.set(e.horizonColorHex),s.uWaterShallowColor&&s.uWaterShallowColor.value.set(e.waterShallowHex),s.uWaterDeepColor&&s.uWaterDeepColor.value.set(e.waterDeepHex),s.uFogDensity&&(s.uFogDensity.value=e.fogDensity),s.uNightFactor&&(s.uNightFactor.value=e.nightFactor)}}const lo=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i,co=/intel|iris|uhd|hd\s*graphics|adreno|mali|apple\s+gpu|radeon\(tm\)\s+graphics|vega\s*[0-9]/i,uo=[1,.85,.72];function So(o){let e="unknown",t="unknown";if(o)try{const n=o.getExtension("WEBGL_debug_renderer_info");if(n){const r=o.getParameter(n.UNMASKED_RENDERER_WEBGL),i=o.getParameter(n.UNMASKED_VENDOR_WEBGL);typeof r=="string"&&(e=r),typeof i=="string"&&(t=i)}else{const r=o.getParameter(o.RENDERER),i=o.getParameter(o.VENDOR);typeof r=="string"&&(e=r),typeof i=="string"&&(t=i)}}catch{}if(!o||lo.test(e)||lo.test(t))return{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:.5,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:380,shadowAutoUpdate:!1};const a=co.test(e)||co.test(t);return{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:a?1.25:1.5,shadowMapSize:1024,enableBloom:!1,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function Ra(){if(typeof document>"u")return!0;try{const o=document.createElement("canvas");o.width=1,o.height=1;const e=o.getContext("webgl2",{powerPreference:"high-performance"})??o.getContext("webgl",{powerPreference:"high-performance"});if(!e)return!0;const t=So(e).tier;return e.getExtension("WEBGL_lose_context")?.loseContext(),t==="balanced-swiftshader"}catch{return!1}}function Aa(){return{vec3A:new H,vec3B:new H,vec3C:new H,vec3D:new H,vec2A:new Me,vec2B:new Me,mat4A:new kt,mat4B:new kt,quatA:new $t,colorA:new R,colorB:new R,raycaster:new Io,box3A:new Go,frustumA:new zo}}function ho(o,e=.05){return!Number.isFinite(o)||o<=0?0:Math.min(o,e)}function Fa(o,e,t,s={}){const a=s.resolutionScale??.5,n=o.getSize(new Me),r=new Eo(o),i=new Ho(e,t),l=new No(new Me(Math.max(1,Math.floor(n.x*a)),Math.max(1,Math.floor(n.y*a))),s.strength??.24,s.radius??.42,s.threshold??1.08),c=new Lo;return r.addPass(i),r.addPass(l),r.addPass(c),{render(u){r.render(u)},setSize(u,h){r.setSize(u,h),l.resolution.set(Math.max(1,Math.floor(u*a)),Math.max(1,Math.floor(h*a)))},dispose(){l.dispose(),c.dispose(),r.dispose()}}}const bo=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"],mo=[[0,0],[.5,.35],[-.5,.35],[.5,-.35],[-.5,-.35]];function za(o){const e=o.getIndex();if(e)return Math.floor(e.count/3);const t=o.getAttribute("position");return t?Math.floor(t.count/3):0}function Ga(o,e,t,s,a){const n=e.position;if(n.distanceTo(t)<=s+.5)return{ratio:1,clear:!0};const i=[];if(o.traverse(h=>{if(h.visible&&h instanceof D&&!(h instanceof j)){const d=Array.isArray(h.material)?h.material[0]:h.material;if(!d||d.transparent||d.side===jt||!d.depthWrite||h.userData?.isSkyDome||h.userData?.ignoreSightline)return;i.push(h)}}),i.length===0)return{ratio:1,clear:!0};a.vec3A.subVectors(t,n).normalize(),a.vec3B.set(0,1,0),Math.abs(a.vec3A.y)>.94&&a.vec3B.set(1,0,0),a.vec3C.crossVectors(a.vec3A,a.vec3B).normalize(),a.vec3B.crossVectors(a.vec3C,a.vec3A).normalize();let l=0;const c=Math.max(.5,s*.4);for(const[h,d]of mo){a.vec3D.copy(t).addScaledVector(a.vec3C,h*c).addScaledVector(a.vec3B,d*c);const m=n.distanceTo(a.vec3D);a.vec3D.sub(n).normalize(),a.raycaster.set(n,a.vec3D),a.raycaster.near=.4,a.raycaster.far=Math.max(.8,m-s*.65),a.raycaster.intersectObjects(i,!1).length===0&&(l+=1)}const u=l/mo.length;return{ratio:u,clear:u>=.8}}function Ia(o,e,t){const s=new Set,a=new Set;let n=0,r=!1;o.environment instanceof vt&&a.add(o.environment.uuid),o.traverse(u=>{if(u.visible&&(u instanceof Bo&&u.castShadow&&(r=!0),u instanceof D)){(u.castShadow||u.receiveShadow)&&(r=!0);const h=za(u.geometry);u instanceof j?n+=h*u.count:n+=h;const d=Array.isArray(u.material)?u.material:[u.material];for(const m of d){if(!m)continue;if(m instanceof We||m.userData?.tvtCustomShader){const f=typeof m.userData?.tvtCustomShader=="string"?m.userData.tvtCustomShader:m.uuid;if(s.add(f),m instanceof We)for(const x of Object.values(m.uniforms))x&&x.value instanceof vt&&a.add(x.value.uuid)}const p=m;for(const f of bo){const x=p[f];x instanceof vt&&a.add(x.uuid)}}}});const i=e.info.render.triangles,l=e.info.render.calls,c=Math.round(t.cpuFrameMs*10)/10;return{mode:t.mode??"threejs",sceneHasEnvironment:o.environment!==null&&o.environment!==void 0,totalTriangles:i>0?i:n,drawCalls:l,activeCustomShaders:s.size,pbrTextureCount:a.size,hasShadows:e.shadowMap.enabled&&r,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:t.fpsRolling,cpuFrameMs:c,frameMsAvg:c,heroLineOfSightRatio:t.heroLineOfSightRatio,heroLineOfSightClear:t.heroLineOfSightClear,paused:t.paused,disposed:t.disposed}}function Ea(o){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=o)}class Ha{container;scene;camera;renderer;tierProfile;registry=new Qo;scratch=Aa();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onTelemetryCallback;postProcessor=null;activeTier;adaptiveDprIndex=0;hasRaycast;heroAnchor=new H(8.4,4.8,.6);heroRadius=5.5;rafId=null;resizeRafId=null;swTimerId=null;pendingSync=null;pendingSyncSubmittedMs=0;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;cpuFrameMsEma=2.1;slowFrameStreak=0;scrollingUntilMs=0;uiYieldUntilMs=0;isDocumentHidden=!1;isInViewport=!0;isExternalPaused=!1;isDisposed=!1;cachedWidth=1e3;cachedHeight=640;resizeObserver=null;intersectionObserver=null;constructor(e){if(this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??380,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.5,this.onResizeCallback=e.onResize,this.onTelemetryCallback=e.onTelemetry,e.heroAnchor&&this.heroAnchor.copy(e.heroAnchor),e.heroRadius!==void 0&&(this.heroRadius=e.heroRadius),e.renderer)this.renderer=e.renderer,this.ownsRenderer=!1;else{const a=e.antialias===void 0?Ra():!1;this.renderer=new ko({antialias:e.antialias??!a,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0}const t=this.renderer.getContext();this.tierProfile=So(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=Zt,this.renderer.toneMapping=Wo,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?To:Ro,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const s=this.renderer.domElement;s.parentElement||(s.style.display="block",s.style.width="100%",s.style.height="100%",this.container.replaceChildren(s)),this.activeTier==="high-gpu"&&this.tierProfile.enableBloom&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=Fa(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}get cpuFrameMs(){return Math.max(.1,Math.round(this.cpuFrameMsEma*10)/10)}get unifiedFps(){if(this.isExternalPaused)return 0;const e=1e3/this.cpuFrameMs;return Math.min(60,Math.max(1,Math.min(Math.ceil(e),Math.round(e))))}getContainerSize(){return{width:this.cachedWidth,height:this.cachedHeight}}setHeroTarget(e,t=5.5){this.heroAnchor.copy(e),this.heroRadius=t}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}cancelScheduledWork(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null)}requestImmediateFrame(){if(!(this.isDisposed||!this.frameCallback||this.isExternalPaused)){if(this.activeTier==="balanced-swiftshader"){this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+460),this.cancelScheduledWork(),this.scheduleNextFrame(465);return}this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.lastRenderMs=0,this.scrollingUntilMs=0,this.rafId===null&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))}}resize(){if(this.isDisposed)return;const e=Math.max(1,Math.floor(this.container.clientWidth||1e3)),t=Math.max(1,Math.floor(this.container.clientHeight||640));this.cachedWidth=e,this.cachedHeight=t;const s=typeof window<"u"&&window.devicePixelRatio||1,a=uo[this.adaptiveDprIndex]??1,n=this.activeTier==="high-gpu"?Math.max(.7,Math.min(s,this.tierProfile.maxDpr)*a):Math.min(s,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera instanceof vo&&(this.camera.aspect=e/t,this.camera.updateProjectionMatrix()),this.postProcessor?.setSize(e,t),this.invalidateShadows(),this.onResizeCallback?.(e,t,n),this.requestImmediateFrame()}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=ho(e);this.elapsedSec+=t;const s=performance.now();this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera);const a=Math.max(.1,performance.now()-s);return this.cpuFrameMsEma=this.cpuFrameMsEma*.8+a*.2,this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Ga(this.scene,this.camera,this.heroAnchor,this.heroRadius,this.scratch),t=Ia(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.unifiedFps,cpuFrameMs:this.cpuFrameMs,heroLineOfSightRatio:e.ratio,heroLineOfSightClear:e.clear,paused:this.isExternalPaused,disposed:this.isDisposed,mode:this.mode});return Ea(t),this.onTelemetryCallback?.(t),t}scheduleNextFrame(e){this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused||this.rafId!==null||this.swTimerId!==null||(this.activeTier==="balanced-swiftshader"&&e>8&&typeof window<"u"?this.swTimerId=window.setTimeout(()=>{this.swTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};handlePassiveScroll=()=>{const e=this.activeTier==="balanced-swiftshader"?560:240;this.scrollingUntilMs=performance.now()+e,this.cancelScheduledWork(),this.scheduleNextFrame(e+10)};handleDomUiInteraction=e=>{if(this.activeTier==="balanced-swiftshader"){if(e.target===this.renderer.domElement){e.type==="pointerup"&&(this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+380),this.cancelScheduledWork(),this.scheduleNextFrame(385));return}this.uiYieldUntilMs=performance.now()+460,this.cancelScheduledWork(),this.scheduleNextFrame(465)}};handleExternalPause=e=>{const s=!!e.detail?.paused;s!==this.isExternalPaused&&(this.isExternalPaused=s,s?(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.publishTelemetrySnapshot()):!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("scroll",this.handlePassiveScroll,{passive:!0}),window.addEventListener("wheel",this.handlePassiveScroll,{passive:!0}),window.addEventListener("pointerdown",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("pointerup",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("click",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("input",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))},{threshold:.05}),this.intersectionObserver.observe(this.container))}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused)return;const t=this.activeTier==="balanced-swiftshader"?Math.max(this.scrollingUntilMs,this.uiYieldUntilMs):this.scrollingUntilMs;if(this.frameCounter>0&&e<t){this.lastTimestampMs=e,this.scheduleNextFrame(Math.max(40,Math.ceil(t-e)));return}const s=this.renderer.getContext();if(this.pendingSync!==null&&typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext){if(s.clientWaitSync(this.pendingSync,0,0)===s.TIMEOUT_EXPIRED&&e-this.pendingSyncSubmittedMs<240){this.scheduleNextFrame(24);return}s.deleteSync(this.pendingSync),this.pendingSync=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0){const c=e-this.lastRenderMs;if(c<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame(this.swiftshaderMinFrameIntervalMs-c);return}}const a=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const n=ho(a*.001,.05);this.elapsedSec+=n;const r=performance.now();this.frameCallback?.(n,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(n):this.renderer.render(this.scene,this.camera);const i=Math.max(.1,performance.now()-r);this.frameCounter>0&&(this.cpuFrameMsEma=this.cpuFrameMsEma*.84+i*.16),this.pendingSync===null&&typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext&&(this.pendingSync=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0),this.pendingSyncSubmittedMs=e,s.flush()),this.activeTier==="high-gpu"&&this.frameCounter>4&&a<500&&(a>22||i>18?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.postProcessor?(this.postProcessor.dispose(),this.postProcessor=null):this.adaptiveDprIndex<uo.length-1&&(this.adaptiveDprIndex+=1,this.resize()))):this.slowFrameStreak=0),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===4||this.frameCounter%90===0)&&this.publishTelemetrySnapshot();const l=this.activeTier==="balanced-swiftshader"?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(l)};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.swTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.pendingSync!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.pendingSync),this.pendingSync=null}typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.removeEventListener("scroll",this.handlePassiveScroll),window.removeEventListener("wheel",this.handlePassiveScroll),window.removeEventListener("pointerdown",this.handleDomUiInteraction,!0),window.removeEventListener("pointerup",this.handleDomUiInteraction,!0),window.removeEventListener("click",this.handleDomUiInteraction,!0),window.removeEventListener("input",this.handleDomUiInteraction,!0),window.removeEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof D||e instanceof Ao||e instanceof Fo){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const s of t){if(!s)continue;const a=s;for(const n of bo){const r=a[n];r instanceof vt&&r.dispose()}s.dispose()}}}),this.ownsRenderer&&(this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.replaceChildren()),this.publishTelemetrySnapshot()}}}function Na(o,e,t,s,a,n=24){a.set(o[0],o[1],o[2]);const r=e.position.distanceTo(a);a.project(e);const i=a.z>1||a.z<-1,l=(a.x*.5+.5)*t,c=(-a.y*.5+.5)*s,u=!i&&l>=-n&&l<=t+n&&c>=-n&&c<=s+n;return{x:l,y:c,ndcX:a.x,ndcY:a.y,visible:u,behindCamera:i,distanceM:r}}class La{scratch=new H;projectVisiblePins(e,t,s,a,n,r=14){const i=t.maxCompared??3,l=new Set((t.comparedIds??[]).slice(0,i)),c=[];for(const h of e){let d=null;if(t.hoveredId===h.id?d="hovered":t.selectedId===h.id?d="selected":l.has(h.id)&&(d="compared"),!d)continue;const m=Na(h.worldPos,s,a,n,this.scratch);if(!m.visible)continue;const p=h.widthPx??176,f=h.heightPx??48,x=Math.min(Math.max(m.x+18,r),Math.max(r,a-p-r)),w=Math.min(Math.max(m.y-f-14,r),Math.max(r,n-f-r));c.push({anchor:h,role:d,proj:m,w:p,h:f,cx:x,cy:w})}const u=8;for(let h=0;h<4;h++)for(let d=0;d<c.length;d++)for(let m=d+1;m<c.length;m++){const p=c[d],f=c[m],x=Math.min(p.cx+p.w,f.cx+f.w)-Math.max(p.cx,f.cx)+u,w=Math.min(p.cy+p.h,f.cy+f.h)-Math.max(p.cy,f.cy)+u;if(x>0&&w>0){const g=w*.55;p.cy<=f.cy?(p.cy=Math.max(r,p.cy-g),f.cy=Math.min(Math.max(r,n-f.h-r),f.cy+g)):(f.cy=Math.max(r,f.cy-g),p.cy=Math.min(Math.max(r,n-p.h-r),p.cy+g))}}return c.map(h=>({id:h.anchor.id,anchorX:h.proj.x,anchorY:h.proj.y,cardX:h.cx,cardY:h.cy,widthPx:h.w,heightPx:h.h,role:h.role,title:h.anchor.title,subtitle:h.anchor.subtitle,badge:h.anchor.badge}))}}function gt(o,e=.28){const t=o.getAttribute("position"),s=o.getAttribute("normal");if(!t||!s)return o;const a=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const r=t.getX(n),i=t.getY(n),l=t.getZ(n),c=Math.abs(s.getX(n)),u=Math.abs(s.getY(n)),h=Math.abs(s.getZ(n));u>=c&&u>=h?(a[n*2]=r*e+.5,a[n*2+1]=l*e+.5):c>=u&&c>=h?(a[n*2]=l*e+.5,a[n*2+1]=i*e+.5):(a[n*2]=r*e+.5,a[n*2+1]=i*e+.5)}return o.setAttribute("uv",new Uo(a,2)),o}function se(o,e,t,s=.24,a=.05){const n=o*.5,r=e*.5,i=Math.min(s,n*.35,r*.35),l=new At;l.moveTo(-n+i,-r),l.lineTo(n-i,-r),l.lineTo(n,-r+i),l.lineTo(n,r-i),l.lineTo(n-i,r),l.lineTo(-n+i,r),l.lineTo(-n,r-i),l.lineTo(-n,-r+i),l.closePath();const c=new Ft(l,{depth:t,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:2,curveSegments:4});return c.rotateX(-Math.PI/2),c.computeVertexNormals(),gt(c,.34)}function Ba(o=96,e=68){const t=new Dt(ce,$,o,e);t.rotateX(-Math.PI/2);const s=t.getAttribute("position");for(let a=0;a<s.count;a++){const n=s.getX(a),r=s.getZ(a);s.setY(a,te(n,r))}return s.needsUpdate=!0,t.computeVertexNormals(),t}function Ua(o=96,e=68){const t=ce*.5,s=$*.5,a=-ye,n=[],r=[],i=[],l=[],c=(d,m,p)=>{const f=n.length/3,x=4;for(let g=0;g<=x;g++){const C=g/x;for(let v=0;v<=d;v++){const P=v/d,[k,T]=m(P),E=te(k,T),N=E+(a-E)*C;n.push(k,N,T),r.push(p[0],p[1],p[2]),i.push(P,1-C)}}const w=d+1;for(let g=0;g<x;g++)for(let C=0;C<d;C++){const v=f+g*w+C,P=v+1,k=v+w,T=k+1;l.push(v,k,P,P,k,T)}};c(o,d=>[-t+d*ce,s],[0,0,1]),c(e,d=>[t,s-d*$],[1,0,0]),c(o,d=>[t-d*ce,-s],[0,0,-1]),c(e,d=>[-t,-s+d*$],[-1,0,0]);const u=n.length/3;n.push(-t,a,-s,t,a,-s,t,a,s,-t,a,s);for(let d=0;d<4;d++)r.push(0,-1,0);i.push(0,0,1,0,1,1,0,1),l.push(u,u+1,u+2,u,u+2,u+3);const h=new Rt;return h.setAttribute("position",new He(n,3)),h.setAttribute("normal",new He(r,3)),h.setAttribute("uv",new He(i,2)),h.setIndex(l),h}function Va(){const t=[],s=[],a=[];for(let i=0;i<=20;i++){const l=i/20,c=58+l*124;for(let u=0;u<=84;u++){const h=u/84,d=-Math.PI*.36+h*Math.PI*1.56,m=-Math.cos(d)*c-10,p=-Math.sin(d)*c-12,f=Math.sin(l*Math.PI),x=Math.sin(h*Math.PI),w=Math.pow(Math.sin(h*16+.6)*.5+.5,1.35),g=Math.cos(h*31-l*4.5)*.5+.5,C=Math.sin(h*9-.4)*.5+.5,v=-2.6+f*x*(5.2+w*7.8+g*3.6+C*2.8);t.push(m,v,p),s.push(h*4,l*2)}}const n=85;for(let i=0;i<20;i++)for(let l=0;l<84;l++){const c=i*n+l,u=c+1,h=c+n,d=h+1;a.push(c,h,u,u,h,d)}const r=new Rt;return r.setAttribute("position",new He(t,3)),r.setAttribute("uv",new He(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function _a(o=.02,e=36){const t=ce*.5,s=$*.5+.03,a=14.5,n=t,r=[],i=[],l=[],c=[];for(let h=0;h<=e;h++){const d=h/e,m=a+d*(n-a),p=Math.min(o-.01,te(m,s-.03)),f=Math.max(p,o);r.push(m,p,s),i.push(0,0,1),l.push(d,0),r.push(m,f,s),i.push(0,0,1),l.push(d,1)}for(let h=0;h<e;h++){const d=h*2,m=d+1,p=d+2,f=d+3;c.push(d,p,m,m,p,f)}const u=new Rt;return u.setAttribute("position",new He(r,3)),u.setAttribute("normal",new He(i,3)),u.setAttribute("uv",new He(l,2)),u.setIndex(c),u}function Oa(){const o=[{y:.48,r:.74,h:.88,lobes:6,ox:.02,oz:-.02,ao:.56},{y:.98,r:.63,h:.84,lobes:6,ox:-.03,oz:.03,ao:.68},{y:1.46,r:.5,h:.78,lobes:5,ox:.04,oz:.01,ao:.8},{y:1.9,r:.37,h:.7,lobes:5,ox:-.02,oz:-.03,ao:.91},{y:2.28,r:.22,h:.58,lobes:4,ox:.01,oz:.02,ao:1}],e=[],t=[],s=[],a=new H,n=new H,r=new H,i=new H,l=new H,c=new H,u=new H;for(let d=0;d<o.length;d++){const m=o[d],p=m.lobes*2,f=[],x=[],w=[],g=[];for(let v=0;v<p;v++){const P=v%2===1,k=(d*31+v*17+7)*1103515245>>>16&255,T=.84+k/255*.3,E=v/p*Math.PI*2+d*.82,N=m.r*(P?.62:1)*T,y=P?.14:-.08*(k/255);f.push(m.ox+Math.cos(E)*N),x.push(m.y+y),w.push(m.oz+Math.sin(E)*N),g.push(P?m.ao*.82:m.ao)}const C=(v,P,k)=>{u.set(v,(P-1.3)*.45+.55,k).normalize().lerp(c,.38).normalize(),t.push(u.x,u.y,u.z)};for(let v=0;v<p;v++){const P=(v+1)%p;a.set(m.ox*.6,m.y+m.h,m.oz*.6),n.set(f[P],x[P],w[P]),r.set(f[v],x[v],w[v]),i.subVectors(n,a),l.subVectors(r,a),c.crossVectors(i,l).normalize(),e.push(a.x,a.y,a.z,n.x,n.y,n.z,r.x,r.y,r.z),C(a.x,a.y,a.z),C(n.x,n.y,n.z),C(r.x,r.y,r.z);const k=Math.min(1.06,m.ao*1.05);s.push(k*.96,k,k*.94,g[P]*.94,g[P],g[P]*.92,g[v]*.94,g[v],g[v]*.92)}}const h=new Rt;return h.setAttribute("position",new He(e,3)),h.setAttribute("normal",new He(t,3)),h.setAttribute("color",new He(s,3)),h}function Xa(){const o=new Vo(1,2),e=o.getAttribute("position");for(let t=0;t<e.count;t++){const s=e.getX(t),a=e.getY(t),n=e.getZ(t),r=1+.14*Math.sin(s*3.1+n*2.4)+.09*Math.cos(a*4.2-s*2.7);e.setXYZ(t,s*r*1.15,a*r*.68,n*r*.96)}return e.needsUpdate=!0,o.computeVertexNormals(),gt(o,.42)}function Za(){const o=new At;o.moveTo(-.18,-.95),o.lineTo(.18,-.95),o.lineTo(.18,.25),o.lineTo(.46,.25),o.lineTo(0,1),o.lineTo(-.46,.25),o.lineTo(-.18,.25),o.closePath();const e=new Ft(o,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});return e.computeVertexNormals(),gt(e,.5)}function Ya(){const o=new At;o.moveTo(-1.55,-.38),o.quadraticCurveTo(-.35,-.48,.82,-.38),o.quadraticCurveTo(1.42,-.24,1.82,0),o.quadraticCurveTo(1.42,.24,.82,.38),o.quadraticCurveTo(-.35,.48,-1.55,.38),o.lineTo(-1.62,.24),o.lineTo(-1.62,-.24),o.closePath();const e=new Ft(o,{depth:.36,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:2,curveSegments:8});e.rotateX(-Math.PI/2);const t=e.getAttribute("position");for(let s=0;s<t.count;s++){const a=t.getX(s),n=t.getY(s),r=t.getZ(s),i=a>.3?Math.pow((a-.3)/1.52,1.5)*.18:0,l=n<.14?.72+n/.14*.28:1;t.setXYZ(s,a,n+i,r*l)}return e.computeVertexNormals(),gt(e,.5)}function fo(o,e,t,s){const a=new Ue,n=o.track(se(4.45,4.45,.34,.32,.03));a.add(new D(n,e));const r=o.track(se(2.65,2.65,.78,.24,.03)),i=new D(r,t);i.position.y=.34,i.castShadow=!0,a.add(i);const l=o.track(se(3.25,3.25,.14,.28,.02)),c=new D(l,e);c.position.y=1.12,a.add(c);const u=o.track(new Pe(.045,.1,2.2,10)),h=new D(u,t);h.position.set(.58,2.2,-.45),a.add(h);const d=o.track(new Qe(.16,12,10)),m=o.track(new st({color:s,toneMapped:!1})),p=new D(d,m);return p.position.set(.58,3.35,-.45),a.add(p),a}function Ka(o,e,t,s){const a=new kt,n=new H,r=new $t,i=new H,l=new wo,c=[[-2.4,-14.8,3.4,2.6,4.4],[2.4,-15.4,3.8,2.8,5.2],[7.6,-15.6,3.2,2.6,4],[12.2,-14.2,3,2.4,3],[-6.6,-10.4,3.2,2.5,3],[-1.8,-9.2,3.6,2.8,4.6],[-6.8,-4.6,3,2.4,2.8],[-2,-3.4,3.4,2.6,3.8],[-6.6,1.4,3,2.6,2.6],[-1.6,2.6,3.2,2.6,3.5],[-5.8,7.6,3.2,2.4,2.5],[-1.4,8.8,3,2.4,3],[-5.2,-16.8,3.2,2.4,2.9],[.4,-18.2,3.4,2.4,3.2],[5.8,-18.8,3.6,2.4,3.4],[10.8,-18.2,3,2.2,2.5],[-9,-11.4,2.6,2.4,2.2],[-8.8,-1.8,2.6,2.2,2.2]],u=e.track(new Ye(1,1,1)),h=e.track(se(1,1,.24,.14,.02)),d=new j(u,s.cityGlassMat,c.length),m=new j(u,s.travertineMat,c.length),p=new j(h,s.titaniumMat,c.length);d.castShadow=!0,d.receiveShadow=!0,m.receiveShadow=!0;for(let S=0;S<c.length;S++){const[W,A,G,V,re]=c[S],ae=te(W,A);n.set(W,ae+.34,A),r.identity(),i.set(G*1.08,.72,V*1.08),a.compose(n,r,i),m.setMatrixAt(S,a),n.set(W,ae+.7+re*.5,A),i.set(G,re,V),a.compose(n,r,i),d.setMatrixAt(S,a),n.set(W,ae+.7+re,A),i.set(G*.94,1,V*.94),a.compose(n,r,i),p.setMatrixAt(S,a)}m.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,o.add(m,d,p);const f=-2.2,x=13.8,w=te(f,x),g=new Ue;g.position.set(f,w,x);const C=new D(e.track(se(4.2,3.2,.55,.35,.04)),s.travertineMat);C.receiveShadow=!0,g.add(C);const v=new D(e.track(new Pe(1.05,1.18,.95,20)),s.concreteMat);v.position.set(-.4,.98,0),v.castShadow=!0,g.add(v);const P=new D(e.track(new Qe(1.02,20,12,0,Math.PI*2,0,Math.PI*.52)),s.titaniumMat);P.position.set(-.4,1.44,0),P.castShadow=!0,g.add(P);const k=new D(e.track(new Pe(.05,.09,2.2,10)),s.titaniumMat);k.position.set(1.2,1.55,-.35),g.add(k);const T=new D(e.track(new Qe(.14,10,8)),e.track(new st({color:"#38bdf8",toneMapped:!1})));T.position.set(1.2,2.7,-.35),g.add(T),o.add(g);const E=36,N=new At,y=-$*.5,L=$*.5,B=S=>xt+Math.sin(S*.14+.4)*1.4+Math.cos(S*.08-.9)*.8;for(let S=0;S<=E;S++){const W=y+S/E*(L-y),A=B(W)+.15;S===0?N.moveTo(A,-W):N.lineTo(A,-W)}for(let S=E;S>=0;S--){const W=y+S/E*(L-y),A=B(W)-1.35;N.lineTo(A,-W)}N.closePath();const Y=e.track(gt(new Ft(N,{depth:1.42,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}).rotateX(-Math.PI/2),.24)),_=new D(Y,s.concreteMat);_.position.y=-.18,_.receiveShadow=!0,o.add(_);const K=new Ue;K.position.set(0,0,-15.6),o.add(K);const q=e.track(new Ye(34,.48,2.35)),oe=new D(q,s.bridgeDeckMat);oe.position.set(27.5,3.1,0),oe.castShadow=!0,oe.receiveShadow=!0,K.add(oe);const ue=new j(u,s.concreteMat,12),Te=[21.5,33.5];let Se=0;for(const S of Te){n.set(S,.35,0),r.identity(),i.set(1.6,1.4,3.8),a.compose(n,r,i),ue.setMatrixAt(Se++,a);for(const W of[-1.25,1.25])n.set(S,5.4,W),i.set(.62,10.6,.56),a.compose(n,r,i),ue.setMatrixAt(Se++,a);for(const W of[3.1,8.2,10.2])n.set(S,W,0),i.set(.55,.46,2.8),a.compose(n,r,i),ue.setMatrixAt(Se++,a)}ue.instanceMatrix.needsUpdate=!0,ue.castShadow=!0,K.add(ue);const me=e.track(new Pe(.032,.032,1,5)),Re=new j(me,s.titaniumMat,32),Ae=new H(0,1,0),fe=new H,pe=new H,be=new H,Fe=new H;let ve=0;for(const S of Te)for(const W of[-1.18,1.18])for(const A of[-1,1])for(let G=1;G<=4;G++){fe.set(S,5.8+G*1.12,W),pe.set(S+A*(1.6+G*1.45),3.3,W),be.subVectors(pe,fe);const V=be.length();Fe.addVectors(fe,pe).multiplyScalar(.5),r.setFromUnitVectors(Ae,be.normalize()),i.set(1,V,1),a.compose(Fe,r,i),Re.setMatrixAt(ve++,a)}Re.instanceMatrix.needsUpdate=!0,K.add(Re);const ne=78,Ce=e.track(new Pe(.065,.135,1.05,7));Ce.translate(0,.44,0);const ze=e.track(new J({color:"#4a3525",roughness:.92,metalness:.02})),Oe=e.track(Oa()),Ne=e.track(new J({color:"#ffffff",vertexColors:!0,roughness:.84,metalness:.02})),Ge=new j(Ce,ze,ne),b=new j(Oe,Ne,ne);b.castShadow=!t;let O=0,z=1337;const F=()=>(z=z*1664525+1013904223>>>0,z/4294967296),U=new R;let De=0;for(;O<ne&&De<900;){De++;const S=-ce*.45+F()*21,W=(F()-.5)*($*.86);if(Math.hypot(S+12,W-2)<3.6)continue;const A=te(S,W);if(A<1.38)continue;const G=.72+F()*.58,V=(F()-.5)*.09,re=(F()-.5)*.09;l.set(V,F()*Math.PI*2,re),r.setFromEuler(l),i.set(G,G*(.92+F()*.2),G),n.set(S,A-.08*G,W),a.compose(n,r,i),Ge.setMatrixAt(O,a),b.setMatrixAt(O,a),U.setHSL(.31+(F()-.5)*.05,.36,.24+F()*.11),b.setColorAt(O,U),O++}Ge.count=O,b.count=O,Ge.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0),o.add(Ge,b);const Ke=22,we=e.track(Xa()),ee=e.track(new J({color:"#8f8b80",roughness:.86,metalness:.05})),xe=new j(we,ee,Ke);let he=0,ge=0;for(;he<Ke&&ge<300;){ge++;const S=-ce*.44+F()*19.5,W=(F()-.5)*($*.84),A=te(S,W);if(A<1.65)continue;const G=.48+F()*.65;l.set((F()-.5)*.35,F()*Math.PI*2,(F()-.5)*.35),r.setFromEuler(l),i.set(G*(.9+F()*.35),G*.72,G*(.85+F()*.35)),n.set(S,A-.14*G,W),a.compose(n,r,i),xe.setMatrixAt(he++,a)}xe.count=he,xe.instanceMatrix.needsUpdate=!0,o.add(xe);const Le=e.track(Ya()),nt=e.track(se(1.06,.56,.28,.14,.03)),je=e.track(se(.68,.48,.26,.12,.02)),ie=e.track(new Pe(.024,.028,.68,6)),et=e.track(new Ye(.1,.06,.44)),Q=e.track(new Pe(.055,.055,.36,8));Q.rotateZ(Math.PI/2);const de=e.track(new J({color:"#f1f5f9",roughness:.32,metalness:.22})),Xe=e.track(new J({color:"#0f766e",roughness:.34,metalness:.42})),it=e.track(new J({color:"#0f172a",roughness:.18,metalness:.65})),rt=e.track(new J({color:"#f97316",roughness:.36,metalness:.28})),tt=()=>{const S=new Ue,W=new D(Le,de);W.position.y=-.06,W.userData.ignoreSightline=!0,S.add(W);const A=new D(nt,Xe);A.position.set(-.08,.32,0),A.userData.ignoreSightline=!0,S.add(A);const G=new D(je,it);G.position.set(.1,.58,0),G.rotation.z=-.08,G.userData.ignoreSightline=!0,S.add(G);const V=new D(ie,s.titaniumMat);V.position.set(.08,1.02,0),V.scale.set(.85,.72,.85),V.userData.ignoreSightline=!0,S.add(V);const re=new D(et,de);re.position.set(.08,1.28,0),re.userData.ignoreSightline=!0,S.add(re);for(const ae of[-1,1]){const Mt=new D(ie,s.titaniumMat);Mt.position.set(-1.26,.56,ae*.22),Mt.rotation.set(ae*-.18,0,.28),Mt.userData.ignoreSightline=!0,S.add(Mt);const Gt=new D(Q,rt);Gt.position.set(-1.02,.42,ae*.2),Gt.userData.ignoreSightline=!0,S.add(Gt)}return S},ot=tt(),yt=tt();return o.add(ot,yt),{boatGroupA:ot,boatGroupB:yt}}const Wt={dawn:6.2,coastal:15.5,golden:17.25,night:20.5},ft={basin:{pos:[28.5,11.4,41.2],target:[-.2,2,-1.5]},fault:{pos:[-14,2.8,52],target:[-12,-6.2,16]},lrb:{pos:[20.2,4.4,3],target:[8.4,2.2,-3.5]},aerial:{pos:[2,48,32],target:[.5,.5,-1]}},Ie=8.4,bt=5.4,Ct=-4.2,ct=(bt+Ct)*.5,$e=24,Bt=2;class ja{scene;skyPmrem;calloutManager=new La;renderer;sunLight;moonLight;hemiLight;fog;skyMat;waterMat;bayCutMat;wavefieldMat;strataMat;headlandMat;fixedGlassMat;lrbGlassMat;cityGlassMat;faultSlipMat;fixedShearSheathMat;lrbStatusSheathMat;crustPickMeshes=[];faultPickMeshes=[];fixedTowerPickMeshes=[];lrbTowerPickMeshes=[];faultGroup;faultPlaneMesh;hypocenterHalo;epicenterBeaconGroup;slipChevronA;slipChevronB;pWaveCutawayShell;sWaveCutawayShell;pWaveShellMat;sWaveShellMat;pRayMat;sRayMat;pRayTube=null;sRayTube=null;rayPathGroup;lastRaySignature="";fixedFloorSlabs;fixedGlassShafts;fixedCornerMullions;fixedCrownGroup;fixedShearSheath;driftGaugeBars;driftGaugeMast;tmpColor=new R;lrbSuperRoot;lrbFloorSlabs;lrbGlassShafts;lrbCornerMullions;lrbCrownGroup;lrbStatusSheath;lrbElastomerStacks;lrbLeadCollars;lrbTopFlanges;boatGroupA;boatGroupB;lastAtmosphere;lastSyncSignature="";activeStories=10;storyStepH=.56;epiWorldX=-11.4;epiWorldZ=1.6;hypDepthWorld=5.4;stationWorldX=Ie;stationWorldZ=ct;vpWorld=2.35;vsWorld=1.38;pArrivalS=6.64;sArrivalS=11.39;fixedPeakDriftPct=1.44;isolatedPeakDriftPct=.4;isolatorDispCm=24;currentElapsedS=13.8;currentOverlay="wavefield";lastTimeHours=Wt.coastal;hoveredId=null;selectedId=null;tmpMat4=new kt;tmpPos=new H;tmpQuat=new $t;tmpScale=new H;tmpEuler=new wo;boatTuples=[[25.5,4,-Math.PI*.5,.72],[29.5,-10.5,Math.PI*.42,.65]];calloutAnchors=[];isDisposed=!1;constructor(e,t,s){this.renderer=e,this.scene=new Kt,this.fog=new po("#dde4e8",46e-5),this.scene.fog=this.fog,this.skyPmrem=new qo(e,"vernal"),t.track(this.skyPmrem),this.sunLight=new Qt("#ffebd2",3.45),this.sunLight.castShadow=!0;const a=s?512:1024;this.sunLight.shadow.mapSize.set(a,a),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const n=38;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.moonLight=new Qt("#9bb8eb",.15),this.moonLight.castShadow=!1,this.scene.add(this.moonLight),this.hemiLight=new _o("#b6c8de","#63584b",.96),this.scene.add(this.hemiLight);const r=s?1:4,i=oa({size:256,seed:207,repeatX:2,repeatY:2,normalStrength:.56,registry:t}),l=ta({size:256,seed:109,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),c=Et({size:256,seed:311,preset:"brushed-titanium",repeatX:2,repeatY:2,normalStrength:.48,registry:t}),u=Et({size:256,seed:319,preset:"fluted-bronze",flutedRibs:0,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),h=Et({size:256,seed:327,preset:"anodized-obsidian",repeatX:2,repeatY:2,normalStrength:.45,registry:t}),d=aa({size:256,seed:411,cols:4,rows:4,normalStrength:.58,registry:t});for(const Q of[i,l,c,u,h,d])for(const de of[Q.map,Q.normalMap,Q.roughnessMap,Q.metalnessMap])de&&(de.anisotropy=r);const m=t.track(new J({map:i.map,normalMap:i.normalMap,normalScale:new Me(.22,.22),roughnessMap:i.roughnessMap,roughness:.82,metalness:.06})),p=t.track(new J({map:l.map,normalMap:l.normalMap,normalScale:new Me(.2,.2),roughnessMap:l.roughnessMap,roughness:.68,metalness:.04})),f=t.track(new J({map:c.map,normalMap:c.normalMap,normalScale:new Me(.16,.16),roughnessMap:c.roughnessMap,metalnessMap:c.metalnessMap,roughness:.34,metalness:.86})),x=t.track(new J({map:u.map,normalMap:u.normalMap,normalScale:new Me(.18,.18),roughnessMap:u.roughnessMap,metalnessMap:u.metalnessMap,roughness:.36,metalness:.82})),w=t.track(new J({map:h.map,normalMap:h.normalMap,normalScale:new Me(.22,.22),roughnessMap:h.roughnessMap,roughness:.62,metalness:.24,color:"#20262f"})),g=t.track(new J({color:"#10b981",emissive:"#059669",emissiveIntensity:.55,roughness:.28,metalness:.78})),C=t.track(new J({map:d.map,normalMap:d.normalMap,normalScale:new Me(.18,.18),roughnessMap:d.roughnessMap,color:"#c9d2d8",roughness:.62,metalness:.18})),{terrainDataTex:v,headlandDataTex:P}=va(256,t);this.skyMat=t.track(ca(.52));const k=new D(t.track(new Qe(340,24,14)),this.skyMat);k.userData.isSkyDome=!0,this.scene.add(k);const T=t.track(new Dt(420,420,40,40));T.rotateX(-Math.PI/2),this.waterMat=t.track(ia({waveScale:.22,waveSpeed:.85,shorelineZ:-9999,shorelineWidth:1,reflectors:[{x:Ie,z:bt,width:3.8,heightWeight:1.9,colorHex:"#ffd79a"},{x:Ie,z:Ct,width:3.8,heightWeight:1.9,colorHex:"#8cece0"},{x:21.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:33.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:1.5,z:-11,width:4.5,heightWeight:1.1,colorHex:"#ffc57a"},{x:2,z:7.5,width:4.5,heightWeight:1,colorHex:"#ffbe70"}]}));const E=new D(T,this.waterMat);E.position.set(224,.02,-188),this.scene.add(E),this.bayCutMat=t.track(Wa());const N=new D(t.track(_a(.02,36)),this.bayCutMat);this.scene.add(N);const y=new D(t.track(se(ce+1.4,$+1.4,.85,.45,.06)),w);y.position.set(0,-ye-.88,0),this.scene.add(y),this.headlandMat=t.track(Da(P)),this.scene.add(new D(t.track(Va()),this.headlandMat)),this.wavefieldMat=t.track(ga(v));const L=new D(t.track(Ba(96,68)),this.wavefieldMat);L.receiveShadow=!0,this.scene.add(L),this.crustPickMeshes.push(L),this.strataMat=t.track(Sa());const B=new D(t.track(Ua(96,68)),this.strataMat);this.scene.add(B),this.faultPickMeshes.push(B);const Y=t.track(new Ye(1,1,1)),_=new j(Y,x,8),K=ce*.5+.14,q=$*.5+.14,oe=-ye-.12,ue=[[0,oe,q,ce+.56,.34,.32],[0,oe,-q,ce+.56,.34,.32],[K,oe,0,.32,.34,$+.56],[-K,oe,0,.32,.34,$+.56],[-K,-ye*.45,q,.34,ye*1.04,.34],[K,-ye*.45,q,.34,ye*1.04,.34],[-K,-ye*.45,-q,.34,ye*1.04,.34],[K,-ye*.45,-q,.34,ye*1.04,.34]];for(let Q=0;Q<ue.length;Q++){const[de,Xe,it,rt,tt,ot]=ue[Q];this.tmpPos.set(de,Xe,it),this.tmpQuat.identity(),this.tmpScale.set(rt,tt,ot),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),_.setMatrixAt(Q,this.tmpMat4)}_.instanceMatrix.needsUpdate=!0,this.scene.add(_),this.faultGroup=new Ue,this.scene.add(this.faultGroup),this.faultSlipMat=t.track(Nt({mode:"von-mises-fea",primaryColorHex:"#f97316",accentColorHex:"#ef4444",opacity:.72,stressScale:1,additive:!1})),this.faultPlaneMesh=new D(t.track(new Dt(14,14,16,12)),this.faultSlipMat),this.faultGroup.add(this.faultPlaneMesh),this.faultPickMeshes.push(this.faultPlaneMesh);const Te=new D(t.track(new Qe(.85,20,14)),t.track(new st({color:"#ffedd5",toneMapped:!1})));this.faultGroup.add(Te),this.hypocenterHalo=new D(t.track(new Qe(1.75,20,14)),t.track(new st({color:"#f97316",transparent:!0,opacity:.38,depthWrite:!1,blending:Yt}))),this.faultGroup.add(this.hypocenterHalo);const Se=t.track(Za()),me=t.track(new J({color:"#f59e0b",emissive:"#ea580c",emissiveIntensity:.65,roughness:.28,metalness:.72}));this.slipChevronA=new D(Se,me),this.slipChevronB=new D(Se,me),this.scene.add(this.slipChevronA,this.slipChevronB);const Re=(Q,de)=>{const Xe=new We({transparent:!0,depthWrite:!1,side:Tt,blending:Yt,uniforms:{uColor:{value:new R(Q)},uOpacity:{value:de},uHalfBounds:{value:new H(ce*.498,ye-.15,$*.498)}},vertexShader:`
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,fragmentShader:`
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform vec3 uHalfBounds;
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          void main() {
            if (vWorldPos.y > 0.12 || vWorldPos.y < -uHalfBounds.y ||
                abs(vWorldPos.x) > uHalfBounds.x || abs(vWorldPos.z) > uHalfBounds.z) {
              discard;
            }
            vec3 V = normalize(cameraPosition - vWorldPos);
            float rim = pow(1.0 - abs(dot(normalize(vWorldNormal), V)), 1.65);
            // Highlight cutaway cross-section rim along South (+Z) & East (+X) faces
            float zEdge = smoothstep(uHalfBounds.z - 1.6, uHalfBounds.z, abs(vWorldPos.z));
            float topEdge = smoothstep(-1.2, 0.05, vWorldPos.y);
            float alpha = uOpacity * clamp(0.18 + rim * 0.72 + zEdge * 0.55 + topEdge * 0.35, 0.0, 1.0);
            gl_FragColor = vec4(uColor * (1.1 + zEdge * 0.45), alpha);
          }
        `});return Xe.userData.tvtCustomShader="SubterraneanWaveShellGLSL",t.track(Xe)},Ae=t.track(new Qe(1,28,18));this.pWaveShellMat=Re("#06b6d4",.42),this.sWaveShellMat=Re("#f59e0b",.48),this.pWaveCutawayShell=new D(Ae,this.pWaveShellMat),this.sWaveCutawayShell=new D(Ae,this.sWaveShellMat),this.pWaveCutawayShell.renderOrder=3,this.sWaveCutawayShell.renderOrder=4,this.scene.add(this.pWaveCutawayShell,this.sWaveCutawayShell),this.epicenterBeaconGroup=new Ue;const fe=t.track(new Jt(.95,.1,10,28));fe.rotateX(Math.PI/2);const pe=t.track(new J({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.72,roughness:.25,metalness:.7})),be=new D(fe,pe);be.position.y=.12,this.epicenterBeaconGroup.add(be);const Fe=new D(t.track(new Pe(.11,.18,1.35,10)),f);Fe.position.y=.68,Fe.castShadow=!0,this.epicenterBeaconGroup.add(Fe);const ve=new D(t.track(new Oo(.28,0)),pe);ve.position.y=1.48,this.epicenterBeaconGroup.add(ve),this.scene.add(this.epicenterBeaconGroup),this.rayPathGroup=new Ue,this.pRayMat=t.track(new st({color:"#06b6d4",transparent:!0,opacity:.84})),this.sRayMat=t.track(new st({color:"#f59e0b",transparent:!0,opacity:.88})),this.scene.add(this.rayPathGroup);const ne=te(Ie,ct),Ce=new D(t.track(se(11.4,19.2,.92,.65,.06)),p);Ce.position.set(Ie,ne-.62,ct),Ce.receiveShadow=!0,this.scene.add(Ce);const ze=new D(t.track(se(2.2,1.8,.9,.2,.04)),m);ze.position.set(Ie+3.6,ne+.3,ct),ze.castShadow=!0,ze.receiveShadow=!0,this.scene.add(ze),this.fixedGlassMat=t.track(Ht({gridCols:4,gridRows:1,roomDepth:.65,seed:73,occupancyRatio:.72,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#596978"})),this.lrbGlassMat=t.track(Ht({gridCols:4,gridRows:1,roomDepth:.65,seed:137,occupancyRatio:.74,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#2f605a"})),this.cityGlassMat=t.track(Ht({gridCols:3,gridRows:3,roomDepth:.62,seed:211,occupancyRatio:.58,mullionWidth:.065,transomWidth:.065,mullionColorHex:"#6c7e90"}));const Oe=t.track(se(4.56,4.56,.14,.34,.025)),Ne=t.track(new Ye(4.14,.56,4.14));Ne.computeBoundingSphere();const Ge=t.track(new Ye(.15,.68,.15)),b=t.track(new Ye(4.74,1,4.74)),O=new Ue;O.position.set(Ie,ne+.3,bt),this.scene.add(O);const z=new D(t.track(se(5.1,5.1,.62,.34,.05)),m);z.castShadow=!0,z.receiveShadow=!0,O.add(z);const F=new D(t.track(se(4.7,4.7,.11,.3,.02)),t.track(new J({color:"#e11d48",emissive:"#be123c",emissiveIntensity:.48,roughness:.32,metalness:.6})));F.position.y=.62,O.add(F),this.fixedFloorSlabs=new j(Oe,m,$e),this.fixedFloorSlabs.castShadow=!0,this.fixedFloorSlabs.receiveShadow=!0,O.add(this.fixedFloorSlabs),this.fixedGlassShafts=new j(Ne,this.fixedGlassMat,$e),this.fixedGlassShafts.castShadow=!0,O.add(this.fixedGlassShafts),this.fixedTowerPickMeshes.push(this.fixedGlassShafts),this.fixedCornerMullions=new j(Ge,x,$e*4),O.add(this.fixedCornerMullions),this.fixedCrownGroup=fo(t,m,f,"#e11d48"),O.add(this.fixedCrownGroup),this.fixedShearSheathMat=t.track(Nt({mode:"von-mises-fea",primaryColorHex:"#f59e0b",accentColorHex:"#e11d48",opacity:0,stressScale:1,additive:!1})),this.fixedShearSheath=new D(b,this.fixedShearSheathMat),this.fixedShearSheath.visible=!1,O.add(this.fixedShearSheath);const U=t.track(new Pe(.055,.075,1,8));U.translate(0,.5,0),this.driftGaugeMast=new D(U,f),this.driftGaugeMast.position.set(2.85,.65,2.35),this.driftGaugeMast.userData.ignoreSightline=!0,O.add(this.driftGaugeMast);const De=t.track(new Ye(1,.11,.16));De.translate(.5,0,0);const Ke=t.track(new J({color:"#ffffff",roughness:.28,metalness:.35,emissive:"#111827",emissiveIntensity:.22}));this.driftGaugeBars=new j(De,Ke,$e),O.add(this.driftGaugeBars);const we=new Ue;we.position.set(Ie,ne+.3,Ct),this.scene.add(we);const ee=new D(t.track(se(5.85,5.85,.24,.36,.04)),m);ee.receiveShadow=!0,we.add(ee);const xe=new D(t.track(new Ye(5.15,.14,5.15)),t.track(new J({color:"#141d26",roughness:.9,metalness:.1})));xe.position.y=.22,we.add(xe);const he=new D(t.track(se(5.6,5.6,.08,.34,.02)),f);he.position.y=.24,we.add(he);const ge=new j(t.track(new Pe(.46,.5,.14,16)),f,9);this.lrbElastomerStacks=new j(t.track(new Pe(.38,.38,.84,16)),w,9),this.lrbElastomerStacks.castShadow=!0;const Le=t.track(new Jt(.4,.06,10,20));Le.rotateX(Math.PI/2),this.lrbLeadCollars=new j(Le,g,9),this.lrbTopFlanges=new j(t.track(new Pe(.48,.46,.14,16)),f,9);let nt=0;for(const Q of[-1.7,0,1.7])for(const de of[-1.7,0,1.7])this.tmpPos.set(Q,.34,de),this.tmpQuat.identity(),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),ge.setMatrixAt(nt++,this.tmpMat4);ge.instanceMatrix.needsUpdate=!0,we.add(ge,this.lrbElastomerStacks,this.lrbLeadCollars,this.lrbTopFlanges),this.lrbSuperRoot=new Ue,this.lrbSuperRoot.position.y=1.24,we.add(this.lrbSuperRoot);const je=new D(t.track(se(4.85,4.85,.26,.34,.04)),m);je.castShadow=!0,je.receiveShadow=!0,this.lrbSuperRoot.add(je);const ie=new D(t.track(se(4.74,4.74,.11,.32,.02)),g);ie.position.y=.26,this.lrbSuperRoot.add(ie),this.lrbFloorSlabs=new j(Oe,m,$e),this.lrbFloorSlabs.castShadow=!0,this.lrbFloorSlabs.receiveShadow=!0,this.lrbSuperRoot.add(this.lrbFloorSlabs),this.lrbGlassShafts=new j(Ne,this.lrbGlassMat,$e),this.lrbGlassShafts.castShadow=!0,this.lrbSuperRoot.add(this.lrbGlassShafts),this.lrbTowerPickMeshes.push(this.lrbGlassShafts),this.lrbCornerMullions=new j(Ge,f,$e*4),this.lrbSuperRoot.add(this.lrbCornerMullions),this.lrbCrownGroup=fo(t,m,f,"#10b981"),this.lrbSuperRoot.add(this.lrbCrownGroup),this.lrbStatusSheathMat=t.track(Nt({mode:"fresnel-barrier",primaryColorHex:"#0f766e",accentColorHex:"#34d399",opacity:0,additive:!1})),this.lrbStatusSheath=new D(b,this.lrbStatusSheathMat),this.lrbStatusSheath.visible=!1,this.lrbSuperRoot.add(this.lrbStatusSheath);const et=Ka(this.scene,t,s,{concreteMat:m,travertineMat:p,titaniumMat:f,bridgeDeckMat:C,cityGlassMat:this.cityGlassMat});this.boatGroupA=et.boatGroupA,this.boatGroupB=et.boatGroupB,this.lastAtmosphere=this.applyAtmosphere(Wt.coastal),this.updateTowerDeformation(0,0)}rebuildSeismicRayPaths(){const e=`${this.epiWorldX.toFixed(2)}|${this.hypDepthWorld.toFixed(2)}|${this.epiWorldZ.toFixed(2)}`;if(e===this.lastRaySignature)return;for(this.lastRaySignature=e;this.rayPathGroup.children.length>0;){const i=this.rayPathGroup.children[0];this.rayPathGroup.remove(i),i instanceof D&&i.geometry.dispose()}const t=new H(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),s=te(this.stationWorldX,this.stationWorldZ)+.35,a=new H(this.stationWorldX,s,this.stationWorldZ),n=t.clone().lerp(a,.52);n.y-=1.35,this.pRayTube=new D(new eo(new to(t,n,a),14,.085,6,!1),this.pRayMat),this.rayPathGroup.add(this.pRayTube);const r=t.clone().lerp(a,.48);r.y+=1.45,this.sRayTube=new D(new eo(new to(t,r,a),14,.095,6,!1),this.sRayMat),this.rayPathGroup.add(this.sRayTube)}applyAtmosphere(e){const t=this.skyPmrem.applyToScene(this.scene,this.renderer,e,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:this.fog,sunDistance:120});return this.lastAtmosphere=t,this.lastTimeHours=e,io(this.skyMat,t,this.currentElapsedS),no(this.waterMat,t,this.currentElapsedS,this.boatTuples),mt(this.fixedGlassMat,t),mt(this.lrbGlassMat,t),mt(this.cityGlassMat,t),Ta([this.wavefieldMat,this.strataMat,this.headlandMat,this.bayCutMat],t),t}setRuptureClock(e){this.isDisposed||(this.currentElapsedS=e,this.wavefieldMat.uniforms.uElapsed.value=e,this.strataMat.uniforms.uElapsed.value=e)}syncStateToScene(e){if(this.isDisposed)return;this.currentElapsedS=e.elapsedS,this.currentOverlay=e.overlayMode,this.hoveredId=e.hoveredTargetId,this.selectedId=e.selectedTargetId,Math.abs(e.timeOfDayHours-this.lastTimeHours)>.01&&this.applyAtmosphere(e.timeOfDayHours);const{input:t,rupture:s,eew:a,isolation:n}=e,r=[t.faultType,t.faultLengthKm,t.faultWidthKm,t.averageSlipM,t.focalDepthKm,t.epicentralDistanceKm,t.vs30Ms,t.stories,t.isolatorPeriodS,t.isolatorDampingRatio,e.overlayMode,s.momentMagnitude,s.pgaG,n.driftReductionPct].join("|");if(r!==this.lastSyncSignature){this.lastSyncSignature=r,this.activeStories=Math.max(3,Math.min($e,t.stories)),this.storyStepH=this.activeStories>16?.5:.68,this.pArrivalS=a.pArrivalS,this.sArrivalS=a.sArrivalS,this.fixedPeakDriftPct=n.fixedPeakDriftPct,this.isolatedPeakDriftPct=n.isolatedPeakDriftPct,this.isolatorDispCm=n.isolatorDisplacementCm;const i=Math.max(6.5,Math.min(34,t.epicentralDistanceKm/Bt));this.epiWorldX=Math.max(-27,Math.min(2.5,this.stationWorldX-i*.96)),this.epiWorldZ=Math.max(-14,Math.min(16,ct+i*.24)),this.hypDepthWorld=Math.max(2.6,Math.min(14.2,1.8+t.focalDepthKm*.24));const l=te(this.stationWorldX,this.stationWorldZ),c=Math.hypot(this.stationWorldX-this.epiWorldX,l+this.hypDepthWorld,this.stationWorldZ-this.epiWorldZ);this.vpWorld=c/Math.max(a.pArrivalS,.5),this.vsWorld=c/Math.max(a.sArrivalS,.8);const h=(t.faultType==="reverse"?38:t.faultType==="normal"?56:74)*Math.PI/180,d=t.faultType==="reverse"?1.65:t.faultType==="normal"?-1.55:.52,m=Math.max(6.5,Math.min(18.5,t.faultLengthKm*.14)),p=Math.max(7,Math.min(14.5,t.faultWidthKm*.36));this.faultGroup.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ);const f=Math.min(p,Math.max(4.5,this.hypDepthWorld*1.4));this.faultPlaneMesh.scale.set(m/7,f/14,1),this.faultPlaneMesh.rotation.set(0,Math.PI*.5,Math.PI*.5-h),this.faultPlaneMesh.visible=e.overlayMode==="xray";const x=$*.5+.06,w=Math.sin(h),g=Math.cos(h),C=-g,v=w,P=t.faultType==="normal"?-1:1,k=Math.atan2(v*P,C*P)-Math.PI*.5,T=k+Math.PI,E=Math.max(-ye+3.2,Math.min(-3.2,-this.hypDepthWorld));this.slipChevronA.position.set(this.epiWorldX+w*1.45,E+g*1.45,x),this.slipChevronA.rotation.set(0,0,k),this.slipChevronB.position.set(this.epiWorldX-w*1.45,E-g*1.45,x),this.slipChevronB.rotation.set(0,0,T);const N=te(this.epiWorldX,this.epiWorldZ),y=te(this.epiWorldX+.4,this.epiWorldZ)-te(this.epiWorldX-.4,this.epiWorldZ),L=te(this.epiWorldX,this.epiWorldZ+.4)-te(this.epiWorldX,this.epiWorldZ-.4);this.epicenterBeaconGroup.position.set(this.epiWorldX,N,this.epiWorldZ),this.tmpPos.set(-y,.8,-L).normalize(),this.epicenterBeaconGroup.quaternion.setFromUnitVectors(Xo.DEFAULT_UP,this.tmpPos);const B=this.wavefieldMat.uniforms;B.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),B.uStationXZ.value.set(this.stationWorldX,this.stationWorldZ),B.uVpWorld.value=this.vpWorld,B.uVsWorld.value=this.vsWorld,B.uWaveAmp.value=Math.min(1.15,Math.max(.28,s.pgaG*2.1)),B.uVs30Amp.value=s.siteAmplificationFactor,B.uMmiPeak.value=s.mmi,B.uFaultHalfLen.value=m,B.uOverlayMode.value=pa[e.overlayMode];const Y=this.strataMat.uniforms;Y.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),Y.uVpWorld.value=this.vpWorld,Y.uVsWorld.value=this.vsWorld,Y.uFaultDipRad.value=h,Y.uFaultThrow.value=d*Math.min(1.4,.55+t.averageSlipM*.14),Y.uFaultHalfLen.value=m;const _=e.overlayMode==="xray";this.fixedShearSheath.visible=_,this.lrbStatusSheath.visible=_,this.rayPathGroup.visible=_,this.fixedShearSheathMat.uniforms.uStressScale.value=Math.min(1.2,n.fixedPeakDriftPct/1.8),this.fixedShearSheathMat.uniforms.uOpacity.value=_?.58:0,this.lrbStatusSheathMat.uniforms.uOpacity.value=_?.36:0,mt(this.fixedGlassMat,this.lastAtmosphere,{tintHex:"#f43f5e",strength:_?.42:0}),mt(this.lrbGlassMat,this.lastAtmosphere,{tintHex:"#10b981",strength:_?.32:0}),this.rebuildSeismicRayPaths();const K=te(Ie,ct)+1.3+this.activeStories*this.storyStepH+1.8;this.calloutAnchors=[{id:"epicenter",worldPos:[this.epiWorldX,N+1.9,this.epiWorldZ],title:`Mw ${s.momentMagnitude.toFixed(2)} | ${t.faultType.replace("_","-").toUpperCase()}`,subtitle:`h=${t.focalDepthKm}km | R=${t.epicentralDistanceKm}km | ${s.stressDropMpa.toFixed(1)} MPa`,badge:`MMI ${s.mmiRoman}`,widthPx:232,heightPx:50},{id:"tower-fixed",worldPos:[Ie,K,bt],title:`Tower A: Fixed-Base (${this.activeStories}F)`,subtitle:`Drift ${n.fixedPeakDriftPct.toFixed(2)}% | ${n.fixedDamageState.replace("_"," ")}`,badge:`${n.fixedPeakRoofAccelG.toFixed(2)}g`,widthPx:232,heightPx:50},{id:"tower-lrb",worldPos:[Ie,K,Ct],title:`Tower B: LRB Isolated (${this.activeStories}F)`,subtitle:`Drift ${n.isolatedPeakDriftPct.toFixed(2)}% (-${n.driftReductionPct.toFixed(1)}%) | Tb ${t.isolatorPeriodS.toFixed(2)}s`,badge:`-${n.driftReductionPct.toFixed(0)}%`,widthPx:244,heightPx:50}]}this.wavefieldMat.uniforms.uElapsed.value=e.elapsedS,this.strataMat.uniforms.uElapsed.value=e.elapsedS}updateFrame(e,t){if(this.isDisposed)return;this.currentElapsedS=t,this.wavefieldMat.uniforms.uElapsed.value=t,this.strataMat.uniforms.uElapsed.value=t;const s=e*.22,a=25.5+Math.sin(s)*2.4,n=4+Math.cos(s*.7)*5.2,r=Math.atan2(Math.cos(s)*2.4*.22,-Math.sin(s*.7)*5.2*.154);this.boatGroupA.position.set(a,.08+Math.sin(e*2.4)*.05,n),this.boatGroupA.rotation.set(Math.sin(e*1.9)*.03,r,0),this.boatTuples[0][0]=a,this.boatTuples[0][1]=n,this.boatTuples[0][2]=r;const i=e*.18+2.1,l=30+Math.cos(i)*2.8,c=-9+Math.sin(i*.8)*4.5,u=Math.atan2(-Math.sin(i)*2.8*.18,Math.cos(i*.8)*4.5*.144);this.boatGroupB.position.set(l,.08+Math.cos(e*2.1)*.05,c),this.boatGroupB.rotation.set(Math.cos(e*1.7)*.03,u,0),this.boatTuples[1][0]=l,this.boatTuples[1][1]=c,this.boatTuples[1][2]=u,io(this.skyMat,this.lastAtmosphere,e),no(this.waterMat,this.lastAtmosphere,e,this.boatTuples),this.bayCutMat.uniforms.uTime.value=e,Lt(this.faultSlipMat,e),Lt(this.fixedShearSheathMat,e),Lt(this.lrbStatusSheathMat,e);const h=1+.18*Math.sin(e*5.4);this.hypocenterHalo.scale.set(h,h,h);const d=Math.max(.25,t*this.vpWorld),m=Math.max(.25,t*this.vsWorld);this.pWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.sWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.pWaveCutawayShell.visible=t>.12&&d<56,this.sWaveCutawayShell.visible=t>.12&&m<54,this.pWaveCutawayShell.visible&&(this.pWaveCutawayShell.scale.setScalar(d),this.pWaveShellMat.uniforms.uOpacity.value=.44*Math.max(.12,1-d/56)),this.sWaveCutawayShell.visible&&(this.sWaveCutawayShell.scale.setScalar(m),this.sWaveShellMat.uniforms.uOpacity.value=.5*Math.max(.14,1-m/54));let p=0,f=0,x=0;if(t>=this.pArrivalS){const w=t-this.pArrivalS,g=(1-Math.exp(-w*3.2))*Math.exp(-w*.26);p+=.12*g*Math.sin(w*14),x+=.04*g*Math.sin(w*8.5)}if(t>=this.sArrivalS){const w=t-this.sArrivalS,g=(1-Math.exp(-w*2.2))*Math.exp(-w*.09),C=Math.min(1.55,.28+this.fixedPeakDriftPct*.62),v=Math.min(.45,.06+this.isolatedPeakDriftPct*.42),P=Math.min(.42,.12+this.isolatorDispCm*.0085);p+=C*g*Math.sin(w*5.4),f+=P*g*Math.sin(w*2.35-.65),x+=v*g*Math.sin(w*2.35-.3)}this.updateTowerDeformation(p,f,x)}updateTowerDeformation(e,t,s=0){const a=this.activeStories,n=this.storyStepH,r=.74,i=.38,l=2.08,c=n/.68;this.fixedFloorSlabs.count=a,this.fixedGlassShafts.count=a,this.fixedCornerMullions.count=a*4,this.driftGaugeBars.count=a,this.lrbFloorSlabs.count=a,this.lrbGlassShafts.count=a,this.lrbCornerMullions.count=a*4;let u=0,h=0;for(let f=0;f<a;f++){const x=(f+1)/a,w=Math.sin(.5*Math.PI*x),g=r+f*n,C=g+n*.5,v=e*w,P=Math.abs(v-h)/Math.max(.35,n);h=v;const k=Math.min(1,this.fixedPeakDriftPct*Math.cos(.45*Math.PI*(f/a))/1.85+P*.85),T=.32+k*1.15;this.tmpQuat.identity(),this.tmpPos.set(2.88,C,2.35),this.tmpScale.set(T,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.driftGaugeBars.setMatrixAt(f,this.tmpMat4),k<.42?this.tmpColor.setRGB(.06,.72,.5):k<.72?this.tmpColor.setRGB(.96,.62,.06):this.tmpColor.setRGB(.92,.14,.28),this.driftGaugeBars.setColorAt(f,this.tmpColor);const E=e*.22*Math.sin(x*Math.PI),N=-v*.045;this.tmpEuler.set(0,0,N),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(v,g,E),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedFloorSlabs.setMatrixAt(f,this.tmpMat4),this.tmpPos.set(v,C,E),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedGlassShafts.setMatrixAt(f,this.tmpMat4);const y=s*w,L=i+f*n,B=L+n*.5;this.tmpEuler.set(0,0,-y*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(y,L,0),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbFloorSlabs.setMatrixAt(f,this.tmpMat4),this.tmpPos.set(y,B,0),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbGlassShafts.setMatrixAt(f,this.tmpMat4);const Y=[[-l,-l],[l,-l],[l,l],[-l,l]];for(let _=0;_<4;_++){const[K,q]=Y[_];this.tmpEuler.set(0,0,N),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(v+K,C,E+q),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedCornerMullions.setMatrixAt(u,this.tmpMat4),this.tmpEuler.set(0,0,-y*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(y+K,B,q),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbCornerMullions.setMatrixAt(u,this.tmpMat4),u++}}this.fixedFloorSlabs.instanceMatrix.needsUpdate=!0,this.fixedGlassShafts.instanceMatrix.needsUpdate=!0,this.fixedCornerMullions.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceColor&&(this.driftGaugeBars.instanceColor.needsUpdate=!0),this.lrbFloorSlabs.instanceMatrix.needsUpdate=!0,this.lrbGlassShafts.instanceMatrix.needsUpdate=!0,this.lrbCornerMullions.instanceMatrix.needsUpdate=!0;const d=a*n;this.driftGaugeMast.scale.set(1,d+.35,1),this.fixedCrownGroup.position.set(e,r+d,e*.14),this.fixedCrownGroup.rotation.set(0,0,-e*.045),this.lrbCrownGroup.position.set(s,i+d,0),this.lrbCrownGroup.rotation.set(0,0,-s*.02),this.fixedShearSheath.position.set(e*.5,r+d*.5,0),this.fixedShearSheath.scale.set(1,d+.2,1),this.fixedShearSheath.rotation.set(0,0,-e*.035),this.lrbStatusSheath.position.set(s*.5,i+d*.5,0),this.lrbStatusSheath.scale.set(1,d+.2,1),this.lrbSuperRoot.position.set(t,1.24,t*.2);const m=-Math.atan2(t,.84);let p=0;for(const f of[-1.7,0,1.7])for(const x of[-1.7,0,1.7])this.tmpPos.set(f+t*.5,.78,x+t*.1),this.tmpEuler.set(0,0,m),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbElastomerStacks.setMatrixAt(p,this.tmpMat4),this.tmpPos.set(f+t*.5,.78,x+t*.1),this.tmpQuat.identity(),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbLeadCollars.setMatrixAt(p,this.tmpMat4),this.tmpPos.set(f+t,1.2,x+t*.2),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbTopFlanges.setMatrixAt(p,this.tmpMat4),p++;this.lrbElastomerStacks.instanceMatrix.needsUpdate=!0,this.lrbLeadCollars.instanceMatrix.needsUpdate=!0,this.lrbTopFlanges.instanceMatrix.needsUpdate=!0}pickSceneAtNdc(e,t,s,a,n=!0){a.vec2A.set(e,t),a.raycaster.setFromCamera(a.vec2A,s);const r=a.raycaster.intersectObjects(this.fixedTowerPickMeshes,!1);if(r.length>0){const u=r[0].point;return{kind:"tower-fixed",worldX:u.x,worldY:u.y,worldZ:u.z}}const i=a.raycaster.intersectObjects(this.lrbTowerPickMeshes,!1);if(i.length>0){const u=i[0].point;return{kind:"tower-lrb",worldX:u.x,worldY:u.y,worldZ:u.z}}if(!n){const u=te(this.epiWorldX,this.epiWorldZ)+.75;return a.vec3B.set(this.epiWorldX,u,this.epiWorldZ),a.raycaster.ray.distanceSqToPoint(a.vec3B)<=5.76?{kind:"fault",worldX:this.epiWorldX,worldY:u,worldZ:this.epiWorldZ}:(a.vec3B.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),a.raycaster.ray.distanceSqToPoint(a.vec3B)<=6.76?{kind:"fault",worldX:this.epiWorldX,worldY:-this.hypDepthWorld,worldZ:this.epiWorldZ}:{kind:"none",worldX:0,worldY:0,worldZ:0})}const l=a.raycaster.intersectObjects(this.crustPickMeshes,!1);if(l.length>0){const u=l[0].point,h=Math.hypot(u.x-this.stationWorldX,u.z-this.stationWorldZ),d=Math.round(Math.max(5,Math.min(180,h*Bt))),m=Mo(u.x,u.z),p=Math.round((960-m*740)/10)*10;return{kind:"crust",worldX:u.x,worldY:u.y,worldZ:u.z,epicentralDistanceKm:d,vs30Ms:p}}const c=a.raycaster.intersectObjects(this.faultPickMeshes,!1);if(c.length>0){const u=c[0].point,h=Math.round(Math.max(4,Math.min(60,Math.abs(u.y)*3.8))),d=Math.hypot(u.x-this.stationWorldX,u.z-this.stationWorldZ),m=Math.round(Math.max(6,Math.min(180,d*Bt)));return{kind:"fault",worldX:u.x,worldY:u.y,worldZ:u.z,focalDepthKm:h,epicentralDistanceKm:m}}return{kind:"none",worldX:0,worldY:0,worldZ:0}}projectCalloutPins(e,t,s){return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.hoveredId,selectedId:this.selectedId},e,t,s)}getOverlayMode(){return this.currentOverlay}dispose(){this.isDisposed||(this.isDisposed=!0,this.pRayTube&&(this.pRayTube.geometry.dispose(),this.pRayTube.material instanceof oo&&this.pRayTube.material.dispose()),this.sRayTube&&(this.sRayTube.geometry.dispose(),this.sRayTube.material instanceof oo&&this.sRayTube.material.dispose()))}}const Qa=Co.memo(({input:o,rupture:e,eew:t,isolation:s,overlayMode:a,probeMode:n,cameraPreset:r,diurnalPreset:i,ruptureClockS:l,liveClockRef:c,dockClockRef:u,dockScrubberRef:h,paused:d,resetCameraToken:m,activeDrawer:p,onCrustInject:f,onOpenDrawer:x,t:w})=>{const g=Z.useRef(null),C=Z.useRef(null),v=Z.useRef(null),P=Z.useRef(null),k=Z.useRef(null),[T,E]=Z.useState(!1),[N,y]=Z.useState([]),[L,B]=Z.useState(null),[Y,_]=Z.useState(null),K=Z.useRef(null),q=Z.useRef(null),oe=Z.useRef(null),ue=Z.useRef(null),Te=Z.useRef(new H().fromArray(ft.basin.pos)),Se=Z.useRef(new H().fromArray(ft.basin.target)),me=Z.useRef(!1),Re=Z.useRef(""),Ae=Z.useRef(d),fe=Z.useRef(n),pe=Z.useRef(L),be=Z.useRef(Y),Fe=Z.useRef(t),ve=Z.useRef(w.viewport),ne=Z.useRef(f),Ce=Z.useRef(x);Ae.current=d,fe.current=n,pe.current=L,be.current=Y,Fe.current=t,ve.current=w.viewport,ne.current=f,Ce.current=x;const ze=Z.useCallback(()=>{const b=K.current,O=oe.current,z=g.current;if(!b||!O||!z)return;if(pe.current===null&&be.current===null){y(De=>De.length===0?De:[]);return}const F=z.clientWidth||1e3,U=z.clientHeight||640;y(b.projectCalloutPins(O,F,U))},[]),Oe=Z.useCallback(b=>{const O=oe.current,z=ue.current;if(!O||!z)return;me.current=!1;const F=O.position.clone().sub(z.target),U=Math.max(z.minDistance,Math.min(z.maxDistance,F.length()*b));F.setLength(U),O.position.copy(z.target).add(F),z.update()},[]);Z.useEffect(()=>{const b=ft[r];Te.current.fromArray(b.pos),Se.current.fromArray(b.target),me.current=!0},[r,m]),Z.useEffect(()=>{c.current=l,K.current?.setRuptureClock(l);const b=`${ve.current.waveClock}${l.toFixed(1)}s`;v.current&&(v.current.textContent=b),u.current&&(u.current.textContent=b),h.current&&(h.current.value=l.toFixed(1))},[l,c,u,h]),Z.useEffect(()=>{const b=g.current;if(!b)return;const O=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let z,F,U;try{const De=new Kt,Ke=Math.max(b.clientWidth||1e3,300),we=Math.max(b.clientHeight||640,300),ee=new vo(42,Ke/we,.4,700);ee.position.fromArray(ft.basin.pos),oe.current=ee;let xe=b.getBoundingClientRect();for(z=new Ha({container:b,scene:De,camera:ee,hasRaycast:!0,preserveDrawingBuffer:!1,swiftshaderMaxDpr:.5,swiftshaderMinFrameIntervalMs:380,enablePostBloomOnHighGpu:!1,onResize:(S,W)=>{const A=b.getBoundingClientRect();xe={...A,left:A.left,top:A.top,width:S,height:W}},onTelemetry:S=>{const W=C.current;if(!W)return;const A=S.renderTier==="high-gpu"?"GPU":"SW";if(S.paused){W.textContent=`PAUSED | 0ms | ${A}`;return}const G=Math.min(60,Math.round(S.fpsRolling)),V=S.cpuFrameMs!==void 0?S.cpuFrameMs.toFixed(1):"1.4";W.textContent=`${G} FPS | ${V}ms | ${A}`}}),F=new ja(z.renderer,z.registry,z.renderTier==="balanced-swiftshader"),z.scene.fog=F.scene.fog;F.scene.children.length>0;)z.scene.add(F.scene.children[0]);z.scene.environment=F.scene.environment,z.scene.environmentIntensity=F.scene.environmentIntensity,Object.defineProperty(F,"scene",{value:z.scene,writable:!1}),F.applyAtmosphere(Wt.coastal),U=new Zo(ee,z.renderer.domElement),ue.current=U,U.target.fromArray(ft.basin.target),U.enableDamping=!0,U.dampingFactor=.065,U.enableZoom=!1,U.maxPolarAngle=Math.PI*.49,U.minDistance=8.5,U.maxDistance=115,U.update();let he=0,ge=!1;const Le=()=>{me.current=!1,ge=!0},nt=()=>{ge=!1},je=()=>{if(pe.current===null&&be.current===null)return;const S=performance.now();if(S-he<180)return;he=S;const W=z.getContainerSize();y(F.projectCalloutPins(ee,W.width||1e3,W.height||640))};U.addEventListener("start",Le),U.addEventListener("end",nt),U.addEventListener("change",je);const ie=z.renderer.domElement;let et=0,Q=0,de=0;const Xe=S=>{xe=ie.getBoundingClientRect(),et=S.clientX,Q=S.clientY},it=S=>{if(ge)return;const W=performance.now();if(W-de<50)return;de=W;const A=xe;if(A.width<=0||A.height<=0)return;const G=(S.clientX-A.left)/A.width*2-1,V=-((S.clientY-A.top)/A.height)*2+1,re=F.pickSceneAtNdc(G,V,ee,z.scratch,!1),ae=re.kind==="tower-fixed"?"tower-fixed":re.kind==="tower-lrb"?"tower-lrb":re.kind==="fault"?"epicenter":null;ae!==pe.current&&B(ae)},rt=S=>{if(Math.hypot(S.clientX-et,S.clientY-Q)>6)return;const W=ie.getBoundingClientRect();if(W.width<=0||W.height<=0)return;const A=(S.clientX-W.left)/W.width*2-1,G=-((S.clientY-W.top)/W.height)*2+1,V=F.pickSceneAtNdc(A,G,ee,z.scratch);if(V.kind==="tower-fixed"){_("tower-fixed"),fe.current==="inspect"&&Ce.current("lrb");return}if(V.kind==="tower-lrb"){_("tower-lrb"),fe.current==="inspect"&&Ce.current("lrb");return}if(V.kind==="fault"&&V.focalDepthKm!==void 0){_("epicenter"),ne.current({focalDepthKm:V.focalDepthKm,...V.epicentralDistanceKm!==void 0?{epicentralDistanceKm:V.epicentralDistanceKm}:{}},!0);return}V.kind==="crust"&&V.epicentralDistanceKm!==void 0&&(_("epicenter"),fe.current==="station"&&V.vs30Ms!==void 0?ne.current({epicentralDistanceKm:V.epicentralDistanceKm,vs30Ms:V.vs30Ms},!1):ne.current({epicentralDistanceKm:V.epicentralDistanceKm,...V.vs30Ms!==void 0?{vs30Ms:V.vs30Ms}:{}},!0))},tt=S=>{if(!(S.ctrlKey||S.metaKey||S.altKey))return;S.preventDefault(),me.current=!1;const W=S.deltaY>0?1.09:.92,A=z.scratch.vec3A.copy(ee.position).sub(U.target),G=Math.max(U.minDistance,Math.min(U.maxDistance,A.length()*W));A.setLength(G),ee.position.copy(U.target).add(A),U.update()};ie.addEventListener("pointerdown",Xe),ie.addEventListener("pointermove",it),ie.addEventListener("pointerup",rt),ie.addEventListener("wheel",tt,{passive:!1}),K.current=F,q.current=z;let ot=-1;const yt=O?.25:1;return z.start((S,W)=>{const A=Math.min(S,.05);if(!Ae.current){let G=c.current+A*1.15*yt;G>45&&(G=0),c.current=G;const V=`${ve.current.waveClock}${G.toFixed(1)}s`;v.current&&(v.current.textContent=V),u.current&&(u.current.textContent=V),h.current&&(h.current.value=G.toFixed(1));const re=Fe.current,ae=G>=re.sArrivalS?2:G>=re.pArrivalS?1:0;ae!==ot&&(ot=ae,P.current&&(P.current.className=ae===2?"obs-frosted-pill status-s":ae===1?"obs-frosted-pill status-p":"obs-frosted-pill status-waiting"),k.current&&(k.current.textContent=ae===2?ve.current.stationStatusS:ae===1?ve.current.stationStatusP:ve.current.stationStatusWaiting))}if(me.current){const G=1-Math.exp(-6.5*A);ee.position.lerp(Te.current,G),U.target.lerp(Se.current,G),ee.position.distanceTo(Te.current)<.08&&U.target.distanceTo(Se.current)<.08&&(me.current=!1)}U.update(),F.updateFrame(W,c.current)}),()=>{U.removeEventListener("start",Le),U.removeEventListener("end",nt),U.removeEventListener("change",je),ie.removeEventListener("pointerdown",Xe),ie.removeEventListener("pointermove",it),ie.removeEventListener("pointerup",rt),ie.removeEventListener("wheel",tt),U.dispose(),F.dispose(),z.dispose(),K.current=null,q.current=null,oe.current=null,ue.current=null}}catch{E(!0);return}},[c,u,h]),Z.useEffect(()=>{const b=K.current,O=q.current;if(!b)return;b.syncStateToScene({input:o,rupture:e,eew:t,isolation:s,overlayMode:a,timeOfDayHours:Wt[i],elapsedS:c.current,hoveredTargetId:L,selectedTargetId:Y});const z=O?.renderTier==="balanced-swiftshader"?i:`${i}|${o.stories}`;z!==Re.current&&(Re.current=z,O?.invalidateShadows()),O?.requestImmediateFrame(),ze()},[o,e,t,s,a,i,L,Y,c,ze]);const Ne=l>=t.sArrivalS?{cls:"status-s",label:w.viewport.stationStatusS}:l>=t.pArrivalS?{cls:"status-p",label:w.viewport.stationStatusP}:{cls:"status-waiting",label:w.viewport.stationStatusWaiting},Ge=["eew","lrb","compare","export"];return I.jsxs("section",{className:"obs-stage-viewport","aria-label":"3D Stratified Coastal Seismic Basin",children:[I.jsx("div",{className:"obs-canvas-mount",ref:g}),T&&I.jsxs("div",{className:"obs-fallback-box",children:[I.jsx("strong",{children:w.viewport.fallbackBanner}),I.jsxs("span",{children:["Mw ",e.momentMagnitude.toFixed(2)," | PGA ",e.pgaG.toFixed(3),"g | MMI"," ",e.mmiRoman," | LRB -",s.driftReductionPct.toFixed(1),"%"]})]}),I.jsxs("div",{className:"obs-hud-tl",children:[I.jsxs("div",{ref:P,className:`obs-frosted-pill ${Ne.cls}`,children:[I.jsx("span",{className:"obs-status-dot"}),I.jsx("span",{ref:k,children:Ne.label}),I.jsx("span",{className:"obs-hud-sep",children:"|"}),I.jsxs("span",{ref:v,children:[w.viewport.waveClock,l.toFixed(1),"s"]}),I.jsx("span",{className:"obs-hud-sep",children:"|"}),I.jsx("span",{"data-testid":"hud-sky-mood",children:w.viewport.skyMoodLabels[i]})]}),I.jsxs("div",{className:"obs-frosted-pill muted",children:[I.jsx("span",{ref:C,children:"60 FPS | 1.8ms | SW"}),I.jsx("span",{className:"obs-hud-sep",children:"|"}),I.jsx("span",{children:w.viewport.probeHint[n]})]})]}),I.jsx("div",{className:"obs-hud-tr",role:"toolbar","aria-label":"Analytical Workbenches",children:Ge.map(b=>I.jsx("button",{type:"button","data-testid":`hud-drawer-${b}`,className:`obs-hud-drawer-btn ${p===b?"active":""}`,onClick:()=>x(b),children:w.drawerTabs[b]},b))}),N.length>0&&I.jsxs("div",{className:"obs-callout-layer","aria-hidden":"true",children:[I.jsx("svg",{className:"obs-callout-svg",children:N.map(b=>I.jsxs("g",{children:[I.jsx("line",{x1:b.anchorX,y1:b.anchorY,x2:b.cardX+12,y2:b.cardY+b.heightPx,stroke:"#38bdf8",strokeWidth:"1.5"}),I.jsx("circle",{cx:b.anchorX,cy:b.anchorY,r:"4",fill:"#f59e0b",stroke:"#0b1628",strokeWidth:"1.5"})]},b.id))}),N.map(b=>I.jsxs("div",{className:"obs-callout-card",style:{left:b.cardX,top:b.cardY,minWidth:b.widthPx},children:[I.jsxs("div",{className:"obs-callout-head",children:[I.jsx("strong",{children:b.title}),b.badge&&I.jsx("span",{className:"obs-callout-badge",children:b.badge})]}),b.subtitle&&I.jsx("div",{className:"obs-callout-sub",children:b.subtitle})]},b.id))]}),I.jsx("div",{className:"obs-hud-bl",children:I.jsxs("div",{className:"obs-frosted-legend",children:[I.jsxs("span",{className:"obs-swatch",children:[I.jsx("span",{className:"obs-swatch-dot",style:{background:"#6366f1"}}),w.viewport.pWaveShort," (",t.pArrivalS.toFixed(1),"s)"]}),I.jsxs("span",{className:"obs-swatch",children:[I.jsx("span",{className:"obs-swatch-dot",style:{background:"#f43f5e"}}),w.viewport.sWaveShort," (",t.sArrivalS.toFixed(1),"s)"]}),I.jsxs("span",{className:"obs-swatch",children:[I.jsx("span",{className:"obs-swatch-dot",style:{background:"#e11d48"}}),w.viewport.fixedTower," (",s.fixedPeakDriftPct.toFixed(2),"%)"]}),I.jsxs("span",{className:"obs-swatch",children:[I.jsx("span",{className:"obs-swatch-dot",style:{background:"#10b981"}}),w.viewport.isolatedTower," (-",s.driftReductionPct.toFixed(0),"%)"]})]})}),I.jsxs("div",{className:"obs-hud-br",role:"group","aria-label":"3D Camera Zoom",children:[I.jsx("button",{type:"button","data-testid":"btn-zoom-in",className:"obs-hud-zoom-btn",onClick:()=>Oe(.84),title:"Zoom In (Ctrl + Scroll)","aria-label":"Zoom In",children:"+"}),I.jsx("button",{type:"button","data-testid":"btn-zoom-out",className:"obs-hud-zoom-btn",onClick:()=>Oe(1.18),title:"Zoom Out (Ctrl + Scroll)","aria-label":"Zoom Out",children:"-"})]})]})});export{Qa as Seismic3DViewport,Qa as default};
