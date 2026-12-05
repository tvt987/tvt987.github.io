import{r as B,j as S}from"./react-vendor-CEfoZQ0_.js";import{P as Nt,F as at,S as rt,a as Ue,b as he,C as R,B as ct,M as F,c as Ie,d as te,D as Ve,e as Ae,T as we,f as lt,R as ht,U as ut,g as Ze,L as dt,h as mt,i as pt,N as De,V as H,A as Gt,j as Ht,W as Bt,k as Wt,l as Ut,m as Qe,n as ft,o as Vt,p as _t,q as jt,r as Ot,s as $t,Q as gt,t as We,u as oe,v as Yt,I as K,O as Xt,H as Kt,w as qe,x as U,y as pe,z as Me,E as ne,G as fe,J as y,K as Zt,X as re,Y as Qt,Z as qt,_ as Jt,$ as eo,a0 as to,a1 as Je,a2 as _e,a3 as je,a4 as oo}from"./three-vendor-8u1dlXa8.js";const He={dawnToNoon:8.5,noonToGolden:15.25,goldenToNight:18.75},so={dawn:6.25,noon:12.5,golden:17.25,night:20.75},no={vernal:2,summer:22,autumnal:-2,winter:-20};function M(n){const e=n.replace("#",""),o=parseInt(e,16);return{r:(o>>16&255)/255,g:(o>>8&255)/255,b:(o&255)/255}}function q(n){const e=Math.round(Q(n.r)*255),o=Math.round(Q(n.g)*255),t=Math.round(Q(n.b)*255);return`#${e.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}`}function Q(n){return n<0?0:n>1?1:n}function vt(n){const e=Q(n);return e*e*(3-2*e)}function de(n,e,o){return n+(e-n)*o}function ee(n,e,o){return{r:n.r+(e.r-n.r)*o,g:n.g+(e.g-n.g)*o,b:n.b+(e.b-n.b)*o}}function O(n,e,o){return e===n?o<n?0:1:vt((o-n)/(e-n))}const ce=[{hour:4.5,zenith:M("#071022"),midSky:M("#101e3b"),horizon:M("#223456"),sun:M("#7894c8"),ambientSky:M("#1d3054"),ambientGround:M("#131924"),cloudTint:M("#283b5c"),waterDeep:M("#071724"),waterShallow:M("#133346"),sunIntensity:.14,hemiIntensity:.42,envIntensity:.72,exposure:.96,fogDensity:.0022},{hour:6.25,zenith:M("#1e3a72"),midSky:M("#6c74a4"),horizon:M("#f0ad82"),sun:M("#ffc694"),ambientSky:M("#9eb1d8"),ambientGround:M("#46423d"),cloudTint:M("#f8ccb2"),waterDeep:M("#0d3145"),waterShallow:M("#27677a"),sunIntensity:2.35,hemiIntensity:.84,envIntensity:.94,exposure:1.05,fogDensity:.0018},{hour:8.5,zenith:M("#1b58aa"),midSky:M("#5998db"),horizon:M("#cce4f6"),sun:M("#fff4df"),ambientSky:M("#b2d3f4"),ambientGround:M("#5b5e58"),cloudTint:M("#f8fbff"),waterDeep:M("#0b425c"),waterShallow:M("#22849b"),sunIntensity:3.15,hemiIntensity:1.02,envIntensity:1.04,exposure:1.05,fogDensity:.0014},{hour:12.5,zenith:M("#1552aa"),midSky:M("#4c94de"),horizon:M("#d2e9fa"),sun:M("#fffaf0"),ambientSky:M("#c2dff9"),ambientGround:M("#676d66"),cloudTint:M("#ffffff"),waterDeep:M("#0a4661"),waterShallow:M("#2494ac"),sunIntensity:3.65,hemiIntensity:1.12,envIntensity:1.12,exposure:1.04,fogDensity:.00125},{hour:15.25,zenith:M("#1e529d"),midSky:M("#6190c7"),horizon:M("#ead5bc"),sun:M("#ffe5bc"),ambientSky:M("#bcd0e6"),ambientGround:M("#625b50"),cloudTint:M("#fff2e0"),waterDeep:M("#0c3e58"),waterShallow:M("#267a90"),sunIntensity:3.2,hemiIntensity:.98,envIntensity:1.04,exposure:1.07,fogDensity:.0015},{hour:17.25,zenith:M("#1f3362"),midSky:M("#7d5a73"),horizon:M("#f3a261"),sun:M("#ffba6e"),ambientSky:M("#c89d90"),ambientGround:M("#4f3f36"),cloudTint:M("#ffc890"),waterDeep:M("#0e2d44"),waterShallow:M("#2e6274"),sunIntensity:3.05,hemiIntensity:.88,envIntensity:.98,exposure:1.1,fogDensity:.00175},{hour:18.75,zenith:M("#0d1b3b"),midSky:M("#233563"),horizon:M("#755362"),sun:M("#dc825d"),ambientSky:M("#4b6294"),ambientGround:M("#22242d"),cloudTint:M("#84667b"),waterDeep:M("#081a2c"),waterShallow:M("#183c52"),sunIntensity:.72,hemiIntensity:.6,envIntensity:.84,exposure:1.04,fogDensity:.0021},{hour:20.75,zenith:M("#050c1d"),midSky:M("#0d1b38"),horizon:M("#1f3254"),sun:M("#86a4db"),ambientSky:M("#2a4270"),ambientGround:M("#141a24"),cloudTint:M("#24385c"),waterDeep:M("#051220"),waterShallow:M("#102e42"),sunIntensity:.28,hemiIntensity:.5,envIntensity:.74,exposure:1,fogDensity:.00235},{hour:24,zenith:M("#050a18"),midSky:M("#0b1630"),horizon:M("#1b2c4a"),sun:M("#7894cc"),ambientSky:M("#22365e"),ambientGround:M("#11161f"),cloudTint:M("#1f3152"),waterDeep:M("#040f1b"),waterShallow:M("#0d2638"),sunIntensity:.22,hemiIntensity:.44,envIntensity:.7,exposure:.96,fogDensity:.0024}];function io(n){return n<He.dawnToNoon?n<4.75?"night":"dawn":n<He.noonToGolden?"noon":n<He.goldenToNight?"golden":"night"}function et(n,e="summer",o=46.6){const t=(n%24+24)%24;let s=ce[0],a=ce[ce.length-1];for(let be=0;be<ce.length-1;be++){const Xe=ce[be],Ke=ce[be+1];if(t>=Xe.hour&&t<=Ke.hour){s=Xe,a=Ke;break}}const i=Math.max(a.hour-s.hour,1e-4),l=t<ce[0].hour?0:vt((t-s.hour)/i),r=no[e]*Math.PI/180,c=o*Math.PI/180,d=(t-12.35)*15*Math.PI/180,f=Math.sin(c)*Math.sin(r)+Math.cos(c)*Math.cos(r)*Math.cos(d),h=Math.max(-1,Math.min(1,f)),u=Math.asin(h),p=u*180/Math.PI,m=Math.max(Math.cos(u),1e-4),v=Math.max(-1,Math.min(1,(Math.sin(r)-Math.sin(c)*h)/(Math.cos(c)*m)));let g=Math.acos(v)*180/Math.PI;d>0&&(g=360-g);const x=(g+32)*Math.PI/180,w=Math.max(u,-12*Math.PI/180),k=Math.cos(w)*Math.sin(x),b=Math.sin(w),T=-Math.cos(w)*Math.cos(x),P=Math.hypot(k,b,T)||1,I=[k/P,b/P,T/P],C=x+Math.PI*.72,D=36*Math.PI/180,E=Math.cos(D)*Math.sin(C),A=Math.sin(D),L=-Math.cos(D)*Math.cos(C),Y=Math.hypot(E,A,L)||1,ie=[E/Y,A/Y,L/Y],ae=Q((p+4)/68),ye=O(5.2,6.2,t)*(1-O(7,8.2,t)),ue=O(15.6,17.2,t)*(1-O(17.8,18.9,t)),$e=Q(Math.max(ye,ue)),Mt=O(4.7,5.4,t)*(1-O(5.8,6.5,t)),yt=O(17.9,18.7,t)*(1-O(19.2,20.3,t)),bt=Q(Math.max(Mt,yt)),Ge=Q(Math.max(1-O(5.1,6.2,t),O(18,19.8,t))),St=Q(Math.max(1-O(5.8,7.2,t),.16+.84*O(16,18.9,t))),Ct=Q(Math.max(1-O(4.8,5.7,t),O(18.7,20.3,t))),kt=Q(Math.max(1-O(5,6.1,t),O(17.6,19.5,t))),Tt=ee(s.zenith,a.zenith,l),At=ee(s.midSky,a.midSky,l),Ye=ee(s.horizon,a.horizon,l),Dt=ee(s.sun,a.sun,l),Pt=ee(s.ambientSky,a.ambientSky,l),Ft=ee(s.ambientGround,a.ambientGround,l),It=ee(s.cloudTint,a.cloudTint,l),Et=ee(s.waterDeep,a.waterDeep,l),zt=ee(s.waterShallow,a.waterShallow,l),Lt=e==="summer"?.03:e==="winter"?-.03:0,Rt=Math.max(.65,Math.min(1.15,de(s.envIntensity,a.envIntensity,l)+Lt));return{hours:t,season:e,activeKeyframe:io(t),sunElevationDeg:p,sunAzimuthDeg:g,sunDirection:I,moonDirection:ie,sunAltitudeFactor:ae,goldenFactor:$e,blueHourFactor:bt,nightFactor:Ge,interiorWarmthFactor:St,starVisibility:Ct,cityGlowIntensity:kt,sunIntensity:de(s.sunIntensity,a.sunIntensity,l),moonIntensity:de(.06,.82,Ge),hemiIntensity:de(s.hemiIntensity,a.hemiIntensity,l),envIntensity:Rt,exposure:de(s.exposure,a.exposure,l),fogDensity:de(s.fogDensity,a.fogDensity,l),specularGlitterStrength:.62+.65*$e+.35*Ge,zenithColorHex:q(Tt),midSkyColorHex:q(At),horizonColorHex:q(Ye),fogColorHex:q(Ye),sunColorHex:q(Dt),moonColorHex:"#a3c2f5",ambientSkyHex:q(Pt),ambientGroundHex:q(Ft),cloudTintHex:q(It),cityGlowColorHex:"#f59e56",waterDeepHex:q(Et),waterShallowHex:q(zt)}}function ao(n,e,o,t,s,a=.035){const i=new rt,l=[],r=new Ue(48,28,16),c=new he({side:ct,depthWrite:!1,uniforms:{uZenith:{value:new R(e)},uHorizon:{value:new R(o)},uGround:{value:new R(t)}},vertexShader:`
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
    `}),d=new F(r,c);i.add(d),l.push(r,c);const f=new Ie(1,1);l.push(f);for(const u of s){const p=new R(u.colorHex).multiplyScalar(u.intensity),m=new te({color:p,side:Ve,toneMapped:!1}),v=new F(f,m);v.position.set(u.position[0],u.position[1],u.position[2]),v.scale.set(u.size[0],u.size[1],1),v.lookAt(u.lookAt[0],u.lookAt[1],u.lookAt[2]),i.add(v),l.push(m)}const h=n.fromScene(i,a);for(const u of l)u.dispose();return h}class ro{targets;lastKeyframe=null;lastShadowHours=null;lastShadowSeason=null;isDisposed=!1;constructor(e,o="summer"){const t=new Nt(e);t.compileEquirectangularShader(),this.targets={dawn:this.bakeKeyframe(t,"dawn",o),noon:this.bakeKeyframe(t,"noon",o),golden:this.bakeKeyframe(t,"golden",o),night:this.bakeKeyframe(t,"night",o)},t.dispose()}bakeKeyframe(e,o,t){const s=et(so[o],t),[a,i,l]=s.sunDirection,r=[a*24,Math.max(i*24,3.6),l*24],c=[];if(o==="night"){const[d,f,h]=s.moonDirection;c.push({position:[d*24,f*24,h*24],lookAt:[0,0,0],size:[8,8],colorHex:"#b4d0ff",intensity:3.6},{position:[-18,3,-16],lookAt:[0,2,0],size:[26,4.5],colorHex:"#5ca8ff",intensity:1.35},{position:[18,2.5,14],lookAt:[0,2,0],size:[22,4],colorHex:"#38bdf8",intensity:1.05},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182d56",intensity:.95})}else o==="golden"?c.push({position:r,lookAt:[0,0,0],size:[11,11],colorHex:"#ffbe70",intensity:5},{position:[r[0]*.9,3.4,r[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f59956",intensity:1.85},{position:[-r[0],11,-r[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#738dc7",intensity:1.25}):o==="dawn"?c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#ffcca0",intensity:4.5},{position:[r[0]*.85,3.2,r[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f2ac84",intensity:1.6},{position:[-r[0],12,-r[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#829fd8",intensity:1.15}):c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#fffaf0",intensity:5},{position:[0,24,0],lookAt:[0,0,0],size:[28,28],colorHex:"#c4e2fc",intensity:1.45},{position:[20,7,12],lookAt:[0,2,0],size:[26,9],colorHex:"#ebf5fc",intensity:1.2});return ao(e,s.zenithColorHex,s.horizonColorHex,s.ambientGroundHex,c,.032)}getKeyframeTexture(e){return this.targets[e].texture}applyToScene(e,o,t,s="summer",a){const i=et(t,s);if(!this.isDisposed&&this.lastKeyframe!==i.activeKeyframe&&(e.environment=this.targets[i.activeKeyframe].texture,this.lastKeyframe=i.activeKeyframe),e.environmentIntensity=i.envIntensity,o.toneMappingExposure=i.exposure,a){const l=a.sunDistance??140;if(a.sunLight){const[r,c,d]=i.sunDirection;a.sunLight.position.set(r*l,Math.max(c*l,18),d*l),a.sunLight.color.set(i.sunColorHex),a.sunLight.intensity=i.sunIntensity,!o.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-t)>.001||this.lastShadowSeason!==s)&&(o.shadowMap.needsUpdate=!0,this.lastShadowHours=t,this.lastShadowSeason=s)}if(a.moonLight){const[r,c,d]=i.moonDirection;a.moonLight.position.set(r*l,c*l,d*l),a.moonLight.color.set(i.moonColorHex),a.moonLight.intensity=i.moonIntensity}a.hemiLight&&(a.hemiLight.color.set(i.ambientSkyHex),a.hemiLight.groundColor.set(i.ambientGroundHex),a.hemiLight.intensity=i.hemiIntensity),a.fog&&(a.fog.color.set(i.fogColorHex),a.fog instanceof at&&(a.fog.density=i.fogDensity))}return i}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets.dawn.dispose(),this.targets.noon.dispose(),this.targets.golden.dispose(),this.targets.night.dispose())}}class co{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof we&&(this.trackedTextures+=1)),e}trackMany(e){for(const o of e)this.track(o)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function me(n,e,o,t){const s=(n%o+o)%o,a=(e%o+o)%o;let i=s*374761393+a*668265263+t*1442695041|0;return i=(i^i>>>13)*1274126177|0,i=i^i>>>16,(i>>>0)/4294967295}function tt(n){return n*n*n*(n*(n*6-15)+10)}function Oe(n,e,o,t){const s=Math.max(1,Math.round(o)),a=n*s,i=e*s,l=Math.floor(a),r=Math.floor(i),c=tt(a-l),d=tt(i-r),f=me(l,r,s,t),h=me(l+1,r,s,t),u=me(l,r+1,s,t),p=me(l+1,r+1,s,t),m=f+(h-f)*c,v=u+(p-u)*c;return m+(v-m)*d}function Z(n,e,o,t,s,a=.5){let i=0,l=.5,r=0,c=o;for(let d=0;d<t;d++)i+=l*Oe(n,e,c,s+d*97),r+=l,c*=2,l*=a;return r>0?i/r:0}function W(n){const e=Math.round(n*255);return e<0?0:e>255?255:e}function z(n){return n<0?0:n>1?1:n}function J(n){return new Uint8Array(new ArrayBuffer(n*n*4))}function lo(n,e,o){const t=J(e),s=e-1,a=(e&s)===0,i=(l,r)=>{const c=a?l&s:(l%e+e)%e,d=a?r&s:(r%e+e)%e;return n[d*e+c]};for(let l=0;l<e;l++)for(let r=0;r<e;r++){const c=i(r-1,l-1),d=i(r,l-1),f=i(r+1,l-1),h=i(r-1,l),u=i(r+1,l),p=i(r-1,l+1),m=i(r,l+1),v=i(r+1,l+1),g=(f+2*u+v-(c+2*h+p))*o,x=(p+2*m+v-(c+2*d+f))*o,w=-g,k=-x,b=1,T=1/Math.hypot(w,k,b),P=(l*e+r)*4;t[P]=W(w*T*.5+.5),t[P+1]=W(k*T*.5+.5),t[P+2]=W(b*T*.5+.5),t[P+3]=255}return t}function Se(n,e,o,t,s){const a=new lt(n,e,e,ht,ut);return a.colorSpace=o,a.wrapS=Ze,a.wrapT=Ze,a.repeat.set(t,s),a.magFilter=dt,a.minFilter=mt,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function Ne(n,e,o,t,s,a,i,l,r=!1){const c=a.repeatX??1,d=a.repeatY??1,f=Math.min(a.normalStrength??.55,.65),h=lo(t,e,f),u=Se(o,e,pt,c,d),p=Se(h,e,De,c,d),m=Se(s,e,De,c,d),v=i?Se(i,e,De,c,d):void 0,g=void 0,x=[u,p,m];v&&x.push(v),a.registry&&a.registry.trackMany(x);const w={id:n,size:e,map:u,normalMap:p,roughnessMap:m,metalnessMap:v,emissiveMap:g,heightData:r?t:void 0,setRepeat(k,b){for(const T of x)T.repeat.set(k,b);return w},dispose(){for(const k of x)k.dispose()}};return w}function ho(n={}){const e=n.size??256,o=n.seed??202,t=J(e),s=J(e),a=new Float32Array(e*e),i=8;for(let l=0;l<e;l++){const r=l/e,c=Math.floor(r*i),d=r*i%1,f=me(c,3,64,o)*.05-.025,h=d<.02||d>.98?1:0;for(let u=0;u<e;u++){const p=u/e,m=Z(p,r,10,4,o+11,.52),v=Z(p,r,3,3,o+47,.5),g=.64+f+(v-.5)*.1+(m-.5)*.08,x=z(g-h*.11),w=z(.55+(m-.5)*.18-h*.28),k=z(.72+(1-m)*.16+h*.1),b=(l*e+u)*4;t[b]=W(x*.97),t[b+1]=W(x*.98),t[b+2]=W(x*.96),t[b+3]=255;const T=W(k);s[b]=T,s[b+1]=T,s[b+2]=T,s[b+3]=255,a[l*e+u]=w}}return Ne("architectural-concrete",e,t,a,s,{normalStrength:.55,...n})}function uo(n={}){const e=n.size??256,o=n.seed??311,t=J(e),s=J(e),a=new Float32Array(e*e),i=8,l=4;for(let r=0;r<e;r++){const c=r/e,d=Math.floor(c*i),f=c*i%1,h=d%2*.5;for(let u=0;u<e;u++){const p=u/e,m=(p*l+h)%l,v=Math.floor(m),g=m%1,x=g<.032||g>.968||f<.055||f>.945?1:0,w=me(v,d,32,o)*.12-.06,k=Z(p,c,14,4,o+17,.54),b=Oe(p*24,c*24,4,o+71),T=z(.46+w+(k-.5)*.14+(b-.5)*.06-x*.18),P=(r*e+u)*4;t[P]=W(T*.95),t[P+1]=W(T*.97),t[P+2]=W(T*1.03),t[P+3]=255;const I=z(.76+(1-k)*.14+x*.14),C=W(I);s[P]=C,s[P+1]=C,s[P+2]=C,s[P+3]=255,a[r*e+u]=z(.62+(k-.5)*.2-x*.45)}}return Ne("gotthard-granite-masonry",e,t,a,s,{normalStrength:.6,...n})}function mo(n={}){const e=n.size??256,o=n.seed??419,t=J(e),s=J(e),a=new Float32Array(e*e);for(let i=0;i<e;i++){const l=i/e;for(let r=0;r<e;r++){const c=r/e,d=Z(c,l,20,4,o,.58),f=Oe(c*36,l*36,4,o+53),h=Z(c,l,5,2,o+109,.5),u=z(.28+d*.28+(f-.5)*.12),p=(i*e+r)*4;t[p]=W(u*(1.02+h*.06)),t[p+1]=W(u*.99),t[p+2]=W(u*.96),t[p+3]=255;const m=W(z(.84+(1-d)*.14));s[p]=m,s[p+1]=m,s[p+2]=m,s[p+3]=255,a[i*e+r]=z(d*.72+f*.28)}}return Ne("alpine-ballast",e,t,a,s,{normalStrength:.58,...n})}function ot(n={}){const e=n.size??256,o=n.seed??303,t=n.preset??"brushed-titanium",a={"fluted-bronze":{base:[.62,.47,.31],metal:.9,roughBase:.3},"champagne-gold":{base:[.84,.72,.52],metal:.92,roughBase:.24},"brushed-titanium":{base:[.72,.75,.79],metal:.88,roughBase:.28},"anodized-obsidian":{base:[.16,.19,.24],metal:.82,roughBase:.34}}[t],i=J(e),l=J(e),r=J(e),c=new Float32Array(e*e);for(let d=0;d<e;d++){const f=d/e;for(let h=0;h<e;h++){const u=h/e,p=Z(u*6,f*.5,6,3,o,.5),m=Z(u,f,3,2,o+83,.5),v=.92+(p-.5)*.12-(1-m)*.04,g=(d*e+h)*4;i[g]=W(a.base[0]*v),i[g+1]=W(a.base[1]*v),i[g+2]=W(a.base[2]*v),i[g+3]=255;const x=W(z(a.roughBase+(p-.5)*.1));l[g]=x,l[g+1]=x,l[g+2]=x,l[g+3]=255;const w=W(z(a.metal-(1-m)*.06));r[g]=w,r[g+1]=w,r[g+2]=w,r[g+3]=255,c[d*e+h]=z(.5+(p-.5)*.14)}}return Ne(`brushed-metal-${t}`,e,i,c,l,{normalStrength:.42,...n},r)}function le(n,e=.22){const o=n.getAttribute("position"),t=n.getAttribute("normal");if(!o||!t)return;const s=new Float32Array(o.count*2);for(let a=0;a<o.count;a++){const i=o.getX(a),l=o.getY(a),r=o.getZ(a),c=Math.abs(t.getX(a)),d=Math.abs(t.getY(a)),f=Math.abs(t.getZ(a));let h=0,u=0;d>=c&&d>=f?(h=i*e+.5,u=r*e+.5):c>=d&&c>=f?(h=r*e+.5,u=l*e+.5):(h=i*e+.5,u=l*e+.5),s[a*2]=h,s[a*2+1]=u}n.setAttribute("uv",new Ae(s,2))}const po=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;
  varying float vDistToCam;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vDistToCam = length(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,fo=`
  uniform sampler2D uSplatMap;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;
  uniform float uFrostFactor;
  uniform float uWetFactor;
  uniform float uShowContours;
  uniform float uContourInterval;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;
  varying float vDistToCam;

  float tHash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float tNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(tHash(i), tHash(i + vec2(1.0, 0.0)), u.x),
      mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // Pre-baked 512x512 RGBA DataTexture: R=elevNorm, G=slopeNorm, B=graniteStrata, A=meadow/scree
    vec4 splat = texture2D(uSplatMap, vUv);
    float elev = splat.r;
    float slope = splat.g;
    float strata = splat.b;
    float micro = splat.a;

    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);

    // High-definition Swiss Gotthard gneiss cleavage, scree fractures & alpine turf micro-grain
    // Strictly 2-3 lightweight noise taps per channel (zero SwiftShader stall, zero blurry smog!)
    vec2 strataUv = vec2(vWorldPos.x * 0.11 + vWorldPos.z * 0.085, vWorldPos.y * 0.32 + vWorldPos.x * 0.065 + strata * 2.2);
    float nCoarse = tNoise(strataUv);
    float nMid = tNoise(strataUv * 2.85 + vec2(17.3, 9.1));
    float nFine = tNoise(vec2(vWorldPos.x * 0.92 + vWorldPos.z * 0.78, vWorldPos.y * 1.45) + vec2(31.7, 13.4));

    // Ridged geological fractures & tilted gneiss cleavage planes
    float ridgeCrag = 1.0 - abs(nMid * 2.0 - 1.0);
    float fissure = pow(ridgeCrag, 2.4);
    float rockDetail = clamp(nCoarse * 0.44 + nMid * 0.34 + nFine * 0.22, 0.0, 1.0);

    // Authentic alpine pasture & subalpine lichen micro-grain (zero flat cartoon neon green!)
    float turfCoarse = tNoise(vWorldPos.xz * 0.22 + vec2(4.1, 8.7));
    float turfFine = tNoise(vWorldPos.xz * 1.65 + vec2(19.2, 11.4));
    float turfPattern = clamp(micro * 0.34 + turfCoarse * 0.36 + turfFine * 0.30, 0.0, 1.0);

    // Authentic Swiss Gotthard-Alpine strata palette (dark wet gorge slate, deep subalpine meadow, crisp gneiss)
    vec3 riverRock = mix(vec3(0.055, 0.068, 0.082), vec3(0.155, 0.175, 0.195), rockDetail);
    vec3 pineFloor = vec3(0.036, 0.082, 0.038);
    vec3 alpineTurf = mix(vec3(0.062, 0.132, 0.048), vec3(0.138, 0.195, 0.072), turfPattern);
    vec3 rockyGrass = mix(alpineTurf, vec3(0.15, 0.16, 0.155), smoothstep(0.55, 0.85, nFine) * 0.35);
    vec3 valleyGreen = mix(pineFloor, rockyGrass, smoothstep(0.18, 0.80, turfPattern));

    // Sharp Gotthard gneiss cliffs: dark slate fissures contrasting sunlit silver-granite faces
    float cleavage = 0.66 + 0.34 * smoothstep(0.18, 0.86, tNoise(vec2(vWorldPos.y * 0.56 + vWorldPos.x * 0.095 + nCoarse * 1.8, vWorldPos.z * 0.095)));
    vec3 darkGneiss = vec3(0.075, 0.088, 0.108);
    vec3 lightGneiss = vec3(0.30, 0.325, 0.36);
    vec3 granite = mix(darkGneiss, lightGneiss, clamp(strata * 0.40 + rockDetail * 0.60, 0.0, 1.0)) * cleavage;
    granite *= (1.0 - fissure * 0.34);

    // High-altitude grey-blue alpine talus scree & crisp glacial snowpack
    vec3 scree = mix(vec3(0.125, 0.142, 0.162), vec3(0.275, 0.295, 0.325), clamp(rockDetail * 0.72 + nFine * 0.28, 0.0, 1.0));
    vec3 snowShadow = vec3(0.68, 0.79, 0.92);
    vec3 snowSun = vec3(0.95, 0.98, 1.00);
    vec3 snow = mix(snowShadow, snowSun, clamp(0.32 + 0.68 * N.y, 0.0, 1.0));

    // Crisp geological biome masks (dramatic dark granite ribs breaking through snow ridges!)
    float riverMask = 1.0 - smoothstep(0.03, 0.105, elev);
    float screeMask = smoothstep(0.30, 0.48, elev + (nCoarse - 0.5) * 0.08);
    float cliffMask = smoothstep(0.20, 0.42, slope + (rockDetail - 0.5) * 0.18 - fissure * 0.06);

    // Frost adhesion mode visibly dusts mid-valley ledges with alpine rime frost
    float snowLine = mix(0.46, 0.21, uFrostFactor);
    float snowLedge = 1.0 - smoothstep(0.34, 0.56, slope + fissure * 0.16);
    float snowMask = smoothstep(snowLine, snowLine + 0.09, elev + (nCoarse - 0.5) * 0.08) * snowLedge;
    snowMask = clamp(snowMask + uFrostFactor * 0.36 * smoothstep(0.10, 0.44, elev) * (1.0 - slope * 0.55), 0.0, 1.0);

    vec3 albedo = mix(valleyGreen, scree, screeMask);
    albedo = mix(albedo, riverRock, riverMask);
    albedo = mix(albedo, granite, cliffMask);
    albedo = mix(albedo, snow, snowMask);

    // Wet weather darkens exposed rock & meadow slightly
    albedo *= mix(1.0, 0.76, uWetFactor * (1.0 - snowMask * 0.72));

    // Crisp faceted gneiss normal relief (brings out alpine cliff faces under 12:30 noon sun!)
    vec3 reliefDelta = vec3(
      (nCoarse - 0.5) * 0.42 + (nMid - 0.5) * 0.36 + (nFine - 0.5) * 0.22,
      (cleavage - 0.83) * 0.36 - fissure * 0.22,
      (turfFine - 0.5) * 0.32 - (nMid - 0.5) * 0.34
    );
    vec3 perturbedN = normalize(N + reliefDelta * (0.34 + cliffMask * 0.82) * (1.0 - snowMask * 0.45));
    float NdotL = max(dot(perturbedN, L), 0.0);
    float sunVis = smoothstep(-0.06, 0.08, L.y);
    float hemi = clamp(perturbedN.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 ambient = mix(uAmbientGround * 0.46, uAmbientSky * 0.56, hemi);

    // Subtle snow & wet-rock specular highlight
    vec3 H = normalize(V + L);
    float specPower = mix(32.0, 72.0, max(snowMask, uWetFactor));
    float specStrength = (0.035 + snowMask * 0.22 + uWetFactor * 0.16) * sunVis;
    float spec = pow(max(dot(perturbedN, H), 0.0), specPower) * specStrength;

    // Crevice AO grounded in gorge depth & gneiss fractures
    float gorgeAo = (smoothstep(-18.0, 12.0, vWorldPos.y) * 0.32 + 0.68) * (0.84 + 0.16 * rockDetail);
    vec3 color = albedo * (ambient + uSunColor * NdotL * 1.08 * sunVis) * gorgeAo + uSunColor * spec;

    // Subtle moonlight lift on Alpine snow peaks at night
    color += snow * vec3(0.14, 0.22, 0.36) * uNightFactor * snowMask;

    // Optional crisp topographic iso-contour elevation lines (Swisstopo 1:25,000 map style)
    if (uShowContours > 0.5) {
      float hStep = vWorldPos.y / max(uContourInterval, 1.0);
      float f = abs(fract(hStep - 0.5) - 0.5);
      float line = 1.0 - smoothstep(0.02, 0.075, f);
      float major = 1.0 - smoothstep(0.02, 0.08, abs(fract(hStep * 0.2 - 0.5) - 0.5));
      vec3 contourCol = mix(vec3(0.10, 0.65, 0.82), vec3(0.95, 0.74, 0.24), major);
      color = mix(color, contourCol, clamp(line * 0.48 + major * 0.38, 0.0, 0.82));
    }

    // Crisp 12:30 Alpine noon aerial perspective: foreground cliffs razor-sharp, distant peaks sky-blended
    float aerialDist = smoothstep(82.0, 245.0, vDistToCam);
    float fogExp = 1.0 - exp(-pow(max(0.0, vDistToCam - 72.0) * (uFogDensity * 0.62), 1.38));
    float edgeFade = smoothstep(162.0, 238.0, length(vWorldPos.xz));
    float totalHaze = clamp(max(max(fogExp * 0.56, aerialDist * 0.44), edgeFade * 0.84), 0.0, 0.88);
    color = mix(color, uHorizonColor, totalHaze);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function go(n){const e=new he({vertexShader:po,fragmentShader:fo,uniforms:{uSplatMap:{value:n},uSunDirection:{value:new H(.45,.76,.45).normalize()},uSunColor:{value:new R("#fffaf0")},uAmbientSky:{value:new R("#c2dff9")},uAmbientGround:{value:new R("#676d66")},uHorizonColor:{value:new R("#d2e9fa")},uFogDensity:{value:.00125},uNightFactor:{value:0},uFrostFactor:{value:0},uWetFactor:{value:0},uShowContours:{value:0},uContourInterval:{value:5}}});return e.userData.tvtCustomShader="TerrainSplatFogGLSL",e}function vo(n,e,o){const t=n.uniforms;t.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),t.uSunColor.value.set(e.sunColorHex),t.uAmbientSky.value.set(e.ambientSkyHex),t.uAmbientGround.value.set(e.ambientGroundHex),t.uHorizonColor.value.set(e.horizonColorHex),t.uFogDensity.value=e.fogDensity,t.uNightFactor.value=e.nightFactor,t.uFrostFactor.value=o.frostFactor,t.uWetFactor.value=o.wetFactor,t.uShowContours.value=o.showContours?1:0}const wo=`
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

    float damp = 1.0 / (1.0 + dist * 0.014);
    float t = uTime * uWaveSpeed;
    float s = uWaveScale;
    float w1 = sin(worldPos.z * s * 1.4 - t * 2.2 + worldPos.x * 0.28) * 0.09;
    float w2 = cos(worldPos.x * s * 1.9 + t * 1.7) * 0.045;
    worldPos.y += (w1 + w2) * damp;

    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,xo=`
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
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm2(vec2 p) {
    return 0.65 * vnoise(p) + 0.35 * vnoise(p * 2.13 + vec2(4.2, 1.9));
  }

  // Exact analytic wave gradient (zero 3x finite-difference fbm2 loops -> 4x faster on SwiftShader!)
  vec2 evaluateWaveGrad(vec2 xz, float t) {
    vec2 p = vec2(xz.x, xz.y - t * 3.8) * uWaveScale;
    float gx = cos(p.y * 2.4 + sin(p.x * 1.2)) * cos(p.x * 1.2) * 0.28 + cos(p.x * 3.2 - p.y * 1.9 + t * 1.6) * 0.42;
    float gz = cos(p.y * 2.4 + sin(p.x * 1.2)) * 0.56 - cos(p.x * 3.2 - p.y * 1.9 + t * 1.6) * 0.26;
    float micro = cos(p.x * 6.8 + p.y * 5.2 - t * 2.8) * 0.14;
    return vec2(gx + micro, gz - micro * 0.8) * uWaveScale;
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
    float distAtten = 1.0 / (1.0 + vDistToCam * 0.009);

    vec2 grad = evaluateWaveGrad(vWorldPos.xz, t);
    vec3 N = normalize(vec3(-grad.x * 0.65 * distAtten, 1.0, -grad.y * 0.65 * distAtten));
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.03 + 0.97 * pow(1.0 - NdotV, 5.0);

    vec3 R = reflect(-V, N);
    vec3 skyRefl = mix(uHorizonColor, uZenithColor, pow(clamp(R.y, 0.0, 1.0), 0.58));

    // Deep emerald-turquoise Swiss Reuss glacial river depth gradient
    float bankDist = abs(vUv.x - 0.5) * 2.0;
    float shallowMask = smoothstep(0.45, 0.96, bankDist);
    vec3 waterBody = mix(uWaterDeepColor, uWaterShallowColor, 0.28 + shallowMask * 0.52);

    // Subtle delicate whitewater glacial current threads & fine rocky bank edge foam
    float rapidNoise = fbm2(vec2(vWorldPos.x * 0.85, (vWorldPos.z - t * 4.5) * 0.34));
    float centerRapids = smoothstep(0.74, 0.92, rapidNoise) * (1.0 - shallowMask * 0.5);
    float bankFoam = smoothstep(0.84, 0.99, bankDist + (rapidNoise - 0.5) * 0.14);
    float foam = clamp(max(centerRapids * 0.36, bankFoam * 0.48), 0.0, 0.65);
    vec3 foamColor = mix(vec3(0.84, 0.93, 0.97), vec3(0.28, 0.40, 0.54), uNightFactor * 0.72);

    vec3 sunDir = normalize(uSunDirection);
    float sunVis = smoothstep(-0.04, 0.06, sunDir.y);
    vec3 sunGlitter = uSunColor * (ggxSpecular(N, V, sunDir, 0.05) * 1.35 + ggxSpecular(N, V, sunDir, 0.16) * 0.42) * sunVis * uSpecularGlitter;

    vec3 moonDir = normalize(uMoonDirection);
    vec3 moonGlitter = uMoonColor * ggxSpecular(N, V, moonDir, 0.06) * uNightFactor * 0.95;

    vec3 color = mix(waterBody, skyRefl, clamp(fresnel * 0.95, 0.08, 0.86));
    color += sunGlitter + moonGlitter;
    color = mix(color, foamColor, foam);

    float fogFactor = 1.0 - exp(-pow(max(0.0, vDistToCam - 42.0) * (uFogDensity * 0.72), 1.45));
    color = mix(color, uHorizonColor, clamp(fogFactor * 0.78, 0.0, 0.92));

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Mo(){const n=new he({vertexShader:wo,fragmentShader:xo,uniforms:{uTime:{value:0},uWaveScale:{value:.34},uWaveSpeed:{value:1},uSunDirection:{value:new H(.45,.76,.45).normalize()},uSunColor:{value:new R("#fffaf0")},uMoonDirection:{value:new H(-.5,.58,-.6).normalize()},uMoonColor:{value:new R("#a3c2f5")},uNightFactor:{value:0},uHorizonColor:{value:new R("#d2e9fa")},uZenithColor:{value:new R("#1552aa")},uWaterDeepColor:{value:new R("#0a4661")},uWaterShallowColor:{value:new R("#2494ac")},uSpecularGlitter:{value:.85},uFogDensity:{value:.00125}}});return n.userData.tvtCustomShader="WaterFresnelGLSL",n}function yo(n,e,o){const t=n.uniforms;t.uTime.value=o,t.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),t.uSunColor.value.set(e.sunColorHex),t.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),t.uMoonColor.value.set(e.moonColorHex),t.uNightFactor.value=e.nightFactor,t.uHorizonColor.value.set(e.horizonColorHex),t.uZenithColor.value.set(e.zenithColorHex),t.uWaterDeepColor.value.set(e.waterDeepHex),t.uWaterShallowColor.value.set(e.waterShallowHex),t.uSpecularGlitter.value=e.specularGlitterStrength,t.uFogDensity.value=e.fogDensity}const bo=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,So=`
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDirection;
  uniform vec3 uZenithColor;
  uniform vec3 uMidSkyColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uCloudTint;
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

  // Strictly 3-octave FBM per Wave 11 SwiftShader shader-complexity cap
  float fbm3(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = rot * p * 2.05;
      amp *= 0.5;
    }
    return sum;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = max(dir.y, 0.0);

    vec3 lowToMid = mix(uHorizonColor, uMidSkyColor, smoothstep(0.0, 0.28, y));
    vec3 sky = mix(lowToMid, uZenithColor, smoothstep(0.18, 0.86, y));

    vec3 sunDir = normalize(uSunDirection);
    float sunVis = smoothstep(-0.08, 0.04, sunDir.y);
    float mu = max(dot(dir, sunDir), 0.0);
    float g = 0.78;
    float miePhase = (1.0 - g * g) / (4.0 * 3.14159265 * pow(max(1.0 + g * g - 2.0 * g * mu, 0.02), 1.5));
    float horizonBoost = 1.0 + uGoldenFactor * 1.25 * exp(-y * 5.0);
    sky += uSunColor * miePhase * 0.16 * horizonBoost * sunVis;

    float sunDisc = smoothstep(0.9986, 0.99965, mu);
    float sunCorona = pow(mu, 92.0) * 0.72 + pow(mu, 16.0) * 0.18;
    sky += uSunColor * (sunDisc * 4.2 + sunCorona * (0.8 + uGoldenFactor * 0.55)) * sunVis;

    vec3 moonDir = normalize(uMoonDirection);
    float moonMu = max(dot(dir, moonDir), 0.0);
    float moonDisc = smoothstep(0.9992, 0.9998, moonMu);
    float moonHalo = pow(moonMu, 64.0) * 0.28;
    sky += vec3(0.78, 0.88, 1.0) * (moonDisc * 2.2 + moonHalo) * uStarVisibility;

    // Wispy high-altitude Alpine cirrus & cumulus deck
    if (dir.y > 0.015 && uCloudCoverage > 0.01) {
      vec2 cloudUv = dir.xz / (dir.y + 0.18);
      float c1 = fbm3(cloudUv * 0.85 + vec2(uTime * 0.006, uTime * 0.003));
      float c2 = fbm3(cloudUv * 1.95 - vec2(uTime * 0.01, -uTime * 0.005));
      float density = smoothstep(0.55 - uCloudCoverage * 0.18, 0.84, c1 * 0.68 + c2 * 0.32);
      float horizonFade = smoothstep(0.015, 0.22, dir.y);
      float silverLining = pow(mu, 7.0) * 0.58 * sunVis;
      vec3 cloudColor = uCloudTint * (0.84 + c2 * 0.18) + uSunColor * silverLining;
      sky = mix(sky, cloudColor, density * horizonFade * 0.68 * uCloudCoverage);
    }

    // Jittered pinpoint Alpine starfield at night
    if (uStarVisibility > 0.02 && dir.y > 0.05) {
      vec2 starUv = (dir.xz / (dir.y + 0.42)) * 165.0;
      vec2 cell = floor(starUv);
      vec2 fracUv = fract(starUv);
      float rnd = hash21(cell);
      if (rnd > 0.986) {
        vec2 jitter = vec2(hash21(cell + 13.1), hash21(cell + 47.7)) * 0.6 + 0.2;
        float dist = length(fracUv - jitter);
        float pinpoint = smoothstep(0.16, 0.02, dist);
        float twinkle = 0.65 + 0.35 * sin(uTime * (2.2 + rnd * 5.0) + rnd * 62.8);
        float starAlpha = smoothstep(0.05, 0.32, dir.y) * uStarVisibility * twinkle * pinpoint;
        vec3 starTint = mix(vec3(0.84, 0.91, 1.0), vec3(1.0, 0.94, 0.84), fract(rnd * 17.3));
        sky += starTint * starAlpha * 1.8;
      }
    }

    if (dir.y < 0.0) {
      sky = mix(uHorizonColor, uHorizonColor * 0.78, clamp(-dir.y * 4.0, 0.0, 1.0));
    }

    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Co(n=.52){const e=new he({side:ct,depthWrite:!1,vertexShader:bo,fragmentShader:So,uniforms:{uTime:{value:0},uSunDirection:{value:new H(.45,.76,.45).normalize()},uSunColor:{value:new R("#fffaf0")},uMoonDirection:{value:new H(-.5,.58,-.6).normalize()},uZenithColor:{value:new R("#1552aa")},uMidSkyColor:{value:new R("#4c94de")},uHorizonColor:{value:new R("#d2e9fa")},uCloudTint:{value:new R("#ffffff")},uStarVisibility:{value:0},uGoldenFactor:{value:0},uCloudCoverage:{value:n}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function ko(n,e,o,t){const s=n.uniforms;s.uTime.value=o,s.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),s.uSunColor.value.set(e.sunColorHex),s.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),s.uZenithColor.value.set(e.zenithColorHex),s.uMidSkyColor.value.set(e.midSkyColorHex),s.uHorizonColor.value.set(e.horizonColorHex),s.uCloudTint.value.set(e.cloudTintHex),s.uStarVisibility.value=e.starVisibility,s.uGoldenFactor.value=e.goldenFactor,t!==void 0&&(s.uCloudCoverage.value=t)}const To={"etcs-ribbon":0,"catenary-regen":1,"fixed-block-gate":2},Ao=`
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
`,Do=`
  uniform float uTime;
  uniform int uFieldMode;
  uniform vec3 uPrimaryColor;
  uniform vec3 uWarningColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;
  uniform float uAlertLevel;
  uniform float uDirection;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vec3 col = uPrimaryColor;
    float alpha = uOpacity;

    if (uFieldMode == 0) {
      // ETCS L3 Moving-Block Ribbon: vUv.x = 0 (train nose) -> 1 (EOA tip)
      // Smoothly transitions Permitted (emerald) -> Warning (amber) -> SBI/EBI (crimson) near EOA
      float edgeSoft = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
      float railBorder = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
      float rimGlow = 1.0 - smoothstep(0.08, 0.24, min(vUv.y, 1.0 - vUv.y));

      // Travelling telemetry chevron pulses along movement authority
      float chev = fract(vUv.x * 7.5 - uTime * 1.45 * uDirection);
      float pulse = smoothstep(0.0, 0.35, chev) * smoothstep(0.95, 0.55, chev);

      vec3 zoneCol = mix(uPrimaryColor, uWarningColor, smoothstep(0.45, 0.78, vUv.x));
      zoneCol = mix(zoneCol, uAccentColor, smoothstep(0.78, 0.98, vUv.x));
      // When EBI / Frost fault active (uAlertLevel > 0.5), shift entire envelope warmer/redder
      zoneCol = mix(zoneCol, mix(uWarningColor, uAccentColor, vUv.x), uAlertLevel * 0.78);

      float tipCap = smoothstep(0.92, 0.99, vUv.x);
      col = zoneCol * (0.95 + pulse * 0.75 + rimGlow * 0.55 + tipCap * 1.35);
      float fadeNear = smoothstep(0.0, 0.06, vUv.x);
      alpha = clamp(fadeNear * (railBorder * 0.42 + rimGlow * 0.44 + pulse * 0.22 + tipCap * 0.55) * uOpacity, 0.0, 0.95);
    } else if (uFieldMode == 1) {
      // 25 kV AC Regenerative Braking Energy Wave racing backward along catenary wire
      float wavePos = fract(vUv.x * 4.0 + uTime * 1.65 * uDirection);
      float packet = pow(smoothstep(0.0, 0.55, wavePos) * smoothstep(1.0, 0.62, wavePos), 1.4);
      float carrier = 0.6 + 0.4 * sin(vUv.x * 42.0 + uTime * 14.0);
      float radial = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
      col = mix(uPrimaryColor, uAccentColor, packet) * (1.05 + packet * 1.75 * carrier);
      alpha = clamp(radial * (0.18 + packet * 0.82) * uOpacity, 0.0, 0.96);
    } else {
      // ETCS L2 Fixed-Block Section Boundary Gate (crisp volumetric signal frame)
      float borderX = 1.0 - smoothstep(0.06, 0.18, min(vUv.x, 1.0 - vUv.x));
      float borderY = 1.0 - smoothstep(0.06, 0.18, min(vUv.y, 1.0 - vUv.y));
      float frame = max(borderX, borderY);
      float scan = 0.5 + 0.5 * sin(vUv.y * 18.0 - uTime * 3.0);
      col = mix(uPrimaryColor, uAccentColor, frame * 0.8 + uAlertLevel * 0.4) * (0.95 + frame * 0.95);
      alpha = clamp((0.12 + frame * 0.72 + scan * 0.08) * uOpacity, 0.0, 0.92);
    }

    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Be(n={}){const e=n.mode??"etcs-ribbon",o=n.additive??e==="catenary-regen",t=new he({transparent:!0,depthWrite:!1,side:Ve,blending:o?Gt:Ht,vertexShader:Ao,fragmentShader:Do,uniforms:{uTime:{value:0},uFieldMode:{value:To[e]},uPrimaryColor:{value:new R(n.primaryColorHex??"#10b981")},uWarningColor:{value:new R(n.warningColorHex??"#f59e0b")},uAccentColor:{value:new R(n.accentColorHex??"#ef4444")},uOpacity:{value:n.opacity??.88},uAlertLevel:{value:n.alertLevel??0},uDirection:{value:n.direction??1}}});return t.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,t}function ge(n,e,o){const t=n.uniforms;t.uTime.value=e,o?.opacity!==void 0&&(t.uOpacity.value=o.opacity),o?.alertLevel!==void 0&&(t.uAlertLevel.value=o.alertLevel),o?.direction!==void 0&&(t.uDirection.value=o.direction)}const st=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Po(n){let e="unknown",o="unknown";if(n)try{const s=n.getExtension("WEBGL_debug_renderer_info");if(s){const a=n.getParameter(s.UNMASKED_RENDERER_WEBGL),i=n.getParameter(s.UNMASKED_VENDOR_WEBGL);typeof a=="string"&&(e=a),typeof i=="string"&&(o=i)}else{const a=n.getParameter(n.RENDERER),i=n.getParameter(n.VENDOR);typeof a=="string"&&(e=a),typeof i=="string"&&(o=i)}}catch{}return!n||st.test(e)||st.test(o)?{tier:"balanced-swiftshader",rendererString:e,vendorString:o,maxDpr:1,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:130,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:o,maxDpr:2,shadowMapSize:2048,enableBloom:!1,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function Fo(){return{vec3A:new H,vec3B:new H,vec3C:new H,vec3D:new H,vec2A:new oe,vec2B:new oe,mat4A:new We,mat4B:new We,quatA:new gt,colorA:new R,colorB:new R,raycaster:new $t,box3A:new Ot,frustumA:new jt}}function Io(n,e=.05){return!Number.isFinite(n)||n<=0?0:Math.min(n,e)}function Eo(n,e){return 1-Math.exp(-Math.max(0,n)*Math.max(0,e))}function nt(n,e,o,t){const s=Eo(o,t);return n.x+=(e.x-n.x)*s,n.y+=(e.y-n.y)*s,n.z+=(e.z-n.z)*s,n}const wt=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap"];function zo(n){const e=n.getIndex();if(e)return Math.floor(e.count/3);const o=n.getAttribute("position");return o?Math.floor(o.count/3):0}function Lo(n,e,o){const t=new Set,s=new Set;let a=0,i=!1;n.environment instanceof we&&s.add(n.environment.uuid),n.traverse(c=>{if(c.visible&&(c instanceof Yt&&c.castShadow&&(i=!0),c instanceof F)){(c.castShadow||c.receiveShadow)&&(i=!0);const d=zo(c.geometry);c instanceof K?a+=d*c.count:a+=d;const f=Array.isArray(c.material)?c.material:[c.material];for(const h of f){if(!h)continue;if(h instanceof he||h.userData?.tvtCustomShader){const p=typeof h.userData?.tvtCustomShader=="string"?h.userData.tvtCustomShader:h.uuid;if(t.add(p),h instanceof he&&h.uniforms)for(const m of Object.values(h.uniforms))m&&m.value instanceof we&&s.add(m.value.uuid)}const u=h;for(const p of wt){const m=u[p];m instanceof we&&s.add(m.uuid)}}}});const l=e.info.render.triangles,r=e.info.render.calls;return{mode:o.mode??"threejs",sceneHasEnvironment:n.environment!==null&&n.environment!==void 0,totalTriangles:l>0?l:a,drawCalls:r,activeCustomShaders:t.size,pbrTextureCount:s.size,hasShadows:e.shadowMap.enabled&&i,hasRaycast:o.hasRaycast,renderTier:o.renderTier,fpsRolling:Math.round(o.fpsRolling*10)/10,disposed:o.disposed}}function Ro(n){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=n)}class No{container;scene;camera;renderer;tierProfile;registry=new co;scratch=Fo();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onTelemetryCallback;activeTier;hasRaycast;rafId=null;yieldTimerId=null;pendingSync=null;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;cpuWorkMsEma=2.4;slowFrameStreak=0;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;constructor(e){this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??145,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,this.onTelemetryCallback=e.onTelemetry,e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new Bt({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const o=this.renderer.getContext();this.tierProfile=Po(o),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=pt,this.renderer.toneMapping=Wt,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?Ut:Qe,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const t=this.renderer.domElement;t.style.display="block",t.style.width="100%",t.style.height="100%",t.parentElement!==this.container&&this.container.replaceChildren(t),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}get cpuFrameMs(){return Math.round(this.cpuWorkMsEma*10)/10}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),o=Math.max(1,Math.floor(e.width||this.container.clientWidth||1024)),t=Math.max(1,Math.floor(e.height||this.container.clientHeight||640)),s=typeof window<"u"&&window.devicePixelRatio||1,a=this.activeTier==="high-gpu"?Math.min(s,2):Math.min(s,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(a),this.renderer.setSize(o,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.invalidateShadows(),this.camera instanceof ft&&(this.camera.aspect=o/t,this.camera.updateProjectionMatrix()),this.frameCounter>0&&this.renderer.render(this.scene,this.camera),this.onResizeCallback?.(o,t,a)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const o=Io(e);this.elapsedSec+=o;const t=performance.now();this.frameCallback?.(o,this.elapsedSec,this.scratch),this.renderer.render(this.scene,this.camera);const s=Math.max(.2,performance.now()-t);return this.cpuWorkMsEma=this.cpuWorkMsEma*.8+s*.2,this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Lo(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,disposed:this.isDisposed,mode:this.mode});return Ro(e),this.onTelemetryCallback?.(e,this.cpuFrameMs),e}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const o=e[0];o&&(this.isInViewport=o.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.yieldTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0){const e=performance.now()-this.lastRenderMs,o=Math.max(24,this.swiftshaderMinFrameIntervalMs-e);this.yieldTimerId=window.setTimeout(()=>{this.yieldTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},o);return}this.rafId=requestAnimationFrame(this.tick)}}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;const o=this.renderer.getContext(),t=typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext;if(this.activeTier==="balanced-swiftshader"&&t&&this.pendingSync!==null){if(o.clientWaitSync(this.pendingSync,0,0)===o.TIMEOUT_EXPIRED){this.scheduleNextFrame();return}o.deleteSync(this.pendingSync),this.pendingSync=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const s=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const a=Math.min(Math.max(s*.001,0),.05);this.elapsedSec+=a;const i=performance.now();this.frameCallback?.(a,this.elapsedSec,this.scratch),this.renderer.render(this.scene,this.camera),this.activeTier==="balanced-swiftshader"&&t&&(this.pendingSync=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),o.flush());const l=Math.max(.2,performance.now()-i);if(this.frameCounter>0&&(this.cpuWorkMsEma=this.cpuWorkMsEma*.85+l*.15),this.activeTier==="balanced-swiftshader"){const r=Math.min(60,1e3/Math.max(this.cpuWorkMsEma,16.6));this.frameCounter>0&&(this.fpsEma=this.fpsEma*.85+r*.15)}else if(s>.5&&s<1e3){const r=Math.min(120,1e3/Math.max(s,1));this.fpsEma=this.fpsEma*.85+r*.15,l>42?(this.slowFrameStreak+=1,this.slowFrameStreak>=24&&(this.activeTier="balanced-swiftshader",this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.type=Qe,this.renderer.shadowMap.needsUpdate=!0,this.resize())):this.slowFrameStreak=0}this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%15===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.yieldTimerId!==null&&(clearTimeout(this.yieldTimerId),this.yieldTimerId=null),this.pendingSync!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.pendingSync),this.pendingSync=null}typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof F||e instanceof Vt||e instanceof _t){e.geometry?.dispose();const o=Array.isArray(e.material)?e.material:[e.material];for(const t of o){if(!t)continue;const s=t;for(const a of wt){const i=s[a];i instanceof we&&i.dispose()}t.dispose()}}}),this.ownsRenderer&&(this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.replaceChildren()),this.publishTelemetrySnapshot()}}}function Go(n,e,o,t,s,a=24){s.set(n[0],n[1],n[2]);const i=e.position.distanceTo(s);s.project(e);const l=s.z>1||s.z<-1,r=(s.x*.5+.5)*o,c=(-s.y*.5+.5)*t,d=!l&&r>=-a&&r<=o+a&&c>=-a&&c<=t+a;return{x:r,y:c,ndcX:s.x,ndcY:s.y,visible:d,behindCamera:l,distanceM:i}}class Ho{scratch=new H;projectVisiblePins(e,o,t,s,a,i=14){const l=[];for(const c of e){let d=null;if(o.hoveredId===c.id?d="hovered":o.selectedId===c.id&&(d="selected"),!d)continue;const f=Go(c.worldPos,t,s,a,this.scratch);if(!f.visible)continue;const h=c.widthPx??216,u=c.heightPx??52,p=Math.min(Math.max(f.x+16,i),Math.max(i,s-h-i)),m=Math.min(Math.max(f.y-u-14,i),Math.max(i,a-u-i));l.push({anchor:c,role:d,proj:f,w:h,h:u,cx:p,cy:m})}const r=8;for(let c=0;c<4;c++)for(let d=0;d<l.length;d++)for(let f=d+1;f<l.length;f++){const h=l[d],u=l[f],p=Math.min(h.cx+h.w,u.cx+u.w)-Math.max(h.cx,u.cx)+r,m=Math.min(h.cy+h.h,u.cy+u.h)-Math.max(h.cy,u.cy)+r;if(p>0&&m>0){const v=m*.55;h.cy<=u.cy?(h.cy=Math.max(i,h.cy-v),u.cy=Math.min(Math.max(i,a-u.h-i),u.cy+v)):(u.cy=Math.max(i,u.cy-v),h.cy=Math.min(Math.max(i,a-h.h-i),h.cy+v))}}return l.map(c=>({id:c.anchor.id,anchorX:c.proj.x,anchorY:c.proj.y,cardX:c.cx,cardY:c.cy,widthPx:c.w,heightPx:c.h,role:c.role,title:c.anchor.title,subtitle:c.anchor.subtitle,badge:c.anchor.badge}))}}const it={"FRECCIAROSSA-1000":{body:12131356,roof:3359061,stripe:16317180,noseAccent:1976635},"SBB-GIRUNO-EC250":{body:15857145,roof:4674921,stripe:14427686,noseAccent:988970},"TGV-M-AVELIA":{body:14870768,roof:3359061,stripe:10424889,noseAccent:1976635},"ICE4-BR412":{body:16317180,roof:6583435,stripe:14753096,noseAccent:366185}},G=-2.35,V=2.35,$=58,Ce=-14.2,ve=5.35,Ee=360,ze=320,Le=-12;function Pe(n){return-11+Math.sin(n*.024)*11.5+Math.cos(n*.013)*4.5}function N(n){const e=[];let o=0;for(const r of n){const c=r.geo.index?r.geo.toNonIndexed():r.geo.clone();r.rot&&(c.rotateX(r.rot[0]),c.rotateY(r.rot[1]),c.rotateZ(r.rot[2])),r.pos&&c.translate(r.pos[0],r.pos[1],r.pos[2]),c.getAttribute("normal")||c.computeVertexNormals();const d=c.getAttribute("position");o+=d.count,e.push(c)}const t=new Float32Array(o*3),s=new Float32Array(o*3),a=new Float32Array(o*2);let i=0;for(const r of e){const c=r.getAttribute("position"),d=r.getAttribute("normal"),f=r.getAttribute("uv");for(let h=0;h<c.count;h++){const u=(i+h)*3,p=(i+h)*2;t[u]=c.getX(h),t[u+1]=c.getY(h),t[u+2]=c.getZ(h),s[u]=d?d.getX(h):0,s[u+1]=d?d.getY(h):1,s[u+2]=d?d.getZ(h):0,a[p]=f?f.getX(h):0,a[p+1]=f?f.getY(h):0}i+=c.count,r.dispose()}const l=new Me;return l.setAttribute("position",new Ae(t,3)),l.setAttribute("normal",new Ae(s,3)),l.setAttribute("uv",new Ae(a,2)),l}function X(n,e){const o=z((n+Ee*.5)/Ee),t=z((e-(Le-ze*.5))/ze),s=Z(o,t,3,4,701,.52),a=1-Math.abs(Z(o,t,4,3,733,.5)*2-1),i=a*a,l=Z(o,t,9,3,787,.48),r=Pe(e),c=Math.abs(n-r),d=Math.min(1,c/42),f=-18.8+Math.pow(d,1.45)*24,h=Math.max(0,(n-48)/112),u=Math.pow(h,1.16)*(42+i*26+s*12)*(.76+.3*Math.cos(e*.028+.45)),p=Math.max(0,(-e-38)/124),m=.64+.4*Math.pow(.5+.5*Math.sin(n*.045+.85),1.4),v=Math.pow(p,1.38)*(40+i*28+l*10)*m,g=Math.max(0,(-n-56)/120),x=Math.pow(g,1.24)*(30+i*22+s*12),w=Math.max(0,(e-56)/110),k=Math.pow(w,1.35)*(24+i*16);let b=f+u+v+x+k+(s-.5)*7.2+(l-.5)*2.8;if(c<16.5){const C=z(1-c/16.5),D=C*C*(3-2*C),E=-18.4+(l-.5)*1.4;b=b*(1-D*.85)+E*(D*.85)}const T=(n+58)/15,P=(e+17.5)/11.5,I=Math.hypot(T,P);if(I<1.55){const C=z((1.55-I)/.65),D=C*C*(3-2*C);b=b*(1-D)+-2.2*D}if(n<46&&e>-11.5&&e<20){const C=e<0?z((11.5+e)/3.2):z((20-e)/8.5),D=n<-92?z((-n-92)/28):0,E=n>36?z((46-n)/10):1,A=n<-94?-1.4+D*.2:-4.2;if(b>A){const L=C*C*(3-2*C)*E;b=b*(1-L)+A*L}}if(n>=34&&n<=$+6.6&&Math.abs(e)<8.4){const C=z((8.4-Math.abs(e))/2.2),D=n>$+4.8?z(($+6.6-n)/1.8):1,E=-4.6;if(b>E){const A=C*C*(3-2*C)*D;b=b*(1-A)+E*A}}if(n>=48&&Math.abs(e)>=8.2&&Math.abs(e)<38){const C=z((n-48)/10.5),D=z((Math.abs(e)-8.2)/4.2)*z((38-Math.abs(e))/10),E=6.5+i*12.5+Math.max(0,n-52)*.62,A=C*C*(3-2*C)*D;b=Math.max(b,b*(1-A)+E*A)}if(n>=$+5.2&&Math.abs(e)<28){const C=z((n-($+5.2))/4.2)*z((28-Math.abs(e))/7.5),D=18.5+i*15+Math.max(0,n-($+5))*.72;b=Math.max(b,b*(1-C)+D*C)}return b}function Bo(){const e=new Ie(Ee,ze,96,96);e.rotateX(-Math.PI/2),e.translate(0,0,Le);const o=e.getAttribute("position"),t=-19,s=64;for(let c=0;c<o.count;c++){const d=o.getX(c),f=o.getZ(c);o.setY(c,X(d,f))}e.computeVertexNormals();const a=512,i=new Uint8Array(new ArrayBuffer(a*a*4)),l=1.4;for(let c=0;c<a;c++){const d=c/(a-1),f=Le+(.5-d)*ze;for(let h=0;h<a;h++){const u=h/(a-1),p=(u-.5)*Ee,m=X(p,f),v=X(p+l,f),g=X(p,f+l),x=z(Math.hypot((v-m)/l,(g-m)/l)*.68),w=z((m-t)/(s-t)),k=z(Z(u,d,8,3,911,.52)),b=z(Z(u,d,18,2,947,.5)),T=(c*a+h)*4;i[T]=Math.round(w*255),i[T+1]=Math.round(x*255),i[T+2]=Math.round(k*255),i[T+3]=Math.round(b*255)}}const r=new lt(i,a,a,ht,ut);return r.colorSpace=De,r.wrapS=Je,r.wrapT=Je,r.magFilter=dt,r.minFilter=mt,r.generateMipmaps=!0,r.needsUpdate=!0,{geometry:e,splatTexture:r}}function Wo(){const n=[{yBase:.2,height:2.15,radius:1.92,lobes:6,aoBase:.42,aoTop:.86},{yBase:1.35,height:2.05,radius:1.62,lobes:6,aoBase:.5,aoTop:.92},{yBase:2.5,height:1.95,radius:1.28,lobes:6,aoBase:.58,aoTop:.98},{yBase:3.65,height:1.75,radius:.9,lobes:5,aoBase:.68,aoTop:1.04},{yBase:4.75,height:1.7,radius:.48,lobes:4,aoBase:.78,aoTop:1.1}],e=[],o=[],t=[],s=new H,a=new H,i=new H,l=new H,r=new H,c=new H,d=new H,f=(u,p)=>{const m=Math.sin(u*12.9898+p*78.233)*43758.5453;return m-Math.floor(m)};for(let u=0;u<n.length;u++){const p=n[u],m=u*.77+f(u,3)*.4,v=(f(u,11)-.5)*.12,g=(f(u,17)-.5)*.12,x=p.yBase+p.height,w=p.lobes*2,k=[],b=[],T=[],P=[];for(let C=0;C<w;C++){const D=C%2===1,E=(f(u*31+C,5)-.5)*.22,A=C/w*Math.PI*2+m+E,L=.84+f(u*19+C,7)*.32,Y=p.radius*(D?.58:1)*L,ie=D?.32:-.14*f(u*13+C,9);k.push(Math.cos(A)*Y+v*.4),b.push(Math.sin(A)*Y+g*.4),T.push(p.yBase+ie),P.push(D?p.aoBase*.84:p.aoTop)}const I=(C,D,E)=>{d.set(C,(D-2.4)*.42+.55,E).normalize(),d.lerp(c,.42).normalize(),o.push(d.x,d.y,d.z)};for(let C=0;C<w;C++){const D=(C+1)%w;s.set(v,x,g),a.set(k[D],T[D],b[D]),i.set(k[C],T[C],b[C]),l.subVectors(a,s),r.subVectors(i,s),c.crossVectors(l,r).normalize(),e.push(s.x,s.y,s.z,a.x,a.y,a.z,i.x,i.y,i.z),I(s.x,s.y,s.z),I(a.x,a.y,a.z),I(i.x,i.y,i.z);const E=p.aoTop*.96,A=P[D],L=P[C];t.push(E*.96,E,E*.98,A*.95,A,A*.97,L*.95,L,L*.97)}}const h=new Me;return h.setAttribute("position",new ne(e,3)),h.setAttribute("normal",new ne(o,3)),h.setAttribute("color",new ne(t,3)),h}function Uo(){const n=new Ue(1,14,10),e=n.getAttribute("position");for(let o=0;o<e.count;o++){const t=e.getX(o),s=e.getY(o),a=e.getZ(o),i=Math.hypot(t,s,a)||1,l=t/i,r=s/i,c=a/i,d=1+.13*Math.sin(l*2.4+c*1.9)+.08*Math.cos(r*3.1-l*2.7)+.05*Math.sin(c*4.2+r*2.3),f=r<0?.54:.62;e.setXYZ(o,l*d*1.16,r*d*f,c*d*.96)}return n.computeVertexNormals(),n}function Vo(n,e){const o=n*.5,t=-1.6,s=-11.4,a=o-1.35,i=new _e;i.moveTo(-o,t),i.lineTo(o,t),i.lineTo(o,s),i.lineTo(a,s);const l=22;for(let c=0;c<=l;c++){const d=c/l*Math.PI;i.lineTo(Math.cos(d)*a,s+Math.sin(d)*8.45)}i.lineTo(-o,s),i.closePath();const r=new je(i,{depth:e,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:2,curveSegments:16});return r.translate(0,0,-e*.5),r.computeVertexNormals(),le(r,.16),r}function _o(){const n=new _e;n.moveTo(-9.8,-20),n.lineTo(9.8,-20),n.lineTo(8.8,9.6),n.lineTo(-8.8,9.6),n.closePath();for(const o of[G,V]){const t=new oo,s=2.05,a=3.55;t.moveTo(o-s,-.35),t.lineTo(o-s,a);const i=16;for(let l=0;l<=i;l++){const r=Math.PI-l/i*Math.PI;t.lineTo(o+Math.cos(r)*s,a+Math.sin(r)*2.25)}t.lineTo(o+s,-.35),t.closePath(),n.holes.push(t)}const e=new je(n,{depth:7.4,bevelEnabled:!0,bevelThickness:.22,bevelSize:.18,bevelSegments:2});return e.rotateY(Math.PI/2),e.computeVertexNormals(),le(e,.22),e}function jo(n){const i=[[-.38,-2.08],[3.55,-2.08]];for(let h=1;h<16;h++){const u=Math.PI-h/16*Math.PI;i.push([3.55+Math.sin(u)*2.28,Math.cos(u)*2.08])}i.push([3.55,2.08],[-.38,2.08]);const l=[],r=.05,c=n;for(let h=0;h<i.length;h++){const[u,p]=i[h],[m,v]=i[(h+1)%i.length];l.push(r,u,p,c,u,p,c,m,v,r,u,p,c,m,v,r,m,v)}const d=2.4;for(let h=0;h<i.length;h++){const[u,p]=i[h],[m,v]=i[(h+1)%i.length];l.push(c,d,0,c,m,v,c,u,p)}const f=new Me;return f.setAttribute("position",new ne(l,3)),f.computeVertexNormals(),f}function Oo(n){const e=new _e;e.moveTo(-1.32,.36),e.lineTo(1.32,.36),e.quadraticCurveTo(1.48,.95,1.44,2.25),e.quadraticCurveTo(1.38,3.22,.72,3.55),e.lineTo(-.72,3.55),e.quadraticCurveTo(-1.38,3.22,-1.44,2.25),e.quadraticCurveTo(-1.48,.95,-1.32,.36);const o=new je(e,{depth:n,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:2,curveSegments:8});return o.translate(0,0,-n*.5),o.rotateY(Math.PI/2),o.computeVertexNormals(),le(o,.26),o}function $o(n){const t=[],s=[],a=[];for(let r=0;r<=10;r++){const c=r/10,d=c*n,f=Math.pow(1-c*.88,.42),h=3.55*(1-Math.pow(c,1.35)*.64),u=.36+Math.pow(c,2.4)*.32,p=(h+u)*.5,m=Math.max(.18,(h-u)*.5),v=Math.max(.24,1.48*f);for(let g=0;g<=12;g++){const x=g/12*Math.PI*2,w=Math.cos(x),k=Math.sin(x),b=Math.sign(k)*Math.pow(Math.abs(k),.72),T=Math.sign(w)*Math.pow(Math.abs(w),.72);t.push(d,p+b*m,T*v),s.push(c,g/12)}}const i=13;for(let r=0;r<10;r++)for(let c=0;c<12;c++){const d=r*i+c,f=(r+1)*i+c,h=(r+1)*i+c+1,u=r*i+c+1;a.push(d,f,u,f,h,u)}const l=new Me;return l.setAttribute("position",new ne(t,3)),l.setAttribute("uv",new ne(s,2)),l.setIndex(a),l.computeVertexNormals(),l}class Yo{runtime;scene;camera;controls;container;callbacks;diurnalPmrem;calloutManager=new Ho;sunLight;moonLight;hemiLight;fog;skyMat;terrainMat;waterMat;fixedBlockGateMat;bodyMat;roofMat;stripeMat;noseAccentMat;windowMat;signalLampMat;spruceCrownMat;spruceAerialUniforms;trains=[];l2GatesMesh;clickableMeshes=[];entityRegistry=new Map;calloutAnchors=[];state;hoveredId=null;lastSyncSig="";cameraTargetPos=new H(-28,9,42);cameraTargetLook=new H(17,5.4,-5);cameraTransitioning=!1;lastCalloutEmitMs=0;lastCabEmitMs=0;reducedMotion=!1;lastCalloutWasNonEmpty=!1;isDisposed=!1;pointerDownPos={x:0,y:0};tmpMatrix=new We;tmpPos=new H;tmpScale=new H;tmpQuat=new gt;tmpColor=new R;constructor(e,o,t={}){this.container=e,this.state=o,this.callbacks=t,typeof window<"u"&&typeof window.matchMedia=="function"&&(this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches),this.scene=new rt,this.fog=new at("#d2e9fa",.00125),this.scene.fog=this.fog;const s=Math.max(1,e.clientWidth||1024),a=Math.max(1,e.clientHeight||640);this.camera=new ft(45,s/a,.4,900),this.camera.position.copy(this.cameraTargetPos),this.runtime=new No({container:e,scene:this.scene,camera:this.camera,hasRaycast:!0,swiftshaderMaxDpr:1,swiftshaderMinFrameIntervalMs:145,onTelemetry:t.onTelemetry}),this.controls=new Xt(this.camera,this.runtime.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enableZoom=!1,this.controls.minDistance=8,this.controls.maxDistance=170,this.controls.maxPolarAngle=Math.PI*.485,this.controls.target.copy(this.cameraTargetLook),this.controls.update(),this.controls.addEventListener("start",()=>{this.cameraTransitioning=!1}),this.diurnalPmrem=new ro(this.runtime.renderer,"summer"),this.runtime.registry.track(this.diurnalPmrem),this.hemiLight=new Kt("#c2dff9","#676d66",1.12),this.scene.add(this.hemiLight),this.sunLight=new qe("#fffaf0",3.65),this.sunLight.position.set(55,95,58),this.sunLight.castShadow=!0;const i=this.runtime.tierProfile.shadowMapSize;this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.camera.near=15,this.sunLight.shadow.camera.far=260,this.sunLight.shadow.camera.left=-95,this.sunLight.shadow.camera.right=95,this.sunLight.shadow.camera.top=58,this.sunLight.shadow.camera.bottom=-38,this.sunLight.shadow.bias=-6e-4,this.scene.add(this.sunLight),this.moonLight=new qe("#a3c2f5",.08),this.moonLight.position.set(-60,72,-55),this.scene.add(this.moonLight),this.skyMat=Co(.5),this.scene.add(new F(new Ue(420,32,18),this.skyMat));const{geometry:l,splatTexture:r}=Bo();this.runtime.registry.track(r),this.terrainMat=go(r);const c=new F(l,this.terrainMat);c.receiveShadow=!0,this.scene.add(c),this.waterMat=Mo();const d=new F(this.buildWindingRiverGeometry(),this.waterMat);d.position.y=Ce,this.scene.add(d);const f=ho({size:256,repeatX:2,repeatY:2,normalStrength:.52,registry:this.runtime.registry}),h=uo({size:256,repeatX:2,repeatY:2,normalStrength:.58,registry:this.runtime.registry}),u=mo({size:256,repeatX:24,repeatY:2,normalStrength:.54,registry:this.runtime.registry}),p=ot({size:256,preset:"brushed-titanium",normalStrength:.4,registry:this.runtime.registry}),m=ot({size:256,preset:"anodized-obsidian",normalStrength:.4,registry:this.runtime.registry}),v=new U({map:f.map,normalMap:f.normalMap,normalScale:new oe(.24,.24),roughnessMap:f.roughnessMap,roughness:.84,metalness:.04}),g=new U({map:h.map,normalMap:h.normalMap,normalScale:new oe(.26,.26),roughnessMap:h.roughnessMap,roughness:.88,metalness:.05}),x=new U({map:u.map,normalMap:u.normalMap,normalScale:new oe(.24,.24),roughnessMap:u.roughnessMap,roughness:.94,metalness:.02}),w=new U({map:p.map,normalMap:p.normalMap,normalScale:new oe(.18,.18),roughnessMap:p.roughnessMap,metalnessMap:p.metalnessMap,roughness:.34,metalness:.82}),k=new U({map:m.map,normalMap:m.normalMap,normalScale:new oe(.18,.18),roughnessMap:m.roughnessMap,metalnessMap:m.metalnessMap,roughness:.46,metalness:.72});this.bodyMat=new U({color:12131356,roughness:.26,metalness:.28,normalMap:p.normalMap,normalScale:new oe(.1,.1)}),this.roofMat=new U({color:3359061,roughness:.38,metalness:.55}),this.stripeMat=new U({color:16317180,roughness:.28,metalness:.18}),this.noseAccentMat=new U({color:1976635,roughness:.34,metalness:.45}),this.windowMat=new U({color:594207,emissive:new R("#ffb85c"),emissiveIntensity:0,roughness:.22,metalness:.32}),this.signalLampMat=new te({color:1096065}),this.spruceAerialUniforms={uAerialHorizon:{value:new R("#d2e9fa")},uAerialDensity:{value:.00125}};const b=new U({color:16777215,normalMap:u.normalMap,normalScale:new oe(.16,.16),roughnessMap:u.roughnessMap,roughness:.82,metalness:.03,envMapIntensity:.44});this.buildMultiArchViaduct(v,g,x,w),this.buildGotthardTunnelPortal(g,v,k,x,w),this.buildCatenarySystem(w,k),this.buildTractionSubstation(v,w,k),this.spruceCrownMat=this.buildAlpineFloraAndBoulders(b),this.fixedBlockGateMat=Be({mode:"fixed-block-gate",primaryColorHex:"#0284c7",accentColorHex:"#f59e0b",opacity:.72}),this.l2GatesMesh=this.buildL2FixedBlockGates(),this.scene.add(this.l2GatesMesh),this.buildTrainFleet(k,w);const T=this.runtime.renderer.domElement;T.addEventListener("pointermove",this.handlePointerMove),T.addEventListener("pointerdown",this.handlePointerDown),T.addEventListener("pointerup",this.handlePointerUp),T.addEventListener("wheel",this.handleModifierWheel,{passive:!1}),this.syncState(o,!0),this.applyCameraPreset(o.cameraPreset,!0),this.runtime.start(this.onFrame)}handleModifierWheel=e=>{if(!(e.ctrlKey||e.metaKey||e.altKey)||this.state.cameraPreset==="cab")return;e.preventDefault();const o=e.deltaY>0?1.1:.9;this.zoomBy(o)};zoomBy(e){if(this.isDisposed||this.state.cameraPreset==="cab")return;this.cameraTransitioning=!1,this.tmpPos.subVectors(this.camera.position,this.controls.target);const o=pe.clamp(this.tmpPos.length()*e,this.controls.minDistance,this.controls.maxDistance);this.tmpPos.normalize().multiplyScalar(o),this.camera.position.copy(this.controls.target).add(this.tmpPos),this.controls.update()}handlePointerDown=e=>{this.pointerDownPos.x=e.clientX,this.pointerDownPos.y=e.clientY};handlePointerUp=e=>{if(Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>7)return;const t=this.pickEntityAtClientXY(e.clientX,e.clientY);if(t){const s=this.entityRegistry.get(t);s&&this.callbacks.onSelectEntity?.(s)}};handlePointerMove=e=>{const o=this.pickEntityAtClientXY(e.clientX,e.clientY);o!==this.hoveredId&&(this.hoveredId=o,this.runtime.renderer.domElement.style.cursor=o?"pointer":"grab",this.callbacks.onHoverEntity?.(o))};pickEntityAtClientXY(e,o){const t=this.runtime.renderer.domElement.getBoundingClientRect();if(t.width<=0||t.height<=0)return null;const s=(e-t.left)/t.width*2-1,a=-((o-t.top)/t.height)*2+1;this.runtime.scratch.vec2A.set(s,a),this.runtime.scratch.raycaster.setFromCamera(this.runtime.scratch.vec2A,this.camera);const i=this.runtime.scratch.raycaster.intersectObjects(this.clickableMeshes,!1);if(i.length>0){const l=i[0].object.userData?.entityId;return typeof l=="string"?l:null}return null}buildWindingRiverGeometry(){const i=[],l=[],r=[];for(let f=0;f<=44;f++){const h=f/44,u=-150+h*285,p=Pe(u);for(let m=0;m<=12;m++){const v=m/12;i.push(p+(v-.5)*2*17.5,0,u),l.push(v,h*6)}}const c=13;for(let f=0;f<44;f++)for(let h=0;h<12;h++){const u=f*c+h,p=(f+1)*c+h,m=(f+1)*c+h+1,v=f*c+h+1;r.push(u,p,v,p,m,v)}const d=new Me;return d.setAttribute("position",new ne(i,3)),d.setAttribute("uv",new ne(l,2)),d.setIndex(r),d.computeVertexNormals(),d}buildMultiArchViaduct(e,o,t,s){const a=new fe,i=196,l=-38,r=N([{geo:new y(i,1.45,10.6),pos:[l,-.95,0]},{geo:new y(i,.72,.55),pos:[l,.08,-5.05]},{geo:new y(i,.72,.55),pos:[l,.08,5.05]}]);le(r,.14);const c=new F(r,e);c.castShadow=!0,c.receiveShadow=!0,c.userData.entityId="viaduct-span-gotthard",a.add(c),this.clickableMeshes.push(c);const d=new F(new y(i,.24,8.95),t);d.position.set(l,-.14,0),d.receiveShadow=!0,d.userData.entityId="viaduct-span-gotthard",a.add(d),this.clickableMeshes.push(d);const f=Vo(25,8.2),h=[-83.5,-58.5,-33.5,-8.5,16.5,41.5],u=new K(f,e,h.length);u.castShadow=!0,u.receiveShadow=!0,h.forEach((A,L)=>{this.tmpPos.set(A,0,0),this.tmpScale.set(1,1,1),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),u.setMatrixAt(L,this.tmpMatrix)}),u.instanceMatrix.needsUpdate=!0,a.add(u);const p=N([{geo:new y(3.2,21,9.2),pos:[0,-12,0]},{geo:new y(4.4,5.5,10.6),pos:[0,-17.5,0]}]);le(p,.18);const m=[-96,-71,-46,-21,4,29,54],v=new K(p,o,m.length);v.castShadow=!0,v.receiveShadow=!0,m.forEach((A,L)=>{this.tmpPos.set(A,0,0),this.tmpScale.set(1,1,1),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),v.setMatrixAt(L,this.tmpMatrix)}),v.instanceMatrix.needsUpdate=!0,a.add(v);const g=72,x=new K(new y(.08,1.05,.08),s,g*2);let w=0;for(let A=0;A<g;A++){const L=-126+A*2.55;for(const Y of[-1,1])this.tmpPos.set(L,.92,Y*5.18),this.tmpScale.set(1,1,1),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),x.setMatrixAt(w++,this.tmpMatrix)}x.instanceMatrix.needsUpdate=!0,a.add(x);const k=[];for(const A of[-1,1])k.push({geo:new y(i,.06,.06),pos:[l,1.4,A*5.18]},{geo:new y(i,.06,.06),pos:[l,.95,A*5.18]});for(const A of[G,V])k.push({geo:new y(i+14,.13,.09),pos:[l+7,.09,A-.72]},{geo:new y(i+14,.13,.09),pos:[l+7,.09,A+.72]});a.add(new F(N(k),s));const b=130,T=new K(new y(.32,.14,2.48),e,b*2);T.receiveShadow=!0;let P=0;for(let A=0;A<b;A++){const L=-128+A*1.44;for(const Y of[G,V])this.tmpPos.set(L,-.02,Y),this.tmpScale.set(1,1,1),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),T.setMatrixAt(P++,this.tmpMatrix)}T.instanceMatrix.needsUpdate=!0,a.add(T);const I=new U({color:15381256,emissive:new R("#ca8a04"),emissiveIntensity:.35,roughness:.35,metalness:.25}),C=16,D=new K(new y(.55,.1,.42),I,C*2);let E=0;for(let A=0;A<C;A++){const L=-114+A*11.2;for(const Y of[G,V])this.tmpPos.set(L,.08,Y),this.tmpScale.set(1,1,1),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),D.setMatrixAt(E++,this.tmpMatrix)}D.instanceMatrix.needsUpdate=!0,a.add(D),this.scene.add(a)}buildGotthardTunnelPortal(e,o,t,s,a){const i=new fe;i.position.set($,0,0);const l=N([{geo:_o(),pos:[0,0,0]},{geo:new y(8,29.5,2),pos:[3.6,-5.2,-9.8]},{geo:new y(8,29.5,2),pos:[3.6,-5.2,9.8]},{geo:new y(13.2,28.4,3),pos:[3.4,-5.8,-13],rot:[0,.44,0]},{geo:new y(13.2,28.4,3),pos:[3.4,-5.8,13],rot:[0,-.44,0]},{geo:new y(10,24,3.2),pos:[7.8,-8,-17.2],rot:[0,.56,0]},{geo:new y(10,24,3.2),pos:[7.8,-8,17.2],rot:[0,-.56,0]},{geo:new y(10.4,19.8,12.2),pos:[-3.2,-10.1,0]},{geo:new y(13.6,13.5,16.4),pos:[-1.4,-13.3,0]}]);le(l,.22);const r=new F(l,e);r.castShadow=!0,r.receiveShadow=!0,r.userData.entityId="gotthard-north-portal",i.add(r),this.clickableMeshes.push(r);const c=N([{geo:new y(8.4,.9,19.8),pos:[3.8,9.9,0]},{geo:new y(7.2,.85,20.6),pos:[6.4,11.2,0],rot:[0,0,.28]},{geo:new y(13.6,.72,3.4),pos:[3.4,8.6,-13],rot:[0,.44,0]},{geo:new y(13.6,.72,3.4),pos:[3.4,8.6,13],rot:[0,-.44,0]},{geo:new y(14.8,11,22.8),pos:[-.4,-14.5,0]}]);le(c,.16);const d=new F(c,o);d.castShadow=!0,d.receiveShadow=!0,d.userData.entityId="gotthard-north-portal",i.add(d),this.clickableMeshes.push(d);const f=new F(new y(.24,1.35,1.35),new U({color:14427686,roughness:.38,metalness:.15}));f.position.set(-.24,7.75,0);const h=new F(N([{geo:new y(.28,.26,.84),pos:[-.26,7.75,0]},{geo:new y(.28,.84,.26),pos:[-.26,7.75,0]}]),new U({color:16777215,roughness:.3}));i.add(f,h);const u=jo(34),p=new F(N([{geo:u,pos:[0,0,G]},{geo:u,pos:[0,0,V]}]),new te({color:329745,side:Ve}));u.dispose();const m=new F(new y(22,.24,9),s);m.position.set(11,-.14,0);const v=new F(N([{geo:new y(22,.13,.09),pos:[11,.09,G-.72]},{geo:new y(22,.13,.09),pos:[11,.09,G+.72]},{geo:new y(22,.13,.09),pos:[11,.09,V-.72]},{geo:new y(22,.13,.09),pos:[11,.09,V+.72]}]),a),g=new F(N([{geo:new y(20,.12,.12),pos:[11.5,1.35,G-1.92]},{geo:new y(20,.12,.12),pos:[11.5,1.35,G+1.92]},{geo:new y(20,.12,.12),pos:[11.5,1.35,V-1.92]},{geo:new y(20,.12,.12),pos:[11.5,1.35,V+1.92]}]),new te({color:16498468}));i.add(p,m,v,g);const x=new F(new y(.45,1.3,.62),t);x.position.set(-.42,6.2,G);const w=new F(new Zt(.22,12),this.signalLampMat);w.rotation.y=-Math.PI/2,w.position.set(-.66,6.45,G),i.add(x,w),this.scene.add(i)}buildCatenarySystem(e,o){const t=new fe,s=[];for(let w=-112;w<=50;w+=12.5)s.push(w);const a=s.length,i=N([{geo:new y(.32,7.6,.34),pos:[0,3.65,-5.05]},{geo:new y(.32,7.6,.34),pos:[0,3.65,5.05]},{geo:new y(.34,.38,10.6),pos:[0,7.15,0]},{geo:new y(.18,.18,2.2),pos:[0,6.25,-3.95],rot:[.5,0,0]},{geo:new y(.18,.18,2.2),pos:[0,6.25,3.95],rot:[-.5,0,0]}]),l=new K(i,e,a);l.castShadow=!0;const r=new U({color:14870768,roughness:.25,metalness:.1}),c=N([{geo:new re(.14,.14,.72,8),pos:[0,6.72,G]},{geo:new re(.14,.14,.72,8),pos:[0,6.72,V]}]),d=new K(c,r,a),f=N([{geo:new y(.06,1.15,.06),pos:[0,5.95,G]},{geo:new y(.06,1.15,.06),pos:[0,5.95,V]}]),h=new K(f,o,a);s.forEach((w,k)=>{this.tmpPos.set(w,0,0),this.tmpScale.set(1,1,1),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),l.setMatrixAt(k,this.tmpMatrix),d.setMatrixAt(k,this.tmpMatrix),h.setMatrixAt(k,this.tmpMatrix)}),l.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,t.add(l,d,h);const u=188,p=new re(.032,.032,u,6);p.rotateZ(Math.PI/2);const m=new re(.026,.026,u,6);m.rotateZ(Math.PI/2);const v=new U({color:3718648,emissive:new R("#0284c7"),emissiveIntensity:.25,roughness:.32,metalness:.85}),g=new F(N([{geo:p,pos:[-34,ve,G]},{geo:p,pos:[-34,ve,V]}]),v),x=new F(N([{geo:m,pos:[-34,6.38,G]},{geo:m,pos:[-34,6.38,V]}]),o);t.add(g,x),this.scene.add(t)}buildTractionSubstation(e,o,t){const s=new fe;s.position.set(-58,-2.2,-17.5);const a=new F(N([{geo:new y(16,4.2,11.5),pos:[0,-1.8,0]},{geo:new y(6.8,3.6,5.2),pos:[-3.4,2,-1.5]}]),e);a.castShadow=!0,a.receiveShadow=!0,a.userData.entityId="substation-25kv",s.add(a),this.clickableMeshes.push(a);const i=new F(N([{geo:new y(2.6,2.8,2.4),pos:[2.2,1.6,.4]},{geo:new y(2.6,2.8,2.4),pos:[5.5,1.6,.4]}]),t);i.castShadow=!0,i.userData.entityId="substation-25kv",s.add(i),this.clickableMeshes.push(i);const l=new F(N([{geo:new re(.14,.22,1.4,8),pos:[2.2,3.6,.4]},{geo:new re(.14,.22,1.4,8),pos:[5.5,3.6,.4]}]),new U({color:14870768,roughness:.28})),r=new F(new y(7.2,.28,.28),o);r.position.set(3.8,5.2,2.4);const c=new Qt(new H(3.8,5.2,2.4),new H(3.8,6.8,9),new H(3.8,7.6,15.1)),d=new F(N([{geo:new y(5.6,.28,.12),pos:[-3.4,3.1,1.14]},{geo:new qt(c,12,.06,6,!1),pos:[0,0,0]}]),new te({color:3718648}));s.add(l,r,d),this.scene.add(s)}buildAlpineFloraAndBoulders(e){const o=[];let t=4219;const s=()=>(t=t*1664525+1013904223>>>0,t/4294967295),a=[[-48,-26,24],[-18,-32,26],[14,-30,24],[44,-26,22],[66,-30,24],[-62,-44,28],[-88,-30,28],[-32,-62,32],[8,-58,32],[48,-54,28],[-74,-68,30],[74,26,22],[44,28,18]];for(let g=0;g<5200&&o.length<245;g++){let x,w;if(g<3800){const E=a[g%a.length],A=s()*Math.PI*2,L=Math.sqrt(s())*E[2];x=E[0]+Math.cos(A)*L,w=E[1]+Math.sin(A)*L}else x=(s()-.5)*265,w=Le+(s()-.5)*215;if(w>-13&&w<16.5&&x<$+12||w>14&&w<56&&x>-56&&x<38||Math.abs(x-Pe(w))<17.5||Math.hypot(x+58,w+17.5)<16.5)continue;const k=X(x,w);if(k<-12.8||k>22.5)continue;const b=X(x+1.5,w),T=X(x,w+1.5);if(Math.hypot((b-k)/1.5,(T-k)/1.5)>.72)continue;const C=(.58+z((22.5-k)/26)*.42)*(.78+s()*.62),D=Math.min(k,b,T,X(x-1.2,w),X(x,w-1.2));o.push({x,y:D-.45*C,z:w,scale:C,rotY:s()*Math.PI*2,tiltX:(s()-.5)*.08,tiltZ:(s()-.5)*.08,shade:s()})}const i=(g,x)=>{g.customProgramCacheKey=()=>x,g.onBeforeCompile=w=>{w.uniforms.uAerialHorizon=this.spruceAerialUniforms.uAerialHorizon,w.uniforms.uAerialDensity=this.spruceAerialUniforms.uAerialDensity,w.fragmentShader=w.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
            uniform vec3 uAerialHorizon;
            uniform float uAerialDensity;`).replace("#include <fog_fragment>",`float alpineAerial = clamp(max(
              1.0 - exp(-pow(max(0.0, vFogDepth - 48.0) * (uAerialDensity * 0.88), 1.35)),
              smoothstep(64.0, 210.0, vFogDepth) * 0.58
            ), 0.0, 0.84);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, uAerialHorizon, alpineAerial);`)}},l=new re(.11,.24,1.9,5);l.translate(0,.55,0);const r=new U({color:2233614,roughness:.95,metalness:0,envMapIntensity:.35});i(r,"alpine-spruce-trunk-aerial-v1");const c=new K(l,r,o.length),d=Wo(),f=new U({color:16777215,vertexColors:!0,roughness:.92,metalness:0,envMapIntensity:.42,flatShading:!1});i(f,"alpine-spruce-crown-aerial-v1");const h=new K(d,f,o.length);h.castShadow=!0,h.receiveShadow=!0;const u=new Jt;o.forEach((g,x)=>{this.tmpPos.set(g.x,g.y,g.z),this.tmpScale.set(g.scale,g.scale*(.94+g.shade*.16),g.scale),u.set(g.tiltX,g.rotY,g.tiltZ),this.tmpQuat.setFromEuler(u),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),c.setMatrixAt(x,this.tmpMatrix),h.setMatrixAt(x,this.tmpMatrix),this.tmpColor.setRGB(.018+g.shade*.028,.056+g.shade*.052,.024+g.shade*.022),h.setColorAt(x,this.tmpColor)}),c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),this.scene.add(c,h);const p=Uo(),m=[];for(let g=0;g<1100&&m.length<34;g++){const x=g%2===0?-1:1,w=-92+s()*176;if(Math.abs(w)<12)continue;const k=12.5+s()*5.2,b=Pe(w)+x*k,T=X(b,w);if(T<Ce-.85||T>Ce+1.35)continue;const P=Math.min(T,X(b-1.2,w),X(b+1.2,w),X(b,w-1.2),X(b,w+1.2)),I=.55+s()*.65,C=Math.min(P,Ce)-I*.08;m.push({x:b,y:C,z:w,sc:I,rotY:s()*Math.PI*2,shade:s()})}const v=new K(p,e,Math.max(1,m.length));return v.receiveShadow=!0,m.length===0?(this.tmpPos.set(0,-100,0),this.tmpScale.set(.01,.01,.01),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),v.setMatrixAt(0,this.tmpMatrix)):m.forEach((g,x)=>{this.tmpPos.set(g.x,g.y,g.z),this.tmpScale.set(g.sc*1.18,g.sc*.78,g.sc),this.tmpQuat.setFromAxisAngle(eo.DEFAULT_UP,g.rotY),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),v.setMatrixAt(x,this.tmpMatrix);const w=.048+g.shade*.044;this.tmpColor.setRGB(w*.92,w*.98,w*1.08),v.setColorAt(x,this.tmpColor)}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),this.scene.add(v),f}buildL2FixedBlockGates(){const e=N([{geo:new y(.24,5.1,.28),pos:[0,2.55,-2.05]},{geo:new y(.24,5.1,.28),pos:[0,2.55,2.05]},{geo:new y(.28,.38,4.38),pos:[0,5.05,0]}]),o=[-92,-62,-32,-2,28],t=new K(e,this.fixedBlockGateMat,o.length);return o.forEach((s,a)=>{this.tmpPos.set(s,.05,V),this.tmpScale.set(1,1,1),this.tmpQuat.identity(),this.tmpMatrix.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(a,this.tmpMatrix)}),t.instanceMatrix.needsUpdate=!0,t}buildTrainFleet(e,o){const t=Oo(7.2),s=$o(4.4),a=[-7.7,0,7.7],i=N([...a.map(m=>({geo:t,pos:[m,.14,0]})),{geo:s,pos:[11.3,.14,0]},{geo:s,pos:[-11.3,.14,0],rot:[0,Math.PI,0]}]);t.dispose(),s.dispose();const l=N(a.map(m=>({geo:new y(7,.28,1.95),pos:[m,3.68,0]}))),r=N([...a.map(m=>({geo:new y(6.85,.88,3.12),pos:[m,2.38,0]})),{geo:new y(2.35,.72,2.25),pos:[12.35,2.52,0],rot:[0,0,-.46]},{geo:new y(2.35,.72,2.25),pos:[-12.35,2.52,0],rot:[0,0,.46]}]),c=N([...a.map(m=>({geo:new y(7.16,.26,3.11),pos:[m,1.44,0]})),{geo:new y(.09,1.25,.09),pos:[-.28,4.35,0],rot:[0,0,-.48]},{geo:new y(.09,1.25,.09),pos:[.05,4.92,0],rot:[0,0,.52]}]),d=N([...a.map(m=>({geo:new y(6.8,.46,2.52),pos:[m,.36,0]})),...a.map(m=>({geo:new y(2.2,.42,2.25),pos:[m,.24,0]})),{geo:new y(.46,2.75,2.55),pos:[-3.85,1.98,0]},{geo:new y(.46,2.75,2.55),pos:[3.85,1.98,0]}]),f=N([{geo:new y(1.1,.16,.88),pos:[0,3.84,0]},{geo:new y(.16,.08,1.48),pos:[.32,ve-.04,0]}]),h=new te({color:16775388}),u=new te({color:15680580}),p=[{id:"train-ic501",trainNumber:"IC-501",trackZ:G,direction:1,baseOffset:-20,isBraking:!1},{id:"train-ic503",trainNumber:"IC-503",trackZ:G,direction:1,baseOffset:-74,isBraking:!1},{id:"train-ic502",trainNumber:"IC-502",trackZ:V,direction:-1,baseOffset:10,isBraking:!0}];for(const m of p){const v=new fe,g=new F(i,this.bodyMat);g.castShadow=!0,g.receiveShadow=!0,g.userData.entityId=m.id,this.clickableMeshes.push(g);const x=new F(l,this.roofMat),w=new F(r,this.windowMat),k=new F(c,this.stripeMat),b=new F(d,e),T=new F(f,o),P=m.direction===1?15.1:-15.1,I=m.direction===1?-15.1:15.1,C=new F(N([{geo:new y(.18,.22,.34),pos:[P,1.18,-.46]},{geo:new y(.18,.22,.34),pos:[P,1.18,.46]}]),h),D=new F(N([{geo:new y(.18,.22,.34),pos:[I,1.18,-.46]},{geo:new y(.18,.22,.34),pos:[I,1.18,.46]}]),u);v.add(g,x,w,k,b,T,C,D);const E=Be({mode:"etcs-ribbon",primaryColorHex:"#10b981",warningColorHex:"#f59e0b",accentColorHex:"#ef4444",opacity:.9,direction:m.direction}),A=new Ie(1,2.45);A.rotateX(-Math.PI/2),m.direction===1?A.translate(.5,0,0):(A.scale(-1,1,1),A.translate(-.5,0,0));const L=new F(A,E);L.position.set(m.direction*15.6,.24,0),v.add(L);const Y=N([{geo:new y(.26,.14,2.55),pos:[0,.14,0]},{geo:new y(.16,.92,.14),pos:[0,.46,-1.24]},{geo:new y(.16,.92,.14),pos:[0,.46,1.24]}]),ie=new F(Y,new te({color:15680580,transparent:!0,opacity:.88}));ie.position.set(m.direction*36,.06,0),v.add(ie);const ae=new F(new to(.76,.08,8,20),new te({color:3718648,transparent:!0,opacity:m.isBraking?.85:0}));ae.rotation.x=Math.PI/2,ae.position.set(.32,ve,0),ae.visible=m.isBraking,v.add(ae);const ye=Be({mode:"catenary-regen",primaryColorHex:"#0ea5e9",accentColorHex:"#34d399",opacity:m.isBraking?.9:0,direction:-m.direction,additive:!0}),ue=new F(new Ie(34,.24),ye);ue.position.set(-m.direction*17.5,ve,0),ue.visible=m.isBraking,v.add(ue),v.position.set(m.baseOffset,0,m.trackZ),this.scene.add(v),this.trains.push({id:m.id,trainNumber:m.trainNumber,group:v,trackZ:m.trackZ,direction:m.direction,isBraking:m.isBraking,x:m.baseOffset,ribbonMesh:L,ribbonMat:E,eoaMarker:ie,regenHalo:ae,regenWaveMesh:ue,regenWaveMat:ye})}}syncState(e,o=!1){this.state=e;const{config:t,braking:s,capacity:a,activeIncident:i}=e,l=[t.trainId,t.etcsLevel,t.abSplitCompare,t.cruiseSpeedKmh,t.targetSpeedKmh,t.gradePermille,t.adhesionMode,t.timeOfDayHours.toFixed(2),t.showContours,t.regenPulseActive,i?.id??"none",i?.kind??"none"].join("|");if(!o&&l===this.lastSyncSig)return;this.lastSyncSig=l;const r=this.diurnalPmrem.applyToScene(this.scene,this.runtime.renderer,t.timeOfDayHours,"summer",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:this.fog,sunDistance:130}),c=t.adhesionMode==="dry"?.44:t.adhesionMode==="wet"?.78:.64;ko(this.skyMat,r,0,c),vo(this.terrainMat,r,{frostFactor:t.adhesionMode==="frost"?1:0,wetFactor:t.adhesionMode==="wet"?1:0,showContours:t.showContours}),yo(this.waterMat,r,0),this.windowMat.emissiveIntensity=Math.max(0,r.interiorWarmthFactor-.12)*.95;const d=t.adhesionMode==="frost"?.24:0;this.spruceCrownMat.color.setRGB(1+d*.15,1+d*.25,1+d*.45),this.spruceAerialUniforms.uAerialHorizon.value.set(r.horizonColorHex),this.spruceAerialUniforms.uAerialDensity.value=r.fogDensity;const f=it[t.trainId]??it["FRECCIAROSSA-1000"];this.bodyMat.color.setHex(f.body),this.roofMat.color.setHex(f.roof),this.stripeMat.color.setHex(f.stripe),this.noseAccentMat.color.setHex(f.noseAccent);const h=t.abSplitCompare||t.etcsLevel==="L2";this.l2GatesMesh.visible=h;const u=i!==null||t.adhesionMode==="frost"||t.targetSpeedKmh>0,p=i?.kind==="ebi";this.signalLampMat.color.setHex(p?15680580:u?16096779:1096065);const m=pe.clamp(s.serviceBrakingDistanceM/185,14,46),v=pe.clamp(s.l2FixedBlockSpacingM/220,22,56);for(const g of this.trains){const x=t.abSplitCompare?g.trackZ===V:t.etcsLevel==="L2",w=x?v:m;g.ribbonMesh.scale.set(w,1,1),g.eoaMarker.position.x=g.direction*(15.6+w);const k=p?1:t.adhesionMode==="frost"?.65:x?.42:0;g.ribbonMat.uniforms.uAlertLevel.value=k;const b=t.regenPulseActive&&(g.isBraking||p);g.regenHalo.visible=b,g.regenWaveMesh.visible=b,g.regenWaveMat.uniforms.uOpacity.value=b?.92:0}this.refreshDynamicEntities(t,s,a,i),this.runtime.invalidateShadows()}refreshDynamicEntities(e,o,t,s){const a=e.abSplitCompare?"A/B L3 vs L2":`ETCS ${e.etcsLevel}`,i=s?`${s.kind.toUpperCase()} ACTIVE`:o.adhesionMode.toUpperCase(),l={id:"train-ic501",kind:"train",title:`IC-501 · ${o.trainName}`,subtitle:`${o.cruiseSpeedKmh.toFixed(0)} km/h · SB ${o.serviceBrakingDistanceM.toFixed(0)}m · EBI ${o.emergencyBrakingDistanceM.toFixed(0)}m`,badge:a,trackLabel:"Track 1 · ZUE -> GOT"},r={id:"train-ic503",kind:"train",title:"IC-503 · Following L3 Consist",subtitle:`Spacing ${o.l3MovingBlockSpacingM.toFixed(0)}m (-${o.spacingSavingsPercent.toFixed(1)}% vs L2)`,badge:`+${t.throughputBoostPercent.toFixed(1)}% L3`,trackLabel:"Track 1 · Moving-Block"},c={id:"train-ic502",kind:"train",title:"IC-502 · 25 kV Regen Consist",subtitle:`${t.regenerativeBraking.peakRegenPowerMw.toFixed(1)} MW feed · ${t.regenerativeBraking.catenaryVoltageKv.toFixed(2)} kV bus`,badge:e.abSplitCompare?"ETCS L2 FIXED":"REGEN 25kV",trackLabel:"Track 2 · GOT -> ZUE"},d={id:"viaduct-span-gotthard",kind:"viaduct",title:"Gotthard-Alpine Twin Viaduct",subtitle:`Grade ${e.gradePermille>=0?"+":""}${e.gradePermille.toFixed(1)}‰ · mu=${o.adhesionFactor.toFixed(2)}`,badge:i,trackLabel:"km 76.4 · 6-Arch Span"},f={id:"gotthard-north-portal",kind:"portal",title:"Gotthard North Portal (Erstfeld)",subtitle:`RBC-SBB-GOT-01 · ${t.l3TrainsPerHour.toFixed(1)} tr/h L3`,badge:"NEAT 57 km",trackLabel:"km 78.0 · 472m ASL"},h={id:"substation-25kv",kind:"substation",title:"25 kV AC Alpine Substation",subtitle:`${t.regenerativeBraking.dailyCorridorRecoveryMwh.toFixed(1)} MWh/d · ${t.regenerativeBraking.catenaryVoltageKv.toFixed(2)} kV`,badge:"EN 50163",trackLabel:`Receptivity ${(e.gridReceptivity*100).toFixed(0)}%`};for(const u of[l,r,c,d,f,h])this.entityRegistry.set(u.id,u);this.calloutAnchors.length=0,this.calloutAnchors.push({id:l.id,worldPos:[this.trains[0]?.x??-18,4.8,G],title:l.title,subtitle:l.subtitle,badge:l.badge,widthPx:238,heightPx:54},{id:r.id,worldPos:[this.trains[1]?.x??-74,4.8,G],title:r.title,subtitle:r.subtitle,badge:r.badge,widthPx:238,heightPx:54},{id:c.id,worldPos:[this.trains[2]?.x??14,4.8,V],title:c.title,subtitle:c.subtitle,badge:c.badge,widthPx:238,heightPx:54},{id:d.id,worldPos:[-12,2.8,0],title:d.title,subtitle:d.subtitle,badge:d.badge,widthPx:232,heightPx:54},{id:f.id,worldPos:[$-1,9.8,0],title:f.title,subtitle:f.subtitle,badge:f.badge,widthPx:232,heightPx:54},{id:h.id,worldPos:[-58,4.2,-17.5],title:h.title,subtitle:h.subtitle,badge:h.badge,widthPx:232,heightPx:54})}applyCameraPreset(e,o=!1){if(e==="viaduct")this.controls.enabled=!0,this.cameraTargetPos.set(-28,9,42),this.cameraTargetLook.set(17,5.4,-5);else if(e==="cab"){this.controls.enabled=!1;const t=this.trains[0],s=this.trains[1],a=this.trains[2];t&&((t.x>$-30||t.x<-76)&&(t.x=-36,t.group.position.x=t.x),s&&(s.x=t.x-56,s.group.position.x=s.x),a&&Math.abs(a.x-(t.x+16))<22&&(a.x=Math.min($-8,t.x+56),a.group.position.x=a.x));const i=t?t.x+15.65:-20.35;this.cameraTargetPos.set(i,2.48,G),this.cameraTargetLook.set($+16,2.38,G),this.camera.position.copy(this.cameraTargetPos),this.camera.lookAt(this.cameraTargetLook),this.cameraTransitioning=!1;return}else e==="portal"?(this.controls.enabled=!0,this.cameraTargetPos.set(15,6.8,18),this.cameraTargetLook.set(58,3.6,-.5)):(this.controls.enabled=!0,this.cameraTargetPos.set(-64,48,72),this.cameraTargetLook.set(-4,-1,-6));o?(this.camera.position.copy(this.cameraTargetPos),this.controls.target.copy(this.cameraTargetLook),this.controls.update(),this.cameraTransitioning=!1):this.cameraTransitioning=!0}resetCamera(){this.applyCameraPreset(this.state.cameraPreset,!1)}onFrame=(e,o)=>{if(this.isDisposed)return;const{config:t,braking:s,capacity:a,isPlaying:i,cameraPreset:l,activeIncident:r}=this.state,c=this.reducedMotion?.25:1;this.skyMat.uniforms.uTime.value=o,this.waterMat.uniforms.uTime.value=o,ge(this.fixedBlockGateMat,o,{alertLevel:r?.85:.2});const d=t.cruiseSpeedKmh/300,f=r?.kind==="ebi"?.22:r?.kind==="tsr"?.45:d,h=i?e*13.5*f*c:0,u=t.etcsLevel==="L3"||t.abSplitCompare?pe.clamp(s.l3MovingBlockSpacingM/108,36,62):pe.clamp(s.l2FixedBlockSpacingM/120,56,82),p=this.trains[0],m=this.trains[1],v=this.trains[2];if(p&&(p.x+=h,l==="cab"&&p.x>$-24?p.x=-68:p.x>$+18&&(p.x=-108),p.group.position.x=p.x,ge(p.ribbonMat,o)),m&&p){let x=p.x-u;x<-118&&(x+=144),l==="cab"&&x>p.x-26&&(x=p.x-u),m.x=x,m.group.position.x=m.x,ge(m.ribbonMat,o)}v&&(v.x-=h*.92,v.x<-112&&(v.x=$+14),v.group.position.x=v.x,ge(v.ribbonMat,o),ge(v.regenWaveMat,o),v.regenHalo.rotation.z=o*2.4),l==="cab"&&p?(this.camera.position.set(p.x+15.65,2.48,G),this.camera.lookAt($+16,2.38,G)):this.cameraTransitioning?(nt(this.camera.position,this.cameraTargetPos,6.5,e),nt(this.controls.target,this.cameraTargetLook,6.5,e),this.controls.update(),this.camera.position.distanceTo(this.cameraTargetPos)<.2&&this.controls.target.distanceTo(this.cameraTargetLook)<.2&&(this.cameraTransitioning=!1)):this.controls.update();const g=performance.now();if(g-this.lastCalloutEmitMs>160)if(this.lastCalloutEmitMs=g,this.hoveredId||this.state.selectedEntityId){p&&this.calloutAnchors[0]&&(this.calloutAnchors[0]={...this.calloutAnchors[0],worldPos:[p.x,4.8,G]}),m&&this.calloutAnchors[1]&&(this.calloutAnchors[1]={...this.calloutAnchors[1],worldPos:[m.x,4.8,G]}),v&&this.calloutAnchors[2]&&(this.calloutAnchors[2]={...this.calloutAnchors[2],worldPos:[v.x,4.8,V]});const x=this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.hoveredId,selectedId:this.state.selectedEntityId},this.camera,this.container.clientWidth||1024,this.container.clientHeight||640);this.lastCalloutWasNonEmpty=x.length>0,this.callbacks.onCallouts?.(x)}else this.lastCalloutWasNonEmpty&&(this.lastCalloutWasNonEmpty=!1,this.callbacks.onCallouts?.([]));if(l==="cab"&&g-this.lastCabEmitMs>650){this.lastCabEmitMs=g;const x=r?.kind==="ebi"?Math.max(40,t.cruiseSpeedKmh*.42):r?.kind==="tsr"?Math.min(t.cruiseSpeedKmh,r.speedLimitKmh??120):t.cruiseSpeedKmh*(.96+.03*Math.sin(o*.8)),w=Math.max(350,s.serviceBrakingDistanceM*(.72+.24*Math.cos(o*.45)));this.callbacks.onCabSpeedTick?.(x,w,t.regenPulseActive?a.regenerativeBraking.peakRegenPowerMw*.78:0)}};dispose(){if(this.isDisposed)return;this.isDisposed=!0;const e=this.runtime.renderer.domElement;e.removeEventListener("pointermove",this.handlePointerMove),e.removeEventListener("pointerdown",this.handlePointerDown),e.removeEventListener("pointerup",this.handlePointerUp),e.removeEventListener("wheel",this.handleModifierWheel),this.controls.dispose(),this.runtime.dispose()}}const Re=360,Fe=-128,xt=256,_=104,j=94,ke=72;function se(n){return Fe+Math.max(0,Math.min(Re,n))/Re*xt}function xe(n,e,o,t){const s=(t-90)*Math.PI/180;return{x:n+o*Math.cos(s),y:e+o*Math.sin(s)}}function Te(n,e,o,t,s){const a=xe(n,e,o,s),i=xe(n,e,o,t),l=s-t<=180?"0":"1";return`M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${o} ${o} 0 ${l} 0 ${i.x.toFixed(1)} ${i.y.toFixed(1)}`}const Xo=[0,40,80,120,160,200,240,280,320,360],Ko=B.forwardRef(function({initialSpeedKmh:e,initialDistEoaM:o,initialRegenMw:t,braking:s,capacity:a,activeIncident:i},l){const r=B.useRef(null),c=B.useRef(null),d=B.useRef(null),f=B.useRef(null),h=B.useRef(null),u=B.useRef(s.serviceBrakingDistanceM);u.current=s.serviceBrakingDistanceM;const p=B.useRef(a.regenerativeBraking.catenaryVoltageKv);p.current=a.regenerativeBraking.catenaryVoltageKv,B.useImperativeHandle(l,()=>({updateLiveTelemetry(b,T,P){r.current&&r.current.setAttribute("transform",`rotate(${se(b).toFixed(1)} ${_} ${j})`),c.current&&(c.current.textContent=String(Math.round(b)));const I=Math.max(.05,Math.min(1,T/Math.max(u.current,1e3)));if(f.current&&(f.current.style.height=`${Math.round(I*100)}%`),h.current&&(h.current.textContent=`${Math.round(T)}m`),d.current){const C=P>0?`+${P.toFixed(1)} MW`:"TRACTION";d.current.textContent=`${p.current.toFixed(2)} kV · ${C}`}}}));const m=i?.kind==="tsr"?Math.min(s.cruiseSpeedKmh,i.speedLimitKmh??120):s.cruiseSpeedKmh,v=Math.min(Re,m+10),g=Math.min(Re,m+20),x=se(e),w=i?.kind==="ebi",k=Math.max(.05,Math.min(1,o/Math.max(s.serviceBrakingDistanceM,1e3)));return S.jsxs("div",{className:"cab-dmi-overlay","aria-label":"ETCS Driver Machine Interface","data-testid":"cab-dmi-overlay",children:[S.jsxs("div",{className:"cab-dmi-top",children:[S.jsxs("div",{className:"cab-dmi-eoa",children:[S.jsx("div",{className:"cab-dmi-eoa-label",children:"EOA"}),S.jsx("div",{className:"cab-dmi-eoa-track",children:S.jsx("div",{ref:f,className:`cab-dmi-eoa-fill ${w?"is-alert":""}`,style:{height:`${Math.round(k*100)}%`}})}),S.jsxs("div",{ref:h,className:"cab-dmi-eoa-val tabular",children:[Math.round(o),"m"]})]}),S.jsxs("svg",{className:"cab-dmi-svg",viewBox:"0 0 208 172",width:"160",height:"132",role:"img","aria-label":"ETCS DMI Speedometer",children:[S.jsx("circle",{cx:_,cy:j,r:"84",fill:"#071122",stroke:"#334155",strokeWidth:"2.2"}),S.jsx("path",{d:Te(_,j,ke,Fe,Fe+xt),fill:"none",stroke:"#1e293b",strokeWidth:"8.5",strokeLinecap:"round"}),S.jsx("path",{d:Te(_,j,ke,Fe,se(m)),fill:"none",stroke:"#10b981",strokeWidth:"7.5"}),S.jsx("path",{d:Te(_,j,ke,se(m),se(v)),fill:"none",stroke:"#f59e0b",strokeWidth:"8.5"}),S.jsx("path",{d:Te(_,j,ke,se(v),se(g)),fill:"none",stroke:"#ef4444",strokeWidth:"9.5"}),Xo.map(b=>{const T=se(b),P=xe(_,j,64,T),I=xe(_,j,56,T),C=xe(_,j,45,T);return S.jsxs("g",{children:[S.jsx("line",{x1:P.x,y1:P.y,x2:I.x,y2:I.y,stroke:"#cbd5e1",strokeWidth:"1.6"}),S.jsx("text",{x:C.x,y:C.y+3,textAnchor:"middle",fontSize:"8.5",fontWeight:"700",fill:"#cbd5e1",fontFamily:"monospace",children:b})]},b)}),S.jsxs("g",{ref:r,transform:`rotate(${x.toFixed(1)} ${_} ${j})`,children:[S.jsx("polygon",{points:`${_-3},${j+4} ${_+3},${j+4} ${_+1},${j-62} ${_-1},${j-62}`,fill:w?"#ef4444":"#f8fafc"}),S.jsx("circle",{cx:_,cy:j,r:"14",fill:"#0f172a",stroke:w?"#ef4444":"#38bdf8",strokeWidth:"2.4"})]}),S.jsx("text",{ref:c,x:_,y:j+4,textAnchor:"middle",fontSize:"12",fontWeight:"800",fill:"#ffffff",fontFamily:"monospace",children:Math.round(e)}),S.jsx("text",{x:_,y:j+30,textAnchor:"middle",fontSize:"8",fontWeight:"700",fill:"#94a3b8",fontFamily:"monospace",children:"km/h"})]})]}),S.jsxs("div",{className:"cab-dmi-footer tabular",children:[S.jsxs("span",{className:`cab-dmi-mode ${w?"is-alert":""}`,children:["ETCS ",s.etcsLevel," · ",w?"EBI TRIP":"FS"]}),S.jsxs("span",{ref:d,className:"cab-dmi-power",children:[a.regenerativeBraking.catenaryVoltageKv.toFixed(2)," kV ·"," ",t>0?`+${t.toFixed(1)} MW`:"TRACTION"]})]})]})});function Zo(n,e){return n<8.5?e.scene3d.lightDawn:n<15.25?e.scene3d.lightNoon:n<18.75?e.scene3d.lightDusk:e.scene3d.lightNight}function Jo({config:n,braking:e,capacity:o,cameraPreset:t,isPlaying:s,resetCameraToken:a,zoomRequest:i,clickTool:l,activeIncident:r,selectedEntity:c,onSelectEntity:d,onClearIncident:f,t:h}){const u=B.useRef(null),p=B.useRef(null),m=B.useRef(null),v=B.useRef(null),g=B.useRef(d);g.current=d;const[x,w]=B.useState(!1),[k,b]=B.useState([]);B.useEffect(()=>{const I=u.current;if(I)try{const C=new Yo(I,{config:n,braking:e,capacity:o,cameraPreset:t,isPlaying:s,activeIncident:r,selectedEntityId:c?.id??null},{onSelectEntity:D=>g.current(D),onCallouts:D=>b(D),onTelemetry:(D,E)=>{if(m.current){const A=Math.min(60,Math.max(1,Math.round(D.fpsRolling))),L=D.renderTier==="high-gpu"?"GPU":"SW";m.current.textContent=`${A} FPS · ${E.toFixed(1)}ms · ${L}`}},onCabSpeedTick:(D,E,A)=>{v.current?.updateLiveTelemetry(D,E,A)}});return p.current=C,w(!1),()=>{C.dispose(),p.current=null}}catch{w(!0);return}},[]),B.useEffect(()=>{p.current?.syncState({config:n,braking:e,capacity:o,cameraPreset:t,isPlaying:s,activeIncident:r,selectedEntityId:c?.id??null})},[n,e,o,t,s,r,c]),B.useEffect(()=>{p.current?.applyCameraPreset(t,!1)},[t]),B.useEffect(()=>{a>0&&p.current?.resetCamera()},[a]),B.useEffect(()=>{i&&i.token>0&&p.current?.zoomBy(i.factor)},[i]);const T=Zo(n.timeOfDayHours,h),P=n.abSplitCompare?h.scene3d.modeAbSplit:n.etcsLevel==="L3"?h.scene3d.modeL3:h.scene3d.modeL2;return S.jsxs("div",{className:"stage-theater-wrap","data-testid":"alpine-3d-stage",children:[S.jsx("div",{ref:u,className:"stage-canvas-host",role:"img","aria-label":h.scene3d.heading}),x&&S.jsx("div",{className:"stage-fallback-notice",children:S.jsx("strong",{children:h.scene3d.fallbackNotice})}),S.jsxs("div",{className:"stage-hud-tl","data-testid":"hud-status-pill",children:[S.jsxs("span",{className:"hud-pill-primary",children:[S.jsx("span",{className:`hud-dot ${r?"dot-alert":"dot-ok"}`}),S.jsx("strong",{children:e.trainName})]}),S.jsx("span",{className:"hud-sep",children:"|"}),S.jsx("span",{className:"hud-tag",children:P}),S.jsx("span",{className:"hud-sep hud-hide-narrow",children:"|"}),S.jsx("span",{className:"hud-tag hud-hide-narrow","data-testid":"hud-lighting-label",children:T}),S.jsx("span",{className:"hud-sep hud-hide-mobile",children:"|"}),S.jsx("span",{ref:m,className:"hud-tag hud-hide-mobile tabular",children:"60 FPS · 1.8ms · SW"})]}),S.jsxs("div",{className:"stage-hud-tr tabular",children:[S.jsxs("span",{className:"hud-metric",children:[S.jsx("span",{className:"hud-metric-k",children:h.scene3d.hudSpacing}),S.jsxs("strong",{children:[(n.etcsLevel==="L3"?e.l3MovingBlockSpacingM:e.l2FixedBlockSpacingM).toFixed(0),"m"]})]}),S.jsx("span",{className:"hud-sep",children:"|"}),S.jsxs("span",{className:"hud-metric",children:[S.jsx("span",{className:"hud-metric-k",children:"25 kV"}),S.jsxs("strong",{className:"hud-cyan",children:[o.regenerativeBraking.catenaryVoltageKv.toFixed(2)," kV"]})]}),S.jsx("span",{className:"hud-sep hud-hide-narrow",children:"|"}),S.jsxs("span",{className:"hud-metric hud-hide-narrow",children:[S.jsx("span",{className:"hud-metric-k",children:"mu"}),S.jsx("strong",{children:e.adhesionFactor.toFixed(2)})]})]}),S.jsx("div",{className:`stage-hud-bl ${t==="cab"?"is-cab-pov":""}`,children:r?S.jsxs("div",{className:"incident-alert-chip","data-testid":"active-incident-banner",children:[S.jsx("span",{className:"incident-badge",children:r.kind.toUpperCase()}),S.jsxs("span",{children:[r.targetLabel," (km ",r.kmPosition.toFixed(1),")",r.speedLimitKmh?` · TSR ${r.speedLimitKmh} km/h`:""]}),S.jsx("button",{type:"button",className:"incident-clear-btn",onClick:f,children:h.scene3d.clearIncident})]}):S.jsxs("div",{className:"tool-hint-chip",children:[S.jsx("span",{className:"tool-hint-dot"}),S.jsx("span",{children:h.scene3d.clickHintPrefix}),S.jsx("strong",{children:h.tools[l]})]})}),t==="cab"&&S.jsx(Ko,{ref:v,initialSpeedKmh:n.cruiseSpeedKmh,initialDistEoaM:e.serviceBrakingDistanceM,initialRegenMw:n.regenPulseActive?o.regenerativeBraking.peakRegenPowerMw*.78:0,braking:e,capacity:o,activeIncident:r}),k.length>0&&S.jsx("div",{className:"callout-overlay-layer","aria-hidden":"true",children:k.map(I=>S.jsxs("div",{className:`callout-pin-card ${I.role==="selected"?"is-selected":""}`,style:{transform:`translate3d(${Math.round(I.cardX)}px, ${Math.round(I.cardY)}px, 0)`,width:`${I.widthPx}px`},children:[S.jsxs("div",{className:"callout-pin-head",children:[S.jsx("span",{className:"callout-pin-title",children:I.title}),I.badge&&S.jsx("span",{className:"callout-pin-badge",children:I.badge})]}),I.subtitle&&S.jsx("div",{className:"callout-pin-sub tabular",children:I.subtitle})]},I.id))})]})}export{Jo as default};
