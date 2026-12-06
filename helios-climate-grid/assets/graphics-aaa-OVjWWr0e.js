var No=Object.defineProperty;var Bo=(s,e,t)=>e in s?No(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var l=(s,e,t)=>Bo(s,typeof e!="symbol"?e+"":e,t);import{r as xe,j as T}from"./vendor-react-DxdQDRP7.js";import{P as Oo,F as vo,S as yo,a as ne,b as Ie,C as K,B as bt,M as f,c as Ft,d as Ce,D as De,T as yt,e as Mo,R as bo,U as xo,f as Vt,L as So,g as Co,h as lt,N as Ht,V as O,A as nt,i as xt,j as ht,W as _o,k as Vo,l as Uo,m as Yo,n as Ro,o as jo,p as Po,q as Xo,r as $o,s as Go,Q as To,t as Jt,u as z,E as Zo,v as Ko,w as qo,O as Jo,x as Qo,I as qe,y as es,z as Ao,G as oe,H as Do,J as k,K as Yt,X as $,Y as vt,Z as Ct,_ as B,$ as jt,a0 as Xt,a1 as ts,a2 as ko,a3 as It,a4 as os,a5 as Qt,a6 as ss,a7 as Mt,a8 as Et,a9 as eo,aa as is,ab as as,ac as ns,ad as Ze}from"./vendor-three-C6F4UUC6.js";const Wt={dawnToNoon:8.5,noonToGolden:15.25,goldenToNight:18.75},rs={dawn:6,noon:12.5,golden:17.25,night:20.5},ls={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function S(s){const e=s.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function Ue(s){const e=Math.round(Oe(s.r)*255),t=Math.round(Oe(s.g)*255),o=Math.round(Oe(s.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function Oe(s){return s<0?0:s>1?1:s}function Ho(s){const e=Oe(s);return e*e*(3-2*e)}function it(s,e,t){return s+(e-s)*t}function $e(s,e,t){return{r:s.r+(e.r-s.r)*t,g:s.g+(e.g-s.g)*t,b:s.b+(e.b-s.b)*t}}function ye(s,e,t){return e===s?t<s?0:1:Ho((t-s)/(e-s))}const Je=[{hour:4.5,zenith:S("#070d1c"),midSky:S("#0f1a33"),horizon:S("#1c2a48"),sun:S("#6c84b8"),ambientSky:S("#1a2a4c"),ambientGround:S("#111622"),cloudTint:S("#243352"),waterDeep:S("#06101f"),waterShallow:S("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:S("#223868"),midSky:S("#676898"),horizon:S("#f0a173"),sun:S("#ffbe88"),ambientSky:S("#95a3cb"),ambientGround:S("#473b36"),cloudTint:S("#f6c3a4"),waterDeep:S("#11263d"),waterShallow:S("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:S("#1f5aa8"),midSky:S("#5d96d6"),horizon:S("#c8dff2"),sun:S("#fff0d6"),ambientSky:S("#a6c9ee"),ambientGround:S("#59564e"),cloudTint:S("#f6f8fc"),waterDeep:S("#0e3252"),waterShallow:S("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:S("#1450a3"),midSky:S("#4c8fd8"),horizon:S("#c9e4f7"),sun:S("#fff9ee"),ambientSky:S("#b8d7f5"),ambientGround:S("#68645a"),cloudTint:S("#ffffff"),waterDeep:S("#0c385a"),waterShallow:S("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.25,zenith:S("#1d5299"),midSky:S("#6491c4"),horizon:S("#e7cfb4"),sun:S("#ffe2b5"),ambientSky:S("#b6c8de"),ambientGround:S("#63584b"),cloudTint:S("#fff0dc"),waterDeep:S("#0e314d"),waterShallow:S("#245a73"),sunIntensity:3.15,hemiIntensity:.96,envIntensity:1.04,exposure:1.08,fogDensity:46e-5},{hour:17.25,zenith:S("#23345e"),midSky:S("#7d566d"),horizon:S("#f39c55"),sun:S("#ffb464"),ambientSky:S("#c49888"),ambientGround:S("#503d32"),cloudTint:S("#ffc184"),waterDeep:S("#10243b"),waterShallow:S("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:S("#0d1936"),midSky:S("#21315c"),horizon:S("#6f4f5c"),sun:S("#d87b56"),ambientSky:S("#465a8a"),ambientGround:S("#222129"),cloudTint:S("#7d5e72"),waterDeep:S("#091529"),waterShallow:S("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:S("#050a18"),midSky:S("#0c1730"),horizon:S("#202f4d"),sun:S("#7b96cc"),ambientSky:S("#263a66"),ambientGround:S("#141720"),cloudTint:S("#223254"),waterDeep:S("#040c1a"),waterShallow:S("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:S("#050916"),midSky:S("#0a142a"),horizon:S("#192742"),sun:S("#6d88bf"),ambientSky:S("#1f3159"),ambientGround:S("#10131c"),cloudTint:S("#1d2c4a"),waterDeep:S("#040b17"),waterShallow:S("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function cs(s){return s<Wt.dawnToNoon?s<4.75?"night":"dawn":s<Wt.noonToGolden?"noon":s<Wt.goldenToNight?"golden":"night"}function to(s,e="vernal",t=10.77){const o=(s%24+24)%24;let i=Je[0],a=Je[Je.length-1];for(let be=0;be<Je.length-1;be++){const He=Je[be],E=Je[be+1];if(o>=He.hour&&o<=E.hour){i=He,a=E;break}}const n=Math.max(a.hour-i.hour,1e-4),r=o<Je[0].hour?0:Ho((o-i.hour)/n),c=ls[e]*Math.PI/180,h=t*Math.PI/180,u=(o-12.15)*15*Math.PI/180,d=Math.sin(h)*Math.sin(c)+Math.cos(h)*Math.cos(c)*Math.cos(u),g=Math.max(-1,Math.min(1,d)),m=Math.asin(g),p=m*180/Math.PI,w=Math.max(Math.cos(m),1e-4),v=Math.max(-1,Math.min(1,(Math.sin(c)-Math.sin(h)*g)/(Math.cos(h)*w)));let y=Math.acos(v)*180/Math.PI;u>0&&(y=360-y);const b=y*Math.PI/180,M=Math.max(m,-12*Math.PI/180),C=Math.cos(M)*Math.sin(b),G=Math.sin(M),A=-Math.cos(M)*Math.cos(b),P=Math.hypot(C,G,A)||1,j=[C/P,G/P,A/P],N=b+Math.PI*.78,x=34*Math.PI/180,D=Math.cos(x)*Math.sin(N),F=Math.sin(x),Y=-Math.cos(x)*Math.cos(N),_=Math.hypot(D,F,Y)||1,J=[D/_,F/_,Y/_],q=Oe((p+4)/72),Z=ye(5.2,6.1,o)*(1-ye(6.8,8.2,o)),Q=ye(15.6,17.2,o)*(1-ye(17.7,18.8,o)),V=Oe(Math.max(Z,Q)),te=ye(4.7,5.4,o)*(1-ye(5.7,6.4,o)),se=ye(17.9,18.65,o)*(1-ye(19.1,20.1,o)),U=Oe(Math.max(te,se)),W=Oe(Math.max(1-ye(5.1,6.2,o),ye(18,19.6,o))),L=Oe(Math.max(1-ye(5.8,7.2,o),.18+.82*ye(16.2,18.9,o))),X=Oe(Math.max(1-ye(4.8,5.7,o),ye(18.6,20.2,o))),R=Oe(Math.max(1-ye(5,6.1,o),ye(17.6,19.5,o))),H=$e(i.zenith,a.zenith,r),I=$e(i.midSky,a.midSky,r),de=$e(i.horizon,a.horizon,r),ue=$e(i.sun,a.sun,r),ge=$e(i.ambientSky,a.ambientSky,r),we=$e(i.ambientGround,a.ambientGround,r),ve=$e(i.cloudTint,a.cloudTint,r),Re=$e(i.waterDeep,a.waterDeep,r),_e=$e(i.waterShallow,a.waterShallow,r),Pe=e==="summer"?.03:e==="winter"?-.03:0,Le=it(i.envIntensity,a.envIntensity,r)+Pe,Fe=Math.max(.65,Math.min(1.15,Le)),Ve=it(i.sunIntensity,a.sunIntensity,r),ke=it(.05,.72,W),Ee=it(i.hemiIntensity,a.hemiIntensity,r),We=it(i.exposure,a.exposure,r),ze=it(i.fogDensity,a.fogDensity,r),Ge=.55+.65*V+.35*W;return{hours:o,season:e,activeKeyframe:cs(o),sunElevationDeg:p,sunAzimuthDeg:y,sunDirection:j,moonDirection:J,sunAltitudeFactor:q,goldenFactor:V,blueHourFactor:U,nightFactor:W,interiorWarmthFactor:L,starVisibility:X,cityGlowIntensity:R,sunIntensity:Ve,moonIntensity:ke,hemiIntensity:Ee,envIntensity:Fe,exposure:We,fogDensity:ze,specularGlitterStrength:Ge,zenithColorHex:Ue(H),midSkyColorHex:Ue(I),horizonColorHex:Ue(de),fogColorHex:Ue(de),sunColorHex:Ue(ue),moonColorHex:"#9bb8eb",ambientSkyHex:Ue(ge),ambientGroundHex:Ue(we),cloudTintHex:Ue(ve),cityGlowColorHex:"#ff9d52",waterDeepHex:Ue(Re),waterShallowHex:Ue(_e)}}function hs(s,e,t,o,i,a=.035){const n=new yo,r=[],c=new ne(48,16,10),h=new Ie({side:bt,depthWrite:!1,uniforms:{uZenith:{value:new K(e)},uHorizon:{value:new K(t)},uGround:{value:new K(o)}},vertexShader:`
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
    `}),u=new f(c,h);n.add(u),r.push(c,h);const d=new Ft(1,1);r.push(d);for(const m of i){const p=new K(m.colorHex).multiplyScalar(m.intensity),w=new Ce({color:p,side:De,toneMapped:!1}),v=new f(d,w);v.position.set(m.position[0],m.position[1],m.position[2]),v.scale.set(m.size[0],m.size[1],1),v.lookAt(m.lookAt[0],m.lookAt[1],m.lookAt[2]),n.add(v),r.push(w)}const g=s.fromScene(n,a);for(const m of r)m.dispose();return g}class ds{constructor(e,t="vernal"){l(this,"renderer");l(this,"season");l(this,"targets",{});l(this,"lastKeyframe",null);l(this,"lastShadowHours",null);l(this,"lastShadowSeason",null);l(this,"isDisposed",!1);this.renderer=e,this.season=t}ensureKeyframe(e){const t=this.targets[e];if(t)return t;const o=new Oo(this.renderer);o.compileEquirectangularShader();const i=this.bakeKeyframe(o,e,this.season);return o.dispose(),this.targets[e]=i,i}bakeKeyframe(e,t,o){const i=to(rs[t],o),[a,n,r]=i.sunDirection,c=[a*24,Math.max(n*24,3.2),r*24],h=[];if(t==="night"){const[u,d,g]=i.moonDirection;h.push({position:[u*24,d*24,g*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?h.push({position:c,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[c[0]*.9,3,c[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-c[0],11,-c[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?h.push({position:c,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[c[0]*.85,3.2,c[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-c[0],12,-c[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):h.push({position:c,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return hs(e,i.zenithColorHex,i.horizonColorHex,i.ambientGroundHex,h,.032)}getKeyframeTexture(e){return this.ensureKeyframe(e).texture}applyToScene(e,t,o,i="vernal",a){const n=to(o,i);if(!this.isDisposed&&this.lastKeyframe!==n.activeKeyframe&&(e.environment=this.ensureKeyframe(n.activeKeyframe).texture,this.lastKeyframe=n.activeKeyframe),e.environmentIntensity=n.envIntensity,t.toneMappingExposure=n.exposure,a){const r=a.sunDistance??180;if(a.sunLight){const[c,h,u]=n.sunDirection;a.sunLight.position.set(c*r,Math.max(h*r,12),u*r),a.sunLight.color.set(n.sunColorHex),a.sunLight.intensity=n.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==i)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=i)}if(a.moonLight){const[c,h,u]=n.moonDirection;a.moonLight.position.set(c*r,h*r,u*r),a.moonLight.color.set(n.moonColorHex),a.moonLight.intensity=n.moonIntensity}a.hemiLight&&(a.hemiLight.color.set(n.ambientSkyHex),a.hemiLight.groundColor.set(n.ambientGroundHex),a.hemiLight.intensity=n.hemiIntensity),a.fog&&(a.fog.color.set(n.fogColorHex),a.fog instanceof vo&&(a.fog.density=n.fogDensity))}return n}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets.dawn?.dispose(),this.targets.noon?.dispose(),this.targets.golden?.dispose(),this.targets.night?.dispose())}}class us{constructor(){l(this,"resources",new Set);l(this,"trackedTextures",0)}track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof yt&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function et(s,e,t,o){const i=(s%t+t)%t,a=(e%t+t)%t;let n=i*374761393+a*668265263+o*1442695041|0;return n=(n^n>>>13)*1274126177|0,n=n^n>>>16,(n>>>0)/4294967295}function oo(s){return s*s*s*(s*(s*6-15)+10)}function Io(s,e,t,o){const i=Math.max(1,Math.round(t)),a=s*i,n=e*i,r=Math.floor(a),c=Math.floor(n),h=oo(a-r),u=oo(n-c),d=et(r,c,i,o),g=et(r+1,c,i,o),m=et(r,c+1,i,o),p=et(r+1,c+1,i,o),w=d+(g-d)*h,v=m+(p-m)*h;return w+(v-w)*u}function rt(s,e,t,o,i,a=.5){let n=0,r=.5,c=0,h=t;for(let u=0;u<o;u++)n+=r*Io(s,e,h,i+u*97),c+=r,h*=2,r*=a;return c>0?n/c:0}function ee(s){const e=Math.round(s*255);return e<0?0:e>255?255:e}function tt(s){return s<0?0:s>1?1:s}function zt(s,e,t){return s+(e-s)*t}function je(s){return new Uint8Array(new ArrayBuffer(s*s*4))}function ms(s,e,t){const o=je(e),i=e-1,a=(e&i)===0,n=(r,c)=>{const h=a?r&i:(r%e+e)%e,u=a?c&i:(c%e+e)%e;return s[u*e+h]};for(let r=0;r<e;r++)for(let c=0;c<e;c++){const h=n(c-1,r-1),u=n(c,r-1),d=n(c+1,r-1),g=n(c-1,r),m=n(c+1,r),p=n(c-1,r+1),w=n(c,r+1),v=n(c+1,r+1),y=(d+2*m+v-(h+2*g+p))*t,b=(p+2*w+v-(h+2*u+d))*t,M=-y,C=-b,G=1,A=1/Math.hypot(M,C,G),P=(r*e+c)*4;o[P]=ee(M*A*.5+.5),o[P+1]=ee(C*A*.5+.5),o[P+2]=ee(G*A*.5+.5),o[P+3]=255}return o}function dt(s,e,t,o,i){const a=new Mo(s,e,e,bo,xo);return a.colorSpace=t,a.wrapS=Vt,a.wrapT=Vt,a.repeat.set(o,i),a.magFilter=So,a.minFilter=Co,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function $t(s,e,t,o,i,a,n,r,c=!1){const h=a.repeatX??1,u=a.repeatY??1,d=a.normalStrength??2.4,g=ms(o,e,d),m=dt(t,e,lt,h,u),p=dt(g,e,Ht,h,u),w=dt(i,e,Ht,h,u),v=n?dt(n,e,Ht,h,u):void 0,y=r?dt(r,e,lt,h,u):void 0,b=[m,p,w];v&&b.push(v),y&&b.push(y),a.registry&&a.registry.trackMany(b);const M={id:s,size:e,map:m,normalMap:p,roughnessMap:w,metalnessMap:v,emissiveMap:y,heightData:c?o:void 0,setRepeat(C,G){for(const A of b)A.repeat.set(C,G);return M},dispose(){for(const C of b)C.dispose()}};return M}function fs(s={}){const e=s.size??512,t=s.seed??202,o=je(e),i=je(e),a=new Float32Array(e*e),n=8;for(let r=0;r<e;r++){const c=r/e,h=Math.floor(c*n),u=c*n%1,d=et(h,3,64,t)*.08-.04,g=u<.025||u>.975?1:0;for(let m=0;m<e;m++){const p=m/e,w=rt(p,c,12,5,t+11,.55),v=rt(p,c,3,3,t+47,.5),y=rt(p*.5,c*4,8,3,t+89+h*7,.5),b=(p*2+.25)%1-.5,M=(c*4+.5)%1-.5,C=Math.hypot(b,M*.5),G=C<.032?1-C/.032:0,A=.52+d+(v-.5)*.14+(w-.5)*.12,P=tt(A-g*.14-G*.22),j=tt(.55+(w-.5)*.24+(y-.5)*.1-g*.35-G*.55),N=tt(.68+(1-w)*.2+g*.12),x=(r*e+m)*4;o[x]=ee(P*.99),o[x+1]=ee(P*.98),o[x+2]=ee(P*.95),o[x+3]=255;const D=ee(N);i[x]=D,i[x+1]=D,i[x+2]=D,i[x+3]=255,a[r*e+m]=j}}return $t("architectural-concrete",e,o,a,i,{normalStrength:2.6,...s})}function so(s={}){const e=s.size??512,t=s.seed??303,o=s.preset??"fluted-bronze",i=s.flutedRibs??(o==="fluted-bronze"?24:0),n={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],r=je(e),c=je(e),h=je(e),u=new Float32Array(e*e);for(let d=0;d<e;d++){const g=d/e;for(let m=0;m<e;m++){const p=m/e,w=rt(p*12,g*.35,8,4,t,.52),v=Io(p*48,g*1.5,4,t+41),y=i>0?.5+.5*Math.cos(p*i*Math.PI*2):.5,b=rt(p,g,4,3,t+83,.5),M=.86+w*.18+(y-.5)*.14-(1-b)*.06,C=(d*e+m)*4;r[C]=ee(n.base[0]*M),r[C+1]=ee(n.base[1]*M),r[C+2]=ee(n.base[2]*M),r[C+3]=255;const G=tt(n.roughBase+(w-.5)*.14+(v-.5)*.08+(1-y)*.08),A=ee(G);c[C]=A,c[C+1]=A,c[C+2]=A,c[C+3]=255;const P=ee(tt(n.metal-(1-b)*.08));h[C]=P,h[C+1]=P,h[C+2]=P,h[C+3]=255,u[d*e+m]=tt(.45+y*.42+(w-.5)*.14)}}return $t(`brushed-metal-${o}`,e,r,u,c,{normalStrength:i>0?3.2:1.6,...s},h)}function ps(s={}){const e=s.size??512,t=s.seed??404,o=s.cols??4,i=s.rows??4,a=s.includeEmissive??!0,n=je(e),r=je(e),c=je(e),h=a?je(e):void 0,u=new Float32Array(e*e);for(let d=0;d<e;d++){const g=d/e,m=Math.floor(g*i),p=g*i%1;for(let w=0;w<e;w++){const v=w/e,y=Math.floor(v*o),b=v*o%1,M=b<.055||b>.945,C=p<.045||p>.955,G=p<.2,A=M||C,P=rt(v,g,6,3,t+19,.45),N=et(y,m,Math.max(o,i),t+61)>.36?1:0,x=(d*e+w)*4;if(A){n[x]=ee(.16),n[x+1]=ee(.14),n[x+2]=ee(.12),n[x+3]=255;const D=ee(.32);r[x]=D,r[x+1]=D,r[x+2]=D,r[x+3]=255;const F=ee(.88);c[x]=F,c[x+1]=F,c[x+2]=F,c[x+3]=255,u[d*e+w]=.88}else if(G){n[x]=ee(.18+P*.05),n[x+1]=ee(.22+P*.05),n[x+2]=ee(.26+P*.05),n[x+3]=255;const D=ee(.24);r[x]=D,r[x+1]=D,r[x+2]=D,r[x+3]=255;const F=ee(.45);c[x]=F,c[x+1]=F,c[x+2]=F,c[x+3]=255,u[d*e+w]=.56}else{n[x]=ee(.11+P*.04),n[x+1]=ee(.18+P*.05),n[x+2]=ee(.24+P*.06),n[x+3]=255;const D=ee(.06+P*.04);r[x]=D,r[x+1]=D,r[x+2]=D,r[x+3]=255;const F=ee(.15);if(c[x]=F,c[x+1]=F,c[x+2]=F,c[x+3]=255,u[d*e+w]=.25+P*.04,h&&N){const Y=tt(.4+.6*((p-.2)/.75)),_=et(y+7,m+3,32,t+97);h[x]=ee(zt(.95,1,_)*Y*.85),h[x+1]=ee(zt(.68,.86,_)*Y*.85),h[x+2]=ee(zt(.38,.65,_)*Y*.85),h[x+3]=255}}h&&(A||G||!N)&&(h[x]=0,h[x+1]=0,h[x+2]=0,h[x+3]=255)}}return $t("curtain-wall-mullion",e,n,u,r,{normalStrength:3.4,...s},c,h)}const gs=`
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
`,ws=`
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

  // 4-octave Gerstner wave height + FBM micro-ripple field
  float evaluateWaveHeight(vec2 xz, float t) {
    vec2 p = xz * uWaveScale;
    float h = 0.0;
    h += sin(dot(p, vec2(0.84, 0.54)) * 1.4 + t * 1.45) * 0.28;
    h += sin(dot(p, vec2(-0.52, 0.85)) * 2.3 - t * 1.85) * 0.19;
    h += sin(dot(p, vec2(0.28, -0.96)) * 4.1 + t * 2.45) * 0.11;
    h += sin(dot(p, vec2(-0.91, -0.41)) * 6.8 - t * 3.10) * 0.06;
    h += (fbm3(p * 2.6 + vec2(t * 0.35, -t * 0.28)) - 0.5) * 0.18;
    return h;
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

    // Finite-difference wave normal with distance anti-aliasing
    float eps = 0.18 + vDistToCam * 0.0018;
    float hC = evaluateWaveHeight(vWorldPos.xz, t);
    float hX = evaluateWaveHeight(vWorldPos.xz + vec2(eps, 0.0), t);
    float hZ = evaluateWaveHeight(vWorldPos.xz + vec2(0.0, eps), t);
    vec2 waveGrad = vec2(hX - hC, hZ - hC) / eps;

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

    // Shoreline quay & wake cellular lacy foam
    float foamNoise = fbm3(vWorldPos.xz * 0.45 + vec2(t * 0.25, -t * 0.18));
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
`;function vs(s={}){const e=[],t=[],o=s.reflectors??[];for(let n=0;n<12;n++){const r=o[n];r?(e.push(new ht(r.x,r.z,r.width,r.heightWeight)),t.push(new K(r.colorHex))):(e.push(new ht(0,0,1,0)),t.push(new K(0)))}const i=[new ht(0,0,0,0),new ht(0,0,0,0),new ht(0,0,0,0)],a=new Ie({vertexShader:gs,fragmentShader:ws,uniforms:{uTime:{value:0},uWaveScale:{value:s.waveScale??.22},uWaveSpeed:{value:s.waveSpeed??1},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new K("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uMoonColor:{value:new K("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new K("#f39c55")},uZenithColor:{value:new K("#23345e")},uWaterDeepColor:{value:new K("#10243b")},uWaterShallowColor:{value:new K("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:s.shorelineZ??0},uShorelineWidth:{value:s.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:i}}});return a.userData.tvtCustomShader="WaterFresnelGLSL",a}function ys(s,e,t,o){const i=s.uniforms;if(i.uTime.value=t,i.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),i.uSunColor.value.set(e.sunColorHex),i.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),i.uMoonColor.value.set(e.moonColorHex),i.uNightFactor.value=e.nightFactor,i.uHorizonColor.value.set(e.horizonColorHex),i.uZenithColor.value.set(e.zenithColorHex),i.uWaterDeepColor.value.set(e.waterDeepHex),i.uWaterShallowColor.value.set(e.waterShallowHex),i.uSpecularGlitter.value=e.specularGlitterStrength,i.uFogDensity.value=e.fogDensity,o){const a=i.uBoatPos.value;for(let n=0;n<3;n++){const r=o[n];r?a[n].set(r[0],r[1],r[2],r[3]):a[n].set(0,0,0,0)}}}const Ms=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,bs=`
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

  float fbm4(vec2 p) {
    float sum = 0.0;
    float amp = 0.55;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = rot * p * 2.04;
      amp *= 0.48;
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

    // 2-layer animated FBM clouds with solar silver-lining
    if (dir.y > 0.015 && uCloudCoverage > 0.01) {
      vec2 cloudUv = dir.xz / (dir.y + 0.16);
      float layer1 = fbm4(cloudUv * 0.95 + vec2(uTime * 0.008, uTime * 0.004));
      float layer2 = fbm4(cloudUv * 2.15 - vec2(uTime * 0.013, -uTime * 0.006));
      float density = smoothstep(0.54 - uCloudCoverage * 0.18, 0.84, layer1 * 0.68 + layer2 * 0.32);
      float horizonFade = smoothstep(0.015, 0.22, dir.y);
      float silverLining = pow(mu, 7.0) * 0.65 * sunVis;
      vec3 cloudColor = uCloudTint * (0.82 + layer2 * 0.22) + uSunColor * silverLining;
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

    // Exact horizon color lock below horizon plane so water reflection seam = 0
    if (dir.y < 0.0) {
      sky = mix(uHorizonColor, uHorizonColor * 0.72, clamp(-dir.y * 4.0, 0.0, 1.0));
    }

    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function xs(s=.62){const e=new Ie({side:bt,depthWrite:!1,vertexShader:Ms,fragmentShader:bs,uniforms:{uTime:{value:0},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new K("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uZenithColor:{value:new K("#23345e")},uMidSkyColor:{value:new K("#7d566d")},uHorizonColor:{value:new K("#f39c55")},uCloudTint:{value:new K("#ffc184")},uCityGlowColor:{value:new K("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:s}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function Ss(s,e,t){const o=s.uniforms;o.uTime.value=t,o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),o.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),o.uZenithColor.value.set(e.zenithColorHex),o.uMidSkyColor.value.set(e.midSkyColorHex),o.uHorizonColor.value.set(e.horizonColorHex),o.uCloudTint.value.set(e.cloudTintHex),o.uCityGlowColor.value.set(e.cityGlowColorHex),o.uCityGlowIntensity.value=e.cityGlowIntensity,o.uStarVisibility.value=e.starVisibility,o.uGoldenFactor.value=e.goldenFactor}const Cs={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},Rs=`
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
`,Ps=`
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
`;function io(s={}){const e=s.mode??"fresnel-barrier",t=s.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),o=new Ie({transparent:!0,depthWrite:e==="von-mises-fea",side:De,blending:t?nt:xt,vertexShader:Rs,fragmentShader:Ps,uniforms:{uTime:{value:0},uFieldMode:{value:Cs[e]},uPrimaryColor:{value:new K(s.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new K(s.accentColorHex??"#f59e0b")},uOpacity:{value:s.opacity??.85},uStressScale:{value:s.stressScale??1},uPulseOrigin:{value:new O(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,o}function Nt(s,e,t){const o=s.uniforms;o.uTime.value=e}const ao=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i,no=/intel|iris|uhd|hd\s*graphics|adreno|mali|apple\s+gpu|radeon\(tm\)\s+graphics|vega\s*[0-9]/i;function Gs(s){let e="unknown",t="unknown";if(s)try{const a=s.getExtension("WEBGL_debug_renderer_info");if(a){const n=s.getParameter(a.UNMASKED_RENDERER_WEBGL),r=s.getParameter(a.UNMASKED_VENDOR_WEBGL);typeof n=="string"&&(e=n),typeof r=="string"&&(t=r)}else{const n=s.getParameter(s.RENDERER),r=s.getParameter(s.VENDOR);typeof n=="string"&&(e=n),typeof r=="string"&&(t=r)}}catch{}if(!s||ao.test(e)||ao.test(t))return{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:1,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:100,shadowAutoUpdate:!1};const i=no.test(e)||no.test(t);return{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:i?1.25:1.5,shadowMapSize:1024,enableBloom:!1,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function Ts(){return{vec3A:new O,vec3B:new O,vec3C:new O,vec3D:new O,vec2A:new z,vec2B:new z,mat4A:new Jt,mat4B:new Jt,quatA:new To,colorA:new K,colorB:new K,raycaster:new Go,box3A:new $o,frustumA:new Xo}}function ro(s,e=.05){return!Number.isFinite(s)||s<=0?0:Math.min(s,e)}function As(s,e){return 1-Math.exp(-Math.max(0,s)*Math.max(0,e))}function lo(s,e,t,o){const i=As(t,o);return s.x+=(e.x-s.x)*i,s.y+=(e.y-s.y)*i,s.z+=(e.z-s.z)*i,s}function Ds(s,e,t,o={}){const i=o.resolutionScale??.5,a=s.getSize(new z),n=new Zo(s),r=new Ko(e,t),c=new qo(new z(Math.max(1,Math.floor(a.x*i)),Math.max(1,Math.floor(a.y*i))),o.strength??.28,o.radius??.45,o.threshold??1.05),h=new Jo;return n.addPass(r),n.addPass(c),n.addPass(h),{render(u){n.render(u)},setSize(u,d){n.setSize(u,d),c.resolution.set(Math.max(1,Math.floor(u*i)),Math.max(1,Math.floor(d*i)))},dispose(){c.dispose(),h.dispose(),n.dispose()}}}const Lo=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function ks(s){const e=s.getIndex();if(e)return Math.floor(e.count/3);const t=s.getAttribute("position");return t?Math.floor(t.count/3):0}const Rt=new Go,Pt=new O,co=new O,Ye=new O,Bt=new O,at=new O;function Hs(s,e,t,o=3){s.updateMatrixWorld(),e.updateMatrixWorld(),Pt.setFromMatrixPosition(e.matrixWorld),Ye.copy(t).sub(Pt);const i=Ye.length();if(i<.05)return{ratio:1,clear:!0};Ye.divideScalar(i),at.set(0,1,0),Math.abs(Ye.dot(at))>.94&&at.set(1,0,0),Bt.crossVectors(Ye,at).normalize(),at.crossVectors(Bt,Ye).normalize();const a=.35*Math.max(.25,o),n=[[0,0],[a,0],[-a,0],[0,a],[0,-a]],r=[];if(s.traverseVisible(u=>{if(!(u instanceof f))return;const d=Array.isArray(u.material)?u.material[0]:u.material;!d||!d.visible||d.colorWrite!==!1&&(d.transparent&&(typeof d.opacity!="number"||d.opacity<.5)||d.blending!==nt&&d.side!==bt&&r.push(u))}),r.length===0)return{ratio:1,clear:!0};let c=0;for(let u=0;u<n.length;u++){const[d,g]=n[u];co.copy(t).addScaledVector(Bt,d).addScaledVector(at,g),Ye.copy(co).sub(Pt);const m=Ye.length();if(m<.05){c+=1;continue}Ye.divideScalar(m),Rt.set(Pt,Ye),Rt.near=.1,Rt.far=Math.max(.2,m-o*1.15),Rt.intersectObjects(r,!1).some(v=>!!v.object.userData?.isEnclosureWall)||(c+=1)}return{ratio:c/5,clear:c>=4}}function Is(s,e,t){const o=new Set,i=new Set;let a=0,n=!1;s.environment instanceof yt&&i.add(s.environment.uuid),s.traverse(u=>{if(u.visible&&(u instanceof Qo&&u.castShadow&&(n=!0),u instanceof f)){(u.castShadow||u.receiveShadow)&&(n=!0);const d=ks(u.geometry);u instanceof qe?a+=d*u.count:a+=d;const g=Array.isArray(u.material)?u.material:[u.material];for(const m of g){if(!m)continue;if(m instanceof Ie||m.userData?.tvtCustomShader){const w=typeof m.userData?.tvtCustomShader=="string"?m.userData.tvtCustomShader:m.uuid;if(o.add(w),m instanceof Ie&&m.uniforms)for(const v of Object.values(m.uniforms))v&&v.value instanceof yt&&i.add(v.value.uuid)}const p=m;for(const w of Lo){const v=p[w];v instanceof yt&&i.add(v.uuid)}}}});const r=e.info.render.triangles,c=e.info.render.calls,h=t.camera&&t.heroAnchor?Hs(s,t.camera,t.heroAnchor,t.heroRadius??3):{ratio:1,clear:!0};return{mode:t.mode??"threejs",sceneHasEnvironment:s.environment!==null&&s.environment!==void 0,totalTriangles:r>0?r:a,drawCalls:c,activeCustomShaders:o.size,pbrTextureCount:i.size,hasShadows:e.shadowMap.enabled&&n,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:Math.min(60,Math.max(0,Math.round(t.fpsRolling*10)/10)),frameMsAvg:t.frameMsAvg!==void 0?Math.round(t.frameMsAvg*10)/10:void 0,heroLineOfSightRatio:h.ratio,heroLineOfSightClear:h.clear,paused:t.paused??!1,disposed:t.disposed}}function Ls(s){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=s)}const ho=[1,.85,.72];class Fs{constructor(e){l(this,"container");l(this,"scene");l(this,"camera");l(this,"renderer");l(this,"tierProfile");l(this,"registry",new us);l(this,"scratch",Ts());l(this,"ownsRenderer");l(this,"mode");l(this,"swiftshaderMinFrameIntervalMs");l(this,"swiftshaderMaxDpr");l(this,"onResizeCallback");l(this,"postProcessor",null);l(this,"activeTier");l(this,"adaptiveDprIndex",0);l(this,"hasRaycast");l(this,"heroAnchor",new O(0,0,0));l(this,"heroRadius",4);l(this,"rafId",null);l(this,"resizeRafId",null);l(this,"frameCallback",null);l(this,"lastTimestampMs",0);l(this,"lastRenderMs",0);l(this,"elapsedSec",0);l(this,"frameCounter",0);l(this,"workMsEma",2.2);l(this,"slowFrameStreak",0);l(this,"isDocumentHidden",!1);l(this,"isInViewport",!0);l(this,"isExternalPaused",!1);l(this,"isDisposed",!1);l(this,"resizeObserver",null);l(this,"intersectionObserver",null);l(this,"activeFence",null);l(this,"fenceIssuedAtMs",0);l(this,"scrollingUntilMs",0);l(this,"paceTimerId",null);l(this,"cachedWidth",1280);l(this,"cachedHeight",720);l(this,"handleScrollBurst",()=>{this.scrollingUntilMs=performance.now()+220});l(this,"handlePauseBgWebgl",e=>{const o=!!e.detail?.paused;this.isExternalPaused!==o&&(this.isExternalPaused=o,o?(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),this.publishTelemetrySnapshot()):!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))});l(this,"handleVisibilityChange",()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))});l(this,"tick",e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame();return}if(this.activeFence!==null){const r=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext){const c=r.clientWaitSync(this.activeFence,0,0),h=e-this.fenceIssuedAtMs>160;if(c===r.TIMEOUT_EXPIRED&&!h){this.scheduleNextFrame();return}r.deleteSync(this.activeFence)}this.activeFence=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const t=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const o=ro(t*.001,.05);this.elapsedSec+=o;const i=performance.now();this.frameCallback?.(o,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(o):this.renderer.render(this.scene,this.camera);const a=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&a instanceof WebGL2RenderingContext&&(this.activeFence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),this.fenceIssuedAtMs=e);const n=Math.max(.2,performance.now()-i);this.frameCounter>=1&&(this.workMsEma=this.workMsEma*.85+Math.min(n,33.3)*.15),this.activeTier==="high-gpu"&&this.frameCounter>3&&t>22&&t<500?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.postProcessor?(this.postProcessor.dispose(),this.postProcessor=null):this.adaptiveDprIndex<ho.length-1&&(this.adaptiveDprIndex+=1,this.resize()))):this.slowFrameStreak=0,this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%90===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()});this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??100,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,e.heroAnchor&&this.heroAnchor.copy(e.heroAnchor),e.heroRadius!==void 0&&(this.heroRadius=e.heroRadius),e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new _o({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.ownsRenderer=!0);const t=this.renderer.getContext();this.tierProfile=Gs(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=lt,this.renderer.toneMapping=Vo,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?Uo:Yo,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",o.parentElement!==this.container&&this.container.replaceChildren(o),this.activeTier==="high-gpu"&&this.tierProfile.enableBloom&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=Ds(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHeroTarget(e,t=4){this.heroAnchor.copy(e),this.heroRadius=t}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}getContainerSize(){return{width:this.cachedWidth,height:this.cachedHeight}}getUnifiedHudTelemetry(){const t=Math.max(1,Math.round(this.workMsEma*10))/10,o=1e3/t;return{displayedFps:this.isExternalPaused?0:Math.max(1,Math.min(Math.min(60,Math.ceil(o)),Math.round(o))),displayedMs:t,tierLabel:this.activeTier==="high-gpu"?"GPU":"SW",paused:this.isExternalPaused}}getFrameWorkMs(){return this.getUnifiedHudTelemetry().displayedMs}getFpsRolling(){return this.getUnifiedHudTelemetry().displayedFps}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}requestImmediateFrame(){this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused||(this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),this.lastRenderMs=0,this.rafId===null&&typeof requestAnimationFrame=="function"&&(this.rafId=requestAnimationFrame(this.tick)))}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),o=Math.max(1,Math.floor(e.height||this.container.clientHeight||720));this.cachedWidth=t,this.cachedHeight=o;const i=typeof window<"u"&&window.devicePixelRatio||1,a=ho[this.adaptiveDprIndex]??1,n=this.activeTier==="high-gpu"?Math.max(.65,Math.min(i,this.tierProfile.maxDpr)*a):Math.min(i,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(n),this.renderer.setSize(t,o,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.invalidateShadows(),this.camera instanceof Ro&&(this.camera.aspect=t/o,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(t,o),this.onResizeCallback?.(t,o,n)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=ro(e);this.elapsedSec+=t;const o=performance.now();this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera);const i=Math.max(.2,performance.now()-o);return this.frameCounter>0&&(this.workMsEma=this.workMsEma*.85+Math.min(i,25)*.15),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=this.getUnifiedHudTelemetry(),t=Is(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:e.displayedFps,frameMsAvg:e.displayedMs,paused:this.isExternalPaused,disposed:this.isDisposed,mode:this.mode,camera:this.camera,heroAnchor:this.heroAnchor,heroRadius:this.heroRadius});return Ls(t),t}attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0}),window.addEventListener("tvt:pause-bg-webgl",this.handlePauseBgWebgl)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.isDisposed||this.resizeRafId!==null||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.paceTimerId!==null||this.isExternalPaused)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2&&typeof window<"u"){const e=Math.max(95,this.swiftshaderMinFrameIntervalMs);this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e);return}this.rafId=requestAnimationFrame(this.tick)}}dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst),window.removeEventListener("tvt:pause-bg-webgl",this.handlePauseBgWebgl)),this.activeFence!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.activeFence),this.activeFence=null}typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof f||e instanceof jo||e instanceof Po){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const o of t){if(!o)continue;const i=o;for(const a of Lo){const n=i[a];n instanceof yt&&n.dispose()}o.dispose()}}}),this.ownsRenderer&&(this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.replaceChildren()),this.publishTelemetrySnapshot()}}}function Es(s,e,t,o,i,a=24){i.set(s[0],s[1],s[2]);const n=e.position.distanceTo(i);i.project(e);const r=i.z>1||i.z<-1,c=(i.x*.5+.5)*t,h=(-i.y*.5+.5)*o,u=!r&&c>=-a&&c<=t+a&&h>=-a&&h<=o+a;return{x:c,y:h,ndcX:i.x,ndcY:i.y,visible:u,behindCamera:r,distanceM:n}}class Ws{constructor(){l(this,"scratch",new O)}projectVisiblePins(e,t,o,i,a,n=14){const r=t.maxCompared??3,c=new Set((t.comparedIds??[]).slice(0,r)),h=[];for(const d of e){let g=null;if(t.hoveredId===d.id?g="hovered":t.selectedId===d.id?g="selected":c.has(d.id)&&(g="compared"),!g)continue;const m=Es(d.worldPos,o,i,a,this.scratch);if(!m.visible)continue;const p=d.widthPx??176,w=d.heightPx??48,v=Math.min(Math.max(m.x+18,n),Math.max(n,i-p-n)),y=Math.min(Math.max(m.y-w-14,n),Math.max(n,a-w-n));h.push({anchor:d,role:g,proj:m,w:p,h:w,cx:v,cy:y})}const u=8;for(let d=0;d<4;d++)for(let g=0;g<h.length;g++)for(let m=g+1;m<h.length;m++){const p=h[g],w=h[m],v=Math.min(p.cx+p.w,w.cx+w.w)-Math.max(p.cx,w.cx)+u,y=Math.min(p.cy+p.h,w.cy+w.h)-Math.max(p.cy,w.cy)+u;if(v>0&&y>0){const b=y*.55;p.cy<=w.cy?(p.cy=Math.max(n,p.cy-b),w.cy=Math.min(Math.max(n,a-w.h-n),w.cy+b)):(w.cy=Math.max(n,w.cy-b),p.cy=Math.min(Math.max(n,a-p.h-n),p.cy+b))}}return h.map(d=>({id:d.anchor.id,anchorX:d.proj.x,anchorY:d.proj.y,cardX:d.cx,cardY:d.cy,widthPx:d.w,heightPx:d.h,role:d.role,title:d.anchor.title,subtitle:d.anchor.subtitle,badge:d.anchor.badge}))}}const Gt=255,Tt=(()=>{const s=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let o=t*374761393+e*668265263+1442695041|0;o=(o^o>>>13)*1274126177|0,o=o^o>>>16,s[e<<8|t]=(o>>>0)/4294967295}return s})();function Fo(s,e,t,o,i){const a=s*t,n=e*o,r=Math.floor(a),c=Math.floor(n),h=a-r,u=n-c,d=h*h*(3-2*h),g=u*u*(3-2*u),m=(r%t+t)%t+i&Gt,p=((r+1)%t+t)%t+i&Gt,w=((c%o+o)%o+i*3&Gt)<<8,v=(((c+1)%o+o)%o+i*3&Gt)<<8,y=Tt[w|m],b=Tt[w|p],M=Tt[v|m],C=Tt[v|p],G=y+(b-y)*d,A=M+(C-M)*d;return G+(A-G)*g}function uo(s,e,t,o,i,a){let n=0,r=.5,c=0,h=t,u=o;for(let d=0;d<i;d++)n+=r*Fo(s,e,h,u,a+d*37),c+=r,h*=2,u*=2,r*=.5;return c>0?n/c:0}function Lt(s){return s<0?0:s>1?1:s}function Ot(s,e,t){const o=Lt((t-s)/Math.max(1e-6,e-s));return o*o*(3-2*o)}const ut=[{lon:2.2,lat:46.8,rx:6.4,ry:4.6,weight:.72},{lon:10.5,lat:49.8,rx:7.5,ry:4.8,weight:.76},{lon:20.5,lat:51.8,rx:10.5,ry:6.2,weight:.78},{lon:22,lat:43.2,rx:6.8,ry:4.4,weight:.68},{lon:-4.6,lat:40.2,rx:5.4,ry:3.9,weight:.72},{lon:12.6,lat:42.6,rx:2.5,ry:4.6,weight:.64},{lon:9.3,lat:55.8,rx:1.7,ry:2.2,weight:.58},{lon:-1.9,lat:53.6,rx:2.6,ry:3.8,weight:.68},{lon:-4.2,lat:57.2,rx:2.1,ry:2.2,weight:.62},{lon:-8,lat:53.3,rx:1.9,ry:2,weight:.6},{lon:9.8,lat:61.2,rx:4.4,ry:4.8,weight:.74},{lon:16.5,lat:64.8,rx:5.8,ry:6.4,weight:.76},{lon:26.8,lat:64.2,rx:6.8,ry:5.4,weight:.72},{lon:-42,lat:72,rx:14.5,ry:9.8,weight:.82},{lon:-18.8,lat:64.9,rx:3.1,ry:1.8,weight:.62},{lon:8.5,lat:25,rx:22,ry:11.5,weight:.86},{lon:24,lat:5,rx:17.5,ry:20.5,weight:.8},{lon:45.5,lat:24.5,rx:11.5,ry:8.5,weight:.76},{lon:52,lat:56,rx:28,ry:14.5,weight:.86},{lon:96,lat:48,rx:34,ry:17,weight:.88},{lon:108,lat:26.5,rx:20,ry:13,weight:.78},{lon:78,lat:21,rx:10,ry:10.5,weight:.74},{lon:-100,lat:48,rx:28,ry:17,weight:.86},{lon:-82,lat:34,rx:15,ry:10.5,weight:.74},{lon:-60,lat:-15,rx:17,ry:23,weight:.82},{lon:134,lat:-25,rx:17,ry:10.5,weight:.78}],mt=[{lon:9.8,lat:46.4,rx:5.2,ry:1.7,weight:.34},{lon:.5,lat:42.7,rx:3.2,ry:1.1,weight:.24},{lon:8.8,lat:62.5,rx:3.4,ry:5.5,weight:.28},{lon:25,lat:45.8,rx:4,ry:2,weight:.22},{lon:-4,lat:32,rx:6.5,ry:2,weight:.24},{lon:84,lat:31,rx:16,ry:5,weight:.38}],ft=[{lon:3.1,lat:55.4,rx:4.8,ry:4.4,weight:.62},{lon:-1.8,lat:50.1,rx:3.6,ry:1.2,weight:.44},{lon:-5.2,lat:53.6,rx:1.5,ry:1.9,weight:.42},{lon:14.5,lat:36.4,rx:17.5,ry:3.9,weight:.66},{lon:15.5,lat:43.2,rx:2.4,ry:2.8,weight:.42},{lon:19.8,lat:58.2,rx:3.8,ry:4.2,weight:.52},{lon:34,lat:43.2,rx:6.2,ry:2.4,weight:.52},{lon:-4.6,lat:45.6,rx:4.2,ry:2.8,weight:.48}],pt=[{lon:-.1,lat:51.5,radius:1.4,power:1},{lon:-2.2,lat:53.5,radius:1.1,power:.85},{lon:4.5,lat:51.9,radius:1.5,power:.96},{lon:2.3,lat:48.8,radius:1.4,power:1},{lon:7.4,lat:51.4,radius:1.6,power:.94},{lon:8.7,lat:50.1,radius:1.2,power:.88},{lon:11.6,lat:48.1,radius:1.1,power:.84},{lon:13.4,lat:52.5,radius:1.3,power:.88},{lon:9.2,lat:45.4,radius:1.5,power:.96},{lon:12.5,lat:41.9,radius:1.2,power:.86},{lon:-3.7,lat:40.4,radius:1.2,power:.9},{lon:2.1,lat:41.4,radius:1.1,power:.84},{lon:12.5,lat:55.7,radius:1,power:.82},{lon:10.7,lat:59.9,radius:.9,power:.78},{lon:18,lat:59.3,radius:1,power:.8},{lon:21,lat:52.2,radius:1.3,power:.84},{lon:16.4,lat:48.2,radius:1.1,power:.82},{lon:29,lat:41,radius:1.5,power:.92},{lon:31.2,lat:30,radius:1.6,power:.95},{lon:37.6,lat:55.7,radius:1.8,power:.92},{lon:-74,lat:40.7,radius:2.2,power:1},{lon:116.4,lat:39.9,radius:2.4,power:.96},{lon:121.5,lat:31.2,radius:2.2,power:.98},{lon:139.7,lat:35.7,radius:1.8,power:.98}];function zs(s=512,e){const t=s*2,o=new Uint8Array(new ArrayBuffer(t*s*4)),i=new Int32Array(ut.length),a=new Int32Array(ft.length),n=new Int32Array(mt.length),r=new Int32Array(pt.length);for(let h=0;h<s;h++){const u=h/s,d=(u-.5)*180,g=Math.abs(d);let m=0;for(let M=0;M<ut.length;M++)Math.abs(d-ut[M].lat)<ut[M].ry*1.95&&(i[m++]=M);let p=0;for(let M=0;M<ft.length;M++)Math.abs(d-ft[M].lat)<ft[M].ry*1.85&&(a[p++]=M);let w=0;for(let M=0;M<mt.length;M++)Math.abs(d-mt[M].lat)<mt[M].ry*1.85&&(n[w++]=M);let v=0;for(let M=0;M<pt.length;M++)Math.abs(d-pt[M].lat)*1.25<pt[M].radius*2.8&&(r[v++]=M);const y=Math.max(0,1-(g-23)*(g-23)/150),b=y*y;for(let M=0;M<t;M++){const C=M/t,G=C*360-180;let A=0;for(let U=0;U<m;U++){const W=ut[i[U]];let L=G-W.lon;L>180?L-=360:L<-180&&(L+=360);const X=L/W.rx;if(X>-1.95&&X<1.95){const R=(d-W.lat)/W.ry,H=X*X+R*R;if(H<3.6){const I=1-H*.2777;A+=W.weight*I*I*(.65+.35*I)}}}for(let U=0;U<p;U++){const W=ft[a[U]];let L=G-W.lon;L>180?L-=360:L<-180&&(L+=360);const X=L/W.rx;if(X>-1.85&&X<1.85){const R=(d-W.lat)/W.ry,H=X*X+R*R;if(H<3.2){const I=1-H*.3125;A-=W.weight*I*I}}}const P=uo(C,u,14,7,3,19),j=uo(C,u,36,18,2,73),N=1-Math.abs(Fo(C,u,28,14,131)*2-1);let x=0;for(let U=0;U<w;U++){const W=mt[n[U]];let L=G-W.lon;L>180?L-=360:L<-180&&(L+=360);const X=L/W.rx;if(X>-1.85&&X<1.85){const R=(d-W.lat)/W.ry,H=X*X+R*R;if(H<3.2){const I=1-H*.3125;x+=W.weight*I*I*N}}}const D=A+(P-.5)*.34+(j-.5)*.13+x,F=.455,Y=D>F,_=D-F,J=Lt(.48+_*.74+(Y?N*N*.12+x*.45:0)),q=b*Ot(-18,52,G),Z=Ot(66.5,79.5,g+(P-.5)*7.5),Q=Lt(.16+q*.65+Z*.85+x*.65+(j-.5)*.2);let V=0;if(Y&&v>0)for(let U=0;U<v;U++){const W=pt[r[U]];let L=G-W.lon;L>180?L-=360:L<-180&&(L+=360);const X=W.radius*2.6;if(L>-X&&L<X){const R=(d-W.lat)*1.25,H=L*L+R*R,I=X*X;if(H<I){const de=1-H/I,ue=de*de*(.45+.75*de)*W.power;ue>V&&(V=ue)}}}const te=Y?0:Ot(.24,F,D),se=(h*t+M)*4;o[se]=Math.round(J*255),o[se+1]=Math.round(Q*255),o[se+2]=Math.round(Lt(V)*255),o[se+3]=Math.round(te*255)}}const c=new Mo(o,t,s,bo,xo);return c.colorSpace=Ht,c.wrapS=Vt,c.wrapT=es,c.magFilter=So,c.minFilter=Co,c.generateMipmaps=!0,c.needsUpdate=!0,e?.track(c),c}const Eo=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ns=`
  uniform sampler2D uEarthData;
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform vec3 uCycloneDir;
  uniform float uCycloneIntensity;
  uniform float uCycloneRadius;
  uniform float uHemisphereSign;
  uniform float uCloudOpacity;
  uniform float uCityLightsStrength;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.12);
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

  // Strictly 3-octave FBM for SwiftShader 60 FPS compliance
  float fbmCloud(vec2 p) {
    float sum = 0.0;
    float amp = 0.55;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = rot * p * 2.12;
      amp *= 0.48;
    }
    return sum;
  }

  float ggxSpec(vec3 N, vec3 V, vec3 L, float rough) {
    vec3 H = normalize(V + L);
    float NdotH = max(dot(N, H), 0.0);
    float a = rough * rough;
    float a2 = a * a;
    float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
    return a2 / (3.14159265 * denom * denom + 1e-4);
  }

  void main() {
    vec3 geomN = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);
    vec3 localN = normalize(vLocalDir);

    vec4 earth = texture2D(uEarthData, vUv);
    float elev = earth.r;
    float biome = earth.g;
    float cityMask = earth.b;
    float shelf = earth.a;

    // Razor-sharp sub-pixel coastal archipelago & mountain ridge detail (ZERO blurry blobs!)
    float coastFbm = fbmCloud(vUv * vec2(84.0, 42.0));
    float ridgeMicro = 1.0 - abs(vnoise(vUv * vec2(168.0, 84.0)) * 2.0 - 1.0);
    float microElev = elev + (coastFbm - 0.5) * 0.044 + (ridgeMicro - 0.5) * 0.018;
    float landMask = smoothstep(0.478, 0.485, microElev);
    float coastLine = smoothstep(0.473, 0.480, microElev) * (1.0 - smoothstep(0.483, 0.491, microElev));
    float shallowShoal = smoothstep(0.440, 0.480, microElev) * (1.0 - landMask);
    float mountainMask = smoothstep(0.62, 0.84, microElev);

    // Analytic tangent-space normal relief perturbation for crisp Alpine & Norwegian hillshade
    float dU = (texture2D(uEarthData, vUv + vec2(0.0016, 0.0)).r - elev) + (ridgeMicro - 0.5) * 0.015;
    float dV = (texture2D(uEarthData, vUv + vec2(0.0, 0.0032)).r - elev) + (coastFbm - 0.5) * 0.015;
    vec3 upRef = abs(geomN.y) > 0.94 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 tang = normalize(cross(upRef, geomN));
    vec3 bitang = cross(geomN, tang);
    vec3 N = normalize(geomN - (tang * dU + bitang * dV) * 4.4 * landMask);

    // Synoptic North Sea & Blue Marble palette (deep sapphire Atlantic, turquoise Dogger Bank,
    // crisp emerald European lowlands, ochre uplands, snow-crowned Alps)
    vec3 deepOcean = vec3(0.008, 0.052, 0.145);
    vec3 midOcean = vec3(0.018, 0.112, 0.245);
    vec3 shallowShelf = vec3(0.055, 0.305, 0.415);
    vec3 oceanCol = mix(deepOcean, midOcean, smoothstep(0.12, 0.46, elev));
    oceanCol = mix(oceanCol, shallowShelf, clamp(shelf * 0.62 + shallowShoal * 0.82, 0.0, 0.92));

    vec3 lushLowland = vec3(0.072, 0.195, 0.105);
    vec3 borealForest = vec3(0.052, 0.142, 0.092);
    vec3 uplandSteppe = vec3(0.245, 0.225, 0.155);
    vec3 desertSand = vec3(0.52, 0.41, 0.26);
    vec3 alpineSnow = vec3(0.84, 0.89, 0.95);

    vec3 landCol = mix(lushLowland, borealForest, smoothstep(0.45, 0.80, abs(vUv.y - 0.5) * 2.0));
    landCol = mix(landCol, uplandSteppe, smoothstep(0.52, 0.68, microElev));
    landCol = mix(landCol, desertSand, smoothstep(0.54, 0.80, biome));
    landCol = mix(landCol, alpineSnow, max(smoothstep(0.84, 0.95, biome), mountainMask * 0.78));
    landCol *= clamp(0.88 + ridgeMicro * 0.24, 0.74, 1.24);

    vec3 surfaceAlbedo = mix(oceanCol, landCol, landMask);
    // Crisp sunlit coastal surf edge
    surfaceAlbedo += vec3(0.14, 0.24, 0.28) * coastLine * 0.55;

    float NdotL = dot(N, L);
    float geomNdotL = dot(geomN, L);
    float dayFactor = smoothstep(-0.10, 0.24, geomNdotL);
    float diffuse = max(NdotL, 0.0);
    float terminatorBand = exp(-pow((geomNdotL - 0.02) / 0.13, 2.0));
    vec3 sunTint = mix(vec3(0.98, 0.98, 1.0), vec3(1.0, 0.66, 0.34), terminatorBand * 0.68);

    // Soft drop-shadow cast by the elevated synoptic cloud deck onto ocean & continents
    vec2 shadowUv = vUv - vec2(0.0035, 0.0020);
    float shadowCloud = fbmCloud(vec2(shadowUv.x * 18.0 + uTime * 0.009, shadowUv.y * 9.0));
    float cloudShadow = smoothstep(0.56, 0.84, shadowCloud) * uCloudOpacity * 0.34 * dayFactor;

    vec3 litSurface =
      surfaceAlbedo *
      (sunTint * (diffuse * 1.12 * (1.0 - cloudShadow)) + vec3(0.028, 0.058, 0.115) * (0.30 + 0.70 * dayFactor));

    // Crisp GGX North Atlantic & North Sea Fresnel sun glint
    float oceanMask = 1.0 - landMask;
    float specTight = ggxSpec(geomN, V, L, 0.13);
    float specBroad = ggxSpec(geomN, V, L, 0.30);
    vec3 oceanGlint =
      mix(vec3(0.88, 0.94, 1.0), vec3(1.0, 0.72, 0.38), terminatorBand * 0.75) *
      (specTight * 0.24 + specBroad * 0.15) *
      oceanMask *
      (1.0 - cloudShadow) *
      smoothstep(0.0, 0.28, geomNdotL);
    litSurface += oceanGlint;

    // Night-side pinpoint metropolitan constellations
    float nightMask = smoothstep(0.12, -0.10, geomNdotL);
    if (nightMask > 0.01 && cityMask > 0.02 && landMask > 0.30) {
      vec2 pGrid1 = vUv * vec2(460.0, 230.0);
      vec2 gId1 = floor(pGrid1);
      vec2 gUv1 = fract(pGrid1) - 0.5;
      vec2 jit1 = vec2(hash21(gId1), hash21(gId1 + 17.3)) * 0.62 - 0.31;
      float spark1 = smoothstep(0.22, 0.02, length(gUv1 - jit1)) * step(0.38, hash21(gId1 + 41.7));

      float web = 1.0 - abs(vnoise(vUv * vec2(156.0, 78.0)) * 2.0 - 1.0);
      float roadFilament = pow(clamp(web, 0.0, 1.0), 11.0) * smoothstep(0.15, 0.70, cityMask);
      float coreHub = pow(cityMask, 3.0) * 0.52;

      float env = smoothstep(0.03, 0.52, cityMask) * landMask;
      float cityIntensity = (spark1 * 1.25 + roadFilament * 0.72 + coreHub) * env;
      vec3 cityGold = mix(vec3(1.0, 0.58, 0.16), vec3(1.0, 0.93, 0.72), clamp(spark1 * 0.85 + coreHub, 0.0, 1.0));
      litSurface += cityGold * cityIntensity * nightMask * uCityLightsStrength * 1.5;
    }

    // Geodesic Cyclone lower cloud shield on ocean surface
    vec3 cDir = normalize(uCycloneDir);
    vec3 cUp = abs(cDir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 cEast = normalize(cross(cUp, cDir));
    vec3 cNorth = cross(cDir, cEast);
    vec3 diffVec = localN - cDir * dot(localN, cDir);
    float angDist = acos(clamp(dot(localN, cDir), -1.0, 1.0));
    float cycR = angDist / max(uCycloneRadius, 0.02);

    if (cycR < 2.3 && uCycloneIntensity > 0.02) {
      float tx = dot(diffVec, cEast);
      float ty = dot(diffVec, cNorth);
      float theta = atan(ty, tx);
      float spiralPhase = theta * 3.0 + uHemisphereSign * (6.8 * log(max(cycR, 0.06)) - uTime * (1.2 + uCycloneIntensity * 1.4));
      float arms = pow(0.5 + 0.5 * sin(spiralPhase), 1.45);
      float eyeWall = smoothstep(0.11, 0.24, cycR) * (1.0 - smoothstep(0.45, 2.2, cycR));
      float cycCloud = clamp(eyeWall * (0.32 + 0.68 * arms) * uCycloneIntensity * smoothstep(0.08, 0.19, cycR), 0.0, 0.88);
      vec3 cycLit = vec3(0.92, 0.96, 1.0) * (0.12 + 0.88 * max(geomNdotL, 0.0));
      litSurface = mix(litSurface, cycLit, cycCloud);
    }

    // Crisp Rayleigh atmospheric horizon scatter (pure sapphire-cyan clarity in daylight!)
    float NdotV = max(dot(geomN, V), 0.001);
    float rim = pow(1.0 - NdotV, 3.6);
    float sunLimb = smoothstep(-0.22, 0.50, geomNdotL);
    vec3 rayleighDay = vec3(0.16, 0.62, 1.0);
    vec3 rayleighTerm = vec3(0.96, 0.56, 0.20);
    vec3 limbColor = mix(rayleighDay, rayleighTerm, terminatorBand * 0.72);
    vec3 composed = litSurface + limbColor * rim * (0.16 + 0.82 * sunLimb);

    gl_FragColor = vec4(composed, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Bs(s){const e=new Ie({vertexShader:Eo,fragmentShader:Ns,uniforms:{uEarthData:{value:s},uTime:{value:0},uSunDirection:{value:new O(.32,.56,.76).normalize()},uCycloneDir:{value:new O(.32,.46,.82).normalize()},uCycloneIntensity:{value:.85},uCycloneRadius:{value:.18},uHemisphereSign:{value:1},uCloudOpacity:{value:.58},uCityLightsStrength:{value:.55}}});return e.userData.tvtCustomShader="PlanetaryAtmosphereLimbGLSL:surface",e}const Os=`
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform float uOpacity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.12);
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

  float fbmDeck(vec2 p) {
    float s = 0.0;
    float a = 0.55;
    mat2 r = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      s += a * vnoise(p);
      p = r * p * 2.15;
      a *= 0.48;
    }
    return s;
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);

    // Mid-latitude baroclinic frontal bands + wispy cirrus streaks (keeps Europe clearly legible!)
    vec2 uvA = vec2(vUv.x * 18.0 + uTime * 0.009, vUv.y * 9.0);
    float warp = fbmDeck(uvA * 0.75);
    float cloud = fbmDeck(uvA + vec2(warp * 1.15, -warp * 0.65));
    float fineWisps = vnoise(uvA * 3.6 - vec2(uTime * 0.015, 0.0));

    // Carve clean visibility window over Dogger Bank / Western Europe so crisp coastlines shine through
    float euroLon = (vUv.x - 0.515) * 6.283;
    float euroLat = (vUv.y - 0.79) * 3.1415;
    float clearWindow = 1.0 - 0.52 * exp(-(euroLon * euroLon * 9.0 + euroLat * euroLat * 18.0));

    float density = smoothstep(0.57, 0.85, cloud * 0.76 + fineWisps * 0.24) * clearWindow;
    if (density < 0.015) discard;

    float NdotL = dot(N, L);
    float lit = 0.12 + 0.92 * smoothstep(-0.08, 0.65, NdotL);
    float rimFade = smoothstep(0.02, 0.22, abs(dot(N, V)));
    float terminator = exp(-pow((NdotL - 0.02) / 0.14, 2.0));
    vec3 cloudCol = mix(vec3(0.95, 0.98, 1.0), vec3(1.0, 0.74, 0.46), terminator * 0.65) * lit;

    gl_FragColor = vec4(cloudCol, clamp(density * uOpacity * rimFade, 0.0, 0.72));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function _s(s=.54){const e=new Ie({transparent:!0,depthWrite:!1,side:Ao,blending:xt,vertexShader:Eo,fragmentShader:Os,uniforms:{uTime:{value:0},uSunDirection:{value:new O(.32,.56,.76).normalize()},uOpacity:{value:s}}});return e.userData.tvtCustomShader="PlanetaryCloudDeckGLSL",e}const Vs=`
  uniform float uTime;
  uniform float uSelected;
  uniform vec3 uPrimaryColor;
  uniform vec3 uAccentColor;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float theta = atan(p.y, p.x);
    // Crisp concentric telemetry rings (outer azimuth ring + inner collector ring + center hub dot)
    float outerRing = exp(-pow((r - 0.86) / 0.032, 2.0));
    float midRing = exp(-pow((r - 0.54) / 0.024, 2.0)) * 0.72;
    float coreDot = smoothstep(0.16, 0.07, r);

    // 24 precision compass azimuth ticks along outer ring (zero protruding spikes!)
    float tickWave = pow(max(0.0, cos(theta * 24.0)), 18.0);
    float tickBand = smoothstep(0.74, 0.78, r) * (1.0 - smoothstep(0.86, 0.90, r));
    float ticks = tickWave * tickBand * 0.85;

    // Subtle rotating radar sweep arc inside ring
    float sweepAngle = mod(theta - uTime * 1.35 + 6.28318, 6.28318);
    float sweep = exp(-sweepAngle * 1.8) * smoothstep(0.15, 0.84, r) * (1.0 - smoothstep(0.84, 0.89, r)) * 0.28;

    float alpha = clamp(outerRing * 0.90 + midRing + ticks + coreDot * 0.88 + sweep, 0.0, 0.92);
    vec3 col = mix(uPrimaryColor, uAccentColor, clamp(coreDot + ticks * 0.7 + uSelected * 0.35, 0.0, 1.0));

    gl_FragColor = vec4(col * (1.0 + uSelected * 0.25), alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Us(){const s=new Ie({transparent:!0,depthWrite:!1,side:De,blending:xt,vertexShader:Wo,fragmentShader:Vs,uniforms:{uTime:{value:0},uSelected:{value:0},uPrimaryColor:{value:new K("#2dd4bf")},uAccentColor:{value:new K("#bae6fd")}}});return s.userData.tvtCustomShader="NorthSeaHubRingGLSL",s}const Ys=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,js=`
  uniform vec3 uSunDirection;
  uniform vec3 uDayColor;
  uniform vec3 uTerminatorColor;
  uniform float uIntensity;
  uniform float uPower;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);

    float viewDot = abs(dot(N, V));
    float shellFalloff = pow(clamp(1.0 - viewDot, 0.0, 1.0), uPower);
    float outerFade = smoothstep(0.0, 0.28, viewDot);
    float limbProfile = shellFalloff * outerFade;

    float sunDot = dot(N, L);
    float sunSide = smoothstep(-0.28, 0.42, sunDot);
    float terminator = exp(-pow((sunDot - 0.05) / 0.20, 2.0));

    vec3 col = mix(uDayColor, uTerminatorColor, terminator * 0.72);
    float alpha = limbProfile * (0.14 + 0.86 * sunSide + 0.24 * terminator) * uIntensity;

    gl_FragColor = vec4(col * (1.02 + terminator * 0.35), clamp(alpha, 0.0, 0.86));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function mo(s){const e=new Ie({transparent:!0,depthWrite:!1,blending:nt,side:s?.side??bt,vertexShader:Ys,fragmentShader:js,uniforms:{uSunDirection:{value:new O(.32,.56,.76).normalize()},uDayColor:{value:new K(s?.dayColorHex??"#0ea5e9")},uTerminatorColor:{value:new K(s?.terminatorColorHex??"#f59e0b")},uIntensity:{value:s?.intensity??.98},uPower:{value:s?.power??3.8}}});return e.userData.tvtCustomShader="PlanetaryAtmosphereLimbGLSL:limb",e}const Wo=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Xs=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uHemisphereSign;
  uniform vec3 uCoreColor;
  uniform vec3 uOuterColor;
  uniform float uSelected;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float theta = atan(p.y, p.x);
    float spin = theta * 3.0 + uHemisphereSign * (6.4 * log(max(r, 0.08)) - uTime * (1.4 + uIntensity * 1.4));
    float spiral = pow(0.5 + 0.5 * sin(spin), 2.0);
    float fineArm = pow(0.5 + 0.5 * sin(spin * 2.0 + 1.2), 2.4);

    float rmwRing = exp(-pow((r - 0.21) / 0.016, 2.0)) * 0.72;
    float isobar1 = exp(-pow((r - 0.52) / 0.012, 2.0)) * 0.42;
    float isobar2 = exp(-pow((r - 0.82) / 0.011, 2.0)) * 0.30;
    float outerFade = (1.0 - smoothstep(0.58, 0.98, r)) * smoothstep(0.14, 0.26, r);
    float spiralCloud = outerFade * (spiral * 0.55 + fineArm * 0.28);

    vec3 cloudCol = mix(vec3(0.78, 0.90, 0.98), vec3(0.96, 0.99, 1.0), spiral);
    vec3 col = mix(cloudCol, uOuterColor, clamp((isobar1 + isobar2) * 1.35, 0.0, 0.9));
    col = mix(col, uCoreColor, clamp(rmwRing * 1.15, 0.0, 0.92));

    float alpha = clamp(
      (spiralCloud * 0.42 + rmwRing * 0.55 + (isobar1 + isobar2) * 0.52) * (0.48 + 0.44 * uIntensity),
      0.0,
      0.66
    );
    gl_FragColor = vec4(col * (0.95 + uSelected * 0.28), alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function $s(){const s=new Ie({transparent:!0,depthWrite:!1,blending:xt,side:De,vertexShader:Wo,fragmentShader:Xs,uniforms:{uTime:{value:0},uIntensity:{value:.85},uHemisphereSign:{value:1},uCoreColor:{value:new K("#fbbf24")},uOuterColor:{value:new K("#38bdf8")},uSelected:{value:0}}});return s.userData.tvtCustomShader="CycloneVortexGLSL",s}const Zs=`
  attribute float aAxial;
  attribute float aDeficit;

  varying vec2 vUv;
  varying float vAxial;
  varying float vDeficit;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vAxial = aAxial;
    vDeficit = aDeficit;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ks=`
  uniform float uTime;
  uniform float uWindSpeed;
  uniform vec3 uCleanColor;
  uniform vec3 uDeficitColor;
  uniform float uOpacity;
  uniform float uIsGhost;

  varying vec2 vUv;
  varying float vAxial;
  varying float vDeficit;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float edgeSoft = pow(abs(dot(N, V)), 0.85);

    float flowSpeed = 0.65 + uWindSpeed * 0.08;
    float helixA = 0.5 + 0.5 * sin(vAxial * 14.0 - uTime * flowSpeed * 2.2 + vUv.y * 6.28318);
    float helixB = 0.5 + 0.5 * cos(vAxial * 22.0 - uTime * flowSpeed * 2.8 - vUv.y * 12.56637);
    float eddy = 0.72 + 0.28 * (helixA * 0.6 + helixB * 0.4);

    float entryFade = smoothstep(0.0, 0.09, vAxial);
    float tailFade = pow(1.0 - smoothstep(0.15, 1.0, vAxial), 1.45);

    vec3 col = mix(uCleanColor, uDeficitColor, clamp(vDeficit * (1.0 - vAxial * 0.35), 0.0, 1.0));
    col *= (0.85 + eddy * 0.24);

    float ghostDash = uIsGhost > 0.5 ? (0.42 + 0.58 * smoothstep(0.25, 0.75, sin(vAxial * 26.0))) : 1.0;
    float alpha = entryFade * tailFade * edgeSoft * eddy * uOpacity * ghostDash;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.46));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function fo(s){const e=s?.isGhost??!1,t=new Ie({transparent:!0,depthWrite:!1,side:De,blending:xt,vertexShader:Zs,fragmentShader:Ks,uniforms:{uTime:{value:0},uWindSpeed:{value:9.8},uCleanColor:{value:new K(s?.cleanColorHex??"#0d9488")},uDeficitColor:{value:new K(s?.deficitColorHex??"#0284c7")},uOpacity:{value:s?.opacity??(e?.24:.34)},uIsGhost:{value:e?1:0}}});return t.userData.tvtCustomShader=e?"VolumetricFieldGLSL:wake-ghost":"VolumetricFieldGLSL:wake-plume",t}const ot=["approach","touchdown","gale_feather","clean_dispatch"],qs=.05,Js=8.5,Ne=3.2,Se=6.59,Be=-.2;function Ut(s){return s<0?0:s>1?1:s}function gt(s){const e=Ut(s);return e*e*(3-2*e)}function Me(s,e,t){return s+(e-s)*t}function le(s,e,t,o){if(o<=0)return s;const i=1-Math.exp(-t*o);return s+(e-s)*i}function _t(s,e,t,o){if(o<=0)return s;let i=(e-s+Math.PI)%(Math.PI*2)-Math.PI;i<-Math.PI&&(i+=Math.PI*2);const a=1-Math.exp(-t*o);return s+i*a}function Qs(s){return!Number.isFinite(s)||s<=0?0:Math.min(qs,s)}function ei(s){const t=(ot.indexOf(s)+1)%ot.length;return ot[t]}class ti{constructor(e={}){l(this,"phaseDurationSec");l(this,"snapshot");l(this,"targetHeliX",Ne+3.8);l(this,"targetHeliY",Se+3.2);l(this,"targetHeliZ",Be-2);l(this,"targetHeliYaw",-1.48);l(this,"targetHeliPitch",.07);l(this,"targetHeliRoll",.14);l(this,"targetMainRpm",1);l(this,"targetTailRpm",1);l(this,"targetRotorBlur",.44);l(this,"targetLandingLight",.85);l(this,"targetSpinMult",1);l(this,"targetFeather",0);l(this,"targetPulseSpeed",.46);l(this,"targetPulseIntensity",.78);l(this,"targetGaleOpacity",0);l(this,"targetGaleWindFactor",1);l(this,"targetCleanHalo",.16);l(this,"targetEngBodyYaw",-.36);l(this,"targetEngHeadYaw",.24);l(this,"targetEngHeadPitch",-.14);l(this,"targetLeftArmPitch",-.22);l(this,"targetLeftArmRoll",-2.22);l(this,"targetRightArmPitch",-.22);l(this,"targetRightArmRoll",2.22);l(this,"targetLeftForearm",.34);l(this,"targetRightForearm",-.34);l(this,"targetWandGlow",1);this.phaseDurationSec=Math.max(2,e.phaseDurationSec??Js);const t=e.initialPhase??"approach",o=Math.max(0,ot.indexOf(t));this.snapshot={phase:t,phaseIndex:o,phaseElapsedSec:0,phaseProgress:0,autoCycle:e.autoCycle??!0,simTimeSec:0,reducedMotion:e.reducedMotion??!1,heliPosX:Ne+4.4,heliPosY:Se+3.4,heliPosZ:Be-2.6,heliYawRad:-.78,heliPitchRad:.08,heliRollRad:.16,heliMainRotorRpmNorm:1,heliTailRotorRpmNorm:1,heliRotorBlurOpacity:.46,heliLandingLightIntensity:1,heliAltitudeAbovePad:3.4,heliLandedFlush:!1,engineerBodyYawRad:-.34,engineerHeadYawRad:.36,engineerHeadPitchRad:-.18,engineerBreathOffset:0,engineerBlinkScaleY:1,engineerLeftArmPitch:-2.35,engineerLeftArmRoll:.48,engineerRightArmPitch:-2.45,engineerRightArmRoll:-.46,engineerLeftForearmBend:-.45,engineerRightForearmBend:-.45,engineerWandGlow:1,engineerWandMode:"marshal",turbineSpinMultiplier:1,turbineBladeFeatherNorm:0,hvdcPulseSpeed:.46,hvdcPulseIntensity:.78,galeStreakOpacity:0,galeWindSpeedFactor:1,cleanHaloOpacity:.16,helipadRingColorMode:"approach_green"},this.computeTargetsForCurrentState(),this.snapToTargets()}getPhase(){return this.snapshot.phase}isAutoCycle(){return this.snapshot.autoCycle}setAutoCycle(e){this.snapshot.autoCycle=e}setReducedMotion(e){this.snapshot.reducedMotion=e}setPhase(e,t=!1){const o=ot.indexOf(e);o<0||(this.snapshot.phase=e,this.snapshot.phaseIndex=o,this.snapshot.phaseElapsedSec=0,this.snapshot.phaseProgress=0,e==="touchdown"&&!t&&(this.snapshot.heliPosX=Ne+.35,this.snapshot.heliPosZ=Be-.18,this.snapshot.heliPosY>Se+.75&&(this.snapshot.heliPosY=Se+.65),this.snapshot.heliYawRad=-1.42),this.computeTargetsForCurrentState(),(t||this.snapshot.reducedMotion)&&this.snapToTargets())}reset(){this.snapshot.simTimeSec=0,this.snapshot.autoCycle=!0,this.setPhase("approach",!0)}getSnapshot(){return this.snapshot}step(e){const t=Qs(e);if(t<=0)return!1;const o=this.snapshot;o.simTimeSec+=t,o.phaseElapsedSec+=t;let i=!1;if(o.autoCycle&&o.phaseElapsedSec>=this.phaseDurationSec){const r=ei(o.phase);o.phase=r,o.phaseIndex=ot.indexOf(r),o.phaseElapsedSec=o.phaseElapsedSec%this.phaseDurationSec,i=!0}o.phaseProgress=Ut(o.phaseElapsedSec/this.phaseDurationSec),this.computeTargetsForCurrentState();const a=o.phase==="touchdown"?18:7.2,n=7.5;if(o.reducedMotion?this.snapToTargets():(o.heliPosX=le(o.heliPosX,this.targetHeliX,a,t),o.heliPosY=Math.max(Se,le(o.heliPosY,this.targetHeliY,a,t)),o.heliPosZ=le(o.heliPosZ,this.targetHeliZ,a,t),o.heliYawRad=_t(o.heliYawRad,this.targetHeliYaw,8.5,t),o.heliPitchRad=le(o.heliPitchRad,this.targetHeliPitch,9,t),o.heliRollRad=le(o.heliRollRad,this.targetHeliRoll,9,t),o.heliMainRotorRpmNorm=le(o.heliMainRotorRpmNorm,this.targetMainRpm,6.2,t),o.heliTailRotorRpmNorm=le(o.heliTailRotorRpmNorm,this.targetTailRpm,6.2,t),o.heliRotorBlurOpacity=le(o.heliRotorBlurOpacity,this.targetRotorBlur,6.2,t),o.heliLandingLightIntensity=le(o.heliLandingLightIntensity,this.targetLandingLight,7.5,t),(o.phase==="touchdown"&&o.phaseElapsedSec>=.18||o.phase==="gale_feather")&&Math.abs(o.heliPosY-Se)<.08&&(o.heliPosY=Se),o.engineerBodyYawRad=_t(o.engineerBodyYawRad,this.targetEngBodyYaw,6.5,t),o.engineerHeadYawRad=_t(o.engineerHeadYawRad,this.targetEngHeadYaw,7.5,t),o.engineerHeadPitchRad=le(o.engineerHeadPitchRad,this.targetEngHeadPitch,7.5,t),o.engineerLeftArmPitch=le(o.engineerLeftArmPitch,this.targetLeftArmPitch,9,t),o.engineerLeftArmRoll=le(o.engineerLeftArmRoll,this.targetLeftArmRoll,9,t),o.engineerRightArmPitch=le(o.engineerRightArmPitch,this.targetRightArmPitch,9,t),o.engineerRightArmRoll=le(o.engineerRightArmRoll,this.targetRightArmRoll,9,t),o.engineerLeftForearmBend=le(o.engineerLeftForearmBend,this.targetLeftForearm,9,t),o.engineerRightForearmBend=le(o.engineerRightForearmBend,this.targetRightForearm,9,t),o.engineerWandGlow=le(o.engineerWandGlow,this.targetWandGlow,6.5,t),o.turbineSpinMultiplier=le(o.turbineSpinMultiplier,this.targetSpinMult,5.8,t),o.turbineBladeFeatherNorm=le(o.turbineBladeFeatherNorm,this.targetFeather,6.4,t),o.hvdcPulseSpeed=le(o.hvdcPulseSpeed,this.targetPulseSpeed,n,t),o.hvdcPulseIntensity=le(o.hvdcPulseIntensity,this.targetPulseIntensity,n,t),o.galeStreakOpacity=le(o.galeStreakOpacity,this.targetGaleOpacity,n,t),o.galeWindSpeedFactor=le(o.galeWindSpeedFactor,this.targetGaleWindFactor,n,t),o.cleanHaloOpacity=le(o.cleanHaloOpacity,this.targetCleanHalo,n,t)),o.reducedMotion)o.engineerBreathOffset=0,o.engineerBlinkScaleY=1;else{o.engineerBreathOffset=Math.sin(o.simTimeSec*2.15)*.016;const r=o.simTimeSec%3.85;if(r>3.7){const c=(r-3.7)/.15;o.engineerBlinkScaleY=1-.88*Math.sin(c*Math.PI)}else o.engineerBlinkScaleY=1}return o.heliAltitudeAbovePad=Math.max(0,o.heliPosY-Se),o.heliLandedFlush=o.heliAltitudeAbovePad<=.025&&Math.hypot(o.heliPosX-Ne,o.heliPosZ-Be)<=.25,i}computeTargetsForCurrentState(){const e=this.snapshot,t=e.reducedMotion?0:e.simTimeSec,o=e.reducedMotion?this.phaseDurationSec:e.phaseElapsedSec;if(e.phase==="approach"){const i=gt(o/6.8),a=Math.sin(t*.65)*.22,n=Me(4.6,2,i),r=-.42+a+i*.32,c=Me(3.45,1.75,i)+Math.sin(t*2.1)*.12;this.targetHeliX=Ne+Math.cos(r)*n,this.targetHeliZ=Be+Math.sin(r)*n*.62-.5*(1-i),this.targetHeliY=Se+c,this.targetHeliYaw=-1.52+a*.35,this.targetHeliPitch=.08-i*.03,this.targetHeliRoll=.15*(1-i*.4)+Math.cos(t*.65)*.04,this.targetMainRpm=1,this.targetTailRpm=1,this.targetRotorBlur=.44,this.targetLandingLight=.85;const h=Math.sin(t*4.8);this.targetEngBodyYaw=-.36,this.targetEngHeadYaw=.22+Math.sin(t*.9)*.08,this.targetEngHeadPitch=-.14,this.targetLeftArmPitch=-.22,this.targetLeftArmRoll=-2.22+h*.26,this.targetRightArmPitch=-.22,this.targetRightArmRoll=2.22-h*.26,this.targetLeftForearm=.34+h*.16,this.targetRightForearm=-.34-h*.16,this.targetWandGlow=1,e.engineerWandMode="marshal",this.targetSpinMult=1,this.targetFeather=0,this.targetPulseSpeed=.46,this.targetPulseIntensity=.78,this.targetGaleOpacity=0,this.targetGaleWindFactor=1,this.targetCleanHalo=.18,e.helipadRingColorMode="approach_green"}else if(e.phase==="touchdown"){const i=Ut(o/.18),a=1-Math.pow(1-i,3),n=(1-a)*.65;this.targetHeliX=Me(Ne+.35,Ne,a),this.targetHeliZ=Me(Be-.18,Be,a),this.targetHeliY=Se+n,this.targetHeliYaw=-1.42,this.targetHeliPitch=Me(-.04,0,a),this.targetHeliRoll=Me(.03,0,a),this.targetMainRpm=Me(.75,.32,gt(o/.55)),this.targetTailRpm=Me(.75,.32,gt(o/.55)),this.targetRotorBlur=Me(.32,.14,gt(o/.55)),this.targetLandingLight=Me(.7,.12,a);const r=Math.sin(t*2.4)*.05;this.targetEngBodyYaw=-.38,this.targetEngHeadYaw=.12+Math.sin(t*1.1)*.08,this.targetEngHeadPitch=-.02+r,this.targetLeftArmPitch=-.22,this.targetLeftArmRoll=-.58+Math.sin(t*2)*.06,this.targetRightArmPitch=-.22,this.targetRightArmRoll=2.16+Math.sin(t*2.2)*.1,this.targetLeftForearm=.28,this.targetRightForearm=-.36,this.targetWandGlow=.92,e.engineerWandMode="confirm",this.targetSpinMult=1.04,this.targetFeather=0,this.targetPulseSpeed=.56,this.targetPulseIntensity=.86,this.targetGaleOpacity=0,this.targetGaleWindFactor=1,this.targetCleanHalo=.32,e.helipadRingColorMode="touchdown_lock"}else if(e.phase==="gale_feather")this.targetHeliX=Ne,this.targetHeliZ=Be,this.targetHeliY=Se,this.targetHeliYaw=-1.42,this.targetHeliPitch=Math.sin(t*4.2)*.012,this.targetHeliRoll=Math.sin(t*5.6)*.018,this.targetMainRpm=.06,this.targetTailRpm=.06,this.targetRotorBlur=.04,this.targetLandingLight=.12,this.targetEngBodyYaw=-.58,this.targetEngHeadYaw=-.18+Math.sin(t*1.6)*.1,this.targetEngHeadPitch=.04,this.targetLeftArmPitch=-.45,this.targetLeftArmRoll=-.92,this.targetRightArmPitch=-.22,this.targetRightArmRoll=.55,this.targetLeftForearm=.45,this.targetRightForearm=-.25,this.targetWandGlow=.65,e.engineerWandMode="alert",this.targetSpinMult=.12,this.targetFeather=1,this.targetPulseSpeed=.16,this.targetPulseIntensity=.32,this.targetGaleOpacity=.84,this.targetGaleWindFactor=2.45,this.targetCleanHalo=.08,e.helipadRingColorMode="gale_amber";else{const i=gt(o/1.4),a=t*.55;this.targetHeliX=Ne+Me(0,2.8+Math.cos(a)*1.7,i),this.targetHeliZ=Be+Me(0,-2.2+Math.sin(a)*1.1,i),this.targetHeliY=Se+Me(0,2.9+Math.sin(t*1.8)*.14,i),this.targetHeliYaw=-1.35-Math.sin(a)*.24,this.targetHeliPitch=.04*i,this.targetHeliRoll=Math.cos(a)*.11*i,this.targetMainRpm=Me(.45,.98,i),this.targetTailRpm=Me(.45,.98,i),this.targetRotorBlur=Me(.18,.42,i),this.targetLandingLight=.45;const n=Math.sin(t*2.6)*.14;this.targetEngBodyYaw=-.34,this.targetEngHeadYaw=.1+Math.sin(t*1)*.08,this.targetEngHeadPitch=-.04,this.targetLeftArmPitch=-.18,this.targetLeftArmRoll=-2.18+n,this.targetRightArmPitch=-.18,this.targetRightArmRoll=2.24-n,this.targetLeftForearm=.3,this.targetRightForearm=-.3,this.targetWandGlow=1,e.engineerWandMode="dispatch",this.targetSpinMult=1.24,this.targetFeather=0,this.targetPulseSpeed=.96,this.targetPulseIntensity=1,this.targetGaleOpacity=0,this.targetGaleWindFactor=1.15,this.targetCleanHalo=.94,e.helipadRingColorMode="clean_emerald"}}snapToTargets(){const e=this.snapshot;e.heliPosX=this.targetHeliX,e.heliPosY=Math.max(Se,this.targetHeliY),e.heliPosZ=this.targetHeliZ,e.heliYawRad=this.targetHeliYaw,e.heliPitchRad=this.targetHeliPitch,e.heliRollRad=this.targetHeliRoll,e.heliMainRotorRpmNorm=this.targetMainRpm,e.heliTailRotorRpmNorm=this.targetTailRpm,e.heliRotorBlurOpacity=this.targetRotorBlur,e.heliLandingLightIntensity=this.targetLandingLight,e.heliAltitudeAbovePad=Math.max(0,e.heliPosY-Se),e.heliLandedFlush=e.heliAltitudeAbovePad<=.025&&Math.hypot(e.heliPosX-Ne,e.heliPosZ-Be)<=.25,e.engineerBodyYawRad=this.targetEngBodyYaw,e.engineerHeadYawRad=this.targetEngHeadYaw,e.engineerHeadPitchRad=this.targetEngHeadPitch,e.engineerLeftArmPitch=this.targetLeftArmPitch,e.engineerLeftArmRoll=this.targetLeftArmRoll,e.engineerRightArmPitch=this.targetRightArmPitch,e.engineerRightArmRoll=this.targetRightArmRoll,e.engineerLeftForearmBend=this.targetLeftForearm,e.engineerRightForearmBend=this.targetRightForearm,e.engineerWandGlow=this.targetWandGlow,e.turbineSpinMultiplier=this.targetSpinMult,e.turbineBladeFeatherNorm=this.targetFeather,e.hvdcPulseSpeed=this.targetPulseSpeed,e.hvdcPulseIntensity=this.targetPulseIntensity,e.galeStreakOpacity=this.targetGaleOpacity,e.galeWindSpeedFactor=this.targetGaleWindFactor,e.cleanHaloOpacity=this.targetCleanHalo}}function oi(s,e=.35){const t=s.getAttribute("position"),o=s.getAttribute("uv");if(!(!t||!o)){for(let i=0;i<t.count;i++)o.setXY(i,(t.getZ(i)+t.getX(i)*.4)*e+.5,t.getY(i)*e+.5);o.needsUpdate=!0}}function si(s){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t){const i=t.createRadialGradient(256,256,30,256,256,256);i.addColorStop(0,"#134e4a"),i.addColorStop(.7,"#0f3d3e"),i.addColorStop(1,"#0b2930"),t.fillStyle=i,t.fillRect(0,0,512,512),t.strokeStyle="rgba(255, 255, 255, 0.06)",t.lineWidth=2;for(let a=32;a<512;a+=32)t.beginPath(),t.moveTo(a,0),t.lineTo(a,512),t.stroke(),t.beginPath(),t.moveTo(0,a),t.lineTo(512,a),t.stroke();t.strokeStyle="#e2e8f0",t.lineWidth=10,t.beginPath(),t.arc(256,256,232,0,Math.PI*2),t.stroke(),t.strokeStyle="#facc15",t.lineWidth=18,t.beginPath(),t.arc(256,256,174,0,Math.PI*2),t.stroke(),t.fillStyle="#f8fafc",t.fillRect(172,152,34,208),t.fillRect(306,152,34,208),t.fillRect(172,238,168,36),t.fillStyle="#fef08a",t.font='700 24px "JetBrains Mono", monospace',t.textAlign="center",t.fillText("12t  HELIOS-01",256,114),t.fillStyle="#99f6e4",t.font='700 20px "JetBrains Mono", monospace',t.fillText("HVDC DECK",256,420)}const o=new Yt(e);return o.colorSpace=lt,o.anisotropy=4,o.needsUpdate=!0,s.track(o),o}function ii(s){const e=document.createElement("canvas");e.width=128,e.height=32;const t=e.getContext("2d");if(t){t.clearRect(0,0,128,32);const i=t.createLinearGradient(0,0,128,0);i.addColorStop(0,"rgba(251, 191, 36, 0.0)"),i.addColorStop(.25,"rgba(251, 191, 36, 0.85)"),i.addColorStop(.72,"rgba(254, 243, 199, 1.0)"),i.addColorStop(1,"rgba(245, 158, 11, 0.0)"),t.fillStyle=i,t.fillRect(0,8,128,16);const a=t.createLinearGradient(0,0,128,0);a.addColorStop(0,"rgba(255, 255, 255, 0.0)"),a.addColorStop(.55,"rgba(255, 251, 235, 0.95)"),a.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=a,t.fillRect(0,13,128,6)}const o=new Yt(e);return o.colorSpace=lt,o.needsUpdate=!0,s.track(o),o}function po(s,e,t,o,i){s.fillStyle="#041122",s.fillRect(0,0,512,320),s.strokeStyle="rgba(56, 189, 248, 0.14)",s.lineWidth=1;for(let d=24;d<512;d+=32)s.beginPath(),s.moveTo(d,44),s.lineTo(d,304),s.stroke();for(let d=56;d<320;d+=32)s.beginPath(),s.moveTo(16,d),s.lineTo(496,d),s.stroke();s.fillStyle="#09223c",s.fillRect(0,0,512,44),s.fillStyle="#38bdf8",s.font='700 17px "JetBrains Mono", monospace',s.textAlign="left",s.fillText("HELIOS SCADA // DOGGER BANK HVDC",16,28);const c={approach:{label:"HELI APPROACH",bg:"#065f46",fg:"#6ee7b7",freq:"50.01 Hz"},touchdown:{label:"PAD TOUCHDOWN",bg:"#047857",fg:"#a7f3d0",freq:"50.00 Hz"},gale_feather:{label:"GALE 11 FEATHER",bg:"#92400e",fg:"#fde68a",freq:"49.94 Hz"},clean_dispatch:{label:"100% CLEAN HVDC",bg:"#059669",fg:"#ecfdf5",freq:"50.00 Hz"}}[e];s.fillStyle=c.bg,s.fillRect(328,8,170,28),s.fillStyle=c.fg,s.font='700 14px "JetBrains Mono", monospace',s.textAlign="center",s.fillText(c.label,413,27),s.textAlign="left",s.fillStyle="#94a3b8",s.font='600 13px "JetBrains Mono", monospace',s.fillText("GRID INERTIA",18,72),s.fillText("WIND CORRIDOR",176,72),s.fillText("HVDC EXPORT",346,72),s.fillStyle=e==="gale_feather"?"#fbbf24":"#34d399",s.font='700 24px "JetBrains Mono", monospace',s.fillText(c.freq,18,102);const h=e==="gale_feather"?28.4:t;s.fillStyle=e==="gale_feather"?"#f97316":"#7dd3fc",s.fillText(`${h.toFixed(1)} m/s`,176,102);const u=e==="gale_feather"?o*.14:e==="clean_dispatch"?o*1.18:o;s.fillStyle="#5eead4",s.fillText(`${u.toFixed(0)} MW`,346,102),s.strokeStyle="rgba(45, 212, 191, 0.45)",s.lineWidth=2,s.strokeRect(18,122,290,118),s.strokeStyle=e==="gale_feather"?"#fbbf24":"#2dd4bf",s.lineWidth=3.5,s.beginPath();for(let d=0;d<=28;d++){const g=26+d/28*274,m=e==="gale_feather"?28:16,w=(e==="clean_dispatch"?166:186)-Math.sin(d*.42+(e==="clean_dispatch"?1:0))*m-Math.cos(d*.19)*10;d===0?s.moveTo(g,w):s.lineTo(g,w)}s.stroke(),s.fillStyle="#94a3b8",s.font='600 12px "JetBrains Mono", monospace',s.fillText("20-WTG ARRAY",328,138);for(let d=0;d<4;d++)for(let g=0;g<5;g++){const m=328+g*33,p=148+d*23;s.fillStyle=e==="gale_feather"?"#f59e0b":e==="clean_dispatch"?"#10b981":"#2dd4bf",s.fillRect(m,p,25,16)}s.fillStyle="#cbd5e1",s.font='700 14px "JetBrains Mono", monospace',s.fillText(`LFP BESS RESERVES: ${i.toFixed(1)}%   |   HELIPAD: ${e==="touchdown"||e==="gale_feather"?"OCCUPIED":"CLEAR"}`,18,272),s.fillStyle="#0f2942",s.fillRect(18,284,476,18),s.fillStyle=e==="gale_feather"?"#f59e0b":"#10b981",s.fillRect(18,284,Math.max(24,476*Math.min(100,Math.max(10,i))/100),18)}class ai{constructor(e){l(this,"hvdcGroup");l(this,"offshoreGroup");l(this,"hvdcWorldPos");l(this,"reg");l(this,"helipadGroup",new oe);l(this,"helipadGlowRingMat");l(this,"helipadStrobeMat");l(this,"scadaCanvas");l(this,"scadaCtx");l(this,"scadaTexture");l(this,"lastScadaSig","");l(this,"engineerRoot",new oe);l(this,"engineerTorso",new oe);l(this,"engineerHead",new oe);l(this,"engineerEyesGroup",new oe);l(this,"engineerLeftArm",new oe);l(this,"engineerRightArm",new oe);l(this,"engineerLeftForearm",new oe);l(this,"engineerRightForearm",new oe);l(this,"wandMat");l(this,"helicopterRoot",new oe);l(this,"mainRotorPivot",new oe);l(this,"tailRotorPivot",new oe);l(this,"rotorBlurMat");l(this,"landingBeamMat");l(this,"strobeWhiteMat");l(this,"mainRotorAngle",0);l(this,"tailRotorAngle",0);l(this,"collectorGroup",new oe);l(this,"collectorPaths",[]);l(this,"collectorCableMat");l(this,"hvdcPulseInst");l(this,"hvdcPulseMat");l(this,"pulseCount",36);l(this,"pulseOffsets",new Float32Array(36));l(this,"pulsePathIndex",new Uint8Array(36));l(this,"pulseClock",0);l(this,"galeGroup",new oe);l(this,"galeStreakMat");l(this,"galeMeshes",[]);l(this,"galeBasePos");l(this,"galeSpeeds");l(this,"cleanHaloGroup",new oe);l(this,"cleanHaloInnerMat");l(this,"cleanHaloOuterMat");l(this,"cleanBessAuraMat");l(this,"cleanRingInnerMesh");l(this,"cleanRingOuterMesh");l(this,"tmpObj",new Do);l(this,"tmpVecA",new O);l(this,"tmpVecB",new O);l(this,"tmpColor",new K);this.hvdcGroup=e.hvdcGroup,this.offshoreGroup=e.offshoreGroup,this.hvdcWorldPos=e.hvdcWorldPos.clone(),this.reg=e.registry,this.helipadGlowRingMat=new Ce({color:"#22c55e",side:De,transparent:!0,opacity:.92,depthWrite:!1}),this.helipadStrobeMat=new k({color:"#4ade80",emissive:"#22c55e",emissiveIntensity:2.2,roughness:.2,metalness:.1}),this.reg.trackMany([this.helipadGlowRingMat,this.helipadStrobeMat]),this.buildHelipadAssembly(),this.scadaCanvas=document.createElement("canvas"),this.scadaCanvas.width=512,this.scadaCanvas.height=320,this.scadaCtx=this.scadaCanvas.getContext("2d"),this.scadaCtx&&po(this.scadaCtx,"approach",9.8,155.9,64),this.scadaTexture=new Yt(this.scadaCanvas),this.scadaTexture.colorSpace=lt,this.scadaTexture.needsUpdate=!0,this.reg.track(this.scadaTexture),this.buildScadaCatwalkAndConsole(),this.wandMat=new k({color:"#fb923c",emissive:"#ff6b00",emissiveIntensity:2.4,roughness:.2,metalness:.1}),this.reg.track(this.wandMat),this.buildOffshoreEngineer(),this.rotorBlurMat=new Ce({color:"#cbd5e1",transparent:!0,opacity:.42,side:De,depthWrite:!1}),this.landingBeamMat=new Ce({color:"#fef3c7",transparent:!0,opacity:.16,blending:nt,side:De,depthWrite:!1}),this.strobeWhiteMat=new k({color:"#ffffff",emissive:"#f8fafc",emissiveIntensity:2.6,roughness:.15,metalness:.1}),this.reg.trackMany([this.rotorBlurMat,this.landingBeamMat,this.strobeWhiteMat]),this.buildAirbusH145Helicopter(),this.collectorCableMat=new k({color:"#0e7490",emissive:"#06b6d4",emissiveIntensity:.65,roughness:.35,metalness:.55});const t=new ne(.32,10,8);t.scale(1.9,.72,.72),this.hvdcPulseMat=new Ce({color:"#34d399",transparent:!0,opacity:.94}),this.reg.trackMany([this.collectorCableMat,t,this.hvdcPulseMat]),this.hvdcPulseInst=new qe(t,this.hvdcPulseMat,this.pulseCount),this.hvdcPulseInst.frustumCulled=!1,this.offshoreGroup.add(this.collectorGroup,this.hvdcPulseInst);for(let r=0;r<this.pulseCount;r++)this.pulseOffsets[r]=r/this.pulseCount%1,this.pulsePathIndex[r]=r%6;const o=ii(this.reg);this.galeStreakMat=new Ce({map:o,color:"#fbbf24",transparent:!0,opacity:0,blending:nt,side:De,depthWrite:!1}),this.reg.track(this.galeStreakMat);const i=18;this.galeBasePos=new Float32Array(i*3),this.galeSpeeds=new Float32Array(i),this.buildGaleWindStreaks(i),this.cleanHaloInnerMat=new Ce({color:"#10b981",side:De,transparent:!0,opacity:.16,depthWrite:!1}),this.cleanHaloOuterMat=new Ce({color:"#34d399",side:De,transparent:!0,opacity:.12,depthWrite:!1}),this.cleanBessAuraMat=new Ce({color:"#2dd4bf",transparent:!0,opacity:.1,blending:nt,side:De,depthWrite:!1}),this.reg.trackMany([this.cleanHaloInnerMat,this.cleanHaloOuterMat,this.cleanBessAuraMat]);const{innerMesh:a,outerMesh:n}=this.buildCleanGridHalo();this.cleanRingInnerMesh=a,this.cleanRingOuterMesh=n}buildHelipadAssembly(){this.helipadGroup.position.set(Ne,Se-.14,Be),this.hvdcGroup.add(this.helipadGroup);const e=si(this.reg),t=new k({color:"#1e293b",roughness:.55,metalness:.55}),o=new k({map:e,roughness:.62,metalness:.12,emissive:"#064e3b",emissiveIntensity:.22}),i=new k({color:"#eab308",roughness:.42,metalness:.35}),a=new k({color:"#94a3b8",roughness:.5,metalness:.65});this.reg.trackMany([t,o,i,a]);const n=new $(2.55,2.48,.28,32),r=new f(n,[t,o,t]);r.castShadow=!0,r.receiveShadow=!0,this.helipadGroup.add(r);const c=new vt(2.38,2.58,48);c.rotateX(-Math.PI/2);const h=new f(c,this.helipadGlowRingMat);h.position.y=.15,this.helipadGroup.add(h);const u=new Ct(2.74,.048,8,36);u.rotateX(Math.PI/2);const d=new f(u,a);d.position.y=.08,this.helipadGroup.add(d);const g=new ne(.085,8,6);for(let w=0;w<12;w++){const v=w/12*Math.PI*2,y=new f(g,this.helipadStrobeMat);y.position.set(Math.cos(v)*2.48,.18,Math.sin(v)*2.48),this.helipadGroup.add(y)}const m=new $(.11,.13,3.1,8),p=[[-1.35,-1.25,.25,-.35],[1.15,-1.35,-.32,-.25],[-1.35,1.25,.25,.35],[1.15,1.35,-.32,.25]];for(const[w,v,y,b]of p){const M=new f(m,i);M.position.set(w,-1.45,v),M.rotation.set(b,0,y),this.helipadGroup.add(M)}this.reg.trackMany([n,c,u,g,m])}buildScadaCatwalkAndConsole(){const e=new oe;e.position.set(-1.55,6.45,2.35),this.hvdcGroup.add(e);const t=new k({color:"#334155",roughness:.62,metalness:.52}),o=new k({color:"#facc15",roughness:.42,metalness:.32}),i=new k({color:"#1e293b",roughness:.38,metalness:.72}),a=new k({color:"#2dd4bf",emissive:"#14b8a6",emissiveIntensity:1.5,roughness:.2,metalness:.2}),n=new Ce({map:this.scadaTexture});this.reg.trackMany([t,o,i,a,n]);const r=new B(5.1,.18,2.75),c=new f(r,t);c.receiveShadow=!0,c.castShadow=!0,e.add(c);const h=new B(.22,2.75,.22);for(const N of[-2.1,0,2.1]){const x=new f(h,o);x.position.set(N,-1.42,.95),e.add(x)}const u=new $(.036,.036,.88,6),d=new $(.032,.032,2.65,6);d.rotateX(Math.PI/2);for(const N of[-2.48,2.48]){const x=new f(d,o);x.position.set(N,.94,0),e.add(x);for(const D of[-1.25,0,1.25]){const F=new f(u,o);F.position.set(N,.52,D),e.add(F)}}const g=new B(5.04,.12,.06),m=new f(g,o);m.position.set(0,.16,1.34),e.add(m);const p=new oe;p.position.set(-1.15,.09,-.22),p.rotation.y=-.32,e.add(p);const w=new B(1.38,.92,.68),v=new f(w,i);v.position.set(0,.46,0),v.castShadow=!0;const y=new B(1.48,.12,.82),b=new f(y,i);b.position.set(0,.92,.08),b.rotation.x=.16;const M=new B(1.34,.055,.06),C=new f(M,a);C.position.set(0,.98,.44);const G=new B(1.66,1.06,.16),A=new f(G,i);A.position.set(0,1.48,-.06),A.rotation.x=-.14,A.castShadow=!0;const P=new Ft(1.52,.94),j=new f(P,n);j.position.set(0,1.48,.032),j.rotation.x=-.14,p.add(v,b,C,A,j),this.reg.trackMany([r,h,u,d,g,w,y,M,G,P])}buildOffshoreEngineer(){this.engineerRoot.position.set(-.92,6.54,2.48),this.hvdcGroup.add(this.engineerRoot);const e=new k({color:"#1e293b",roughness:.72,metalness:.15}),t=new k({color:"#172e4f",roughness:.68,metalness:.08}),o=new k({color:"#facc15",emissive:"#713f12",emissiveIntensity:.16,roughness:.48,metalness:.06}),i=new k({color:"#f1f5f9",emissive:"#cbd5e1",emissiveIntensity:.35,roughness:.24,metalness:.65}),a=new k({color:"#f97316",roughness:.5,metalness:.06}),n=new k({color:"#f4c6a0",emissive:"#522f18",emissiveIntensity:.18,roughness:.56,metalness:.02}),r=new k({color:"#f09c86",emissive:"#59231a",emissiveIntensity:.12,roughness:.65,metalness:0}),c=new k({color:"#2b1d14",roughness:.75,metalness:.05}),h=new k({color:"#f8fafc",emissive:"#334155",emissiveIntensity:.14,roughness:.26,metalness:.15}),u=new k({color:"#0ea5e9",emissive:"#0284c7",emissiveIntensity:.45,roughness:.3,metalness:.2}),d=new k({color:"#ffffff",emissive:"#e2e8f0",emissiveIntensity:.25,roughness:.2,metalness:0}),g=new k({color:"#1e3a5f",roughness:.18,metalness:.1}),m=new Ce({color:"#020617"}),p=new Ce({color:"#ffffff"}),w=new k({color:"#b4534a",emissive:"#5c2320",emissiveIntensity:.15,roughness:.45}),v=new k({color:"#334155",roughness:.65,metalness:.12}),y=new k({color:"#0f172a",roughness:.55,metalness:.35});this.reg.trackMany([e,t,o,i,a,n,r,c,h,u,d,g,m,p,w,v,y]);const b=new B(.16,.15,.27),M=new $(.095,.082,.74,12),C=new $(.091,.088,.06,12);for(const pe of[-.125,.125]){const ae=new f(b,e);ae.position.set(pe,.075,.035),ae.castShadow=!0;const he=new f(M,t);he.position.set(pe,.51,0),he.castShadow=!0;const Xe=new f(C,i);Xe.position.set(pe,.31,0),this.engineerRoot.add(ae,he,Xe)}this.engineerTorso.position.set(0,.88,0),this.engineerRoot.add(this.engineerTorso);const G=new B(.42,.22,.24),A=new f(G,t);A.position.set(0,.08,0),A.castShadow=!0;const P=new B(.46,.44,.26),j=new f(P,o);j.position.set(0,.36,0),j.castShadow=!0;const N=new B(.475,.055,.275),x=new f(N,i);x.position.set(0,.25,0);const D=new B(.475,.055,.275),F=new f(D,i);F.position.set(0,.44,0);const Y=new B(.055,.42,.275),_=new f(Y,i);_.position.set(-.13,.37,0);const J=new f(Y,i);J.position.set(.13,.37,0);const q=new Ct(.14,.042,8,16);q.rotateX(Math.PI/2);const Z=new f(q,a);Z.position.set(0,.58,.01);const Q=new B(.065,.11,.04),V=new f(Q,y);V.position.set(-.15,.46,.145);const te=new $(.072,.082,.13,12),se=new f(te,n);se.position.set(0,.64,0),this.engineerTorso.add(A,j,x,F,_,J,Z,V,se),this.engineerHead.position.set(0,.84,.01),this.engineerTorso.add(this.engineerHead);const U=new ne(.195,22,16),W=new f(U,n);W.scale.set(.95,1.07,.96),W.castShadow=!0,this.engineerHead.add(W);const L=new ne(.202,18,12,0,Math.PI*2,0,Math.PI*.44),X=new f(L,c);X.position.set(0,.025,-.058),X.rotation.x=-.68,this.engineerHead.add(X);const R=new ne(.218,22,14,0,Math.PI*2,0,Math.PI*.45),H=new f(R,h);H.position.set(0,.068,-.028),H.rotation.x=-.48,H.castShadow=!0,this.engineerHead.add(H);const I=new B(.052,.04,.25),de=new f(I,u);de.position.set(0,.255,-.095),de.rotation.x=-.44,this.engineerHead.add(de);const ue=new $(.2,.215,.022,16,1,!1,-.95,1.9),ge=new f(ue,h);ge.position.set(0,.162,.048),ge.rotation.x=-.36,this.engineerHead.add(ge),this.engineerEyesGroup.position.set(0,.024,.168),this.engineerHead.add(this.engineerEyesGroup);const we=new ne(.031,12,10),ve=new ne(.018,10,8),Re=new ne(.01,8,8),_e=new ne(.006,6,6);for(const pe of[-.064,.064]){const ae=new oe;ae.position.set(pe,0,0);const he=new f(we,d);he.scale.set(1.06,.92,.52);const Xe=new f(ve,g);Xe.position.set(0,0,.014),Xe.scale.set(1,1,.55);const st=new f(Re,m);st.position.set(0,0,.021),st.scale.set(1,1,.45);const ct=new f(_e,p);ct.position.set(.008,.008,.026),ae.add(he,Xe,st,ct),this.engineerEyesGroup.add(ae)}const Pe=new B(.058,.013,.014),Le=new f(Pe,c);Le.position.set(-.064,.068,.172),Le.rotation.z=.14;const Fe=new f(Pe,c);Fe.position.set(.064,.068,.172),Fe.rotation.z=-.14,this.engineerHead.add(Le,Fe);const Ve=new ne(.024,10,8),ke=new f(Ve,n);ke.position.set(0,-.014,.188),ke.scale.set(.85,1.15,.95),this.engineerHead.add(ke);const Ee=new ne(.028,10,8);for(const pe of[-.092,.092]){const ae=new f(Ee,r);ae.position.set(pe,-.024,.148),ae.scale.set(1.1,.72,.4),this.engineerHead.add(ae)}const We=new Ct(.044,.0095,8,16,Math.PI*.8),ze=new f(We,w);ze.position.set(0,-.056,.168),ze.rotation.z=Math.PI*1.1,this.engineerHead.add(ze);const Ge=new B(.044,.012,.01),be=new f(Ge,d);be.position.set(0,-.078,.169),this.engineerHead.add(be);const He=new $(.046,.046,.042,12);He.rotateZ(Math.PI/2);for(const pe of[-.192,.192]){const ae=new f(He,y);ae.position.set(pe,.004,-.012),this.engineerHead.add(ae)}const E=new $(.068,.062,.32,10);E.translate(0,-.15,0);const Te=new $(.066,.066,.045,10),me=new $(.058,.052,.28,10);me.translate(0,-.13,0);const ce=new ne(.054,10,8),ie=new $(.022,.022,.12,8),re=new $(.028,.026,.34,10),fe=(pe,ae,he)=>{ae.position.set(pe*.285,.52,0),this.engineerTorso.add(ae);const Xe=new f(E,o);Xe.castShadow=!0;const st=new f(Te,i);st.position.set(0,-.22,0),ae.add(Xe,st),he.position.set(0,-.3,0),ae.add(he);const ct=new f(me,t);ct.castShadow=!0;const Zt=new f(ce,v);Zt.position.set(0,-.28,0);const St=new oe;St.position.set(0,-.31,.02),St.rotation.x=Math.PI;const Kt=new f(ie,y);Kt.position.set(0,.05,0);const qt=new f(re,this.wandMat);qt.position.set(0,.28,0),St.add(Kt,qt),he.add(ct,Zt,St)};fe(-1,this.engineerLeftArm,this.engineerLeftForearm),fe(1,this.engineerRightArm,this.engineerRightForearm),this.engineerRoot.scale.setScalar(1.12),this.reg.trackMany([b,M,C,G,P,N,D,Y,q,Q,te,U,L,R,I,ue,we,ve,Re,_e,Pe,Ve,Ee,We,Ge,He,E,Te,me,ce,ie,re])}buildAirbusH145Helicopter(){this.hvdcGroup.add(this.helicopterRoot);const e=new k({color:"#f97316",emissive:"#7c2d12",emissiveIntensity:.14,roughness:.24,metalness:.22}),t=new k({color:"#f8fafc",roughness:.26,metalness:.18}),o=new k({color:"#1e293b",roughness:.42,metalness:.65}),i=new k({color:"#0c2742",emissive:"#0ea5e9",emissiveIntensity:.18,roughness:.08,metalness:.88}),a=new k({color:"#0f172a",roughness:.32,metalness:.55}),n=new k({color:"#facc15",emissive:"#ca8a04",emissiveIntensity:.35,roughness:.3,metalness:.15}),r=new k({color:"#0ea5e9",emissive:"#0369a1",emissiveIntensity:.28,roughness:.28,metalness:.25}),c=new k({color:"#ef4444",emissive:"#ef4444",emissiveIntensity:2.4,roughness:.2}),h=new k({color:"#22c55e",emissive:"#22c55e",emissiveIntensity:2.4,roughness:.2});this.reg.trackMany([e,t,o,i,a,n,r,c,h]);const u=new $(.065,.065,2.38,10);u.rotateX(Math.PI/2);const d=new $(.055,.065,.32,8),g=new $(.045,.05,.62,8);for(const ie of[-.66,.66]){const re=new f(u,o);re.position.set(ie,.065,.1),re.castShadow=!0;const fe=new f(d,o);fe.position.set(ie,.16,1.36),fe.rotation.x=.72;for(const pe of[-.45,.62]){const ae=new f(g,o);ae.position.set(ie*.84,.34,pe),ae.rotation.z=ie>0?.34:-.34,this.helicopterRoot.add(ae)}this.helicopterRoot.add(re,fe)}const m=new jt;m.moveTo(-1.28,.56),m.lineTo(1.22,.52),m.quadraticCurveTo(1.88,.58,1.94,.82),m.quadraticCurveTo(1.85,1.18,1.05,1.44),m.lineTo(-.98,1.44),m.quadraticCurveTo(-1.42,1.34,-1.52,.92),m.quadraticCurveTo(-1.48,.64,-1.28,.56);const p=new Xt(m,{depth:1.08,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.14,bevelThickness:.14});p.translate(0,0,-.54),p.rotateY(-Math.PI/2),oi(p,.32),p.computeVertexNormals();const w=new f(p,t);w.castShadow=!0,w.receiveShadow=!0,this.helicopterRoot.add(w);const v=new B(1.18,.34,2.38),y=new f(v,e);y.position.set(0,1.38,-.06),y.castShadow=!0;const b=new ne(.46,16,12),M=new f(b,e);M.scale.set(1.28,.72,1.15),M.position.set(0,.78,1.66);const C=new B(1.12,.18,2.55),G=new f(C,o);G.position.set(0,.52,.15);const A=new B(1.38,.18,1.92),P=new f(A,e);P.position.set(0,.74,-.05);const j=new B(1.39,.065,1.75),N=new f(j,r);N.position.set(0,.86,-.04);const x=new ne(.7,20,14,0,Math.PI*2,0,Math.PI*.64),D=new f(x,i);D.scale.set(1.04,.78,1.38),D.position.set(0,1.04,1.18),D.rotation.x=.24;const F=new B(1.44,.34,.96),Y=new f(F,i);Y.position.set(0,1.11,-.14);const _=new B(1.42,.36,.66),J=new f(_,i);J.position.set(0,1.08,.86);const q=new ne(.15,10,8),Z=new f(q,t);Z.position.set(.22,1.12,.92);const Q=new $(.2,.22,1.12,12);Q.rotateX(Math.PI/2);const V=new $(.085,.1,.26,8);V.rotateX(Math.PI/2);for(const ie of[-.28,.28]){const re=new f(Q,e);re.position.set(ie,1.56,-.12);const fe=new f(V,o);fe.position.set(ie,1.54,-.74),this.helicopterRoot.add(re,fe)}const te=new $(.04,.04,.42,8);te.rotateZ(Math.PI/2);const se=new f(te,o);se.position.set(.76,1.24,.34),this.helicopterRoot.add(y,M,G,P,N,D,Y,J,Z,se);const U=new $(.11,.26,2.38,12);U.rotateX(Math.PI/2);const W=new f(U,e);W.position.set(0,1.14,-2.35),W.castShadow=!0;const L=new $(.16,.21,.72,12);L.rotateX(Math.PI/2);const X=new f(L,t);X.position.set(0,1.14,-2.02);const R=new B(1.18,.055,.28),H=new f(R,e);H.position.set(0,1.14,-2.68);const I=new B(.045,.32,.32);for(const ie of[-.59,.59]){const re=new f(I,t);re.position.set(ie,1.14,-2.68),this.helicopterRoot.add(re)}const de=new B(.13,.86,.52),ue=new f(de,e);ue.position.set(0,1.68,-3.52),ue.rotation.x=-.34,ue.castShadow=!0;const ge=new Ct(.32,.075,10,24);ge.rotateY(Math.PI/2);const we=new f(ge,t);we.position.set(0,1.24,-3.48),this.tailRotorPivot.position.set(0,1.24,-3.48);const ve=new B(.035,.48,.065),Re=new f(ve,a),_e=new f(ve,a);_e.rotation.x=Math.PI/2,this.tailRotorPivot.add(Re,_e),this.helicopterRoot.add(W,X,H,ue,we,this.tailRotorPivot);const Pe=new $(.09,.12,.48,12),Le=new f(Pe,o);Le.position.set(0,1.72,.06),this.helicopterRoot.add(Le),this.mainRotorPivot.position.set(0,1.94,.06),this.helicopterRoot.add(this.mainRotorPivot);const Fe=new $(.19,.21,.12,14),Ve=new f(Fe,o);this.mainRotorPivot.add(Ve);const ke=new B(.14,.028,2.15),Ee=new B(.145,.032,.26);for(let ie=0;ie<4;ie++){const re=new oe;re.rotation.y=ie*Math.PI/2;const fe=new f(ke,a);fe.position.set(0,0,1.18),fe.castShadow=!0;const pe=new f(Ee,n);pe.position.set(0,0,2.26),re.add(fe,pe),this.mainRotorPivot.add(re)}const We=new vt(.36,2.38,36);We.rotateX(-Math.PI/2);const ze=new f(We,this.rotorBlurMat);ze.position.y=.015,this.mainRotorPivot.add(ze);const Ge=new ne(.06,8,6),be=new f(Ge,c);be.position.set(-.72,.84,.25);const He=new f(Ge,h);He.position.set(.72,.84,.25);const E=new f(Ge,this.strobeWhiteMat);E.position.set(0,2.12,-3.68);const Te=new f(Ge,this.strobeWhiteMat);Te.position.set(0,.62,1.98);const me=new ts(.55,2.25,14,1,!0);me.translate(0,-1.12,0);const ce=new f(me,this.landingBeamMat);ce.position.set(0,.54,1.82),ce.rotation.x=-.35,this.helicopterRoot.add(be,He,E,Te,ce),this.helicopterRoot.scale.setScalar(.96),this.reg.trackMany([u,d,g,p,v,b,C,A,j,x,F,_,q,Q,V,te,U,L,R,I,de,ge,ve,Pe,Fe,ke,Ee,We,Ge,me])}buildGaleWindStreaks(e){const t=new Ft(14.5,.68);this.reg.track(t);let o=77421;const i=()=>(o=o*1664525+1013904223>>>0,o/4294967295);for(let a=0;a<e;a++){const n=-46+i()*82,r=4.2+i()*11.2,c=-18+i()*62;this.galeBasePos[a*3]=n,this.galeBasePos[a*3+1]=r,this.galeBasePos[a*3+2]=c,this.galeSpeeds[a]=24+i()*18;const h=new f(t,this.galeStreakMat);h.position.set(n,r,c),h.rotation.x=-.35+(i()-.5)*.25,h.scale.set(.75+i()*.75,.8+i()*.5,1),this.galeMeshes.push(h),this.galeGroup.add(h)}this.galeGroup.visible=!1,this.offshoreGroup.add(this.galeGroup)}buildCleanGridHalo(){this.hvdcGroup.add(this.cleanHaloGroup);const e=new vt(5.6,6.15,48);e.rotateX(-Math.PI/2);const t=new f(e,this.cleanHaloInnerMat);t.position.set(.2,.36,.2);const o=new vt(7.2,7.62,56);o.rotateX(-Math.PI/2);const i=new f(o,this.cleanHaloOuterMat);i.position.set(.2,.34,.2);const a=new $(.95,1.15,3.1,20,1,!0),n=new f(a,this.cleanBessAuraMat);return n.position.set(2.9,5.2,-1.65),this.cleanHaloGroup.add(t,i,n),this.reg.trackMany([e,o,a]),{innerMesh:t,outerMesh:i}}syncTurbineCollectorLinks(e,t,o){for(const n of this.collectorPaths)n.mesh.geometry.dispose(),this.collectorGroup.remove(n.mesh);if(this.collectorPaths.length=0,o<=0)return;const i=[];for(let n=0;n<o;n++){const r=e[n]-this.hvdcWorldPos.x,c=t[n]-this.hvdcWorldPos.z;i.push({idx:n,distSq:r*r+c*c})}i.sort((n,r)=>n.distSq-r.distSq);const a=Math.min(6,i.length);for(let n=0;n<a;n++){const r=i[n].idx,c=e[r],h=t[r],u=this.hvdcWorldPos.x+(n%2===0?-1.4:1.4),d=this.hvdcWorldPos.z-2.6,g=(c+u)*.5,m=(h+d)*.5,p=new ko([new O(c,1.55,h),new O(c*.72+u*.28,.95,h*.72+d*.28),new O(g,1.35+n%3*.25,m),new O(u,3.65,d)]),w=new It(p,22,.095,6,!1),v=new f(w,this.collectorCableMat);this.collectorGroup.add(v),this.collectorPaths.push({curve:p,mesh:v})}for(let n=0;n<this.pulseCount;n++)this.pulsePathIndex[n]=n%Math.max(1,this.collectorPaths.length)}syncScadaReadout(e,t,o,i){const a=`${e}|${t.toFixed(1)}|${Math.round(o)}|${Math.round(i)}`;a===this.lastScadaSig||!this.scadaCtx||(this.lastScadaSig=a,po(this.scadaCtx,e,t,o,i),this.scadaTexture.needsUpdate=!0)}update(e,t){const o=t.simTimeSec;this.helicopterRoot.position.set(t.heliPosX,t.heliPosY,t.heliPosZ),this.helicopterRoot.rotation.set(t.heliPitchRad,t.heliYawRad,t.heliRollRad,"YXZ"),e>0&&(this.mainRotorAngle=(this.mainRotorAngle+e*(2.6+t.heliMainRotorRpmNorm*22))%(Math.PI*2),this.tailRotorAngle=(this.tailRotorAngle+e*(4+t.heliTailRotorRpmNorm*36))%(Math.PI*2)),this.mainRotorPivot.rotation.y=this.mainRotorAngle,this.tailRotorPivot.rotation.x=this.tailRotorAngle,this.rotorBlurMat.opacity=t.heliRotorBlurOpacity,this.landingBeamMat.opacity=t.heliLandingLightIntensity*.055;const i=Math.sin(o*8.5)>.55?3.2:.7;this.strobeWhiteMat.emissiveIntensity=i,this.engineerRoot.rotation.y=t.engineerBodyYawRad,this.engineerTorso.position.y=.88+t.engineerBreathOffset,this.engineerHead.rotation.set(t.engineerHeadPitchRad,t.engineerHeadYawRad,0,"YXZ"),this.engineerEyesGroup.scale.y=t.engineerBlinkScaleY,this.engineerLeftArm.rotation.set(t.engineerLeftArmPitch,0,t.engineerLeftArmRoll,"ZYX"),this.engineerRightArm.rotation.set(t.engineerRightArmPitch,0,t.engineerRightArmRoll,"ZYX"),this.engineerLeftForearm.rotation.set(-.18,0,t.engineerLeftForearmBend,"ZYX"),this.engineerRightForearm.rotation.set(-.18,0,t.engineerRightForearmBend,"ZYX"),t.engineerWandMode==="dispatch"?(this.wandMat.color.set("#34d399"),this.wandMat.emissive.set("#10b981")):t.engineerWandMode==="alert"?(this.wandMat.color.set("#fbbf24"),this.wandMat.emissive.set("#f59e0b")):(this.wandMat.color.set("#fb923c"),this.wandMat.emissive.set("#ff6b00")),this.wandMat.emissiveIntensity=.6+t.engineerWandGlow*2.1,this.applyHelipadColorMode(t.helipadRingColorMode,o);const a=this.collectorPaths.length;if(a>0){e>0&&(this.pulseClock+=e*t.hvdcPulseSpeed),t.phase==="gale_feather"?(this.hvdcPulseMat.color.set("#fbbf24"),this.collectorCableMat.emissive.set("#d97706")):t.phase==="clean_dispatch"?(this.hvdcPulseMat.color.set("#34d399"),this.collectorCableMat.emissive.set("#10b981")):(this.hvdcPulseMat.color.set("#2dd4bf"),this.collectorCableMat.emissive.set("#06b6d4")),this.hvdcPulseMat.opacity=.35+t.hvdcPulseIntensity*.62,this.collectorCableMat.emissiveIntensity=.3+t.hvdcPulseIntensity*.85;for(let c=0;c<this.pulseCount;c++){const h=this.collectorPaths[this.pulsePathIndex[c]%a],u=(this.pulseOffsets[c]+this.pulseClock)%1,d=Math.min(.999,u+.02);h.curve.getPointAt(u,this.tmpVecA),h.curve.getPointAt(d,this.tmpVecB),this.tmpObj.position.copy(this.tmpVecA),this.tmpObj.lookAt(this.tmpVecB);const g=.72+Math.sin(u*Math.PI)*.55;this.tmpObj.scale.set(g,g,g),this.tmpObj.updateMatrix(),this.hvdcPulseInst.setMatrixAt(c,this.tmpObj.matrix)}this.hvdcPulseInst.instanceMatrix.needsUpdate=!0}const n=t.galeStreakOpacity>.02;if(this.galeGroup.visible=n,n){this.galeStreakMat.opacity=t.galeStreakOpacity;for(let c=0;c<this.galeMeshes.length;c++){const h=this.galeMeshes[c],u=this.galeBasePos[c*3],d=this.galeBasePos[c*3+1],g=this.galeBasePos[c*3+2],p=(u+o*this.galeSpeeds[c]+48)%88-48;h.position.set(p,d+Math.sin(o*3.8+c)*.35,g)}}const r=t.cleanHaloOpacity;if(this.cleanHaloGroup.visible=r>.02,this.cleanHaloGroup.visible){const c=1+Math.sin(o*2.6)*.055,h=1+Math.sin(o*2.6-.9)*.07;this.cleanRingInnerMesh.scale.set(c,1,c),this.cleanRingOuterMesh.scale.set(h,1,h),this.cleanHaloInnerMat.opacity=r*.72,this.cleanHaloOuterMat.opacity=r*.52,this.cleanBessAuraMat.opacity=r*.44}}applyHelipadColorMode(e,t){const o=.78+Math.sin(t*4.2)*.22;e==="gale_amber"?(this.tmpColor.set("#f59e0b"),this.helipadGlowRingMat.color.copy(this.tmpColor),this.helipadStrobeMat.color.set("#fbbf24"),this.helipadStrobeMat.emissive.set("#f59e0b"),this.helipadStrobeMat.emissiveIntensity=1.6+Math.sin(t*7.5)*1.1,this.helipadGlowRingMat.opacity=.72+Math.sin(t*7.5)*.22):e==="touchdown_lock"?(this.tmpColor.set("#34d399"),this.helipadGlowRingMat.color.copy(this.tmpColor),this.helipadStrobeMat.color.set("#6ee7b7"),this.helipadStrobeMat.emissive.set("#10b981"),this.helipadStrobeMat.emissiveIntensity=2.6,this.helipadGlowRingMat.opacity=.96):e==="clean_emerald"?(this.tmpColor.set("#10b981"),this.helipadGlowRingMat.color.copy(this.tmpColor),this.helipadStrobeMat.color.set("#34d399"),this.helipadStrobeMat.emissive.set("#10b981"),this.helipadStrobeMat.emissiveIntensity=2.4*o,this.helipadGlowRingMat.opacity=.92):(this.tmpColor.set("#22c55e"),this.helipadGlowRingMat.color.copy(this.tmpColor),this.helipadStrobeMat.color.set("#4ade80"),this.helipadStrobeMat.emissive.set("#22c55e"),this.helipadStrobeMat.emissiveIntensity=2.1*o,this.helipadGlowRingMat.opacity=.86*o)}dispose(){for(const e of this.collectorPaths)e.mesh.geometry.dispose(),this.collectorGroup.remove(e.mesh);this.collectorPaths.length=0}}const Ae=30,wt=new O(-19.5,-25.5,-13),Ke=new O(-21.5,0,38.5),At=-.94,Dt=54.15,kt=2.85,ni={golden:17.25,noon:12.5,night:20.5};function Qe(s,e,t){const o=(e+180)/360*Math.PI*2,i=(90-s)/180*Math.PI;return t.set(-Math.cos(o)*Math.sin(i),Math.cos(i),Math.sin(o)*Math.sin(i)),t.normalize()}function zo(s,e=.25){const t=s.getAttribute("position"),o=s.getAttribute("uv");if(!(!t||!o)){for(let i=0;i<t.count;i++){const a=t.getX(i),n=t.getY(i),r=t.getZ(i);o.setXY(i,(a+r*.5)*e+.5,n*e+.5)}o.needsUpdate=!0}}function ri(){const s=[new z(.01,-1.6),new z(.54,-1.6),new z(.5,0),new z(.47,1.05),new z(.76,1.12),new z(.76,1.32),new z(.56,1.35),new z(.44,1.88),new z(.49,1.94),new z(.42,2.02),new z(.01,2.02)],e=new Et(s,18);return e.computeVertexNormals(),e}function li(){const s=[new z(.41,2),new z(.39,3.6),new z(.405,3.64),new z(.385,3.68),new z(.34,5.4),new z(.352,5.44),new z(.335,5.48),new z(.28,7.15),new z(.3,7.28),new z(.01,7.28)],e=new Et(s,18);return e.computeVertexNormals(),e}function ci(){const s=new jt;s.moveTo(-1.15,-.34),s.lineTo(.82,-.34),s.quadraticCurveTo(1.16,-.32,1.2,-.06),s.lineTo(1.2,.28),s.quadraticCurveTo(1.12,.46,.8,.48),s.lineTo(-.88,.48),s.quadraticCurveTo(-1.18,.44,-1.24,.14),s.lineTo(-1.24,-.18),s.quadraticCurveTo(-1.24,-.34,-1.15,-.34);const e=new Xt(s,{depth:.78,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.08,bevelThickness:.08});return e.translate(0,0,-.39),zo(e,.35),e.computeVertexNormals(),e}function hi(){const s=[],e=[],t=[],o=[];let i=0;const a=[new z(.005,.92),new z(.18,.72),new z(.32,.42),new z(.39,.06),new z(.36,-.24),new z(.005,-.24)],n=new Et(a,14);n.rotateZ(-Math.PI/2),n.computeVertexNormals(),(g=>{const m=g.getAttribute("position"),p=g.getAttribute("normal"),w=g.getAttribute("uv"),v=g.getIndex();for(let y=0;y<m.count;y++)s.push(m.getX(y),m.getY(y),m.getZ(y)),e.push(p.getX(y),p.getY(y),p.getZ(y)),t.push(w?w.getX(y):.5,w?w.getY(y):.5);if(v)for(let y=0;y<v.count;y++)o.push(v.getX(y)+i);else for(let y=0;y<m.count;y++)o.push(i+y);i+=m.count,g.dispose()})(n);const c=4.65,h=9,u=8;for(let g=0;g<3;g++){const m=g*Math.PI*2/3,p=Math.cos(m),w=Math.sin(m),v=i;for(let b=0;b<=h;b++){const M=b/h,C=.34+M*c,G=M<.16?.17+M*1.4:.4*Math.pow(1-(M-.16)/.86,.72)+.04,A=G*(M<.2?.42:.18+.12*(1-M)),P=(1-M)*.28+.04,j=Math.cos(P),N=Math.sin(P);for(let x=0;x<=u;x++){const D=x/u*Math.PI*2,F=Math.cos(D)*G*.5,Y=Math.sin(D)*A*.5+M*.12,_=Y*j-F*N,J=Y*N+F*j,q=C*p-J*w,Z=C*w+J*p,Q=.28+_;s.push(Q,q,Z),e.push(0,1,0),t.push(x/u,M)}}const y=u+1;for(let b=0;b<h;b++)for(let M=0;M<u;M++){const C=v+b*y+M,G=C+y,A=G+1,P=C+1;o.push(C,G,P),o.push(G,A,P)}i+=(h+1)*y}const d=new Mt;return d.setAttribute("position",new Ze(s,3)),d.setAttribute("normal",new Ze(e,3)),d.setAttribute("uv",new Ze(t,2)),d.setIndex(o),d.computeVertexNormals(),d}function go(s,e,t=12,o=28){const i=[],a=[],n=[];for(let h=0;h<=t;h++){const u=h/t,d=u*e,g=Math.sin(d),m=Math.cos(d);for(let p=0;p<=o;p++){const w=p/o*Math.PI*2,v=s*g*Math.cos(w),y=s*g*Math.sin(w),b=s*m;i.push(v,y,b),a.push(.5+.5*u*Math.cos(w),.5+.5*u*Math.sin(w))}}const r=o+1;for(let h=0;h<t;h++)for(let u=0;u<o;u++){const d=h*r+u,g=d+r,m=g+1,p=d+1;n.push(d,g,p),n.push(g,m,p)}const c=new Mt;return c.setAttribute("position",new Ze(i,3)),c.setAttribute("uv",new Ze(a,2)),c.setIndex(n),c.computeVertexNormals(),c}function wo(s,e,t){const o=[],i=[],a=[],n=[],r=[],u=s.windDirectionDeg*Math.PI/180,d=Math.cos(u),g=Math.sin(u),m=7.45,p=.0145,w=Math.max(12,s.streamwiseSpacingD*s.rotorDiameterM*.88*p),v=s.rotorDiameterM*.5*.023,y=(s.rows-1)*s.streamwiseSpacingD*s.rotorDiameterM*.5,b=(s.cols-1)*s.crosswindSpacingD*s.rotorDiameterM*.5;let M=0;for(const G of e.turbines){const A=(G.xM-y)*p,P=(G.yM-b)*p,N=(t?0:G.yawDeg)*Math.PI/180,x=.5*Math.pow(Math.cos(N),2)*Math.sin(N)*s.thrustCoeffCt,D=t?.88:Math.min(1,Math.max(.12,(G.wakeDeficitPct+14)/50)),F=M;for(let _=0;_<=12;_++){const J=_/12,q=.4+J*w,Z=J*s.streamwiseSpacingD*s.rotorDiameterM*.88,Q=1+1.45*s.wakeDecayK*Z/s.rotorDiameterM,V=v*Math.min(Q,1.48),se=x*Z/(1+s.wakeDecayK*Z/s.rotorDiameterM)*p*2.35,U=A+q*d-se*g,W=P+q*g+se*d;for(let L=0;L<=14;L++){const X=L/14*Math.PI*2,R=Math.cos(X),H=Math.sin(X),I=R*V,de=H*V*.82,ue=U-I*g,ge=Math.max(.75,m+de),we=W+I*d;o.push(ue,ge,we),i.push(J,L/14),a.push(J),n.push(D)}}const Y=15;for(let _=0;_<12;_++)for(let J=0;J<14;J++){const q=F+_*Y+J,Z=q+Y,Q=Z+1,V=q+1;r.push(q,Z,V),r.push(Z,Q,V)}M+=13*Y}const C=new Mt;return C.setAttribute("position",new Ze(o,3)),C.setAttribute("uv",new Ze(i,2)),C.setAttribute("aAxial",new Ze(a,1)),C.setAttribute("aDeficit",new Ze(n,1)),C.setIndex(r),C.computeVertexNormals(),C}class di{constructor(e){l(this,"runtime");l(this,"scene");l(this,"camera");l(this,"diurnalPmrem");l(this,"sunLight");l(this,"moonLight");l(this,"hemiLight");l(this,"offshoreFog");l(this,"orbitalGroup",new oe);l(this,"offshoreGroup",new oe);l(this,"earthPivot",new oe);l(this,"earthMat");l(this,"cloudDeckMat");l(this,"hubRingMat");l(this,"innerLimbMat");l(this,"outerLimbMat");l(this,"rossbyMat");l(this,"hvdcRibbonMat");l(this,"cycloneMat");l(this,"rossbyGroup",new oe);l(this,"rossbyPillarMat");l(this,"satelliteGroup",new oe);l(this,"cycloneHitMesh");l(this,"northSeaHubHitMesh");l(this,"cycloneCapMesh");l(this,"northSeaHubBeaconMesh");l(this,"offshoreSkyMat");l(this,"waterMat");l(this,"wakePlumeMat");l(this,"wakeGhostMat");l(this,"wakePlumeMesh");l(this,"wakeGhostMesh");l(this,"monopileInst");l(this,"towerInst");l(this,"nacelleInst");l(this,"rotorInst");l(this,"beaconInst");l(this,"turbineHitMesh");l(this,"selectedRingMesh");l(this,"hvdcHitMesh");l(this,"hvdcGroup");l(this,"bessSocBarMesh");l(this,"bessSocMat");l(this,"beaconMat");l(this,"ctvVesselGroup",new oe);l(this,"activityDirector");l(this,"livingActors");l(this,"onAutoPhaseChange");l(this,"lastSyncedPhase","approach");l(this,"reducedMotionQuery",null);l(this,"handleReducedMotionChange",()=>{this.activityDirector.setReducedMotion(!!this.reducedMotionQuery?.matches)});l(this,"camTargetPos",new O);l(this,"camTargetLook",new O);l(this,"camCurrentLook",new O(-4.5,-4,-6.5));l(this,"orbitYawOffset",0);l(this,"orbitPitchOffset",0);l(this,"orbitZoomFactor",1);l(this,"maxTurbines",64);l(this,"activeTurbineCount",20);l(this,"turbineIds",[]);l(this,"turbineWorldX",new Float32Array(64));l(this,"turbineWorldZ",new Float32Array(64));l(this,"turbineYawRad",new Float32Array(64));l(this,"turbineRotorSpin",new Float32Array(64));l(this,"turbineSpinSpeed",new Float32Array(64));l(this,"turbinePowerMw",new Float32Array(64));l(this,"turbineDeficitPct",new Float32Array(64));l(this,"lastRossbySig","");l(this,"lastWakeSig","");l(this,"lastScaleMode","orbital");l(this,"lastCameraPreset","horizon");l(this,"lastLightingKey","");l(this,"currentState",null);l(this,"dummyObj",new Do);l(this,"tmpVecA",new O);l(this,"tmpVecB",new O);l(this,"tmpVecC",new O);l(this,"tmpQuat",new To);l(this,"tmpEuler",new os(0,0,0,"YXZ"));l(this,"tmpColor",new K);l(this,"spaceBgColor",new K("#020611"));l(this,"calloutManager",new Ws);l(this,"calloutAnchors",[]);l(this,"ctvBoats",[[0,0,0,0]]);l(this,"isDisposed",!1);this.runtime=e,this.scene=e.scene,this.camera=e.camera;const t=e.registry;this.scene.background=new K("#020611"),this.offshoreFog=new vo("#1c2a48",.0014),this.diurnalPmrem=new ds(e.renderer,"vernal"),t.track(this.diurnalPmrem);const o=e.tierProfile.shadowMapSize;this.sunLight=new Qt("#ffb464",2.95),this.sunLight.position.set(-48,34,52),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(o,o),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=210,this.sunLight.shadow.camera.left=-52,this.sunLight.shadow.camera.right=52,this.sunLight.shadow.camera.top=52,this.sunLight.shadow.camera.bottom=-52,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.moonLight=new Qt("#9bb8eb",.25),this.moonLight.position.set(42,36,-32),this.scene.add(this.moonLight),this.hemiLight=new ss("#8db4e2","#172338",.85),this.scene.add(this.hemiLight);const i=so({size:256,preset:"brushed-titanium",normalStrength:.45,registry:t}),a=so({size:256,preset:"champagne-gold",normalStrength:.5,registry:t}),n=ps({size:256,cols:6,rows:3,normalStrength:.55,includeEmissive:!0,registry:t}),r=fs({size:256,normalStrength:.52,registry:t});this.scene.add(this.orbitalGroup),this.earthPivot.position.copy(wt),this.earthPivot.rotation.y=At,this.orbitalGroup.add(this.earthPivot);const c=e.renderTier==="balanced-swiftshader"?256:512,h=zs(c,t);this.earthMat=Bs(h),t.track(this.earthMat);const u=new ne(Ae,112,72);t.track(u);const d=new f(u,this.earthMat);d.receiveShadow=!0,this.earthPivot.add(d),this.cloudDeckMat=_s(.54);const g=new ne(Ae*1.012,80,52);t.trackMany([this.cloudDeckMat,g]);const m=new f(g,this.cloudDeckMat);this.earthPivot.add(m),this.innerLimbMat=mo({dayColorHex:"#38bdf8",terminatorColorHex:"#fb923c",intensity:.68,power:3.9,side:Ao}),this.outerLimbMat=mo({dayColorHex:"#0ea5e9",terminatorColorHex:"#f59e0b",intensity:1.04,power:3.5,side:bt}),t.trackMany([this.innerLimbMat,this.outerLimbMat]);const p=new ne(Ae*1.008,72,48),w=new ne(Ae*1.032,72,48);t.trackMany([p,w]),this.earthPivot.add(new f(p,this.innerLimbMat)),this.earthPivot.add(new f(w,this.outerLimbMat)),this.rossbyMat=io({mode:"streamline-ribbon",primaryColorHex:"#06b6d4",accentColorHex:"#fbbf24",opacity:.66,additive:!1}),this.rossbyPillarMat=new Ce({color:"#38bdf8",transparent:!0,opacity:.32,depthWrite:!1}),t.trackMany([this.rossbyMat,this.rossbyPillarMat]),this.earthPivot.add(this.rossbyGroup),this.cycloneMat=$s(),t.track(this.cycloneMat);const v=go(Ae+.22,.175,12,28);t.track(v),this.cycloneCapMesh=new f(v,this.cycloneMat),this.earthPivot.add(this.cycloneCapMesh);const y=new ne(4.2,12,10),b=new Ce({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1});t.trackMany([y,b]),this.cycloneHitMesh=new f(y,b),this.cycloneHitMesh.userData.pickHit={kind:"cyclone",id:"CYCLONE-EYE"},this.earthPivot.add(this.cycloneHitMesh),this.hvdcRibbonMat=io({mode:"streamline-ribbon",primaryColorHex:"#2dd4bf",accentColorHex:"#99f6e4",opacity:.76,additive:!1}),this.hubRingMat=Us();const M=go(Ae+.16,.072,10,36);t.trackMany([this.hvdcRibbonMat,this.hubRingMat,M]),this.northSeaHubBeaconMesh=new f(M,this.hubRingMat);const C=Qe(Dt,kt,new O);this.tmpVecB.set(0,0,1),this.northSeaHubBeaconMesh.quaternion.setFromUnitVectors(this.tmpVecB,C),this.earthPivot.add(this.northSeaHubBeaconMesh);const G=new ne(3.2,12,10);t.track(G),this.northSeaHubHitMesh=new f(G,b),this.positionOnEarthSurface(this.northSeaHubHitMesh,Dt,kt,Ae+.5),this.northSeaHubHitMesh.userData.pickHit={kind:"north-sea-hub",id:"DOGGER-BANK-HUB"},this.earthPivot.add(this.northSeaHubHitMesh),this.buildOrbitalSatellite(i,a,n),this.satelliteGroup.scale.setScalar(.68),this.satelliteGroup.position.set(8.3,7.5,3.8),this.satelliteGroup.rotation.set(.28,-.58,-.18),this.orbitalGroup.add(this.satelliteGroup),this.buildOrbitalStarfield(),this.offshoreGroup.visible=!1,this.scene.add(this.offshoreGroup),this.offshoreSkyMat=xs(.56),t.track(this.offshoreSkyMat);const A=new ne(420,32,20);t.track(A),this.offshoreGroup.add(new f(A,this.offshoreSkyMat));const P=[{x:Ke.x,z:Ke.z,width:6.8,heightWeight:1.35,colorHex:"#2dd4bf"},{x:-16,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:16,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:-16,z:0,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:0,width:2.2,heightWeight:.95,colorHex:"#f59e0b"},{x:16,z:0,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:-16,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:16,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"}];this.waterMat=vs({waveScale:.16,waveSpeed:1.05,shorelineZ:-380,shorelineWidth:2,reflectors:P}),t.track(this.waterMat);const j=e.renderTier==="balanced-swiftshader"?28:64,N=new Ft(760,760,j,j);N.rotateX(-Math.PI/2),t.track(N);const x=new f(N,this.waterMat);x.receiveShadow=!0,this.offshoreGroup.add(x);const D=ri(),F=li(),Y=ci(),_=hi(),J=new ne(.16,10,8),q=new $(2.6,2.2,11.5,10);q.translate(0,5.75,0),t.trackMany([D,F,Y,_,J,q]);const Z=new k({color:"#eab308",map:a.map,normalMap:a.normalMap,normalScale:new z(.18,.18),roughnessMap:a.roughnessMap,roughness:.44,metalness:.24}),Q=new k({color:"#eef4fa",map:i.map,normalMap:i.normalMap,normalScale:new z(.16,.16),roughnessMap:i.roughnessMap,roughness:.36,metalness:.26}),V=new k({color:"#f1f5f9",map:i.map,normalMap:i.normalMap,normalScale:new z(.15,.15),roughnessMap:i.roughnessMap,roughness:.34,metalness:.34}),te=new k({color:"#f8fafc",roughness:.28,metalness:.12}),se=new k({color:"#ff4d6d",emissive:"#f43f5e",emissiveIntensity:2.2,roughness:.2,metalness:.1});this.beaconMat=se,t.trackMany([Z,Q,V,te,se]),this.monopileInst=new qe(D,Z,this.maxTurbines),this.towerInst=new qe(F,Q,this.maxTurbines),this.nacelleInst=new qe(Y,V,this.maxTurbines),this.rotorInst=new qe(_,te,this.maxTurbines),this.beaconInst=new qe(J,se,this.maxTurbines),this.turbineHitMesh=new qe(q,b,this.maxTurbines),this.monopileInst.castShadow=!0,this.monopileInst.receiveShadow=!0,this.towerInst.castShadow=!0,this.towerInst.receiveShadow=!0,this.nacelleInst.castShadow=!0,this.rotorInst.castShadow=!0,this.turbineHitMesh.userData.isTurbineHit=!0,this.offshoreGroup.add(this.monopileInst,this.towerInst,this.nacelleInst,this.rotorInst,this.beaconInst,this.turbineHitMesh);const U=new vt(1.55,2.05,36);U.rotateX(-Math.PI/2);const W=new Ce({color:"#2dd4bf",side:De,transparent:!0,opacity:.88,depthWrite:!1});t.trackMany([U,W]),this.selectedRingMesh=new f(U,W),this.selectedRingMesh.position.y=.25,this.selectedRingMesh.visible=!1,this.offshoreGroup.add(this.selectedRingMesh),this.wakePlumeMat=fo({cleanColorHex:"#2dd4bf",deficitColorHex:"#38bdf8",opacity:.42,isGhost:!1}),this.wakeGhostMat=fo({cleanColorHex:"#fb7185",deficitColorHex:"#f43f5e",opacity:.34,isGhost:!0}),t.trackMany([this.wakePlumeMat,this.wakeGhostMat]);const L=new Mt;this.wakePlumeMesh=new f(L,this.wakePlumeMat),this.wakeGhostMesh=new f(L,this.wakeGhostMat),this.wakeGhostMesh.visible=!1,this.offshoreGroup.add(this.wakePlumeMesh,this.wakeGhostMesh),this.bessSocMat=new k({color:"#14b8a6",emissive:"#2dd4bf",emissiveIntensity:1.5,roughness:.25,metalness:.4}),t.track(this.bessSocMat);const{hvdcGroup:X,hitMesh:R,socBarMesh:H}=this.buildHvdcSubstation(Z,i,r,b);this.hvdcGroup=X,this.hvdcHitMesh=R,this.bessSocBarMesh=H;const I=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;this.reducedMotionQuery=I,I&&typeof I.addEventListener=="function"&&I.addEventListener("change",this.handleReducedMotionChange),this.activityDirector=new ti({initialPhase:"approach",autoCycle:!0,reducedMotion:!!I?.matches}),this.livingActors=new ai({hvdcGroup:this.hvdcGroup,offshoreGroup:this.offshoreGroup,hvdcWorldPos:Ke,registry:t}),this.livingActors.update(0,this.activityDirector.getSnapshot()),this.buildCrewTransferVessel(V,Z),this.offshoreGroup.add(this.ctvVesselGroup),this.applyCameraTargetImmediate("offshore",!1),this.camera.position.copy(this.camTargetPos),this.camCurrentLook.copy(this.camTargetLook),this.camera.lookAt(this.camCurrentLook)}setAutoPhaseChangeListener(e){this.onAutoPhaseChange=e}positionOnEarthSurface(e,t,o,i){const a=Qe(t,o,this.tmpVecA);e.position.copy(a).multiplyScalar(i),this.tmpVecB.set(0,1,0),e.quaternion.setFromUnitVectors(this.tmpVecB,a)}buildOrbitalSatellite(e,t,o){const i=this.runtime.registry,a=new k({color:"#f5d27a",map:t.map,normalMap:t.normalMap,normalScale:new z(.42,.42),roughnessMap:t.roughnessMap,metalnessMap:t.metalnessMap,emissive:"#6b4c12",emissiveIntensity:.2,roughness:.26,metalness:.92}),n=new k({color:"#334155",map:e.map,normalMap:e.normalMap,normalScale:new z(.22,.22),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,emissive:"#0f172a",emissiveIntensity:.22,roughness:.3,metalness:.86}),r=new k({color:"#e2e8f0",map:e.map,normalMap:e.normalMap,normalScale:new z(.16,.16),roughness:.18,metalness:.9,emissive:"#475569",emissiveIntensity:.18}),c=new k({color:"#17386e",map:o.map,normalMap:o.normalMap,normalScale:new z(.24,.24),roughnessMap:o.roughnessMap,metalnessMap:o.metalnessMap,emissiveMap:o.emissiveMap,emissive:"#0ea5e9",emissiveIntensity:.34,roughness:.2,metalness:.68}),h=new k({color:"#0284c7",emissive:"#38bdf8",emissiveIntensity:1.35,roughness:.08,metalness:.85});i.trackMany([a,n,r,c,h]);const u=new $(.58,.64,1.38,8),d=new f(u,a);d.castShadow=!0,d.receiveShadow=!0,this.satelliteGroup.add(d);const g=new $(.66,.66,.085,8);for(const Q of[-.66,0,.66]){const V=new f(g,n);V.position.y=Q,this.satelliteGroup.add(V)}const m=new B(.46,.78,.06),p=new f(m,r);p.position.set(0,.04,.61);const w=new f(m,r);w.position.set(0,.04,-.61),this.satelliteGroup.add(p,w);const v=new $(.25,.31,.62,16),y=new f(v,n);y.position.set(0,-.92,-.1);const b=new $(.21,.21,.05,16),M=new f(b,h);M.position.set(0,-1.23,-.1),this.satelliteGroup.add(y,M);const C=new $(.065,.075,.28,10),G=[[-.22,.24],[.22,.24],[-.22,.42],[.22,.42]];for(const[Q,V]of G){const te=new f(C,r);te.position.set(Q,-.8,V),this.satelliteGroup.add(te)}const A=[new z(.02,0),new z(.26,.05),new z(.48,.17),new z(.6,.32)],P=new Et(A,20),j=new oe;j.position.set(.36,.84,.22),j.rotation.set(-.42,.25,-.18);const N=new f(P,r),x=new $(.035,.06,.38,8),D=new f(x,a);D.position.set(0,.22,0),j.add(N,D),this.satelliteGroup.add(j);const F=new $(.028,.038,.65,8),Y=new f(F,n);Y.position.set(-.28,1.02,-.16),this.satelliteGroup.add(Y);const _=new $(.042,.042,5.8,8);_.rotateZ(Math.PI/2);const J=new f(_,n);this.satelliteGroup.add(J);const q=new B(.7,.045,.88),Z=new B(.72,.055,.045);for(const Q of[-1,1]){const V=new oe;V.position.set(Q*.92,0,0),V.rotation.x=.34;for(let te=0;te<3;te++){const se=Q*(.42+te*.76),U=new f(q,c);U.position.set(se,0,0),U.castShadow=!0,U.receiveShadow=!0;const W=new f(Z,a);W.position.set(se,0,.44);const L=new f(Z,a);L.position.set(se,0,-.44),V.add(U,W,L)}this.satelliteGroup.add(V)}i.trackMany([u,g,m,v,b,C,P,x,F,_,q,Z])}buildOrbitalStarfield(){const e=this.runtime.registry,t=1800,o=new Float32Array(t*3),i=new Float32Array(t*3);let a=133791;const n=()=>(a=a*1664525+1013904223>>>0,a/4294967295);for(let h=0;h<t;h++){const u=n(),d=n(),g=u*Math.PI*2,m=Math.acos(2*d-1),p=135+n()*85;o[h*3]=p*Math.sin(m)*Math.cos(g),o[h*3+1]=p*Math.cos(m),o[h*3+2]=p*Math.sin(m)*Math.sin(g);const w=n(),v=.45+Math.pow(n(),2.2)*.55;w<.35?(i[h*3]=.72*v,i[h*3+1]=.86*v,i[h*3+2]=1*v):w<.75?(i[h*3]=.94*v,i[h*3+1]=.96*v,i[h*3+2]=1*v):(i[h*3]=1*v,i[h*3+1]=.86*v,i[h*3+2]=.68*v)}const r=new Mt;r.setAttribute("position",new eo(o,3)),r.setAttribute("color",new eo(i,3));const c=new is({size:.72,vertexColors:!0,transparent:!0,opacity:.92,sizeAttenuation:!0,depthWrite:!1});e.trackMany([r,c]),this.orbitalGroup.add(new Po(r,c))}buildHvdcSubstation(e,t,o,i){const a=this.runtime.registry,n=new oe;n.position.copy(Ke),this.offshoreGroup.add(n);const r=new k({color:"#334155",map:o.map,normalMap:o.normalMap,normalScale:new z(.22,.22),roughnessMap:o.roughnessMap,roughness:.56,metalness:.48}),c=new k({color:"#dbe6f2",map:t.map,normalMap:t.normalMap,normalScale:new z(.18,.18),roughnessMap:t.roughnessMap,roughness:.36,metalness:.62}),h=new k({color:"#0f172a",roughness:.4,metalness:.7});a.trackMany([r,c,h]);const u=new $(.46,.58,4.8,12),d=[[-3.6,-2.8],[3.8,-2.8],[-3.6,2.8],[3.8,2.8]];for(const[Q,V]of d){const te=new f(u,e);te.position.set(Q,1.3,V),te.castShadow=!0,n.add(te)}const g=new B(9.6,.72,7.6),m=new f(g,r);m.position.set(.15,3.6,.1),m.castShadow=!0,m.receiveShadow=!0;const p=new B(5.4,2.5,4),w=new f(p,c);w.position.set(-1.6,5.15,-.75),w.castShadow=!0,w.receiveShadow=!0;const v=new B(5.48,.24,4.08),y=new f(v,h);y.position.set(-1.6,5.85,-.75);const b=new f(v,h);b.position.set(-1.6,5.25,-.75);const M=new B(5.52,.14,4.12),C=new f(M,this.bessSocMat);C.position.set(-1.6,4.35,-.75);const G=new B(1.8,.52,1.4),A=new f(G,h);A.position.set(-2.4,6.66,-1.25);const P=new $(.06,.09,2.4,8),j=new f(P,e);j.position.set(-3.8,7.55,-2.1);const N=new B(1.05,2.45,1.05),x=new f(N,r);x.position.set(2.9,5.15,-1.65);const D=new B(.78,2.15,.78);D.translate(0,1.075,0);const F=new f(D,this.bessSocMat);F.position.set(2.9,4.05,-1.65);const Y=new as(new O(-4.5,3.5,.2),new O(-12.5,1.9,4.5),new O(-23,.28,10.5)),_=new It(Y,24,.22,8,!1),J=new f(_,this.hvdcRibbonMat),q=new B(10.8,7.8,8.6),Z=new f(q,i);return Z.position.set(.2,4.3,.2),Z.userData.pickHit={kind:"hvdc-substation",id:"HVDC-BESS-HUB-01"},a.trackMany([u,g,p,v,M,G,P,N,D,_,q]),n.add(m,w,y,b,C,A,j,x,F,J,Z),{hvdcGroup:n,hitMesh:Z,socBarMesh:F}}buildCrewTransferVessel(e,t){const o=this.runtime.registry,i=new k({color:"#0f172a",roughness:.42,metalness:.48});o.track(i);const a=new jt;a.moveTo(-1.45,-.35),a.lineTo(1.1,-.35),a.lineTo(1.75,0),a.lineTo(1.1,.35),a.lineTo(-1.45,.35),a.closePath();const n=new Xt(a,{depth:.48,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});n.rotateX(Math.PI/2),zo(n,.4);const r=new f(n,i);r.position.y=.52;const c=new B(2.3,.14,.72),h=new f(c,t);h.position.set(-.1,.58,0);const u=new B(1.15,.54,.58),d=new f(u,e);d.position.set(-.25,.88,0),o.trackMany([n,c,u]),this.ctvVesselGroup.add(r,h,d),this.ctvVesselGroup.scale.setScalar(1.35)}rebuildRossbyRibbons(e,t){for(;this.rossbyGroup.children.length>0;){const r=this.rossbyGroup.children[0];r.geometry.dispose(),this.rossbyGroup.remove(r)}const o=e.rossbyWavenumber,i=Math.max(-62,Math.min(62,e.latitudeDeg)),a=9.5*Math.pow(5/o,.58)*(1+.002*t.cyclonePressureDeficitHpa),n=[{latOff:-4.2,altOff:.64,radius:.11},{latOff:0,altOff:.92,radius:.16},{latOff:4.5,altOff:1.18,radius:.1}];for(let r=0;r<n.length;r++){const c=n[r],h=[],u=96;for(let p=0;p<=u;p++){const w=-180+p/u*360,v=(w*o+r*18)*Math.PI/180,y=Math.sin(v),b=.22*Math.cos(v),M=Math.max(-75,Math.min(75,i+c.latOff+a*y)),C=Qe(M,w,new O).multiplyScalar(Ae+c.altOff+b);if(h.push(C),r===1&&p<u&&p%8===0){const G=C.clone().normalize().multiplyScalar(Ae+.36),A=new ns(G,C),P=new It(A,1,.022,5,!1);this.rossbyGroup.add(new f(P,this.rossbyPillarMat))}}const d=new ko(h,!0),g=new It(d,112,c.radius,7,!0),m=new f(g,this.rossbyMat);this.rossbyGroup.add(m)}}rebuildOffshoreArray(e,t){const i=(e.rows-1)*e.streamwiseSpacingD*e.rotorDiameterM*.5,a=(e.cols-1)*e.crosswindSpacingD*e.rotorDiameterM*.5,n=e.windDirectionDeg*Math.PI/180;this.activeTurbineCount=Math.min(this.maxTurbines,t.turbines.length),this.monopileInst.count=this.activeTurbineCount,this.towerInst.count=this.activeTurbineCount,this.nacelleInst.count=this.activeTurbineCount,this.rotorInst.count=this.activeTurbineCount,this.beaconInst.count=this.activeTurbineCount,this.turbineHitMesh.count=this.activeTurbineCount,this.turbineIds.length=this.activeTurbineCount;for(let r=0;r<this.activeTurbineCount;r++){const c=t.turbines[r],h=(c.xM-i)*.0145,u=(c.yM-a)*.0145,d=-n+c.yawDeg*Math.PI/180;this.turbineIds[r]=c.turbineId,this.turbineWorldX[r]=h,this.turbineWorldZ[r]=u,this.turbineYawRad[r]=d,this.turbinePowerMw[r]=c.powerMw,this.turbineDeficitPct[r]=c.wakeDeficitPct,this.turbineSpinSpeed[r]=c.powerMw>.01?.55+c.inflowMs*.17:.04,this.turbineRotorSpin[r]===0&&(this.turbineRotorSpin[r]=r*1.17%(Math.PI*2)),this.dummyObj.position.set(h,0,u),this.dummyObj.rotation.set(0,0,0),this.dummyObj.scale.set(1,1,1),this.dummyObj.updateMatrix(),this.monopileInst.setMatrixAt(r,this.dummyObj.matrix),this.towerInst.setMatrixAt(r,this.dummyObj.matrix),this.turbineHitMesh.setMatrixAt(r,this.dummyObj.matrix),this.dummyObj.position.set(h,7.45,u),this.dummyObj.rotation.set(0,d,0),this.dummyObj.updateMatrix(),this.nacelleInst.setMatrixAt(r,this.dummyObj.matrix);const g=h-Math.cos(d)*.72,m=u+Math.sin(d)*.72;this.dummyObj.position.set(g,8.08,m),this.dummyObj.rotation.set(0,0,0),this.dummyObj.updateMatrix(),this.beaconInst.setMatrixAt(r,this.dummyObj.matrix);const p=Math.min(1,c.powerMw/Math.max(1,e.ratedPowerMw));this.tmpColor.setRGB(1-p*.55,.35+p*.55,.48+p*.32),this.beaconInst.setColorAt(r,this.tmpColor)}this.monopileInst.instanceMatrix.needsUpdate=!0,this.towerInst.instanceMatrix.needsUpdate=!0,this.nacelleInst.instanceMatrix.needsUpdate=!0,this.beaconInst.instanceMatrix.needsUpdate=!0,this.beaconInst.instanceColor&&(this.beaconInst.instanceColor.needsUpdate=!0),this.turbineHitMesh.instanceMatrix.needsUpdate=!0,this.wakePlumeMesh.geometry.dispose(),this.wakePlumeMesh.geometry=wo(e,t,!1),this.wakeGhostMesh.geometry.dispose(),this.wakeGhostMesh.geometry=wo(e,t,!0),this.livingActors.syncTurbineCollectorLinks(this.turbineWorldX,this.turbineWorldZ,this.activeTurbineCount),this.updateRotorMatrices(0,1,0),this.runtime.invalidateShadows()}updateRotorMatrices(e,t=1,o=0){const i=o*.42;for(let a=0;a<this.activeTurbineCount;a++){this.turbineRotorSpin[a]=(this.turbineRotorSpin[a]+this.turbineSpinSpeed[a]*t*e)%(Math.PI*2);const n=this.turbineYawRad[a]+i,r=this.turbineWorldX[a]-Math.cos(n)*1.12,c=this.turbineWorldZ[a]+Math.sin(n)*1.12;this.tmpEuler.set(this.turbineRotorSpin[a],n+Math.PI,0,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler),this.dummyObj.position.set(r,7.48,c),this.dummyObj.quaternion.copy(this.tmpQuat),this.dummyObj.scale.set(1,1,1),this.dummyObj.updateMatrix(),this.rotorInst.setMatrixAt(a,this.dummyObj.matrix)}this.rotorInst.instanceMatrix.needsUpdate=!0}applyCameraTargetImmediate(e,t){const o=t?2.4:0;if(e==="horizon")this.camTargetPos.set(12.2+o*.45,11.2,23),this.camTargetLook.set(-2.8+o*.35,-3.5,-6.5);else if(e==="cyclone"){const i=this.getCycloneWorldPosition(this.tmpVecC),a=this.tmpVecB.copy(i).sub(wt).normalize();this.camTargetPos.copy(i).addScaledVector(a,11.4),this.camTargetPos.x+=2.2+o*.25,this.camTargetPos.y+=2,this.camTargetLook.copy(i).addScaledVector(a,-1.2)}else e==="offshore"?(this.camTargetPos.set(-34.5,10.6,56.5),this.camTargetLook.set(-18.5+o*.85,5.4,37.8)):(this.camTargetPos.set(-29.8,9.6,50.2),this.camTargetLook.set(-19.8+o*.65,6.2,38.6))}getCycloneWorldPosition(e){const t=this.currentState?Math.max(-42,Math.min(48,this.currentState.atmosphereParams.latitudeDeg*.94)):42.3,i=-22.5+(this.currentState?(this.currentState.forecastDay-1)*1.4:0);return Qe(t,i,e).multiplyScalar(Ae+.24),e.applyAxisAngle(this.tmpVecA.set(0,1,0),At),e.add(wt),e}syncState(e){this.currentState=e;const t=e.cameraPreset==="offshore"||e.cameraPreset==="gridflow"?"offshore":"orbital",o=t!==this.lastScaleMode,i=e.cameraPreset!==this.lastCameraPreset;o&&(this.lastScaleMode=t,this.orbitalGroup.visible=t==="orbital",this.offshoreGroup.visible=t==="offshore",this.scene.fog=t==="offshore"?this.offshoreFog:null,this.scene.background=t==="orbital"?this.spaceBgColor:null,this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1),i&&(this.lastCameraPreset=e.cameraPreset,this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1);const a=ni[e.lightingPreset],n=e.cameraPreset==="gridflow"?Math.max(4.5,Math.min(23.5,e.dispatchHour+.25)):a,r=`${e.lightingPreset}|${n.toFixed(2)}|${t}`,c=this.diurnalPmrem.applyToScene(this.scene,this.runtime.renderer,n,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:t==="offshore"?this.offshoreFog:void 0,sunDistance:120});r!==this.lastLightingKey&&(this.lastLightingKey=r,this.runtime.invalidateShadows());const h=this.earthMat.uniforms.uSunDirection.value;if(e.lightingPreset==="noon")h.set(.32,.56,.76).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=.5;else if(e.lightingPreset==="night")h.set(-.78,.14,-.61).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=1.75;else{const b=(e.dispatchHour-17)/24*.55;h.set(-.46+b,.34,.82).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=1.25}this.cloudDeckMat.uniforms.uSunDirection.value.copy(h),this.innerLimbMat.uniforms.uSunDirection.value.copy(h),this.outerLimbMat.uniforms.uSunDirection.value.copy(h),this.hubRingMat.uniforms.uSelected.value=e.selectedOrbitalTarget==="north-sea-hub"?1:0;const u=Math.max(-42,Math.min(48,e.atmosphereParams.latitudeDeg*.94)),d=-22.5+(e.forecastDay-1)*1.4,g=Qe(u,d,this.tmpVecA);this.earthMat.uniforms.uCycloneDir.value.copy(g);const m=Math.min(1,Math.max(.18,e.atmosphereResult.cyclonePressureDeficitHpa/95));this.earthMat.uniforms.uCycloneIntensity.value=m,this.earthMat.uniforms.uCycloneRadius.value=.155+e.atmosphereResult.cycloneRmwKm/58*.055;const p=e.atmosphereParams.latitudeDeg>=0?1:-1;this.earthMat.uniforms.uHemisphereSign.value=p,this.tmpVecB.set(0,0,1),this.cycloneCapMesh.quaternion.setFromUnitVectors(this.tmpVecB,g),this.cycloneHitMesh.position.copy(g).multiplyScalar(Ae+.5),this.cycloneMat.uniforms.uIntensity.value=m,this.cycloneMat.uniforms.uHemisphereSign.value=p,this.cycloneMat.uniforms.uSelected.value=e.selectedOrbitalTarget==="cyclone"?1:0;const w=`${e.atmosphereParams.rossbyWavenumber}|${e.atmosphereParams.latitudeDeg.toFixed(1)}|${e.atmosphereResult.cyclonePressureDeficitHpa.toFixed(1)}|${e.atmosphereResult.synopticRegime}`;w!==this.lastRossbySig&&(this.lastRossbySig=w,this.rebuildRossbyRibbons(e.atmosphereParams,e.atmosphereResult),e.atmosphereResult.synopticRegime==="RETROGRADING_TROUGH"?(this.rossbyMat.uniforms.uPrimaryColor.value.set("#818cf8"),this.rossbyMat.uniforms.uAccentColor.value.set("#38bdf8")):e.atmosphereResult.synopticRegime==="ZONAL_JET_SURGE"?(this.rossbyMat.uniforms.uPrimaryColor.value.set("#f59e0b"),this.rossbyMat.uniforms.uAccentColor.value.set("#fef08a")):(this.rossbyMat.uniforms.uPrimaryColor.value.set("#06b6d4"),this.rossbyMat.uniforms.uAccentColor.value.set("#fbbf24")));const v=`${e.wakeParams.rows}|${e.wakeParams.cols}|${e.wakeParams.layout}|${e.wakeParams.yawSteeringEnabled}|${e.wakeParams.yawAngleDeg.toFixed(1)}|${e.wakeParams.windDirectionDeg.toFixed(1)}|${e.wakeParams.freestreamWindMs.toFixed(1)}|${e.wakeParams.streamwiseSpacingD.toFixed(1)}|${e.wakeParams.wakeDecayK.toFixed(3)}|${e.wakeResult.totalPowerMw.toFixed(2)}`;v!==this.lastWakeSig&&(this.lastWakeSig=v,this.rebuildOffshoreArray(e.wakeParams,e.wakeResult)),this.wakeGhostMesh.visible=e.showWakeDiff,this.wakePlumeMat.uniforms.uWindSpeed.value=e.wakeParams.freestreamWindMs,this.wakeGhostMat.uniforms.uWindSpeed.value=e.wakeParams.freestreamWindMs,this.waterMat.uniforms.uWaveSpeed.value=.72+e.wakeParams.freestreamWindMs*.048;const y=e.gridResult.hourly[Math.max(0,Math.min(23,e.dispatchHour))];if(y){const b=Math.max(.08,Math.min(1,y.socPct/100));this.bessSocBarMesh.scale.y=b,y.bessDischargeGw>.01?(this.bessSocMat.color.set("#f59e0b"),this.bessSocMat.emissive.set("#fb923c")):y.bessChargeGw>.01?(this.bessSocMat.color.set("#14b8a6"),this.bessSocMat.emissive.set("#2dd4bf")):(this.bessSocMat.color.set("#38bdf8"),this.bessSocMat.emissive.set("#0ea5e9"))}if(this.activityDirector.setAutoCycle(e.autoCycle),e.activityPhase!==this.lastSyncedPhase&&(this.lastSyncedPhase=e.activityPhase,this.activityDirector.getPhase()!==e.activityPhase&&this.activityDirector.setPhase(e.activityPhase,!1),this.livingActors.update(0,this.activityDirector.getSnapshot())),this.livingActors.syncScadaReadout(e.activityPhase,e.wakeParams.freestreamWindMs,e.wakeResult.totalPowerMw,y?y.socPct:62),e.selectedTurbineId&&t==="offshore"){const b=this.turbineIds.indexOf(e.selectedTurbineId);b>=0?(this.selectedRingMesh.position.set(this.turbineWorldX[b],.28,this.turbineWorldZ[b]),this.selectedRingMesh.visible=!0):this.selectedRingMesh.visible=!1}else this.selectedRingMesh.visible=!1;if(Ss(this.offshoreSkyMat,c,0),ys(this.waterMat,c,0,this.ctvBoats),this.waterMat.uniforms.uFogDensity.value=2e-4,e.lightingPreset==="night"?(this.waterMat.uniforms.uWaterDeepColor.value.set("#030d1a"),this.waterMat.uniforms.uWaterShallowColor.value.set("#0b243b")):e.lightingPreset==="noon"?(this.waterMat.uniforms.uWaterDeepColor.value.set("#072442"),this.waterMat.uniforms.uWaterShallowColor.value.set("#124d6e")):(this.waterMat.uniforms.uWaterDeepColor.value.set("#071d34"),this.waterMat.uniforms.uWaterShallowColor.value.set("#10405c")),this.offshoreFog.density=75e-5,this.applyCameraTargetImmediate(e.cameraPreset,e.drawerOpen),t==="orbital"){const b=Qe(Dt,kt,this.tmpVecB).multiplyScalar(Ae).applyAxisAngle(this.tmpVecA.set(0,1,0),At).add(wt);this.runtime.setHeroTarget(b,5.5)}else this.runtime.setHeroTarget(this.tmpVecB.set(Ke.x+1.5,6.8,Ke.z),7.5);o&&(this.camera.position.copy(this.camTargetPos),this.camCurrentLook.copy(this.camTargetLook),this.camera.lookAt(this.camCurrentLook)),this.rebuildCalloutAnchors(e)}rebuildCalloutAnchors(e){if(this.calloutAnchors.length=0,this.lastScaleMode==="orbital"){const t=this.getCycloneWorldPosition(this.tmpVecC);this.calloutAnchors.push({id:"CYCLONE-EYE",worldPos:[t.x,t.y,t.z],title:`${e.atmosphereResult.cycloneCategory.replace(/_/g," ")}`,subtitle:`${e.atmosphereParams.cycloneCentralPressureHpa.toFixed(0)} hPa · Vmax ${e.atmosphereResult.hollandPeakWindMs.toFixed(1)} m/s`,badge:`RMW ${e.atmosphereResult.cycloneRmwKm.toFixed(0)} km`,widthPx:214,heightPx:50});const o=Qe(Dt,kt,this.tmpVecB).multiplyScalar(Ae+.16).applyAxisAngle(this.tmpVecA.set(0,1,0),At).add(wt);this.calloutAnchors.push({id:"DOGGER-BANK-HUB",worldPos:[o.x,o.y,o.z],title:"North Sea 20-WTG Park",subtitle:`${e.wakeResult.totalPowerMw.toFixed(1)} MW · Yaw +${e.wakeResult.yawSteeringAepGainPct.toFixed(2)}%`,badge:"CLICK TO ZOOM",widthPx:210,heightPx:50})}else{for(let o=0;o<this.activeTurbineCount;o++){const i=e.wakeResult.turbines[o];i&&this.calloutAnchors.push({id:i.turbineId,worldPos:[this.turbineWorldX[o],9.4,this.turbineWorldZ[o]],title:`${i.turbineId} · ${i.powerMw.toFixed(2)} MW`,subtitle:`Yaw ${i.yawDeg.toFixed(1)} deg · Inflow ${i.inflowMs.toFixed(2)} m/s`,badge:`-${i.wakeDeficitPct.toFixed(1)}% wake`,widthPx:218,heightPx:50})}const t=e.gridResult.hourly[Math.max(0,Math.min(23,e.dispatchHour))];this.calloutAnchors.push({id:"HVDC-BESS-HUB-01",worldPos:[Ke.x,8.8,Ke.z],title:"Dogger Bank HVDC & BESS",subtitle:`SoC ${t?t.socPct.toFixed(1):"45.0"}% · ${e.gridResult.renewablePenetrationPct.toFixed(1)}% Clean`,badge:`${t?t.gridFrequencyHz.toFixed(2):"50.00"} Hz`,widthPx:218,heightPx:50})}}applyOrbitDrag(e,t){this.orbitYawOffset=Math.max(-.85,Math.min(.85,this.orbitYawOffset-e*.0055)),this.orbitPitchOffset=Math.max(-.42,Math.min(.45,this.orbitPitchOffset+t*.0045))}applyZoom(e){this.orbitZoomFactor=Math.max(.62,Math.min(1.42,this.orbitZoomFactor+e*7e-4))}resetOrbit(){this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1}pickAtNdc(e,t,o){if(o.vec2A.set(e,t),o.raycaster.setFromCamera(o.vec2A,this.camera),this.lastScaleMode==="orbital"){const a=o.raycaster.intersectObjects([this.cycloneHitMesh,this.northSeaHubHitMesh],!1);return a.length>0&&a[0].object.userData.pickHit?a[0].object.userData.pickHit:null}const i=o.raycaster.intersectObjects([this.turbineHitMesh,this.hvdcHitMesh],!1);if(i.length>0){const a=i[0];if(a.object===this.turbineHitMesh&&typeof a.instanceId=="number"){const n=this.turbineIds[a.instanceId];if(n)return{kind:"turbine",id:n}}if(a.object.userData.pickHit)return a.object.userData.pickHit}return null}projectCallouts(e,t){if(!this.currentState)return[];const o=this.lastScaleMode==="orbital"?this.currentState.selectedOrbitalTarget==="cyclone"?"CYCLONE-EYE":this.currentState.selectedOrbitalTarget==="north-sea-hub"?"DOGGER-BANK-HUB":null:this.currentState.selectedTurbineId;return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.currentState.hoveredTargetId,selectedId:o},this.camera,e,t)}updateFrame(e,t,o){if(this.isDisposed)return;const i=this.currentState?this.currentState.isPlaying:!0,a=i?t:t*0,n=i?e:0;o.vec3A.copy(this.camTargetPos).sub(this.camTargetLook);const r=o.vec3A.length()*this.orbitZoomFactor,c=Math.atan2(o.vec3A.x,o.vec3A.z)+this.orbitYawOffset,h=Math.max(-.35,Math.min(1.22,Math.asin(Math.max(-.98,Math.min(.98,o.vec3A.y/Math.max(.01,o.vec3A.length()))))+this.orbitPitchOffset));if(o.vec3B.set(this.camTargetLook.x+Math.cos(h)*Math.sin(c)*r,this.camTargetLook.y+Math.sin(h)*r,this.camTargetLook.z+Math.cos(h)*Math.cos(c)*r),lo(this.camera.position,o.vec3B,7.5,e),lo(this.camCurrentLook,this.camTargetLook,8.5,e),this.camera.lookAt(this.camCurrentLook),this.lastScaleMode==="orbital")this.earthMat.uniforms.uTime.value=a,this.cloudDeckMat.uniforms.uTime.value=a,this.hubRingMat.uniforms.uTime.value=a,this.cycloneMat.uniforms.uTime.value=a,Nt(this.rossbyMat,a),Nt(this.hvdcRibbonMat,a*1.15),this.satelliteGroup.position.y=7.5+Math.sin(a*.75)*.12,this.satelliteGroup.rotation.z=-.18+Math.sin(a*.45)*.035;else{const u=n>0?this.activityDirector.step(n):!1,d=this.activityDirector.getSnapshot();u&&(this.lastSyncedPhase=d.phase,this.onAutoPhaseChange?.(d.phase)),this.livingActors.update(n,d),d.phase==="gale_feather"?(this.beaconMat.color.set("#fbbf24"),this.beaconMat.emissive.set("#f59e0b"),this.beaconMat.emissiveIntensity=1.8+Math.sin(a*7)*1.1):d.phase==="clean_dispatch"?(this.beaconMat.color.set("#34d399"),this.beaconMat.emissive.set("#10b981"),this.beaconMat.emissiveIntensity=2.4):(this.beaconMat.color.set("#ff4d6d"),this.beaconMat.emissive.set("#f43f5e"),this.beaconMat.emissiveIntensity=2.2),(n>0||d.turbineBladeFeatherNorm>.01)&&this.updateRotorMatrices(n,d.turbineSpinMultiplier,d.turbineBladeFeatherNorm);const g=a*.16,m=-2+Math.cos(g)*11,p=36.2+Math.sin(g)*4,w=-Math.sin(g)*11,v=Math.cos(g)*4,y=Math.atan2(v,w);if(this.ctvVesselGroup.position.set(m,Math.sin(a*2.2)*.08,p),this.ctvVesselGroup.rotation.set(Math.sin(a*1.8)*.04,-y,Math.cos(a*2.1)*.03),this.ctvBoats[0]=[m,p,y,.92],this.waterMat.uniforms.uTime.value=a*d.galeWindSpeedFactor,this.waterMat.uniforms.uBoatPos.value[0].set(m,p,y,.92),this.offshoreSkyMat.uniforms.uTime.value=a*(.8+d.galeWindSpeedFactor*.35),this.wakePlumeMat.uniforms.uTime.value=a*d.galeWindSpeedFactor,this.wakeGhostMat.uniforms.uTime.value=a,Nt(this.hvdcRibbonMat,a*(.9+d.hvdcPulseSpeed*1.2)),this.selectedRingMesh.visible){const M=1+Math.sin(t*3.2)*.08;this.selectedRingMesh.scale.set(M,1,M)}}}dispose(){if(!this.isDisposed){for(this.isDisposed=!0,this.reducedMotionQuery&&typeof this.reducedMotionQuery.removeEventListener=="function"&&this.reducedMotionQuery.removeEventListener("change",this.handleReducedMotionChange),this.livingActors.dispose();this.rossbyGroup.children.length>0;){const e=this.rossbyGroup.children[0];e.geometry.dispose(),this.rossbyGroup.remove(e)}this.wakePlumeMesh.geometry.dispose(),this.wakeGhostMesh.geometry.dispose()}}}function pi(s){const{cameraPreset:e,lightingPreset:t,activityPhase:o,autoCycle:i,dispatchHour:a,forecastDay:n,showWakeDiff:r,isPlaying:c,resetToken:h,selectedTurbineId:u,selectedOrbitalTarget:d,drawerOpen:g,atmosphereParams:m,atmosphereResult:p,wakeParams:w,wakeResult:v,gridResult:y,copy:b,onPickHit:M,onSelectPhase:C,onToggleAutoCycle:G,onAutoPhaseAdvance:A,onHoverChange:P}=s,j=xe.useRef(null),N=xe.useRef(null),x=xe.useRef(null),D=xe.useRef(null),F=xe.useRef(null),Y=xe.useRef(""),_=xe.useRef(M),J=xe.useRef(P),q=xe.useRef(A);_.current=M,J.current=P,q.current=A;const[Z,Q]=xe.useState(!1),[V,te]=xe.useState([]),se=xe.useRef({cameraPreset:e,lightingPreset:t,activityPhase:o,autoCycle:i,dispatchHour:a,forecastDay:n,showWakeDiff:r,isPlaying:c,selectedTurbineId:u,hoveredTargetId:null,selectedOrbitalTarget:d,drawerOpen:g,atmosphereParams:m,atmosphereResult:p,wakeParams:w,wakeResult:v,gridResult:y});se.current={cameraPreset:e,lightingPreset:t,activityPhase:o,autoCycle:i,dispatchHour:a,forecastDay:n,showWakeDiff:r,isPlaying:c,selectedTurbineId:u,hoveredTargetId:F.current,selectedOrbitalTarget:d,drawerOpen:g,atmosphereParams:m,atmosphereResult:p,wakeParams:w,wakeResult:v,gridResult:y},xe.useEffect(()=>{const R=j.current;if(!R)return;let H=null,I=null,de=0,ue=0,ge=0,we=0,ve=1180,Re=720;const _e=()=>{const E=R.getBoundingClientRect();E.width>=4&&E.height>=4&&(ge=E.left,we=E.top,ve=E.width,Re=E.height)};try{_e();const E=new yo,Te=Math.max(.5,ve/Math.max(1,Re)),me=new Ro(40,Te,.25,1100);if(H=new Fs({container:R,scene:E,camera:me,hasRaycast:!0,enablePostBloomOnHighGpu:!1,swiftshaderMinFrameIntervalMs:150,swiftshaderMaxDpr:1,antialias:!0,onResize:(ce,ie)=>{ve=ce,Re=ie;const re=R.getBoundingClientRect();ge=re.left,we=re.top}}),I=new di(H),I.setAutoPhaseChangeListener(ce=>{q.current?.(ce)}),I.syncState(se.current),D.current=H,x.current=I,H.renderSingleFrame(.016),N.current){const ce=H.getUnifiedHudTelemetry();N.current.textContent=`${ce.displayedFps} FPS · ${ce.displayedMs.toFixed(1)}ms | ${ce.tierLabel}`}H.start((ce,ie,re)=>{if(!I||!H)return;I.updateFrame(ce,ie,re);const fe=performance.now();if(fe-de>=500){if(de=fe,N.current){const he=H.getUnifiedHudTelemetry();N.current.textContent=he.paused?`0 FPS · PAUSED | ${he.tierLabel}`:`${he.displayedFps} FPS · ${he.displayedMs.toFixed(1)}ms | ${he.tierLabel}`}const pe=I.projectCallouts(ve||960,Re||640),ae=pe.map(he=>`${he.id}:${Math.round(he.cardX)}:${Math.round(he.cardY)}:${he.title}`).join("|");ae!==Y.current&&(Y.current=ae,te(pe))}})}catch{Q(!0);return}let Pe=!1,Le=0,Fe=0,Ve=0,ke=0,Ee=0;const We=E=>{if(ve<4||Re<4)return null;const Te=(E.clientX-ge)/ve*2-1,me=-((E.clientY-we)/Re)*2+1;return[Te,me]},ze=E=>{E.button===0&&(_e(),Pe=!0,Le=E.clientX,Fe=E.clientY,Ve=E.clientX,ke=E.clientY,Ee=0,R.setPointerCapture?.(E.pointerId))},Ge=E=>{if(!I||!H)return;if(Pe){const re=E.clientX-Ve,fe=E.clientY-ke;Ee+=Math.hypot(re,fe),Ve=E.clientX,ke=E.clientY,I.applyOrbitDrag(re,fe),H.requestImmediateFrame();return}const Te=performance.now();if(Te-ue<55)return;ue=Te;const me=We(E);if(!me)return;const ce=I.pickAtNdc(me[0],me[1],H.scratch),ie=ce?ce.id:null;ie!==F.current&&(F.current=ie,R.style.cursor=ie?"pointer":"grab",J.current?.(ie),se.current.hoveredTargetId=ie,te(I.projectCallouts(ve||960,Re||640)))},be=E=>{if(!Pe)return;if(Pe=!1,R.releasePointerCapture?.(E.pointerId),Math.max(Ee,Math.hypot(E.clientX-Le,E.clientY-Fe))<6&&I&&H){const me=We(E);if(me){const ce=I.pickAtNdc(me[0],me[1],H.scratch);ce&&_.current(ce)}}},He=E=>{!I||!H||(E.ctrlKey||E.metaKey||E.altKey)&&(E.preventDefault(),I.applyZoom(E.deltaY),H.requestImmediateFrame())};return R.addEventListener("pointerdown",ze),R.addEventListener("pointermove",Ge),R.addEventListener("pointerup",be),R.addEventListener("pointercancel",be),R.addEventListener("wheel",He,{passive:!1}),()=>{R.removeEventListener("pointerdown",ze),R.removeEventListener("pointermove",Ge),R.removeEventListener("pointerup",be),R.removeEventListener("pointercancel",be),R.removeEventListener("wheel",He),I?.dispose(),H?.dispose(),x.current=null,D.current=null}},[]),xe.useEffect(()=>{const R=x.current,H=D.current;if(!R||!H)return;R.syncState(se.current),H.requestImmediateFrame();const{width:I,height:de}=H.getContainerSize(),ue=R.projectCallouts(I||960,de||640),ge=ue.map(we=>`${we.id}:${Math.round(we.cardX)}:${Math.round(we.cardY)}:${we.title}`).join("|");ge!==Y.current&&(Y.current=ge,te(ue))},[e,t,o,i,a,n,r,c,u,d,g,m,p,w,v,y]),xe.useEffect(()=>{h>0&&(x.current?.resetOrbit(),D.current?.renderSingleFrame(.016))},[h]);const U=e==="horizon"||e==="cyclone",W=b.camera[e],L=b.lighting[t],X=y.hourly[Math.max(0,Math.min(23,a))];return T.jsxs("div",{className:"stage-theater-wrap","data-testid":"helios-3d-theater",children:[Z?T.jsxs("div",{className:"webgl-fallback-box",children:[T.jsx("h3",{children:b.status.webglFallbackTitle}),T.jsx("p",{children:b.status.webglFallbackDesc})]}):T.jsx("div",{ref:j,className:"stage-canvas-host","aria-label":"Helios 3D Climate & Wind Theater"}),T.jsxs("div",{className:"stage-hud-top-left","data-testid":"stage-context-pill",children:[T.jsx("span",{className:"hud-live-dot","aria-hidden":"true"}),T.jsx("span",{className:"hud-context-camera",children:W}),T.jsx("span",{className:"hud-sep",children:"|"}),T.jsx("span",{className:"hud-context-light",children:L}),r&&!U&&T.jsxs(T.Fragment,{children:[T.jsx("span",{className:"hud-sep",children:"|"}),T.jsx("span",{className:"hud-context-diff",children:b.dock.wakeDiffActive})]})]}),T.jsx("div",{className:"stage-hud-top-right","data-testid":"stage-fps-pill",children:T.jsx("span",{ref:N,className:"hud-mono-readout",children:"60 FPS · 1.8ms | SW"})}),V.length>0&&T.jsx("div",{className:"stage-callouts-layer","aria-hidden":"true",children:V.map(R=>T.jsxs("div",{className:`stage-callout-card stage-callout-${R.role}`,style:{transform:`translate3d(${Math.round(R.cardX)}px, ${Math.round(R.cardY)}px, 0)`,width:`${R.widthPx}px`},children:[T.jsxs("div",{className:"callout-head",children:[T.jsx("span",{className:"callout-title",children:R.title}),R.badge&&T.jsx("span",{className:"callout-badge",children:R.badge})]}),R.subtitle&&T.jsx("div",{className:"callout-sub",children:R.subtitle})]},R.id))}),T.jsx("div",{className:`stage-director-bar ${g?"stage-director-shifted":""}`,role:"group","aria-label":b.director.ariaLabel,"data-testid":"director-bar",onPointerDown:R=>R.stopPropagation(),children:T.jsxs("div",{className:"director-phases-row",children:[ot.map(R=>{const H=o===R,I=R==="gale_feather"?"director-phase-amber":R==="clean_dispatch"?"director-phase-emerald":"director-phase-teal";return T.jsxs("button",{type:"button",className:`director-phase-btn ${H?`director-phase-active ${I}`:""}`,"aria-pressed":H,"data-testid":`phase-${R}`,onClick:()=>C(R),children:[T.jsx("span",{className:`director-phase-dot ${H?"director-phase-dot-live":""}`,"aria-hidden":"true"}),T.jsx("span",{className:"director-phase-label",children:b.director.phases[R]})]},R)}),T.jsxs("button",{type:"button",className:`director-auto-btn ${i?"director-auto-active":""}`,"aria-pressed":i,"data-testid":"btn-auto-cycle",onClick:G,children:[T.jsx("svg",{className:"director-auto-svg",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:T.jsx("path",{d:"M13 8a5 5 0 1 1-1.46-3.54M13 3v2.5h-2.5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})}),T.jsx("span",{children:i?b.director.autoOn:b.director.autoOff})]})]})}),T.jsx("div",{className:"stage-hud-bottom-left","data-testid":"stage-telemetry-strip",children:U?T.jsxs(T.Fragment,{children:[T.jsxs("span",{className:"hud-chip",children:[T.jsx("i",{className:"hud-dot hud-dot-cyan"}),b.hud.jetCore,": ",T.jsxs("strong",{children:[p.geostrophicWindMs.toFixed(1)," m/s"]})]}),T.jsxs("span",{className:"hud-chip",children:[T.jsx("i",{className:"hud-dot hud-dot-coral"}),b.hud.cycloneVmax,": ",T.jsxs("strong",{children:[p.hollandPeakWindMs.toFixed(1)," m/s"]})]}),T.jsxs("span",{className:"hud-chip",children:[T.jsx("i",{className:"hud-dot hud-dot-gold"}),b.hud.rossbyPhase,": ",T.jsxs("strong",{children:[p.rossbyPhaseSpeedMs.toFixed(1)," m/s"]})]}),T.jsx("span",{className:"hud-chip hud-hint-chip",children:b.hud.orbitalPickHint})]}):T.jsxs(T.Fragment,{children:[T.jsxs("span",{className:"hud-chip",children:[T.jsx("i",{className:"hud-dot hud-dot-teal"}),b.hud.parkOutput,": ",T.jsxs("strong",{children:[v.totalPowerMw.toFixed(1)," MW"]})]}),T.jsxs("span",{className:"hud-chip",children:[T.jsx("i",{className:"hud-dot hud-dot-gold"}),b.hud.yawGain,": ",T.jsxs("strong",{children:["+",v.yawSteeringAepGainPct.toFixed(2),"%"]})]}),T.jsxs("span",{className:"hud-chip",children:[T.jsx("i",{className:"hud-dot hud-dot-cyan"}),b.hud.bessSoc,": ",T.jsxs("strong",{children:[X?X.socPct.toFixed(1):"45.0","%"]})]}),T.jsx("span",{className:"hud-chip hud-hint-chip",children:b.hud.offshorePickHint})]})})]})}export{pi as default};
