import{P as Jo,S as Vs,a as $,b as ye,C as K,B as Ys,M as d,c as zt,d as D,D as Se,T as Qe,e as Xs,R as Ks,U as Js,f as Ho,L as Zs,g as qs,h as Ee,N as Gt,V as Ft,i as V,A as te,j as Qs,W as $s,k as js,l as en,m as tn,n as on,o as sn,F as nn,p as an,q as rn,Q as Zo,r as Bt,s as $e,E as cn,t as ln,u as dn,O as un,v as hn,I as Ht,w as pn,G,x as N,y as T,z as L,H as le,J as de,K as Lo,X as fn,Y as qo,Z as Wo,_ as No,$ as Uo,a0 as mn}from"./three-BYCJod-J.js";import{W as Dt,S as j,a as wn}from"./fabric-engine-CDzraxbF.js";function p(e){const t=e.replace("#",""),s=parseInt(t,16);return{r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255}}p("#070d1c"),p("#0f1a33"),p("#1c2a48"),p("#6c84b8"),p("#1a2a4c"),p("#111622"),p("#243352"),p("#06101f"),p("#112238"),p("#223868"),p("#676898"),p("#f0a173"),p("#ffbe88"),p("#95a3cb"),p("#473b36"),p("#f6c3a4"),p("#11263d"),p("#24475e"),p("#1f5aa8"),p("#5d96d6"),p("#c8dff2"),p("#fff0d6"),p("#a6c9ee"),p("#59564e"),p("#f6f8fc"),p("#0e3252"),p("#1f5c78"),p("#1450a3"),p("#4c8fd8"),p("#c9e4f7"),p("#fff9ee"),p("#b8d7f5"),p("#68645a"),p("#ffffff"),p("#0c385a"),p("#1c6985"),p("#1d5299"),p("#6491c4"),p("#e7cfb4"),p("#ffe2b5"),p("#b6c8de"),p("#63584b"),p("#fff0dc"),p("#0e314d"),p("#245a73"),p("#23345e"),p("#7d566d"),p("#f39c55"),p("#ffb464"),p("#c49888"),p("#503d32"),p("#ffc184"),p("#10243b"),p("#2b495f"),p("#0d1936"),p("#21315c"),p("#6f4f5c"),p("#d87b56"),p("#465a8a"),p("#222129"),p("#7d5e72"),p("#091529"),p("#162c47"),p("#050a18"),p("#0c1730"),p("#202f4d"),p("#7b96cc"),p("#263a66"),p("#141720"),p("#223254"),p("#040c1a"),p("#0d1e36"),p("#050916"),p("#0a142a"),p("#192742"),p("#6d88bf"),p("#1f3159"),p("#10131c"),p("#1d2c4a"),p("#040b17"),p("#0b1b30");function Qo(e,t,s,i,c,r=.035){const o=new Vs,l=[],a=new $(48,32,20),u=new ye({side:Ys,depthWrite:!1,uniforms:{uZenith:{value:new K(t)},uHorizon:{value:new K(s)},uGround:{value:new K(i)}},vertexShader:`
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
    `}),b=new d(a,u);o.add(b),l.push(a,u);const f=new zt(1,1);l.push(f);for(const C of c){const S=new K(C.colorHex).multiplyScalar(C.intensity),M=new D({color:S,side:Se,toneMapped:!1}),P=new d(f,M);P.position.set(C.position[0],C.position[1],C.position[2]),P.scale.set(C.size[0],C.size[1],1),P.lookAt(C.lookAt[0],C.lookAt[1],C.lookAt[2]),o.add(P),l.push(M)}const k=e.fromScene(o,r);for(const C of l)C.dispose();return k}class $o{target;defaultIntensity;isDisposed=!1;constructor(t,s){this.target=t,this.defaultIntensity=s}get texture(){return this.target.texture}applyToScene(t,s=this.defaultIntensity){this.isDisposed||(t.environment=this.target.texture,t.environmentIntensity=s)}dispose(){this.isDisposed||(this.isDisposed=!0,this.target.dispose())}}class Wn extends $o{constructor(t){const s=new Jo(t),i=Qo(s,"#060b16","#10192b","#04070f",[{position:[-7,22,0],lookAt:[-7,0,0],size:[3.2,28],colorHex:"#d8f3ff",intensity:4.6},{position:[7,22,0],lookAt:[7,0,0],size:[3.2,28],colorHex:"#b3e3ff",intensity:4.2},{position:[-20,7,-12],lookAt:[0,2,0],size:[18,4.5],colorHex:"#46c4ff",intensity:2.8},{position:[20,6,12],lookAt:[0,2,0],size:[14,4],colorHex:"#ffad54",intensity:2.1}],.02);s.dispose(),super(i,.95)}}class Nn extends $o{constructor(t){const s=new Jo(t),i=Qo(s,"#cdd9e8","#e9eff5","#b8b4ac",[{position:[0,24,0],lookAt:[0,0,0],size:[28,28],colorHex:"#ffffff",intensity:2.9},{position:[22,12,8],lookAt:[0,2,0],size:[16,10],colorHex:"#f5faff",intensity:2.6},{position:[-22,10,-8],lookAt:[0,2,0],size:[16,10],colorHex:"#d4e4f7",intensity:1.75}],.04);s.dispose(),super(i,.92)}}class vn{resources=new Set;trackedTextures=0;track(t){return this.resources.has(t)||(this.resources.add(t),t instanceof Qe&&(this.trackedTextures+=1)),t}trackMany(t){for(const s of t)this.track(s)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const t of this.resources)t.dispose();this.resources.clear(),this.trackedTextures=0}}function he(e,t,s,i){const c=(e%s+s)%s,r=(t%s+s)%s;let o=c*374761393+r*668265263+i*1442695041|0;return o=(o^o>>>13)*1274126177|0,o=o^o>>>16,(o>>>0)/4294967295}function Oo(e){return e*e*e*(e*(e*6-15)+10)}function Lt(e,t,s,i){const c=Math.max(1,Math.round(s)),r=e*c,o=t*c,l=Math.floor(r),a=Math.floor(o),u=Oo(r-l),b=Oo(o-a),f=he(l,a,c,i),k=he(l+1,a,c,i),C=he(l,a+1,c,i),S=he(l+1,a+1,c,i),M=f+(k-f)*u,P=C+(S-C)*u;return M+(P-M)*b}function je(e,t,s,i,c,r=.5){let o=0,l=.5,a=0,u=s;for(let b=0;b<i;b++)o+=l*Lt(e,t,u,c+b*97),a+=l,u*=2,l*=r;return a>0?o/a:0}function w(e){const t=Math.round(e*255);return t<0?0:t>255?255:t}function qe(e){return e<0?0:e>1?1:e}function Et(e,t,s){return e+(t-e)*s}function Q(e){return new Uint8Array(new ArrayBuffer(e*e*4))}function Mn(e,t,s){const i=Q(t),c=t-1,r=(t&c)===0,o=(l,a)=>{const u=r?l&c:(l%t+t)%t,b=r?a&c:(a%t+t)%t;return e[b*t+u]};for(let l=0;l<t;l++)for(let a=0;a<t;a++){const u=o(a-1,l-1),b=o(a,l-1),f=o(a+1,l-1),k=o(a-1,l),C=o(a+1,l),S=o(a-1,l+1),M=o(a,l+1),P=o(a+1,l+1),E=(f+2*C+P-(u+2*k+S))*s,v=(S+2*M+P-(u+2*b+f))*s,A=-E,R=-v,J=1,z=1/Math.hypot(A,R,J),_=(l*t+a)*4;i[_]=w(A*z*.5+.5),i[_+1]=w(R*z*.5+.5),i[_+2]=w(J*z*.5+.5),i[_+3]=255}return i}function Ae(e,t,s,i,c){const r=new Xs(e,t,t,Ks,Js);return r.colorSpace=s,r.wrapS=Ho,r.wrapT=Ho,r.repeat.set(i,c),r.magFilter=Zs,r.minFilter=qs,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function et(e,t,s,i,c,r,o,l,a=!1){const u=r.repeatX??1,b=r.repeatY??1,f=r.normalStrength??2.4,k=Mn(i,t,f),C=Ae(s,t,Ee,u,b),S=Ae(k,t,Gt,u,b),M=Ae(c,t,Gt,u,b),P=o?Ae(o,t,Gt,u,b):void 0,E=l?Ae(l,t,Ee,u,b):void 0,v=[C,S,M];P&&v.push(P),E&&v.push(E),r.registry&&r.registry.trackMany(v);const A={id:e,size:t,map:C,normalMap:S,roughnessMap:M,metalnessMap:P,emissiveMap:E,heightData:a?i:void 0,setRepeat(R,J){for(const z of v)z.repeat.set(R,J);return A},dispose(){for(const R of v)R.dispose()}};return A}function Un(e={}){const t=e.size??512,s=e.seed??303,i=e.preset??"fluted-bronze",c=e.flutedRibs??(i==="fluted-bronze"?24:0),o={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[i],l=Q(t),a=Q(t),u=Q(t),b=new Float32Array(t*t);for(let f=0;f<t;f++){const k=f/t;for(let C=0;C<t;C++){const S=C/t,M=je(S*12,k*.35,8,4,s,.52),P=Lt(S*48,k*1.5,4,s+41),E=c>0?.5+.5*Math.cos(S*c*Math.PI*2):.5,v=je(S,k,4,3,s+83,.5),A=.86+M*.18+(E-.5)*.14-(1-v)*.06,R=(f*t+C)*4;l[R]=w(o.base[0]*A),l[R+1]=w(o.base[1]*A),l[R+2]=w(o.base[2]*A),l[R+3]=255;const J=qe(o.roughBase+(M-.5)*.14+(P-.5)*.08+(1-E)*.08),z=w(J);a[R]=z,a[R+1]=z,a[R+2]=z,a[R+3]=255;const _=w(qe(o.metal-(1-v)*.08));u[R]=_,u[R+1]=_,u[R+2]=_,u[R+3]=255,b[f*t+C]=qe(.45+E*.42+(M-.5)*.14)}}return et(`brushed-metal-${i}`,t,l,b,a,{normalStrength:c>0?3.2:1.6,...e},u)}function On(e={}){const t=e.size??512,s=e.seed??404,i=e.cols??4,c=e.rows??4,r=e.includeEmissive??!0,o=Q(t),l=Q(t),a=Q(t),u=r?Q(t):void 0,b=new Float32Array(t*t);for(let f=0;f<t;f++){const k=f/t,C=Math.floor(k*c),S=k*c%1;for(let M=0;M<t;M++){const P=M/t,E=Math.floor(P*i),v=P*i%1,A=v<.055||v>.945,R=S<.045||S>.955,J=S<.2,z=A||R,_=je(P,k,6,3,s+19,.45),se=he(E,C,Math.max(i,c),s+61)>.36?1:0,y=(f*t+M)*4;if(z){o[y]=w(.16),o[y+1]=w(.14),o[y+2]=w(.12),o[y+3]=255;const F=w(.32);l[y]=F,l[y+1]=F,l[y+2]=F,l[y+3]=255;const h=w(.88);a[y]=h,a[y+1]=h,a[y+2]=h,a[y+3]=255,b[f*t+M]=.88}else if(J){o[y]=w(.18+_*.05),o[y+1]=w(.22+_*.05),o[y+2]=w(.26+_*.05),o[y+3]=255;const F=w(.24);l[y]=F,l[y+1]=F,l[y+2]=F,l[y+3]=255;const h=w(.45);a[y]=h,a[y+1]=h,a[y+2]=h,a[y+3]=255,b[f*t+M]=.56}else{o[y]=w(.11+_*.04),o[y+1]=w(.18+_*.05),o[y+2]=w(.24+_*.06),o[y+3]=255;const F=w(.06+_*.04);l[y]=F,l[y+1]=F,l[y+2]=F,l[y+3]=255;const h=w(.15);if(a[y]=h,a[y+1]=h,a[y+2]=h,a[y+3]=255,b[f*t+M]=.25+_*.04,u&&se){const U=qe(.4+.6*((S-.2)/.75)),ae=he(E+7,C+3,32,s+97);u[y]=w(Et(.95,1,ae)*U*.85),u[y+1]=w(Et(.68,.86,ae)*U*.85),u[y+2]=w(Et(.38,.65,ae)*U*.85),u[y+3]=255}}u&&(z||J||!se)&&(u[y]=0,u[y+1]=0,u[y+2]=0,u[y+3]=255)}}return et("curtain-wall-mullion",t,o,b,l,{normalStrength:3.4,...e},a,u)}function Vn(e={}){const t=e.size??512,s=e.seed??707,i=e.holesPerTile??8,c=Q(t),r=Q(t),o=Q(t),l=new Float32Array(t*t);for(let a=0;a<t;a++){const u=a/t,b=u*i%1-.5;for(let f=0;f<t;f++){const k=f/t,C=k*i%1-.5,S=Math.hypot(C,b),M=je(k*2,u*16,6,3,s,.5),P=S<.135,E=!P&&S<.19,v=(a*t+f)*4;if(P)c[v]=w(.03),c[v+1]=w(.035),c[v+2]=w(.04),c[v+3]=255,r[v]=r[v+1]=r[v+2]=w(.85),r[v+3]=255,o[v]=o[v+1]=o[v+2]=w(.25),o[v+3]=255,l[a*t+f]=.05;else if(E)c[v]=w(.56),c[v+1]=w(.59),c[v+2]=w(.63),c[v+3]=255,r[v]=r[v+1]=r[v+2]=w(.22),r[v+3]=255,o[v]=o[v+1]=o[v+2]=w(.95),o[v+3]=255,l[a*t+f]=.3+(S-.135)/.055*.52;else{const A=.11+M*.04;c[v]=w(A),c[v+1]=w(A*1.04),c[v+2]=w(A*1.12),c[v+3]=255;const R=w(.34+M*.12);r[v]=r[v+1]=r[v+2]=R,r[v+3]=255;const J=w(.82);o[v]=o[v+1]=o[v+2]=J,o[v+3]=255,l[a*t+f]=.84+(M-.5)*.04}}}return et("optical-breadboard",t,c,l,r,{normalStrength:3.6,...e},o)}function Yn(e={}){const t=e.size??512,s=e.seed??808,i=e.solderMask??"obsidian",c=i==="emerald"?[.05,.22,.14]:[.06,.09,.14],r=Q(t),o=Q(t),l=Q(t),a=Q(t),u=new Float32Array(t*t),b=16;for(let f=0;f<t;f++){const k=f/t,C=Math.floor(k*b),S=k*b%1;for(let M=0;M<t;M++){const P=M/t,E=Math.floor(P*b),v=P*b%1,A=he(E,C,b,s),R=A>.35&&Math.abs(S-.5)<.09,J=A<.62&&Math.abs(v-.5)<.09,z=A>.72&&Math.abs(v-S)<.08,_=Math.hypot(v-.5,S-.5),oe=A>.58&&_<.24&&_>.09,se=A>.58&&_<=.09,y=!se&&(R||J||z),F=A>.84&&y,h=(f*t+M)*4;if(se)r[h]=r[h+1]=r[h+2]=w(.02),r[h+3]=255,o[h]=o[h+1]=o[h+2]=w(.8),o[h+3]=255,l[h]=l[h+1]=l[h+2]=w(.1),l[h+3]=255,a[h]=a[h+1]=a[h+2]=0,a[h+3]=255,u[f*t+M]=.06;else if(oe)r[h]=w(.86),r[h+1]=w(.68),r[h+2]=w(.32),r[h+3]=255,o[h]=o[h+1]=o[h+2]=w(.18),o[h+3]=255,l[h]=l[h+1]=l[h+2]=w(.96),l[h+3]=255,a[h]=a[h+1]=a[h+2]=0,a[h+3]=255,u[f*t+M]=.88;else if(y)r[h]=w(c[0]+.14),r[h+1]=w(c[1]+.11),r[h+2]=w(c[2]+.08),r[h+3]=255,o[h]=o[h+1]=o[h+2]=w(.24),o[h+3]=255,l[h]=l[h+1]=l[h+2]=w(.68),l[h+3]=255,F?(a[h]=w(.12),a[h+1]=w(.75),a[h+2]=w(.98)):a[h]=a[h+1]=a[h+2]=0,a[h+3]=255,u[f*t+M]=.74;else{const U=Lt(P*32,k*32,4,s+19)*.03;r[h]=w(c[0]+U),r[h+1]=w(c[1]+U),r[h+2]=w(c[2]+U),r[h+3]=255,o[h]=o[h+1]=o[h+2]=w(.42),o[h+3]=255,l[h]=l[h+1]=l[h+2]=w(.14),l[h+3]=255,a[h]=a[h+1]=a[h+2]=0,a[h+3]=255,u[f*t+M]=.42+U}}}return et(`copper-pcb-${i}`,t,r,u,o,{normalStrength:3,...e},l,a)}const bn=`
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
`,Sn=`
  uniform vec4 uClipPlane;
  uniform float uCutEnabled;
  uniform float uRimWidth;
  uniform vec3 uBaseColor;
  uniform vec3 uPocheColor;
  uniform vec3 uRimColor;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientColor;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    // Signed distance to clipping plane (positive = kept, negative = clipped)
    float clipDist = dot(vWorldPos, uClipPlane.xyz) + uClipPlane.w;
    if (uCutEnabled > 0.5 && clipDist < 0.0) {
      discard;
    }

    vec3 N = normalize(gl_FrontFacing ? vWorldNormal : -vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);

    float rimMask = uCutEnabled > 0.5 ? (1.0 - smoothstep(0.0, max(uRimWidth, 0.02), clipDist)) : 0.0;

    vec3 col = vec3(0.0);
    if (!gl_FrontFacing && uCutEnabled > 0.5) {
      // Solid architectural section poche fill with subtle drafting grain
      float hatch = 0.94 + 0.06 * sin((vWorldPos.x + vWorldPos.z) * 16.0);
      vec3 poche = uPocheColor * hatch;
      col = mix(poche, uRimColor * 1.15, rimMask * 0.9);
    } else {
      float diff = max(dot(N, L), 0.0);
      vec3 H = normalize(V + L);
      float spec = pow(max(dot(N, H), 0.0), 36.0) * 0.22;
      float hemi = 0.5 + 0.5 * N.y;

      vec3 lit = uBaseColor * (uAmbientColor * (0.45 + 0.45 * hemi) + uSunColor * diff * 0.85) + uSunColor * spec;
      // Crisp brushed-brass architectural bevel highlight right along the section cut
      col = mix(lit, uRimColor * 1.25, rimMask);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Xn(e={}){const t=new ye({side:Se,vertexShader:bn,fragmentShader:Sn,uniforms:{uClipPlane:{value:new Ft(0,-1,0,e.cutHeight??1e3)},uCutEnabled:{value:e.cutEnabled?1:0},uRimWidth:{value:e.rimWidth??.16},uBaseColor:{value:new K(e.baseColorHex??"#dfd5c3")},uPocheColor:{value:new K(e.pocheColorHex??"#262930")},uRimColor:{value:new K(e.rimColorHex??"#d6ab67")},uSunDirection:{value:new V(-.7,.55,-.45).normalize()},uSunColor:{value:new K("#ffe0b5")},uAmbientColor:{value:new K("#8ba3c7")}}});return t.userData.tvtCustomShader="SectionCutawayGLSL",t}function Vo(e,t,s,i){e.uniforms.uClipPlane.value.set(0,-1,0,t),e.uniforms.uCutEnabled.value=s?1:0}const jo={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},yn=`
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
`,xn=`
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
`;function Kn(e={}){const t=e.mode??"fresnel-barrier",s=e.additive??(t==="tokamak-plasma"||t==="streamline-ribbon"),i=new ye({transparent:!0,depthWrite:t==="von-mises-fea",side:Se,blending:s?te:Qs,vertexShader:yn,fragmentShader:xn,uniforms:{uTime:{value:0},uFieldMode:{value:jo[t]},uPrimaryColor:{value:new K(e.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new K(e.accentColorHex??"#f59e0b")},uOpacity:{value:e.opacity??.85},uStressScale:{value:e.stressScale??1},uPulseOrigin:{value:new V(0,0,0)},uPulseRadius:{value:0}}});return i.userData.tvtCustomShader=`VolumetricFieldGLSL:${t}`,i}function Jn(e,t,s){const i=e.uniforms;i.uTime.value=t,s?.mode&&(i.uFieldMode.value=jo[s.mode]),s?.stressScale!==void 0&&(i.uStressScale.value=s.stressScale),s?.pulseRadius!==void 0&&(i.uPulseRadius.value=s.pulseRadius),s?.pulseOrigin&&i.uPulseOrigin.value.set(s.pulseOrigin[0],s.pulseOrigin[1],s.pulseOrigin[2])}const Yo=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function kn(e){let t="unknown",s="unknown";if(e)try{const c=e.getExtension("WEBGL_debug_renderer_info");if(c){const r=e.getParameter(c.UNMASKED_RENDERER_WEBGL),o=e.getParameter(c.UNMASKED_VENDOR_WEBGL);typeof r=="string"&&(t=r),typeof o=="string"&&(s=o)}else{const r=e.getParameter(e.RENDERER),o=e.getParameter(e.VENDOR);typeof r=="string"&&(t=r),typeof o=="string"&&(s=o)}}catch{}return!e||Yo.test(t)||Yo.test(s)?{tier:"balanced-swiftshader",rendererString:t,vendorString:s,maxDpr:.85,shadowMapSize:1024,enableBloom:!1,minFrameIntervalMs:110,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:t,vendorString:s,maxDpr:2,shadowMapSize:2048,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function Cn(){return{vec3A:new V,vec3B:new V,vec3C:new V,vec3D:new V,vec2A:new $e,vec2B:new $e,mat4A:new Bt,mat4B:new Bt,quatA:new Zo,colorA:new K,colorB:new K,raycaster:new rn,box3A:new an,frustumA:new nn}}function Xo(e,t=.05){return!Number.isFinite(e)||e<=0?0:e>t?t:e}function gn(e,t){return 1-Math.exp(-Math.max(0,e)*Math.max(0,t))}function Tn(e,t,s,i){return e+(t-e)*gn(s,i)}function Pn(e,t,s,i={}){const c=i.resolutionScale??.5,r=e.getSize(new $e),o=new cn(e),l=new ln(t,s),a=new dn(new $e(Math.max(1,Math.floor(r.x*c)),Math.max(1,Math.floor(r.y*c))),i.strength??.28,i.radius??.45,i.threshold??1.05),u=new un;return o.addPass(l),o.addPass(a),o.addPass(u),{render(b){o.render(b)},setSize(b,f){o.setSize(b,f),a.resolution.set(Math.max(1,Math.floor(b*c)),Math.max(1,Math.floor(f*c)))},dispose(){a.dispose(),u.dispose(),o.dispose()}}}const es=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function Rn(e){const t=e.getIndex();if(t)return Math.floor(t.count/3);const s=e.getAttribute("position");return s?Math.floor(s.count/3):0}function In(e,t,s){const i=new Set,c=new Set;let r=0,o=!1;e.environment instanceof Qe&&c.add(e.environment.uuid),e.traverse(u=>{if(u.visible&&(u instanceof hn&&u.castShadow&&(o=!0),u instanceof d)){(u.castShadow||u.receiveShadow)&&(o=!0);const b=Rn(u.geometry);u instanceof Ht?r+=b*u.count:r+=b;const f=Array.isArray(u.material)?u.material:[u.material];for(const k of f){if(!k)continue;if(k instanceof ye||k.userData?.tvtCustomShader){const S=typeof k.userData?.tvtCustomShader=="string"?k.userData.tvtCustomShader:k.uuid;i.add(S)}const C=k;for(const S of es){const M=C[S];M instanceof Qe&&c.add(M.uuid)}}}});const l=t.info.render.triangles,a=t.info.render.calls;return{mode:s.mode??"threejs",sceneHasEnvironment:e.environment!==null&&e.environment!==void 0,totalTriangles:l>0?l:r,drawCalls:a,activeCustomShaders:i.size,pbrTextureCount:c.size,hasShadows:t.shadowMap.enabled&&o,hasRaycast:s.hasRaycast,renderTier:s.renderTier,fpsRolling:Math.round(s.fpsRolling*10)/10,disposed:s.disposed}}function An(e){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=e)}class Zn{container;scene;camera;renderer;tierProfile;registry=new vn;scratch=Cn();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;postProcessor=null;activeTier;hasRaycast;rafId=null;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;frameMsEma=16.6;slowFrameStreak=0;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;hwDprScale=1;isModalPaused=!1;resizeRafId=null;activeFence=null;fenceIssuedAtMs=0;scrollingUntilMs=0;paceTimerId=null;constructor(t){this.container=t.container,this.scene=t.scene,this.camera=t.camera,this.hasRaycast=t.hasRaycast??!0,this.mode=t.mode??"threejs",this.swiftshaderMinFrameIntervalMs=t.swiftshaderMinFrameIntervalMs??110,this.swiftshaderMaxDpr=t.swiftshaderMaxDpr??.85,this.onResizeCallback=t.onResize,t.renderer?(this.renderer=t.renderer,this.ownsRenderer=!1):(this.renderer=new $s({antialias:t.antialias??!0,alpha:t.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:t.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const s=this.renderer.getContext();this.tierProfile=kn(s),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=Ee,this.renderer.toneMapping=js,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.type=en,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const i=this.renderer.domElement;i.parentElement||(i.style.display="block",i.style.width="100%",i.style.height="100%",this.container.appendChild(i)),this.activeTier==="high-gpu"&&!this.isIntegratedHardwareGpu()&&t.enablePostBloomOnHighGpu===!0&&(this.postProcessor=Pn(this.renderer,this.scene,this.camera,t.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHasRaycast(t){this.hasRaycast=t}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const t=this.container.getBoundingClientRect(),s=Math.max(1,Math.floor(t.width||this.container.clientWidth||1280)),i=Math.max(1,Math.floor(t.height||this.container.clientHeight||720)),c=typeof window<"u"&&window.devicePixelRatio||1,r=this.activeTier==="high-gpu"?Math.min(c,this.tierProfile.maxDpr):Math.min(c,this.swiftshaderMaxDpr),o=this.activeTier==="high-gpu"?Math.max(.85,Math.min(r,this.isIntegratedHardwareGpu()?1.25:1.5)*this.hwDprScale):r;this.renderer.setPixelRatio(o),this.renderer.setSize(s,i,!1),this.invalidateShadows(),this.camera instanceof tn&&(this.camera.aspect=s/i,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(s,i),this.onResizeCallback?.(s,i,r)}start(t){this.isDisposed||(this.frameCallback=t,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(t=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const s=Xo(t);return this.elapsedSec+=s,this.frameCallback?.(s,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(s):this.renderer.render(this.scene,this.camera),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const t=In(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,disposed:this.isDisposed,mode:this.mode});return An(t),t}handleScrollBurst=()=>{this.scrollingUntilMs=performance.now()+220};isIntegratedHardwareGpu(){return/intel|uhd|iris|radeon\s+graphics|radeon\(tm\)\s+vega|vega\s+\d|mali|adreno|powervr/i.test(this.tierProfile.rendererString||"")}handleModalPause=t=>{const s=!!t.detail?.paused;s!==this.isModalPaused&&(this.isModalPaused=s,!s&&!this.isDisposed&&this.handleVisibilityChange())};stepDownHardwareQuality(){this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const t=this;if(t.postProcessor){t.postProcessor.dispose(),t.postProcessor=null;return}const s=this.hwDprScale>.86?.85:this.hwDprScale>.73?.72:this.hwDprScale;s<this.hwDprScale&&(this.hwDprScale=s,this.resize())}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.addEventListener("tvt:pause-bg-webgl",this.handleModalPause)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0})),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(t=>{const s=t[0];s&&(this.isInViewport=s.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.paceTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2&&typeof window<"u"){const t=Math.max(95,this.swiftshaderMinFrameIntervalMs);this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},t);return}this.rafId=requestAnimationFrame(this.tick)}}tick=t=>{if(this.rafId=null,this.isDisposed||this.isModalPaused||this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.frameCounter>=2&&t<this.scrollingUntilMs){this.lastTimestampMs=t,this.scheduleNextFrame();return}if(this.activeFence!==null){const o=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext){const l=o.clientWaitSync(this.activeFence,0,0),a=this.activeTier==="balanced-swiftshader"?2400:220,u=t-this.fenceIssuedAtMs>a;if(l===o.TIMEOUT_EXPIRED&&!u){this.scheduleNextFrame();return}o.deleteSync(this.activeFence)}this.activeFence=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&t-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const s=t-this.lastTimestampMs;this.lastTimestampMs=t,this.lastRenderMs=t;const i=s*.001,c=Xo(i,.05);if(this.elapsedSec+=c,s>.5&&s<1e3){this.frameMsEma=this.frameMsEma*.9+s*.1;const o=1e3/Math.max(this.frameMsEma,1);this.fpsEma=this.fpsEma*.85+o*.15,this.activeTier==="high-gpu"&&this.frameMsEma>24?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.stepDownHardwareQuality())):this.slowFrameStreak=0}this.frameCallback?.(c,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(c):this.renderer.render(this.scene,this.camera);const r=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext&&(this.activeFence=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush(),this.fenceIssuedAtMs=t),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%90===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.activeFence!==null){const t=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext&&t.deleteSync(this.activeFence),this.activeFence=null}if(typeof document<"u"&&(document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.removeEventListener("tvt:pause-bg-webgl",this.handleModalPause),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(t=>{if(t instanceof d||t instanceof on||t instanceof sn){t.geometry?.dispose();const s=Array.isArray(t.material)?t.material:[t.material];for(const i of s){if(!i)continue;const c=i;for(const r of es){const o=c[r];o instanceof Qe&&o.dispose()}i.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const t=this.renderer.domElement;t.parentElement===this.container&&this.container.removeChild(t)}this.publishTelemetrySnapshot()}}}function Gn(e,t,s,i,c,r=24){c.set(e[0],e[1],e[2]);const o=t.position.distanceTo(c);c.project(t);const l=c.z>1||c.z<-1,a=(c.x*.5+.5)*s,u=(-c.y*.5+.5)*i,b=!l&&a>=-r&&a<=s+r&&u>=-r&&u<=i+r;return{x:a,y:u,ndcX:c.x,ndcY:c.y,visible:b,behindCamera:l,distanceM:o}}class qn{plane=new pn(new V(0,-1,0),1e3);cutawayMaterials=new Set;maxElevation;active=!1;floorNumber=null;targetY;currentY;constructor(t=180){this.maxElevation=t,this.targetY=t,this.currentY=t,this.plane.constant=t}registerCutawayMaterial(t){this.cutawayMaterials.add(t),Vo(t,this.currentY,this.active)}unregisterCutawayMaterial(t){this.cutawayMaterials.delete(t)}setCutaway(t,s=null){t===null?(this.active=!1,this.floorNumber=null,this.targetY=this.maxElevation):(this.active=!0,this.floorNumber=s,this.targetY=t)}update(t,s=9){this.currentY=Tn(this.currentY,this.targetY,s,t),this.plane.constant=this.currentY;const i=this.active||Math.abs(this.currentY-this.maxElevation)>.25;for(const c of this.cutawayMaterials)Vo(c,this.currentY,i);return{active:this.active,currentY:this.currentY,targetY:this.targetY,floorNumber:this.floorNumber}}}class Qn{scratch=new V;projectVisiblePins(t,s,i,c,r,o=14){const l=s.maxCompared??3,a=new Set((s.comparedIds??[]).slice(0,l)),u=[];for(const f of t){let k=null;if(s.hoveredId===f.id?k="hovered":s.selectedId===f.id?k="selected":a.has(f.id)&&(k="compared"),!k)continue;const C=Gn(f.worldPos,i,c,r,this.scratch);if(!C.visible)continue;const S=f.widthPx??176,M=f.heightPx??48,P=Math.min(Math.max(C.x+18,o),Math.max(o,c-S-o)),E=Math.min(Math.max(C.y-M-14,o),Math.max(o,r-M-o));u.push({anchor:f,role:k,proj:C,w:S,h:M,cx:P,cy:E})}const b=8;for(let f=0;f<4;f++)for(let k=0;k<u.length;k++)for(let C=k+1;C<u.length;C++){const S=u[k],M=u[C],P=Math.min(S.cx+S.w,M.cx+M.w)-Math.max(S.cx,M.cx)+b,E=Math.min(S.cy+S.h,M.cy+M.h)-Math.max(S.cy,M.cy)+b;if(P>0&&E>0){const v=E*.55;S.cy<=M.cy?(S.cy=Math.max(o,S.cy-v),M.cy=Math.min(Math.max(o,r-M.h-o),M.cy+v)):(M.cy=Math.max(o,M.cy-v),S.cy=Math.min(Math.max(o,r-S.h-o),S.cy+v))}}return u.map(f=>({id:f.anchor.id,anchorX:f.proj.x,anchorY:f.proj.y,cardX:f.cx,cardY:f.cy,widthPx:f.w,heightPx:f.h,role:f.role,title:f.anchor.title,subtitle:f.anchor.subtitle,badge:f.anchor.badge}))}}const Dn=`
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,En=`
  uniform float uTime;
  uniform float uThermalMode;
  uniform float uServiceMode;
  uniform float uFailoverActive;
  uniform vec4 uRackTemps;
  uniform vec4 uRackXs;
  uniform vec3 uSelectedPos;
  uniform float uSelectedActive;

  varying vec3 vWorldPos;
  varying vec2 vUv;

  vec3 thermalHeatmap(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 cold = vec3(0.06, 0.44, 0.78);
    vec3 mid  = vec3(0.72, 0.16, 0.68);
    vec3 warm = vec3(0.98, 0.52, 0.08);
    vec3 hot  = vec3(1.00, 0.92, 0.42);
    if (t < 0.35) return mix(cold, mid, t / 0.35);
    if (t < 0.72) return mix(mid, warm, (t - 0.35) / 0.37);
    return mix(warm, hot, (t - 0.72) / 0.28);
  }

  void main() {
    vec2 p = vWorldPos.xz;
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = max(V.y, 0.001);
    float fresnel = 0.08 + 0.92 * pow(1.0 - NdotV, 3.8);

    vec2 tileCoord = fract(p * 0.85);
    float seam = smoothstep(0.028, 0.0, tileCoord.x) + smoothstep(0.972, 1.0, tileCoord.x)
               + smoothstep(0.028, 0.0, tileCoord.y) + smoothstep(0.972, 1.0, tileCoord.y);
    seam = clamp(seam, 0.0, 1.0);

    float aisleMask = smoothstep(1.1, 1.5, p.y) * smoothstep(4.3, 3.6, p.y) * smoothstep(9.2, 8.0, abs(p.x));
    vec2 holeUv = fract(p * 6.8) - 0.5;
    float perfHole = smoothstep(0.24, 0.16, length(holeUv)) * aisleMask;

    vec3 cryoTile = vec3(0.08, 0.115, 0.175);
    vec3 serviceTile = vec3(0.60, 0.66, 0.73);
    vec3 thermalTile = vec3(0.10, 0.07, 0.30);
    vec3 baseCol = mix(cryoTile, serviceTile, uServiceMode);
    baseCol = mix(baseCol, thermalTile, uThermalMode);

    vec2 tileId = floor(p * 0.85);
    float checker = mod(tileId.x + tileId.y, 2.0);
    baseCol *= (0.91 + 0.11 * checker);
    baseCol = mix(baseCol, baseCol * 0.44, seam * 0.82);
    baseCol = mix(baseCol, baseCol * 0.28, perfHole * 0.68);

    vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0));
    float reflStripL = exp(-pow((p.x + 4.2 - R.x * 1.4) * 0.52, 2.0));
    float reflStripR = exp(-pow((p.x - 4.2 - R.x * 1.4) * 0.52, 2.0));
    float reflStripC = exp(-pow((p.y - 2.3 - R.z * 1.1) * 0.62, 2.0)) * 0.65;
    vec3 stripCol = mix(vec3(0.32, 0.74, 0.98), vec3(1.0, 0.99, 0.96), uServiceMode);
    stripCol = mix(stripCol, vec3(0.55, 0.35, 0.98), uThermalMode);
    vec3 specRefl = stripCol * (reflStripL + reflStripR + reflStripC) * (0.36 + 0.58 * fresnel) * (1.0 - perfHole * 0.55);

    float inTrenchBand = smoothstep(8.8, 8.3, abs(p.x));
    float supplyTrench = smoothstep(0.34, 0.15, abs(p.y - 1.12)) * inTrenchBand;
    float returnTrench = smoothstep(0.30, 0.13, abs(p.y + 1.12)) * inTrenchBand;

    float flowS = 0.55 + 0.45 * sin(p.x * 3.4 - uTime * 4.4);
    float flowR = 0.55 + 0.45 * sin(p.x * 3.4 + uTime * 3.8);
    vec3 supplyCol = mix(vec3(0.05, 0.88, 0.76), vec3(0.12, 0.98, 0.66), uFailoverActive) * (0.9 + flowS * 0.75);
    vec3 returnCol = vec3(0.98, 0.58, 0.14) * (0.78 + flowR * 0.68);

    vec3 thermalPlume = vec3(0.0);
    float rackXArr[4];
    rackXArr[0] = uRackXs.x;
    rackXArr[1] = uRackXs.y;
    rackXArr[2] = uRackXs.z;
    rackXArr[3] = uRackXs.w;
    float rackTArr[4];
    rackTArr[0] = uRackTemps.x;
    rackTArr[1] = uRackTemps.y;
    rackTArr[2] = uRackTemps.z;
    rackTArr[3] = uRackTemps.w;

    for (int i = 0; i < 4; i++) {
      float d = length(vec2((p.x - rackXArr[i]) * 0.58, p.y * 0.66));
      float halo = exp(-d * d * 0.36);
      float tNorm = rackTArr[i];
      float boost = mix(0.45, 2.35, uThermalMode);
      float isoRing = uThermalMode * smoothstep(0.84, 0.96, abs(sin(d * 6.5 - uTime * 1.6))) * halo * 0.55;
      float pulse = tNorm > 0.72 ? (0.85 + 0.22 * sin(uTime * 6.0 + float(i))) : 1.0;
      thermalPlume += thermalHeatmap(tNorm) * halo * (0.16 + tNorm * 0.66) * boost * pulse;
      thermalPlume += vec3(1.0, 0.88, 0.52) * isoRing;
    }

    vec3 selectGlow = vec3(0.0);
    if (uSelectedActive > 0.5) {
      float sd = length(p - uSelectedPos.xz);
      float ring = exp(-pow((sd - 1.54) * 14.0, 2.0));
      float innerRing = exp(-pow((sd - 1.26) * 20.0, 2.0)) * 0.48;
      selectGlow = vec3(0.98, 0.68, 0.14) * (ring + innerRing) * (0.85 + 0.22 * sin(uTime * 4.0));
    }

    float distFade = 1.0 - smoothstep(11.5, 19.0, length(p * vec2(0.75, 1.0)));

    vec3 col = baseCol + specRefl * 0.64;
    col = mix(col, supplyCol, supplyTrench * 0.86);
    col = mix(col, returnCol, returnTrench * 0.78);
    col += thermalPlume;
    col += selectGlow;
    col *= mix(0.55 + 0.45 * distFade, 0.88 + 0.12 * distFade, uServiceMode);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function $n(e){const t=new ye({vertexShader:Dn,fragmentShader:En,uniforms:{uTime:{value:0},uThermalMode:{value:0},uServiceMode:{value:0},uFailoverActive:{value:0},uRackTemps:{value:new Ft(.28,.34,.88,.31)},uRackXs:{value:new Ft(e[0],e[1],e[2],e[3])},uSelectedPos:{value:new V(e[2],0,0)},uSelectedActive:{value:1}}});return t.userData.tvtCustomShader="SuperPodCoolantFloorGLSL",t}const _n=`
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,zn=`
  uniform float uTime;
  uniform float uSpeedScale;
  uniform float uThermalMode;
  uniform float uFaultIntensity;
  uniform vec3 uTraceColorA;
  uniform vec3 uTraceColorB;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    float laneIdx = floor(vUv.x * 18.0);
    float laneLocal = fract(vUv.x * 18.0);
    float traceMask = smoothstep(0.16, 0.30, laneLocal) * smoothstep(0.84, 0.70, laneLocal);

    float bayLocal = fract(vUv.y * 18.0);
    float padMask = smoothstep(0.12, 0.22, bayLocal) * smoothstep(0.38, 0.26, bayLocal);

    float dir = mod(laneIdx, 2.0) < 0.5 ? 1.0 : -1.0;
    float phase = fract(vUv.y * 2.5 - dir * uTime * 1.15 * uSpeedScale + laneIdx * 0.17);
    float packet = smoothstep(0.0, 0.62, phase) * smoothstep(1.0, 0.78, phase);

    vec3 baseSubstrate = mix(vec3(0.08, 0.11, 0.17), vec3(0.16, 0.05, 0.24), uThermalMode);
    vec3 laneTint = mix(uTraceColorA, uTraceColorB, mod(laneIdx, 3.0) * 0.45);
    vec3 faultTint = vec3(1.0, 0.22, 0.45);
    vec3 activeCol = mix(laneTint, faultTint, uFaultIntensity * (0.5 + 0.5 * sin(uTime * 7.0)));

    float glow = (0.38 + packet * 1.65) * traceMask + padMask * 0.62;
    vec3 col = baseSubstrate + activeCol * glow * (1.0 + uThermalMode * 0.85);

    gl_FragColor = vec4(col, 0.95);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function jn(){const e=new ye({transparent:!0,side:Se,vertexShader:_n,fragmentShader:zn,uniforms:{uTime:{value:0},uSpeedScale:{value:1},uThermalMode:{value:0},uFaultIntensity:{value:0},uTraceColorA:{value:new K("#f59e0b")},uTraceColorB:{value:new K("#06b6d4")}}});return e.userData.tvtCustomShader="NvlinkBackplanePulseGLSL",e}const Ze=.095,Ge=16,_t=6,De=5.35,ue=2.38;function Ko(e,t,s,i){const c=wn[i];e.fillStyle="#080d18",e.fillRect(0,0,t,s),e.strokeStyle="rgba(56, 189, 248, 0.14)",e.lineWidth=1;for(let o=24;o<t;o+=32)e.beginPath(),e.moveTo(o,52),e.lineTo(o,s-24),e.stroke();for(let o=64;o<s-20;o+=28)e.beginPath(),e.moveTo(16,o),e.lineTo(t-16,o),e.stroke();e.fillStyle="#111a2c",e.fillRect(0,0,t,46),e.fillStyle=c.telemetryAccentHex,e.fillRect(0,0,t,4),e.fillStyle="#f8fafc",e.font="700 20px 'JetBrains Mono', Consolas, monospace",e.fillText(c.telemetryTitle,16,31),e.fillStyle=c.telemetryAccentHex,e.fillRect(t-122,11,108,25),e.fillStyle="#060911",e.font="800 13px 'JetBrains Mono', Consolas, monospace",e.fillText(c.telemetryBadge,t-110,28);const r=i==="hot_spare_swap"?[46,48,89,54]:i==="ring_allreduce"?[58,61,60,57]:i==="goodput_lock"?[49,50,44,52]:[44,46,48,45];e.fillStyle="#94a3b8",e.font="600 12px 'JetBrains Mono', Consolas, monospace",e.fillText("NVL72 RACK THERMAL (C)",18,72);for(let o=0;o<4;o++){const l=r[o],a=22+o*52,u=104,b=Math.round((l-20)/80*u),f=186-b;e.fillStyle="#172033",e.fillRect(a,82,34,u),i==="hot_spare_swap"&&o===2?e.fillStyle="#f43f5e":(i==="hot_spare_swap"||i==="goodput_lock")&&o===3?e.fillStyle="#10b981":e.fillStyle=i==="ring_allreduce"?"#06b6d4":"#f59e0b",e.fillRect(a,f,34,b),e.fillStyle="#e2e8f0",e.font="700 12px 'JetBrains Mono', Consolas, monospace",e.fillText(`R${o}`,a+9,204),e.fillStyle="#cbd5e1",e.font="600 11px 'JetBrains Mono', Consolas, monospace",e.fillText(`${l}C`,a+5,f-5)}e.fillStyle="#94a3b8",e.font="600 12px 'JetBrains Mono', Consolas, monospace",e.fillText("ALLREDUCE / NVLINK 5 WAVE",244,72),e.strokeStyle=c.telemetryAccentHex,e.lineWidth=3,e.beginPath();for(let o=0;o<=246;o+=6){const l=i==="ring_allreduce"?.11:i==="hot_spare_swap"?.08:.055,a=i==="ring_allreduce"?30:i==="goodput_lock"?18:22,u=132+Math.sin(o*l)*a*Math.cos(o*.018);o===0?e.moveTo(244+o,u):e.lineTo(244+o,u)}e.stroke(),e.strokeStyle="#10b981",e.lineWidth=2,e.beginPath();for(let o=0;o<=246;o+=8){const l=136+Math.cos(o*.05+.8)*14;o===0?e.moveTo(244+o,l):e.lineTo(244+o,l)}e.stroke(),e.fillStyle="rgba(15, 23, 42, 0.92)",e.fillRect(16,220,t-32,84),e.strokeStyle=c.telemetryAccentHex,e.lineWidth=2,e.strokeRect(16,220,t-32,84),e.fillStyle="#f8fafc",e.font="700 19px 'JetBrains Mono', Consolas, monospace",e.fillText(c.telemetryMetricA,28,254),e.fillStyle="#67e8f9",e.font="600 16px 'JetBrains Mono', Consolas, monospace",e.fillText(c.telemetryMetricB,28,286)}function Fn(e){const t=document.createElement("canvas");t.width=512,t.height=128;const s=t.getContext("2d");s&&(s.clearRect(0,0,512,128),s.fillStyle="rgba(6, 28, 26, 0.86)",s.fillRect(10,14,492,100),s.strokeStyle="#10b981",s.lineWidth=4,s.strokeRect(10,14,492,100),s.strokeStyle="#f59e0b",s.lineWidth=2,s.strokeRect(18,22,476,84),s.fillStyle="#6ee7b7",s.font="800 34px 'JetBrains Mono', Consolas, monospace",s.textAlign="center",s.fillText("99.4% GOODPUT LOCK",256,65),s.fillStyle="#fde68a",s.font="700 17px 'JetBrains Mono', Consolas, monospace",s.fillText("NVL72 ALLREDUCE CONVERGED | ASYNC CKPT",256,94));const i=new qo(t);return i.colorSpace=Ee,i.needsUpdate=!0,e.track(i)}function ea(e){const t=new G;t.name="LivingSuperPodWorld";const s=new Bt,i=new V,c=new V(1,1,1),r=new Zo,o=new mn,l=new K,a=e.track(new N({color:12109786,roughness:.28,metalness:.84})),u=e.track(new N({color:2371652,emissive:988970,emissiveIntensity:.22,roughness:.46,metalness:.22})),b=e.track(new N({color:1976118,emissive:725018,emissiveIntensity:.16,roughness:.62,metalness:.1})),f=e.track(new N({color:16315628,emissive:3814442,emissiveIntensity:.22,roughness:.52,metalness:.04})),k=e.track(new N({color:16041891,emissive:4991768,emissiveIntensity:.24,roughness:.5,metalness:.02})),C=e.track(new N({color:15638408,emissive:4332820,emissiveIntensity:.18,roughness:.6,metalness:0})),S=e.track(new N({color:1711656,roughness:.56,metalness:.14})),M=e.track(new N({color:16777215,emissive:6583435,emissiveIntensity:.45,roughness:.14,metalness:0})),P=e.track(new N({color:1976635,roughness:.12,metalness:.1})),E=e.track(new D({color:263949})),v=e.track(new D({color:16777215,toneMapped:!1})),A=e.track(new N({color:13658972,emissive:3872016,emissiveIntensity:.2,roughness:.4,metalness:.04})),R=e.track(new N({color:3718648,emissive:165063,emissiveIntensity:.45,roughness:.2,metalness:.85})),J=e.track(new N({color:3718648,emissive:959977,emissiveIntensity:.28,roughness:.08,metalness:.25,transparent:!0,opacity:.22,depthWrite:!1})),z=e.track(new N({color:16096779,emissive:9584654,emissiveIntensity:.35,roughness:.22,metalness:.9})),_=e.track(new N({color:1096065,emissive:1096065,emissiveIntensity:1.4,roughness:.2,metalness:.5})),oe=e.track(new D({color:3718648,toneMapped:!1})),se=e.track(new D({color:16498468,toneMapped:!1})),y=e.track(new D({color:3462041,toneMapped:!1})),F=e.track(new N({color:1581620,roughness:.36,metalness:.78})),h=e.track(new N({color:1120295,roughness:.82,metalness:.08})),U=new G;U.position.set(0,0,Dt);const ae=new d(e.track(new T(13.6,.07,1.32)),F);ae.position.y=.06,ae.receiveShadow=!0,U.add(ae);const ts=e.track(new T(13.68,.04,.09));for(const n of[-.66,.66]){const m=new d(ts,a);m.position.set(0,.09,n),U.add(m)}const xe=e.track(new D({color:3718648,toneMapped:!1})),ke=e.track(new D({color:16096779,toneMapped:!1})),Wt=e.track(new T(13.2,.018,.04)),Nt=new d(Wt,xe);Nt.position.set(0,.105,.58),U.add(Nt);const Ut=new d(Wt,ke);Ut.position.set(0,.105,-.58),U.add(Ut);const os=e.track(new L(.055,.068,.56,12)),ss=e.track(new L(.058,.058,.06,12));for(const n of[-6.45,6.45])for(const m of[-.56,.56]){const x=new d(os,a);x.position.set(n,.34,m),x.castShadow=!0,U.add(x);const g=new d(ss,m>0?oe:se);g.position.set(n,.63,m),U.add(g)}t.add(U);const ne=new G;ne.name="SuperPodArchitect",ne.position.set(-.65,Ze,Dt),ne.scale.setScalar(1.07);const ns=e.track(new le(.084,.32,8,12)),as=e.track(new le(.07,.34,8,12)),is=e.track(new T(.14,.095,.26)),rs=e.track(new $(.068,10,8)),cs=e.track(new T(.145,.04,.06)),Ot=n=>{const m=new G;m.position.set(n*.115,1.04,0);const x=new d(ns,b);x.position.y=-.22,x.castShadow=!0,m.add(x);const g=new G;g.position.y=-.46;const X=new d(as,b);X.position.y=-.24,X.castShadow=!0,g.add(X);const O=new G;O.position.set(0,-.53,.04);const W=new d(is,h);W.castShadow=!0,O.add(W);const H=new d(rs,h);H.scale.set(1,.68,1),H.position.set(0,-.008,.115),O.add(H);const ce=new d(cs,z);return ce.position.set(0,-.02,-.105),O.add(ce),g.add(O),m.add(g),{hip:m,knee:g}},tt=Ot(1),ot=Ot(-1);ne.add(tt.hip,ot.hip);const B=new G;B.position.set(0,1.04,0);const st=new d(e.track(new L(.19,.17,.16,16)),b);st.position.y=.04,st.castShadow=!0,B.add(st);const Vt=new d(e.track(new L(.198,.198,.048,16)),h);Vt.position.y=.11,B.add(Vt);const Yt=new d(e.track(new T(.085,.055,.04)),a);Yt.position.set(0,.11,.19),B.add(Yt);const Xt=new d(e.track(new T(.022,.022,.015)),y);Xt.position.set(0,.11,.212),B.add(Xt);const _e=new d(e.track(new L(.215,.182,.56,18)),f);_e.scale.set(1.04,1,.78),_e.position.y=.42,_e.castShadow=!0,B.add(_e);const Kt=new d(e.track(new L(.105,.118,.075,16)),f);Kt.position.y=.71,B.add(Kt);const Ce=new d(e.track(new L(.232,.205,.6,18,1,!1,Math.PI*.24,Math.PI*1.52)),u);Ce.scale.set(1.06,1,.84),Ce.position.y=.41,Ce.rotation.y=Math.PI,Ce.castShadow=!0,B.add(Ce);const ls=e.track(new T(.165,.56,.095)),ds=e.track(new T(.068,.26,.045)),us=e.track(new T(.014,.52,.018));for(const n of[-1,1]){const m=new d(ls,u);m.position.set(n*.135,.405,.132),m.rotation.y=n*-.22,m.castShadow=!0,B.add(m);const x=new d(ds,u);x.position.set(n*.09,.56,.172),x.rotation.z=n*-.24,x.rotation.y=n*-.18,B.add(x);const g=new d(us,oe);g.position.set(n*.215,.41,.142),B.add(g)}const hs=e.track(new $(.105,14,12));for(const n of[-1,1]){const m=new d(hs,u);m.scale.set(1.05,.82,.96),m.position.set(n*.235,.64,0),m.castShadow=!0,B.add(m)}const ze=new d(e.track(new de(.118,.028,10,18,Math.PI*1.28)),u);ze.rotation.x=Math.PI/2,ze.rotation.z=Math.PI*.86,ze.position.set(0,.715,-.015),B.add(ze);const ge=new G;ge.position.set(.132,.52,.194),ge.rotation.y=-.18;const Jt=new d(e.track(new L(.044,.044,.018,8)),z);Jt.rotation.x=Math.PI/2,ge.add(Jt);const Zt=new d(e.track(new T(.042,.042,.022)),_);Zt.rotation.z=Math.PI/4,ge.add(Zt),B.add(ge);const nt=new d(e.track(new T(.064,.088,.014)),a);nt.position.set(-.13,.37,.19),nt.rotation.y=.18,B.add(nt);const at=new d(e.track(new T(.056,.018,.016)),oe);at.position.set(-.13,.398,.192),at.rotation.y=.18,B.add(at);const ps=e.track(new le(.064,.24,8,12)),fs=e.track(new le(.054,.22,8,12)),ms=e.track(new L(.056,.052,.036,12)),ws=e.track(new T(.068,.095,.046)),vs=e.track(new le(.016,.036,6,8)),qt=n=>{const m=new G;m.position.set(n*.265,.62,.01);const x=new d(ps,u);x.position.y=-.15,x.castShadow=!0,m.add(x);const g=new G;g.position.y=-.31;const X=new d(fs,u);X.position.y=-.14,X.castShadow=!0,g.add(X);const O=new d(ms,f);O.position.y=-.27,g.add(O);const W=new d(ws,k);W.position.y=-.33,W.castShadow=!0,g.add(W);const H=new d(vs,k);return H.position.set(-n*.036,-.315,.022),H.rotation.z=n*.45,g.add(H),m.add(g),{shoulder:m,elbow:g}},Fe=qt(1),Be=qt(-1);B.add(Fe.shoulder,Be.shoulder);const pe=new G;pe.position.set(0,.76,.01);const Qt=new d(e.track(new L(.066,.076,.14,14)),k);Qt.position.y=.05,pe.add(Qt);const Z=new G;Z.position.set(0,.22,.01),pe.add(Z);const it=new d(e.track(new $(.176,24,18)),k);it.scale.set(.94,1.07,.97),it.castShadow=!0,Z.add(it);const Ms=e.track(new $(.038,10,8));for(const n of[-1,1]){const m=new d(Ms,k);m.scale.set(.54,1.08,.78),m.position.set(n*.162,-.008,-.015),Z.add(m)}const bs=e.track(new $(.186,22,14,0,Math.PI*2,0,Math.PI*.46)),Te=new d(bs,S);Te.scale.set(.97,1.02,1.02),Te.position.set(0,.032,-.048),Te.rotation.x=-.6,Te.castShadow=!0,Z.add(Te);const rt=new d(e.track(new $(.166,16,12)),S);rt.scale.set(.96,.98,.84),rt.position.set(0,-.016,-.07),Z.add(rt);const ct=new d(e.track(new de(.095,.032,10,16,Math.PI)),S);ct.position.set(0,.155,-.005),ct.rotation.x=-.58,Z.add(ct);const Ss=e.track(new $(.028,14,12)),ys=e.track(new $(.017,12,10)),xs=e.track(new $(.0095,10,8)),ks=e.track(new $(.006,8,8)),Cs=e.track(new le(.0085,.042,6,8)),lt=[];for(const n of[-1,1]){const m=new G;m.position.set(n*.06,.024,.15);const x=new d(Ss,M);x.scale.set(1.05,.95,.82),m.add(x);const g=new d(ys,P);g.position.set(0,0,.016),m.add(g);const X=new d(xs,E);X.position.set(0,0,.023),m.add(X);const O=new d(ks,v);O.position.set(.007,.008,.027),m.add(O),Z.add(m),lt.push(m);const W=new d(Cs,S);W.position.set(n*.06,.068,.156),W.rotation.z=Math.PI/2-n*.14,Z.add(W);const H=new d(e.track(new $(.028,10,8)),C);H.scale.set(1.1,.72,.35),H.position.set(n*.088,-.026,.14),Z.add(H)}const dt=new d(e.track(new Lo(.019,.056,10)),k);dt.position.set(0,-.008,.172),dt.rotation.x=.26,Z.add(dt);const $t=new d(e.track(new $(.017,10,8)),k);$t.position.set(0,-.02,.178),Z.add($t);const ut=new d(e.track(new de(.042,.009,8,16,Math.PI*.74)),A);ut.position.set(0,-.048,.159),ut.rotation.z=Math.PI+Math.PI*.13,Z.add(ut);const jt=new d(e.track(new T(.036,.0085,.009)),M);jt.position.set(0,-.072,.155),Z.add(jt);const fe=new G;fe.position.set(0,.024,.192);const gs=e.track(new de(.042,.0052,8,20)),Ts=e.track(new fn(.039,16)),Ps=e.track(new T(.007,.008,.185));for(const n of[-1,1]){const m=new d(gs,R);m.scale.set(1.12,.84,1),m.position.set(n*.062,0,0),fe.add(m);const x=new d(Ts,J);x.scale.set(1.1,.82,1),x.position.set(n*.062,0,.001),fe.add(x);const g=new d(Ps,R);g.position.set(n*.114,.003,-.092),g.rotation.y=n*-.24,fe.add(g)}const eo=new d(e.track(new T(.032,.0075,.008)),R);eo.position.set(0,.004,.001),fe.add(eo),Z.add(fe),B.add(pe),ne.add(B),t.add(ne);const q=new G;q.name="DiagnosticTelemetryCart",q.position.set(.29,Ze,Dt+.08),q.scale.setScalar(1.05);const ht=[],to=e.track(new L(.072,.072,.046,16));to.rotateX(Math.PI/2);const oo=e.track(new L(.036,.036,.052,12));oo.rotateX(Math.PI/2);const Rs=e.track(new T(.062,.012,.056));for(const n of[-.34,.34])for(const m of[-.22,.22]){const x=new G;x.position.set(n,.072,m),x.add(new d(to,h)),x.add(new d(oo,z)),x.add(new d(Rs,a)),q.add(x),ht.push(x)}const so=e.track(new T(.84,.055,.56)),pt=new d(so,F);pt.position.y=.16,pt.castShadow=!0,q.add(pt);const ft=new d(so,F);ft.position.y=.68,ft.castShadow=!0,q.add(ft);const mt=new d(e.track(new T(.88,.06,.6)),a);mt.position.y=1.12,mt.castShadow=!0,q.add(mt);const Is=e.track(new L(.024,.024,.96,10));for(const n of[-.38,.38])for(const m of[-.24,.24]){const x=new d(Is,a);x.position.set(n,.64,m),x.castShadow=!0,q.add(x)}const wt=new d(e.track(new L(.022,.022,.52,10)),z);wt.rotation.x=Math.PI/2,wt.position.set(-.5,1.18,0),q.add(wt);const no=new d(e.track(new T(.66,.26,.42)),u);no.position.set(0,.84,0),q.add(no);const As=e.track(new T(.04,.024,.02));for(let n=0;n<6;n++){const m=new d(As,n%3===0?y:n%3===1?oe:se);m.position.set(-.2+n*.08,.88,.215),q.add(m)}const He=document.createElement("canvas");He.width=512,He.height=320;const Le=He.getContext("2d");Le&&Ko(Le,512,320,"tensor_train");const We=e.track(new qo(He));We.colorSpace=Ee,We.needsUpdate=!0;const ie=new G;ie.position.set(.02,1.44,-.02),ie.rotation.x=-.26;const ao=new d(e.track(new T(.14,.26,.08)),a);ao.position.set(0,-.2,-.04),ie.add(ao);const io=new d(e.track(new T(.92,.58,.045)),F);io.castShadow=!0,ie.add(io);const ro=new d(e.track(new T(.94,.024,.052)),z);ro.position.y=.29,ie.add(ro);const Gs=e.track(new D({map:We,toneMapped:!1})),co=new d(e.track(new zt(.84,.51)),Gs);co.position.z=.026,ie.add(co),q.add(ie),t.add(q);const re=new G,me=5.96,lo=e.track(new N({color:16096779,emissive:16096779,emissiveIntensity:.9,roughness:.2,metalness:.85})),vt=e.track(new N({color:440020,emissive:440020,emissiveIntensity:1,roughness:.2,metalness:.7})),Mt=e.track(new L(.045,.045,12.2,12));Mt.rotateZ(Math.PI/2);const uo=new d(Mt,lo);uo.position.set(0,me,.78),re.add(uo);const ho=new d(Mt,vt);ho.position.set(0,me+.16,1.02),re.add(ho);const po=e.track(new L(.036,.036,.62,10));for(let n=0;n<j.length;n++){const m=j[n],x=new d(po,a);x.position.set(m-.55,5.75,.78),re.add(x);const g=new d(po,a);g.position.set(m+.55,5.75,.96),re.add(g)}const fo=new Wo(new V(j[2],me+.12,1.02),new V((j[2]+j[3])*.5,6.62,1.44),new V(j[3],me+.12,1.02)),mo=e.track(new D({color:3462041,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1})),wo=new d(e.track(new No(fo,32,.072,10,!1)),mo);re.add(wo);const vo=e.track(new le(.095,.42,8,12));vo.rotateZ(Math.PI/2);const Ds=e.track(new D({color:16777215,toneMapped:!1})),we=new Ht(vo,Ds,Ge);re.add(we),t.add(re);const Y=new G;Y.name="ThermalFailoverDrone",Y.rotation.order="YXZ";const Mo=new d(e.track(new T(.52,.14,.4)),F);Mo.castShadow=!0,Y.add(Mo);const bo=new d(e.track(new T(.24,.055,.44)),z);bo.position.y=.085,Y.add(bo);const Ne=e.track(new D({color:3718648,toneMapped:!1})),So=new d(e.track(new T(.38,.036,.04)),Ne);So.position.set(0,.02,.21),Y.add(So);const Es=e.track(new T(.34,.034,.048)),yo=e.track(new de(.14,.022,8,18));yo.rotateX(Math.PI/2);const _s=e.track(new L(.115,.115,.012,14)),zs=e.track(new T(.21,.009,.026)),Ue=e.track(new D({color:3718648,transparent:!0,opacity:.42,toneMapped:!1,blending:te,depthWrite:!1})),bt=[],Fs=[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75];for(let n=0;n<4;n++){const m=Fs[n],x=new d(Es,a);x.position.set(Math.cos(m)*.26,.02,Math.sin(m)*.26),x.rotation.y=-m,Y.add(x);const g=Math.cos(m)*.42,X=Math.sin(m)*.42,O=new d(yo,a);O.position.set(g,.04,X),Y.add(O);const W=new d(_s,Ue);W.position.set(g,.042,X),Y.add(W);const H=new G;H.position.set(g,.048,X),H.add(new d(zs,z)),Y.add(H),bt.push(H)}const xo=new d(e.track(new $(.105,14,12)),F);xo.position.set(0,-.12,.08),Y.add(xo);const St=new d(e.track(new L(.056,.056,.04,14)),oe);St.rotation.x=Math.PI/2,St.position.set(0,-.12,.17),Y.add(St);const ko=e.track(new D({color:2282478,transparent:!0,opacity:0,side:Se,toneMapped:!1,blending:te,depthWrite:!1})),yt=e.track(new Lo(.88,2.25,24,1,!0));yt.translate(0,-1.125,0),yt.rotateX(-Math.PI/2);const xt=new d(yt,ko);xt.position.set(0,-.12,.17),Y.add(xt);const Co=e.track(new D({color:6809849,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1})),Oe=new d(e.track(new T(1.55,.055,.045)),Co);Oe.position.set(0,-.12,1.95),Y.add(Oe),t.add(Y);const Pe=new G;Pe.position.set(j[2],0,0);const kt=e.track(new D({color:16007006,transparent:!0,opacity:0,toneMapped:!1})),go=new d(e.track(new T(ue+.14,.16,.14)),kt);go.position.set(0,De+.36,.88),Pe.add(go);const To=e.track(new D({color:16347926,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1})),Po=e.track(new T(.085,De-.25,.085));for(const n of[-ue*.51,ue*.51]){const m=new d(Po,To);m.position.set(n,De*.5+.15,.94),Pe.add(m)}t.add(Pe);const ve=new G;ve.position.set(j[3],0,0);const Ve=e.track(new D({color:1096065,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1}));for(const n of[-ue*.51,ue*.51]){const m=new d(Po,Ve);m.position.set(n,De*.5+.15,.94),ve.add(m)}const Ro=new d(e.track(new T(ue+.16,.16,.16)),Ve);Ro.position.set(0,De+.36,.88),ve.add(Ro);const Io=new d(e.track(new T(ue+.22,.14,.16)),Ve);Io.position.set(0,.22,.94),ve.add(Io),t.add(ve);const Ao=new Wo(new V(j[2]+.3,3.25,1.12),new V((j[2]+j[3])*.5,4.35,1.95),new V(j[3]-.25,3.25,1.12)),Go=e.track(new D({color:3462041,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1})),Do=new d(e.track(new No(Ao,32,.095,10,!1)),Go);t.add(Do);const Bs=e.track(new Uo(.165,1)),Eo=e.track(new D({color:7268279,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1})),Ye=new Ht(Bs,Eo,_t);t.add(Ye);const ee=new G;ee.name="GoodputLockHalo",ee.position.set(0,6.76,.25),ee.visible=!1;const Ct=e.track(new D({color:1096065,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1})),gt=e.track(new D({color:16498468,transparent:!0,opacity:0,toneMapped:!1,blending:te,depthWrite:!1})),Tt=new d(e.track(new de(4.85,.085,12,64)),Ct);Tt.rotation.x=Math.PI*.45,ee.add(Tt);const Pt=new d(e.track(new de(4.25,.055,10,56)),gt);Pt.rotation.x=Math.PI*.45,ee.add(Pt);const Xe=new G;Xe.rotation.x=Math.PI*.45;const Hs=e.track(new Uo(.18,0));for(let n=0;n<8;n++){const m=n/8*Math.PI*2,x=new d(Hs,n%2===0?Ct:gt);x.position.set(Math.cos(m)*4.55,Math.sin(m)*4.55,0),Xe.add(x)}ee.add(Xe);const _o=e.track(new D({color:3462041,transparent:!0,opacity:0,side:Se,toneMapped:!1,blending:te,depthWrite:!1})),Ls=e.track(new L(.22,.42,1.85,16,1,!0));for(const n of j){const m=new d(Ls,_o);m.position.set(n,-.82,-.12),ee.add(m)}const Ws=Fn(e),zo=e.track(new D({map:Ws,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1})),Rt=new d(e.track(new zt(4.4,1.1)),zo);Rt.position.set(0,-.18,1.35),Rt.rotation.y=.24,ee.add(Rt),t.add(ee);let Fo="tensor_train";return{root:t,update(n,m){n.phase!==Fo&&(Fo=n.phase,Le&&(Ko(Le,512,320,n.phase),We.needsUpdate=!0));const x=Math.min(.42,n.architectWalkSpeed*.46),g=Math.sin(n.architectWalkCycle),X=Math.abs(g)*x*.08+n.architectBreath*.014;ne.position.set(n.architectX,Ze+X,n.architectZ),ne.rotation.y=n.architectFacingY,tt.hip.rotation.x=g*x,tt.knee.rotation.x=Math.max(0,-g)*x*.65,ot.hip.rotation.x=-g*x,ot.knee.rotation.x=Math.max(0,g)*x*.65,B.scale.set(1+n.architectBreath*.012,1+n.architectBreath*.01,1+n.architectBreath*.015),pe.rotation.y=n.architectHeadYaw,pe.rotation.x=n.architectHeadPitch;const O=Math.max(.1,1-n.architectBlink*.9);lt[0].scale.y=O,lt[1].scale.y=O,Be.shoulder.rotation.x=n.architectRightArmPitch,Be.shoulder.rotation.z=n.architectRightArmRoll,Be.elbow.rotation.x=n.architectRightElbowPitch,Fe.shoulder.rotation.x=n.architectLeftArmPitch,Fe.shoulder.rotation.z=n.architectLeftArmRoll,Fe.elbow.rotation.x=n.architectLeftElbowPitch,q.position.set(n.cartX,Ze,n.cartZ),q.rotation.y=n.cartYaw;for(let I=0;I<ht.length;I++)ht[I].rotation.z=-n.cartWheelSpin;n.phase==="hot_spare_swap"?(xe.color.setHex(3462041),ke.color.setHex(16007006)):n.phase==="goodput_lock"?(xe.color.setHex(1096065),ke.color.setHex(16498468)):n.phase==="ring_allreduce"?(xe.color.setHex(2282478),ke.color.setHex(3718648)):(xe.color.setHex(3718648),ke.color.setHex(16096779));const W=n.hotSpareRerouteIntensity>.25&&n.phase==="hot_spare_swap",H=n.phase==="goodput_lock",ce=n.phase==="ring_allreduce";lo.emissiveIntensity=ce?1.55:H?1.15:.92,vt.emissiveIntensity=ce?1.75:W?1.35:1.05,vt.emissive.setHex(H?1096065:440020),wo.visible=n.hotSpareRerouteIntensity>.05,mo.opacity=n.hotSpareRerouteIntensity*(m?.65:.92);for(let I=0;I<Ge;I++){const Je=(n.shuttlePhase+I/Ge)%1,be=I%2;if(W&&I>=Ge-6){const It=(n.shuttlePhase*1.45+(I-(Ge-6))/6)%1;fo.getPoint(It,i),c.set(1.25,1.25,1.25),o.set(0,0,Math.cos(It*Math.PI)*.42),r.setFromEuler(o),l.setHex(3462041)}else{const At=-5.65+((be===0?1:-1)>0?Je:1-Je)*11.3,Ns=be===0?me:me+.16,Us=be===0?.78:1.02;i.set(At,Ns,Us);const Os=ce?1.45:1.05;c.set(Os,1,1),r.identity(),H?l.setHex(be===0?3462041:16569165):ce?l.setHex(be===0?2282478:16498468):W&&At>.6&&At<2.7?l.setHex(16478597):l.setHex(be===0?16096779:3718648)}s.compose(i,r,c),we.setMatrixAt(I,s),we.setColorAt(I,l)}we.instanceMatrix.needsUpdate=!0,we.instanceColor&&(we.instanceColor.needsUpdate=!0),Y.position.set(n.droneX,n.droneY,n.droneZ),Y.rotation.set(n.dronePitch,n.droneYaw,n.droneRoll);for(let I=0;I<bt.length;I++)bt[I].rotation.y=(I%2===0?1:-1)*n.droneRotorAngle;n.phase==="goodput_lock"?(Ne.color.setHex(3462041),Ue.color.setHex(3462041)):n.phase==="hot_spare_swap"?(Ne.color.setHex(2282478),Ue.color.setHex(2282478)):(Ne.color.setHex(3718648),Ue.color.setHex(3718648));const Ke=n.droneScanIntensity;xt.visible=Ke>.04,Oe.visible=Ke>.08,ko.opacity=Ke*(m?.28:.34),Co.opacity=Ke*.9,Oe.position.y=-.12+n.droneScanSweep*.65;const Bo=n.rackAlarmIntensity*n.rackAlarmPulse;Pe.visible=n.rackAlarmIntensity>.03,kt.opacity=Math.min(1,Bo),To.opacity=Math.min(.95,Bo*.85),kt.color.setHex(n.rackAlarmPulse>.72?16007006:16096779);const Re=n.hotSpareRerouteIntensity;ve.visible=Re>.03,Ve.opacity=Re*(.68+.24*Math.sin(n.totalTimeSec*4.5));const Ie=W&&Re>.05;if(Do.visible=Ie,Ye.visible=Ie,Go.opacity=Ie?Re*.86:0,Eo.opacity=Ie?Re*.96:0,Ie){for(let I=0;I<_t;I++){const Je=(n.totalTimeSec*1.15+I/_t)%1;Ao.getPoint(Je,i),c.set(1.1,1.1,1.1),r.identity(),s.compose(i,r,c),Ye.setMatrixAt(I,s)}Ye.instanceMatrix.needsUpdate=!0}const Me=n.goodputHaloScale;if(ee.visible=Me>.04,ee.visible){const I=.55+.45*Me;ee.scale.set(I,I,I),Tt.rotation.z=n.goodputHaloRotation,Pt.rotation.z=-n.goodputHaloRotation*1.35,Xe.rotation.z=n.goodputHaloRotation*.85,Ct.opacity=Me*(m?.78:.92),gt.opacity=Me*(m?.65:.82),_o.opacity=Me*(m?.16:.24),zo.opacity=Math.max(0,(Me-.35)/.65)}},dispose(){t.clear()}}}export{Nn as C,Qn as H,Wn as O,Zn as S,Yn as a,Vn as b,Un as c,On as d,$n as e,qn as f,Xn as g,jn as h,Kn as i,ea as j,gn as k,Jn as u};
