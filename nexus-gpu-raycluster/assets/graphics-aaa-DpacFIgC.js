import{P as ie,S as le,a as ce,b as z,C as P,B as ue,M as B,c as de,d as he,D as H,T as U,e as fe,R as me,U as pe,f as $,L as ve,g as we,h as q,N as Y,V as K,i as A,A as ye,j as ge,W as be,k as xe,l as Me,m as Se,n as Ce,o as Te,F as Pe,p as Re,q as ke,Q as De,r as j,s as W,E as Ie,t as Ae,u as Ee,O as Fe,v as ze,I as _e,w as Ne}from"./three-DgxT94eb.js";function c(t){const e=t.replace("#",""),i=parseInt(e,16);return{r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255}}c("#070d1c"),c("#0f1a33"),c("#1c2a48"),c("#6c84b8"),c("#1a2a4c"),c("#111622"),c("#243352"),c("#06101f"),c("#112238"),c("#223868"),c("#676898"),c("#f0a173"),c("#ffbe88"),c("#95a3cb"),c("#473b36"),c("#f6c3a4"),c("#11263d"),c("#24475e"),c("#1f5aa8"),c("#5d96d6"),c("#c8dff2"),c("#fff0d6"),c("#a6c9ee"),c("#59564e"),c("#f6f8fc"),c("#0e3252"),c("#1f5c78"),c("#1450a3"),c("#4c8fd8"),c("#c9e4f7"),c("#fff9ee"),c("#b8d7f5"),c("#68645a"),c("#ffffff"),c("#0c385a"),c("#1c6985"),c("#1d5299"),c("#6491c4"),c("#e7cfb4"),c("#ffe2b5"),c("#b6c8de"),c("#63584b"),c("#fff0dc"),c("#0e314d"),c("#245a73"),c("#23345e"),c("#7d566d"),c("#f39c55"),c("#ffb464"),c("#c49888"),c("#503d32"),c("#ffc184"),c("#10243b"),c("#2b495f"),c("#0d1936"),c("#21315c"),c("#6f4f5c"),c("#d87b56"),c("#465a8a"),c("#222129"),c("#7d5e72"),c("#091529"),c("#162c47"),c("#050a18"),c("#0c1730"),c("#202f4d"),c("#7b96cc"),c("#263a66"),c("#141720"),c("#223254"),c("#040c1a"),c("#0d1e36"),c("#050916"),c("#0a142a"),c("#192742"),c("#6d88bf"),c("#1f3159"),c("#10131c"),c("#1d2c4a"),c("#040b17"),c("#0b1b30");function re(t,e,i,l,o,r=.035){const s=new le,n=[],a=new ce(48,32,20),d=new z({side:ue,depthWrite:!1,uniforms:{uZenith:{value:new P(e)},uHorizon:{value:new P(i)},uGround:{value:new P(l)}},vertexShader:`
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
    `}),y=new B(a,d);s.add(y),n.push(a,d);const h=new de(1,1);n.push(h);for(const g of o){const v=new P(g.colorHex).multiplyScalar(g.intensity),p=new he({color:v,side:H,toneMapped:!1}),x=new B(h,p);x.position.set(g.position[0],g.position[1],g.position[2]),x.scale.set(g.size[0],g.size[1],1),x.lookAt(g.lookAt[0],g.lookAt[1],g.lookAt[2]),s.add(x),n.push(p)}const b=t.fromScene(s,r);for(const g of n)g.dispose();return b}class ae{target;defaultIntensity;isDisposed=!1;constructor(e,i){this.target=e,this.defaultIntensity=i}get texture(){return this.target.texture}applyToScene(e,i=this.defaultIntensity){this.isDisposed||(e.environment=this.target.texture,e.environmentIntensity=i)}dispose(){this.isDisposed||(this.isDisposed=!0,this.target.dispose())}}class it extends ae{constructor(e){const i=new ie(e),l=re(i,"#060b16","#10192b","#04070f",[{position:[-7,22,0],lookAt:[-7,0,0],size:[3.2,28],colorHex:"#d8f3ff",intensity:4.6},{position:[7,22,0],lookAt:[7,0,0],size:[3.2,28],colorHex:"#b3e3ff",intensity:4.2},{position:[-20,7,-12],lookAt:[0,2,0],size:[18,4.5],colorHex:"#46c4ff",intensity:2.8},{position:[20,6,12],lookAt:[0,2,0],size:[14,4],colorHex:"#ffad54",intensity:2.1}],.02);i.dispose(),super(l,.95)}}class rt extends ae{constructor(e){const i=new ie(e),l=re(i,"#cdd9e8","#e9eff5","#b8b4ac",[{position:[0,24,0],lookAt:[0,0,0],size:[28,28],colorHex:"#ffffff",intensity:2.9},{position:[22,12,8],lookAt:[0,2,0],size:[16,10],colorHex:"#f5faff",intensity:2.6},{position:[-22,10,-8],lookAt:[0,2,0],size:[16,10],colorHex:"#d4e4f7",intensity:1.75}],.04);i.dispose(),super(l,.92)}}class Le{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof U&&(this.trackedTextures+=1)),e}trackMany(e){for(const i of e)this.track(i)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function F(t,e,i,l){const o=(t%i+i)%i,r=(e%i+i)%i;let s=o*374761393+r*668265263+l*1442695041|0;return s=(s^s>>>13)*1274126177|0,s=s^s>>>16,(s>>>0)/4294967295}function J(t){return t*t*t*(t*(t*6-15)+10)}function Q(t,e,i,l){const o=Math.max(1,Math.round(i)),r=t*o,s=e*o,n=Math.floor(r),a=Math.floor(s),d=J(r-n),y=J(s-a),h=F(n,a,o,l),b=F(n+1,a,o,l),g=F(n,a+1,o,l),v=F(n+1,a+1,o,l),p=h+(b-h)*d,x=g+(v-g)*d;return p+(x-p)*y}function O(t,e,i,l,o,r=.5){let s=0,n=.5,a=0,d=i;for(let y=0;y<l;y++)s+=n*Q(t,e,d,o+y*97),a+=n,d*=2,n*=r;return a>0?s/a:0}function f(t){const e=Math.round(t*255);return e<0?0:e>255?255:e}function L(t){return t<0?0:t>1?1:t}function X(t,e,i){return t+(e-t)*i}function R(t){return new Uint8Array(new ArrayBuffer(t*t*4))}function Be(t,e,i){const l=R(e),o=e-1,r=(e&o)===0,s=(n,a)=>{const d=r?n&o:(n%e+e)%e,y=r?a&o:(a%e+e)%e;return t[y*e+d]};for(let n=0;n<e;n++)for(let a=0;a<e;a++){const d=s(a-1,n-1),y=s(a,n-1),h=s(a+1,n-1),b=s(a-1,n),g=s(a+1,n),v=s(a-1,n+1),p=s(a,n+1),x=s(a+1,n+1),C=(h+2*g+x-(d+2*b+v))*i,m=(v+2*p+x-(d+2*y+h))*i,S=-C,M=-m,D=1,k=1/Math.hypot(S,M,D),T=(n*e+a)*4;l[T]=f(S*k*.5+.5),l[T+1]=f(M*k*.5+.5),l[T+2]=f(D*k*.5+.5),l[T+3]=255}return l}function N(t,e,i,l,o){const r=new fe(t,e,e,me,pe);return r.colorSpace=i,r.wrapS=$,r.wrapT=$,r.repeat.set(l,o),r.magFilter=ve,r.minFilter=we,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function G(t,e,i,l,o,r,s,n,a=!1){const d=r.repeatX??1,y=r.repeatY??1,h=r.normalStrength??2.4,b=Be(l,e,h),g=N(i,e,q,d,y),v=N(b,e,Y,d,y),p=N(o,e,Y,d,y),x=s?N(s,e,Y,d,y):void 0,C=n?N(n,e,q,d,y):void 0,m=[g,v,p];x&&m.push(x),C&&m.push(C),r.registry&&r.registry.trackMany(m);const S={id:t,size:e,map:g,normalMap:v,roughnessMap:p,metalnessMap:x,emissiveMap:C,heightData:a?l:void 0,setRepeat(M,D){for(const k of m)k.repeat.set(M,D);return S},dispose(){for(const M of m)M.dispose()}};return S}function at(t={}){const e=t.size??512,i=t.seed??303,l=t.preset??"fluted-bronze",o=t.flutedRibs??(l==="fluted-bronze"?24:0),s={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[l],n=R(e),a=R(e),d=R(e),y=new Float32Array(e*e);for(let h=0;h<e;h++){const b=h/e;for(let g=0;g<e;g++){const v=g/e,p=O(v*12,b*.35,8,4,i,.52),x=Q(v*48,b*1.5,4,i+41),C=o>0?.5+.5*Math.cos(v*o*Math.PI*2):.5,m=O(v,b,4,3,i+83,.5),S=.86+p*.18+(C-.5)*.14-(1-m)*.06,M=(h*e+g)*4;n[M]=f(s.base[0]*S),n[M+1]=f(s.base[1]*S),n[M+2]=f(s.base[2]*S),n[M+3]=255;const D=L(s.roughBase+(p-.5)*.14+(x-.5)*.08+(1-C)*.08),k=f(D);a[M]=k,a[M+1]=k,a[M+2]=k,a[M+3]=255;const T=f(L(s.metal-(1-m)*.08));d[M]=T,d[M+1]=T,d[M+2]=T,d[M+3]=255,y[h*e+g]=L(.45+C*.42+(p-.5)*.14)}}return G(`brushed-metal-${l}`,e,n,y,a,{normalStrength:o>0?3.2:1.6,...t},d)}function ot(t={}){const e=t.size??512,i=t.seed??404,l=t.cols??4,o=t.rows??4,r=t.includeEmissive??!0,s=R(e),n=R(e),a=R(e),d=r?R(e):void 0,y=new Float32Array(e*e);for(let h=0;h<e;h++){const b=h/e,g=Math.floor(b*o),v=b*o%1;for(let p=0;p<e;p++){const x=p/e,C=Math.floor(x*l),m=x*l%1,S=m<.055||m>.945,M=v<.045||v>.955,D=v<.2,k=S||M,T=O(x,b,6,3,i+19,.45),_=F(C,g,Math.max(l,o),i+61)>.36?1:0,w=(h*e+p)*4;if(k){s[w]=f(.16),s[w+1]=f(.14),s[w+2]=f(.12),s[w+3]=255;const I=f(.32);n[w]=I,n[w+1]=I,n[w+2]=I,n[w+3]=255;const u=f(.88);a[w]=u,a[w+1]=u,a[w+2]=u,a[w+3]=255,y[h*e+p]=.88}else if(D){s[w]=f(.18+T*.05),s[w+1]=f(.22+T*.05),s[w+2]=f(.26+T*.05),s[w+3]=255;const I=f(.24);n[w]=I,n[w+1]=I,n[w+2]=I,n[w+3]=255;const u=f(.45);a[w]=u,a[w+1]=u,a[w+2]=u,a[w+3]=255,y[h*e+p]=.56}else{s[w]=f(.11+T*.04),s[w+1]=f(.18+T*.05),s[w+2]=f(.24+T*.06),s[w+3]=255;const I=f(.06+T*.04);n[w]=I,n[w+1]=I,n[w+2]=I,n[w+3]=255;const u=f(.15);if(a[w]=u,a[w+1]=u,a[w+2]=u,a[w+3]=255,y[h*e+p]=.25+T*.04,d&&_){const E=L(.4+.6*((v-.2)/.75)),V=F(C+7,g+3,32,i+97);d[w]=f(X(.95,1,V)*E*.85),d[w+1]=f(X(.68,.86,V)*E*.85),d[w+2]=f(X(.38,.65,V)*E*.85),d[w+3]=255}}d&&(k||D||!_)&&(d[w]=0,d[w+1]=0,d[w+2]=0,d[w+3]=255)}}return G("curtain-wall-mullion",e,s,y,n,{normalStrength:3.4,...t},a,d)}function nt(t={}){const e=t.size??512,i=t.seed??707,l=t.holesPerTile??8,o=R(e),r=R(e),s=R(e),n=new Float32Array(e*e);for(let a=0;a<e;a++){const d=a/e,y=d*l%1-.5;for(let h=0;h<e;h++){const b=h/e,g=b*l%1-.5,v=Math.hypot(g,y),p=O(b*2,d*16,6,3,i,.5),x=v<.135,C=!x&&v<.19,m=(a*e+h)*4;if(x)o[m]=f(.03),o[m+1]=f(.035),o[m+2]=f(.04),o[m+3]=255,r[m]=r[m+1]=r[m+2]=f(.85),r[m+3]=255,s[m]=s[m+1]=s[m+2]=f(.25),s[m+3]=255,n[a*e+h]=.05;else if(C)o[m]=f(.56),o[m+1]=f(.59),o[m+2]=f(.63),o[m+3]=255,r[m]=r[m+1]=r[m+2]=f(.22),r[m+3]=255,s[m]=s[m+1]=s[m+2]=f(.95),s[m+3]=255,n[a*e+h]=.3+(v-.135)/.055*.52;else{const S=.11+p*.04;o[m]=f(S),o[m+1]=f(S*1.04),o[m+2]=f(S*1.12),o[m+3]=255;const M=f(.34+p*.12);r[m]=r[m+1]=r[m+2]=M,r[m+3]=255;const D=f(.82);s[m]=s[m+1]=s[m+2]=D,s[m+3]=255,n[a*e+h]=.84+(p-.5)*.04}}}return G("optical-breadboard",e,o,n,r,{normalStrength:3.6,...t},s)}function lt(t={}){const e=t.size??512,i=t.seed??808,l=t.solderMask??"obsidian",o=l==="emerald"?[.05,.22,.14]:[.06,.09,.14],r=R(e),s=R(e),n=R(e),a=R(e),d=new Float32Array(e*e),y=16;for(let h=0;h<e;h++){const b=h/e,g=Math.floor(b*y),v=b*y%1;for(let p=0;p<e;p++){const x=p/e,C=Math.floor(x*y),m=x*y%1,S=F(C,g,y,i),M=S>.35&&Math.abs(v-.5)<.09,D=S<.62&&Math.abs(m-.5)<.09,k=S>.72&&Math.abs(m-v)<.08,T=Math.hypot(m-.5,v-.5),Z=S>.58&&T<.24&&T>.09,_=S>.58&&T<=.09,w=!_&&(M||D||k),I=S>.84&&w,u=(h*e+p)*4;if(_)r[u]=r[u+1]=r[u+2]=f(.02),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.8),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.1),n[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+p]=.06;else if(Z)r[u]=f(.86),r[u+1]=f(.68),r[u+2]=f(.32),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.18),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.96),n[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+p]=.88;else if(w)r[u]=f(o[0]+.14),r[u+1]=f(o[1]+.11),r[u+2]=f(o[2]+.08),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.24),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.68),n[u+3]=255,I?(a[u]=f(.12),a[u+1]=f(.75),a[u+2]=f(.98)):a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+p]=.74;else{const E=Q(x*32,b*32,4,i+19)*.03;r[u]=f(o[0]+E),r[u+1]=f(o[1]+E),r[u+2]=f(o[2]+E),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.42),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.14),n[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+p]=.42+E}}}return G(`copper-pcb-${l}`,e,r,d,s,{normalStrength:3,...t},n,a)}const Ue=`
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
`,We=`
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
`;function ct(t={}){const e=new z({side:H,vertexShader:Ue,fragmentShader:We,uniforms:{uClipPlane:{value:new K(0,-1,0,t.cutHeight??1e3)},uCutEnabled:{value:t.cutEnabled?1:0},uRimWidth:{value:t.rimWidth??.16},uBaseColor:{value:new P(t.baseColorHex??"#dfd5c3")},uPocheColor:{value:new P(t.pocheColorHex??"#262930")},uRimColor:{value:new P(t.rimColorHex??"#d6ab67")},uSunDirection:{value:new A(-.7,.55,-.45).normalize()},uSunColor:{value:new P("#ffe0b5")},uAmbientColor:{value:new P("#8ba3c7")}}});return e.userData.tvtCustomShader="SectionCutawayGLSL",e}function ee(t,e,i,l){t.uniforms.uClipPlane.value.set(0,-1,0,e),t.uniforms.uCutEnabled.value=i?1:0}const oe={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},Oe=`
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
`,He=`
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
`;function ut(t={}){const e=t.mode??"fresnel-barrier",i=t.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),l=new z({transparent:!0,depthWrite:e==="von-mises-fea",side:H,blending:i?ye:ge,vertexShader:Oe,fragmentShader:He,uniforms:{uTime:{value:0},uFieldMode:{value:oe[e]},uPrimaryColor:{value:new P(t.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new P(t.accentColorHex??"#f59e0b")},uOpacity:{value:t.opacity??.85},uStressScale:{value:t.stressScale??1},uPulseOrigin:{value:new A(0,0,0)},uPulseRadius:{value:0}}});return l.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,l}function dt(t,e,i){const l=t.uniforms;l.uTime.value=e,i?.mode&&(l.uFieldMode.value=oe[i.mode]),i?.stressScale!==void 0&&(l.uStressScale.value=i.stressScale),i?.pulseRadius!==void 0&&(l.uPulseRadius.value=i.pulseRadius),i?.pulseOrigin&&l.uPulseOrigin.value.set(i.pulseOrigin[0],i.pulseOrigin[1],i.pulseOrigin[2])}const te=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Ge(t){let e="unknown",i="unknown";if(t)try{const o=t.getExtension("WEBGL_debug_renderer_info");if(o){const r=t.getParameter(o.UNMASKED_RENDERER_WEBGL),s=t.getParameter(o.UNMASKED_VENDOR_WEBGL);typeof r=="string"&&(e=r),typeof s=="string"&&(i=s)}else{const r=t.getParameter(t.RENDERER),s=t.getParameter(t.VENDOR);typeof r=="string"&&(e=r),typeof s=="string"&&(i=s)}}catch{}return!t||te.test(e)||te.test(i)?{tier:"balanced-swiftshader",rendererString:e,vendorString:i,maxDpr:.85,shadowMapSize:1024,enableBloom:!1,minFrameIntervalMs:110,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:i,maxDpr:2,shadowMapSize:2048,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function Ve(){return{vec3A:new A,vec3B:new A,vec3C:new A,vec3D:new A,vec2A:new W,vec2B:new W,mat4A:new j,mat4B:new j,quatA:new De,colorA:new P,colorB:new P,raycaster:new ke,box3A:new Re,frustumA:new Pe}}function se(t,e=.05){return!Number.isFinite(t)||t<=0?0:t>e?e:t}function Ye(t,e){return 1-Math.exp(-Math.max(0,t)*Math.max(0,e))}function Xe(t,e,i,l){return t+(e-t)*Ye(i,l)}function qe(t,e,i,l={}){const o=l.resolutionScale??.5,r=t.getSize(new W),s=new Ie(t),n=new Ae(e,i),a=new Ee(new W(Math.max(1,Math.floor(r.x*o)),Math.max(1,Math.floor(r.y*o))),l.strength??.28,l.radius??.45,l.threshold??1.05),d=new Fe;return s.addPass(n),s.addPass(a),s.addPass(d),{render(y){s.render(y)},setSize(y,h){s.setSize(y,h),a.resolution.set(Math.max(1,Math.floor(y*o)),Math.max(1,Math.floor(h*o)))},dispose(){a.dispose(),d.dispose(),s.dispose()}}}const ne=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function Ke(t){const e=t.getIndex();if(e)return Math.floor(e.count/3);const i=t.getAttribute("position");return i?Math.floor(i.count/3):0}function Qe(t,e,i){const l=new Set,o=new Set;let r=0,s=!1;t.environment instanceof U&&o.add(t.environment.uuid),t.traverse(d=>{if(d.visible&&(d instanceof ze&&d.castShadow&&(s=!0),d instanceof B)){(d.castShadow||d.receiveShadow)&&(s=!0);const y=Ke(d.geometry);d instanceof _e?r+=y*d.count:r+=y;const h=Array.isArray(d.material)?d.material:[d.material];for(const b of h){if(!b)continue;if(b instanceof z||b.userData?.tvtCustomShader){const v=typeof b.userData?.tvtCustomShader=="string"?b.userData.tvtCustomShader:b.uuid;l.add(v)}const g=b;for(const v of ne){const p=g[v];p instanceof U&&o.add(p.uuid)}}}});const n=e.info.render.triangles,a=e.info.render.calls;return{mode:i.mode??"threejs",sceneHasEnvironment:t.environment!==null&&t.environment!==void 0,totalTriangles:n>0?n:r,drawCalls:a,activeCustomShaders:l.size,pbrTextureCount:o.size,hasShadows:e.shadowMap.enabled&&s,hasRaycast:i.hasRaycast,renderTier:i.renderTier,fpsRolling:Math.round(i.fpsRolling*10)/10,disposed:i.disposed}}function Ze(t){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=t)}class ht{container;scene;camera;renderer;tierProfile;registry=new Le;scratch=Ve();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;postProcessor=null;activeTier;hasRaycast;rafId=null;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;frameMsEma=16.6;slowFrameStreak=0;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;hwDprScale=1;isModalPaused=!1;resizeRafId=null;activeFence=null;fenceIssuedAtMs=0;scrollingUntilMs=0;paceTimerId=null;constructor(e){this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??110,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.85,this.onResizeCallback=e.onResize,e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new be({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const i=this.renderer.getContext();this.tierProfile=Ge(i),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=q,this.renderer.toneMapping=xe,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.type=Me,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const l=this.renderer.domElement;l.parentElement||(l.style.display="block",l.style.width="100%",l.style.height="100%",this.container.appendChild(l)),this.activeTier==="high-gpu"&&!this.isIntegratedHardwareGpu()&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=qe(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),i=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),l=Math.max(1,Math.floor(e.height||this.container.clientHeight||720)),o=typeof window<"u"&&window.devicePixelRatio||1,r=this.activeTier==="high-gpu"?Math.min(o,this.tierProfile.maxDpr):Math.min(o,this.swiftshaderMaxDpr),s=this.activeTier==="high-gpu"?Math.max(.85,Math.min(r,this.isIntegratedHardwareGpu()?1.25:1.5)*this.hwDprScale):r;this.renderer.setPixelRatio(s),this.renderer.setSize(i,l,!1),this.invalidateShadows(),this.camera instanceof Se&&(this.camera.aspect=i/l,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(i,l),this.onResizeCallback?.(i,l,r)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const i=se(e);return this.elapsedSec+=i,this.frameCallback?.(i,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(i):this.renderer.render(this.scene,this.camera),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Qe(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,disposed:this.isDisposed,mode:this.mode});return Ze(e),e}handleScrollBurst=()=>{this.scrollingUntilMs=performance.now()+220};isIntegratedHardwareGpu(){return/intel|uhd|iris|radeon\s+graphics|radeon\(tm\)\s+vega|vega\s+\d|mali|adreno|powervr/i.test(this.tierProfile.rendererString||"")}handleModalPause=e=>{const i=!!e.detail?.paused;i!==this.isModalPaused&&(this.isModalPaused=i,!i&&!this.isDisposed&&this.handleVisibilityChange())};stepDownHardwareQuality(){this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const e=this;if(e.postProcessor){e.postProcessor.dispose(),e.postProcessor=null;return}const i=this.hwDprScale>.86?.85:this.hwDprScale>.73?.72:this.hwDprScale;i<this.hwDprScale&&(this.hwDprScale=i,this.resize())}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.addEventListener("tvt:pause-bg-webgl",this.handleModalPause)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0})),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const i=e[0];i&&(this.isInViewport=i.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.paceTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2&&typeof window<"u"){const e=Math.max(95,this.swiftshaderMinFrameIntervalMs);this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e);return}this.rafId=requestAnimationFrame(this.tick)}}tick=e=>{if(this.rafId=null,this.isDisposed||this.isModalPaused||this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame();return}if(this.activeFence!==null){const s=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext){const n=s.clientWaitSync(this.activeFence,0,0),a=e-this.fenceIssuedAtMs>160;if(n===s.TIMEOUT_EXPIRED&&!a){this.scheduleNextFrame();return}s.deleteSync(this.activeFence)}this.activeFence=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const i=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const l=i*.001,o=se(l,.05);if(this.elapsedSec+=o,i>.5&&i<1e3){this.frameMsEma=this.frameMsEma*.9+i*.1;const s=1e3/Math.max(this.frameMsEma,1);this.fpsEma=this.fpsEma*.85+s*.15,this.activeTier==="high-gpu"&&this.frameMsEma>24?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.stepDownHardwareQuality())):this.slowFrameStreak=0}this.frameCallback?.(o,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(o):this.renderer.render(this.scene,this.camera);const r=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext&&(this.activeFence=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),this.fenceIssuedAtMs=e),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%90===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.activeFence!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.activeFence),this.activeFence=null}if(typeof document<"u"&&(document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.removeEventListener("tvt:pause-bg-webgl",this.handleModalPause),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof B||e instanceof Ce||e instanceof Te){e.geometry?.dispose();const i=Array.isArray(e.material)?e.material:[e.material];for(const l of i){if(!l)continue;const o=l;for(const r of ne){const s=o[r];s instanceof U&&s.dispose()}l.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const e=this.renderer.domElement;e.parentElement===this.container&&this.container.removeChild(e)}this.publishTelemetrySnapshot()}}}function $e(t,e,i,l,o,r=24){o.set(t[0],t[1],t[2]);const s=e.position.distanceTo(o);o.project(e);const n=o.z>1||o.z<-1,a=(o.x*.5+.5)*i,d=(-o.y*.5+.5)*l,y=!n&&a>=-r&&a<=i+r&&d>=-r&&d<=l+r;return{x:a,y:d,ndcX:o.x,ndcY:o.y,visible:y,behindCamera:n,distanceM:s}}class ft{plane=new Ne(new A(0,-1,0),1e3);cutawayMaterials=new Set;maxElevation;active=!1;floorNumber=null;targetY;currentY;constructor(e=180){this.maxElevation=e,this.targetY=e,this.currentY=e,this.plane.constant=e}registerCutawayMaterial(e){this.cutawayMaterials.add(e),ee(e,this.currentY,this.active)}unregisterCutawayMaterial(e){this.cutawayMaterials.delete(e)}setCutaway(e,i=null){e===null?(this.active=!1,this.floorNumber=null,this.targetY=this.maxElevation):(this.active=!0,this.floorNumber=i,this.targetY=e)}update(e,i=9){this.currentY=Xe(this.currentY,this.targetY,i,e),this.plane.constant=this.currentY;const l=this.active||Math.abs(this.currentY-this.maxElevation)>.25;for(const o of this.cutawayMaterials)ee(o,this.currentY,l);return{active:this.active,currentY:this.currentY,targetY:this.targetY,floorNumber:this.floorNumber}}}class mt{scratch=new A;projectVisiblePins(e,i,l,o,r,s=14){const n=i.maxCompared??3,a=new Set((i.comparedIds??[]).slice(0,n)),d=[];for(const h of e){let b=null;if(i.hoveredId===h.id?b="hovered":i.selectedId===h.id?b="selected":a.has(h.id)&&(b="compared"),!b)continue;const g=$e(h.worldPos,l,o,r,this.scratch);if(!g.visible)continue;const v=h.widthPx??176,p=h.heightPx??48,x=Math.min(Math.max(g.x+18,s),Math.max(s,o-v-s)),C=Math.min(Math.max(g.y-p-14,s),Math.max(s,r-p-s));d.push({anchor:h,role:b,proj:g,w:v,h:p,cx:x,cy:C})}const y=8;for(let h=0;h<4;h++)for(let b=0;b<d.length;b++)for(let g=b+1;g<d.length;g++){const v=d[b],p=d[g],x=Math.min(v.cx+v.w,p.cx+p.w)-Math.max(v.cx,p.cx)+y,C=Math.min(v.cy+v.h,p.cy+p.h)-Math.max(v.cy,p.cy)+y;if(x>0&&C>0){const m=C*.55;v.cy<=p.cy?(v.cy=Math.max(s,v.cy-m),p.cy=Math.min(Math.max(s,r-p.h-s),p.cy+m)):(p.cy=Math.max(s,p.cy-m),v.cy=Math.min(Math.max(s,r-v.h-s),v.cy+m))}}return d.map(h=>({id:h.anchor.id,anchorX:h.proj.x,anchorY:h.proj.y,cardX:h.cx,cardY:h.cy,widthPx:h.w,heightPx:h.h,role:h.role,title:h.anchor.title,subtitle:h.anchor.subtitle,badge:h.anchor.badge}))}}const je=`
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Je=`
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
`;function pt(t){const e=new z({vertexShader:je,fragmentShader:Je,uniforms:{uTime:{value:0},uThermalMode:{value:0},uServiceMode:{value:0},uFailoverActive:{value:0},uRackTemps:{value:new K(.28,.34,.88,.31)},uRackXs:{value:new K(t[0],t[1],t[2],t[3])},uSelectedPos:{value:new A(t[2],0,0)},uSelectedActive:{value:1}}});return e.userData.tvtCustomShader="SuperPodCoolantFloorGLSL",e}const et=`
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,tt=`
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
`;function vt(){const t=new z({transparent:!0,side:H,vertexShader:et,fragmentShader:tt,uniforms:{uTime:{value:0},uSpeedScale:{value:1},uThermalMode:{value:0},uFaultIntensity:{value:0},uTraceColorA:{value:new P("#f59e0b")},uTraceColorB:{value:new P("#06b6d4")}}});return t.userData.tvtCustomShader="NvlinkBackplanePulseGLSL",t}export{rt as C,mt as H,it as O,ht as S,lt as a,nt as b,at as c,ot as d,pt as e,ft as f,ct as g,vt as h,ut as i,Ye as j,dt as u};
