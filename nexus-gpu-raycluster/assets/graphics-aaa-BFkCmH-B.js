const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/three-UhsiuSw-.js"])))=>i.map(i=>d[i]);
import{P as re,S as ce,a as ue,b as _,C as P,B as de,M as O,c as he,d as fe,D as V,T as W,e as me,R as pe,U as ve,f as j,L as we,g as ye,h as K,N as X,V as Q,i as A,A as ge,j as be,W as xe,k as Me,l as Se,m as Ce,n as Te,o as Pe,p as Re,F as ke,q as De,r as Ie,Q as Ae,s as J,t as U,u as Ee,I as Fe,v as _e}from"./three-UhsiuSw-.js";import{_ as N}from"./react-2_Pg3NuB.js";function c(t){const e=t.replace("#",""),i=parseInt(e,16);return{r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255}}c("#070d1c"),c("#0f1a33"),c("#1c2a48"),c("#6c84b8"),c("#1a2a4c"),c("#111622"),c("#243352"),c("#06101f"),c("#112238"),c("#223868"),c("#676898"),c("#f0a173"),c("#ffbe88"),c("#95a3cb"),c("#473b36"),c("#f6c3a4"),c("#11263d"),c("#24475e"),c("#1f5aa8"),c("#5d96d6"),c("#c8dff2"),c("#fff0d6"),c("#a6c9ee"),c("#59564e"),c("#f6f8fc"),c("#0e3252"),c("#1f5c78"),c("#1450a3"),c("#4c8fd8"),c("#c9e4f7"),c("#fff9ee"),c("#b8d7f5"),c("#68645a"),c("#ffffff"),c("#0c385a"),c("#1c6985"),c("#1d5299"),c("#6491c4"),c("#e7cfb4"),c("#ffe2b5"),c("#b6c8de"),c("#63584b"),c("#fff0dc"),c("#0e314d"),c("#245a73"),c("#23345e"),c("#7d566d"),c("#f39c55"),c("#ffb464"),c("#c49888"),c("#503d32"),c("#ffc184"),c("#10243b"),c("#2b495f"),c("#0d1936"),c("#21315c"),c("#6f4f5c"),c("#d87b56"),c("#465a8a"),c("#222129"),c("#7d5e72"),c("#091529"),c("#162c47"),c("#050a18"),c("#0c1730"),c("#202f4d"),c("#7b96cc"),c("#263a66"),c("#141720"),c("#223254"),c("#040c1a"),c("#0d1e36"),c("#050916"),c("#0a142a"),c("#192742"),c("#6d88bf"),c("#1f3159"),c("#10131c"),c("#1d2c4a"),c("#040b17"),c("#0b1b30");function ae(t,e,i,l,n,r=.035){const s=new ce,o=[],a=new ue(48,32,20),d=new _({side:de,depthWrite:!1,uniforms:{uZenith:{value:new P(e)},uHorizon:{value:new P(i)},uGround:{value:new P(l)}},vertexShader:`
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
    `}),w=new O(a,d);s.add(w),o.push(a,d);const h=new he(1,1);o.push(h);for(const y of n){const m=new P(y.colorHex).multiplyScalar(y.intensity),v=new fe({color:m,side:V,toneMapped:!1}),x=new O(h,v);x.position.set(y.position[0],y.position[1],y.position[2]),x.scale.set(y.size[0],y.size[1],1),x.lookAt(y.lookAt[0],y.lookAt[1],y.lookAt[2]),s.add(x),o.push(v)}const b=t.fromScene(s,r);for(const y of o)y.dispose();return b}class oe{target;defaultIntensity;isDisposed=!1;constructor(e,i){this.target=e,this.defaultIntensity=i}get texture(){return this.target.texture}applyToScene(e,i=this.defaultIntensity){this.isDisposed||(e.environment=this.target.texture,e.environmentIntensity=i)}dispose(){this.isDisposed||(this.isDisposed=!0,this.target.dispose())}}class st extends oe{constructor(e){const i=new re(e),l=ae(i,"#060b16","#10192b","#04070f",[{position:[-7,22,0],lookAt:[-7,0,0],size:[3.2,28],colorHex:"#d8f3ff",intensity:4.6},{position:[7,22,0],lookAt:[7,0,0],size:[3.2,28],colorHex:"#b3e3ff",intensity:4.2},{position:[-20,7,-12],lookAt:[0,2,0],size:[18,4.5],colorHex:"#46c4ff",intensity:2.8},{position:[20,6,12],lookAt:[0,2,0],size:[14,4],colorHex:"#ffad54",intensity:2.1}],.02);i.dispose(),super(l,.95)}}class it extends oe{constructor(e){const i=new re(e),l=ae(i,"#cdd9e8","#e9eff5","#b8b4ac",[{position:[0,24,0],lookAt:[0,0,0],size:[28,28],colorHex:"#ffffff",intensity:2.9},{position:[22,12,8],lookAt:[0,2,0],size:[16,10],colorHex:"#f5faff",intensity:2.6},{position:[-22,10,-8],lookAt:[0,2,0],size:[16,10],colorHex:"#d4e4f7",intensity:1.75}],.04);i.dispose(),super(l,.92)}}class ze{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof W&&(this.trackedTextures+=1)),e}trackMany(e){for(const i of e)this.track(i)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function F(t,e,i,l){const n=(t%i+i)%i,r=(e%i+i)%i;let s=n*374761393+r*668265263+l*1442695041|0;return s=(s^s>>>13)*1274126177|0,s=s^s>>>16,(s>>>0)/4294967295}function ee(t){return t*t*t*(t*(t*6-15)+10)}function Z(t,e,i,l){const n=Math.max(1,Math.round(i)),r=t*n,s=e*n,o=Math.floor(r),a=Math.floor(s),d=ee(r-o),w=ee(s-a),h=F(o,a,n,l),b=F(o+1,a,n,l),y=F(o,a+1,n,l),m=F(o+1,a+1,n,l),v=h+(b-h)*d,x=y+(m-y)*d;return v+(x-v)*w}function H(t,e,i,l,n,r=.5){let s=0,o=.5,a=0,d=i;for(let w=0;w<l;w++)s+=o*Z(t,e,d,n+w*97),a+=o,d*=2,o*=r;return a>0?s/a:0}function f(t){const e=Math.round(t*255);return e<0?0:e>255?255:e}function B(t){return t<0?0:t>1?1:t}function q(t,e,i){return t+(e-t)*i}function R(t){return new Uint8Array(new ArrayBuffer(t*t*4))}function Le(t,e,i){const l=R(e),n=e-1,r=(e&n)===0,s=(o,a)=>{const d=r?o&n:(o%e+e)%e,w=r?a&n:(a%e+e)%e;return t[w*e+d]};for(let o=0;o<e;o++)for(let a=0;a<e;a++){const d=s(a-1,o-1),w=s(a,o-1),h=s(a+1,o-1),b=s(a-1,o),y=s(a+1,o),m=s(a-1,o+1),v=s(a,o+1),x=s(a+1,o+1),C=(h+2*y+x-(d+2*b+m))*i,p=(m+2*v+x-(d+2*w+h))*i,S=-C,M=-p,D=1,k=1/Math.hypot(S,M,D),T=(o*e+a)*4;l[T]=f(S*k*.5+.5),l[T+1]=f(M*k*.5+.5),l[T+2]=f(D*k*.5+.5),l[T+3]=255}return l}function L(t,e,i,l,n){const r=new me(t,e,e,pe,ve);return r.colorSpace=i,r.wrapS=j,r.wrapT=j,r.repeat.set(l,n),r.magFilter=we,r.minFilter=ye,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function G(t,e,i,l,n,r,s,o,a=!1){const d=r.repeatX??1,w=r.repeatY??1,h=r.normalStrength??2.4,b=Le(l,e,h),y=L(i,e,K,d,w),m=L(b,e,X,d,w),v=L(n,e,X,d,w),x=s?L(s,e,X,d,w):void 0,C=o?L(o,e,K,d,w):void 0,p=[y,m,v];x&&p.push(x),C&&p.push(C),r.registry&&r.registry.trackMany(p);const S={id:t,size:e,map:y,normalMap:m,roughnessMap:v,metalnessMap:x,emissiveMap:C,heightData:a?l:void 0,setRepeat(M,D){for(const k of p)k.repeat.set(M,D);return S},dispose(){for(const M of p)M.dispose()}};return S}function rt(t={}){const e=t.size??512,i=t.seed??303,l=t.preset??"fluted-bronze",n=t.flutedRibs??(l==="fluted-bronze"?24:0),s={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[l],o=R(e),a=R(e),d=R(e),w=new Float32Array(e*e);for(let h=0;h<e;h++){const b=h/e;for(let y=0;y<e;y++){const m=y/e,v=H(m*12,b*.35,8,4,i,.52),x=Z(m*48,b*1.5,4,i+41),C=n>0?.5+.5*Math.cos(m*n*Math.PI*2):.5,p=H(m,b,4,3,i+83,.5),S=.86+v*.18+(C-.5)*.14-(1-p)*.06,M=(h*e+y)*4;o[M]=f(s.base[0]*S),o[M+1]=f(s.base[1]*S),o[M+2]=f(s.base[2]*S),o[M+3]=255;const D=B(s.roughBase+(v-.5)*.14+(x-.5)*.08+(1-C)*.08),k=f(D);a[M]=k,a[M+1]=k,a[M+2]=k,a[M+3]=255;const T=f(B(s.metal-(1-p)*.08));d[M]=T,d[M+1]=T,d[M+2]=T,d[M+3]=255,w[h*e+y]=B(.45+C*.42+(v-.5)*.14)}}return G(`brushed-metal-${l}`,e,o,w,a,{normalStrength:n>0?3.2:1.6,...t},d)}function at(t={}){const e=t.size??512,i=t.seed??404,l=t.cols??4,n=t.rows??4,r=t.includeEmissive??!0,s=R(e),o=R(e),a=R(e),d=r?R(e):void 0,w=new Float32Array(e*e);for(let h=0;h<e;h++){const b=h/e,y=Math.floor(b*n),m=b*n%1;for(let v=0;v<e;v++){const x=v/e,C=Math.floor(x*l),p=x*l%1,S=p<.055||p>.945,M=m<.045||m>.955,D=m<.2,k=S||M,T=H(x,b,6,3,i+19,.45),z=F(C,y,Math.max(l,n),i+61)>.36?1:0,g=(h*e+v)*4;if(k){s[g]=f(.16),s[g+1]=f(.14),s[g+2]=f(.12),s[g+3]=255;const I=f(.32);o[g]=I,o[g+1]=I,o[g+2]=I,o[g+3]=255;const u=f(.88);a[g]=u,a[g+1]=u,a[g+2]=u,a[g+3]=255,w[h*e+v]=.88}else if(D){s[g]=f(.18+T*.05),s[g+1]=f(.22+T*.05),s[g+2]=f(.26+T*.05),s[g+3]=255;const I=f(.24);o[g]=I,o[g+1]=I,o[g+2]=I,o[g+3]=255;const u=f(.45);a[g]=u,a[g+1]=u,a[g+2]=u,a[g+3]=255,w[h*e+v]=.56}else{s[g]=f(.11+T*.04),s[g+1]=f(.18+T*.05),s[g+2]=f(.24+T*.06),s[g+3]=255;const I=f(.06+T*.04);o[g]=I,o[g+1]=I,o[g+2]=I,o[g+3]=255;const u=f(.15);if(a[g]=u,a[g+1]=u,a[g+2]=u,a[g+3]=255,w[h*e+v]=.25+T*.04,d&&z){const E=B(.4+.6*((m-.2)/.75)),Y=F(C+7,y+3,32,i+97);d[g]=f(q(.95,1,Y)*E*.85),d[g+1]=f(q(.68,.86,Y)*E*.85),d[g+2]=f(q(.38,.65,Y)*E*.85),d[g+3]=255}}d&&(k||D||!z)&&(d[g]=0,d[g+1]=0,d[g+2]=0,d[g+3]=255)}}return G("curtain-wall-mullion",e,s,w,o,{normalStrength:3.4,...t},a,d)}function ot(t={}){const e=t.size??512,i=t.seed??707,l=t.holesPerTile??8,n=R(e),r=R(e),s=R(e),o=new Float32Array(e*e);for(let a=0;a<e;a++){const d=a/e,w=d*l%1-.5;for(let h=0;h<e;h++){const b=h/e,y=b*l%1-.5,m=Math.hypot(y,w),v=H(b*2,d*16,6,3,i,.5),x=m<.135,C=!x&&m<.19,p=(a*e+h)*4;if(x)n[p]=f(.03),n[p+1]=f(.035),n[p+2]=f(.04),n[p+3]=255,r[p]=r[p+1]=r[p+2]=f(.85),r[p+3]=255,s[p]=s[p+1]=s[p+2]=f(.25),s[p+3]=255,o[a*e+h]=.05;else if(C)n[p]=f(.56),n[p+1]=f(.59),n[p+2]=f(.63),n[p+3]=255,r[p]=r[p+1]=r[p+2]=f(.22),r[p+3]=255,s[p]=s[p+1]=s[p+2]=f(.95),s[p+3]=255,o[a*e+h]=.3+(m-.135)/.055*.52;else{const S=.11+v*.04;n[p]=f(S),n[p+1]=f(S*1.04),n[p+2]=f(S*1.12),n[p+3]=255;const M=f(.34+v*.12);r[p]=r[p+1]=r[p+2]=M,r[p+3]=255;const D=f(.82);s[p]=s[p+1]=s[p+2]=D,s[p+3]=255,o[a*e+h]=.84+(v-.5)*.04}}}return G("optical-breadboard",e,n,o,r,{normalStrength:3.6,...t},s)}function nt(t={}){const e=t.size??512,i=t.seed??808,l=t.solderMask??"obsidian",n=l==="emerald"?[.05,.22,.14]:[.06,.09,.14],r=R(e),s=R(e),o=R(e),a=R(e),d=new Float32Array(e*e),w=16;for(let h=0;h<e;h++){const b=h/e,y=Math.floor(b*w),m=b*w%1;for(let v=0;v<e;v++){const x=v/e,C=Math.floor(x*w),p=x*w%1,S=F(C,y,w,i),M=S>.35&&Math.abs(m-.5)<.09,D=S<.62&&Math.abs(p-.5)<.09,k=S>.72&&Math.abs(p-m)<.08,T=Math.hypot(p-.5,m-.5),$=S>.58&&T<.24&&T>.09,z=S>.58&&T<=.09,g=!z&&(M||D||k),I=S>.84&&g,u=(h*e+v)*4;if(z)r[u]=r[u+1]=r[u+2]=f(.02),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.8),s[u+3]=255,o[u]=o[u+1]=o[u+2]=f(.1),o[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.06;else if($)r[u]=f(.86),r[u+1]=f(.68),r[u+2]=f(.32),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.18),s[u+3]=255,o[u]=o[u+1]=o[u+2]=f(.96),o[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.88;else if(g)r[u]=f(n[0]+.14),r[u+1]=f(n[1]+.11),r[u+2]=f(n[2]+.08),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.24),s[u+3]=255,o[u]=o[u+1]=o[u+2]=f(.68),o[u+3]=255,I?(a[u]=f(.12),a[u+1]=f(.75),a[u+2]=f(.98)):a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.74;else{const E=Z(x*32,b*32,4,i+19)*.03;r[u]=f(n[0]+E),r[u+1]=f(n[1]+E),r[u+2]=f(n[2]+E),r[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.42),s[u+3]=255,o[u]=o[u+1]=o[u+2]=f(.14),o[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.42+E}}}return G(`copper-pcb-${l}`,e,r,d,s,{normalStrength:3,...t},o,a)}const Ne=`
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
`,Be=`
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
`;function lt(t={}){const e=new _({side:V,vertexShader:Ne,fragmentShader:Be,uniforms:{uClipPlane:{value:new Q(0,-1,0,t.cutHeight??1e3)},uCutEnabled:{value:t.cutEnabled?1:0},uRimWidth:{value:t.rimWidth??.16},uBaseColor:{value:new P(t.baseColorHex??"#dfd5c3")},uPocheColor:{value:new P(t.pocheColorHex??"#262930")},uRimColor:{value:new P(t.rimColorHex??"#d6ab67")},uSunDirection:{value:new A(-.7,.55,-.45).normalize()},uSunColor:{value:new P("#ffe0b5")},uAmbientColor:{value:new P("#8ba3c7")}}});return e.userData.tvtCustomShader="SectionCutawayGLSL",e}function te(t,e,i,l){t.uniforms.uClipPlane.value.set(0,-1,0,e),t.uniforms.uCutEnabled.value=i?1:0}const ne={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},Oe=`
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
`;function ct(t={}){const e=t.mode??"fresnel-barrier",i=t.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),l=new _({transparent:!0,depthWrite:e==="von-mises-fea",side:V,blending:i?ge:be,vertexShader:Oe,fragmentShader:We,uniforms:{uTime:{value:0},uFieldMode:{value:ne[e]},uPrimaryColor:{value:new P(t.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new P(t.accentColorHex??"#f59e0b")},uOpacity:{value:t.opacity??.85},uStressScale:{value:t.stressScale??1},uPulseOrigin:{value:new A(0,0,0)},uPulseRadius:{value:0}}});return l.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,l}function ut(t,e,i){const l=t.uniforms;l.uTime.value=e,i?.mode&&(l.uFieldMode.value=ne[i.mode]),i?.stressScale!==void 0&&(l.uStressScale.value=i.stressScale),i?.pulseRadius!==void 0&&(l.uPulseRadius.value=i.pulseRadius),i?.pulseOrigin&&l.uPulseOrigin.value.set(i.pulseOrigin[0],i.pulseOrigin[1],i.pulseOrigin[2])}const se=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Ue(t){let e="unknown",i="unknown";if(t)try{const n=t.getExtension("WEBGL_debug_renderer_info");if(n){const r=t.getParameter(n.UNMASKED_RENDERER_WEBGL),s=t.getParameter(n.UNMASKED_VENDOR_WEBGL);typeof r=="string"&&(e=r),typeof s=="string"&&(i=s)}else{const r=t.getParameter(t.RENDERER),s=t.getParameter(t.VENDOR);typeof r=="string"&&(e=r),typeof s=="string"&&(i=s)}}catch{}return!t||se.test(e)||se.test(i)?{tier:"balanced-swiftshader",rendererString:e,vendorString:i,maxDpr:.85,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:110,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:i,maxDpr:2,shadowMapSize:1024,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function He(){return{vec3A:new A,vec3B:new A,vec3C:new A,vec3D:new A,vec2A:new U,vec2B:new U,mat4A:new J,mat4B:new J,quatA:new Ae,colorA:new P,colorB:new P,raycaster:new Ie,box3A:new De,frustumA:new ke}}function ie(t,e=.05){return!Number.isFinite(t)||t<=0?0:t>e?e:t}function Ve(t,e){return 1-Math.exp(-Math.max(0,t)*Math.max(0,e))}function Ge(t,e,i,l){return t+(e-t)*Ve(i,l)}async function Ye(t,e,i,l={}){const[{EffectComposer:n},{RenderPass:r},{UnrealBloomPass:s},{OutputPass:o}]=await Promise.all([N(()=>import("./three-postprocessing-DXYsDWxd.js").then(m=>m.E),__vite__mapDeps([0])),N(()=>import("./three-postprocessing-DXYsDWxd.js").then(m=>m.R),__vite__mapDeps([0])),N(()=>import("./three-postprocessing-DXYsDWxd.js").then(m=>m.U),__vite__mapDeps([0])),N(()=>import("./three-postprocessing-DXYsDWxd.js").then(m=>m.O),__vite__mapDeps([0]))]),a=l.resolutionScale??.5,d=t.getSize(new U),w=new n(t),h=new r(e,i),b=new s(new U(Math.max(1,Math.floor(d.x*a)),Math.max(1,Math.floor(d.y*a))),l.strength??.28,l.radius??.45,l.threshold??1.05),y=new o;return w.addPass(h),w.addPass(b),w.addPass(y),{render(m){w.render(m)},setSize(m,v){w.setSize(m,v),b.resolution.set(Math.max(1,Math.floor(m*a)),Math.max(1,Math.floor(v*a)))},dispose(){b.dispose(),y.dispose(),w.dispose()}}}const le=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function Xe(t){const e=t.getIndex();if(e)return Math.floor(e.count/3);const i=t.getAttribute("position");return i?Math.floor(i.count/3):0}function qe(t,e,i){const l=new Set,n=new Set;let r=0,s=!1;t.environment instanceof W&&n.add(t.environment.uuid),t.traverse(d=>{if(d.visible&&(d instanceof Ee&&d.castShadow&&(s=!0),d instanceof O)){(d.castShadow||d.receiveShadow)&&(s=!0);const w=Xe(d.geometry);d instanceof Fe?r+=w*d.count:r+=w;const h=Array.isArray(d.material)?d.material:[d.material];for(const b of h){if(!b)continue;if(b instanceof _||b.userData?.tvtCustomShader){const m=typeof b.userData?.tvtCustomShader=="string"?b.userData.tvtCustomShader:b.uuid;l.add(m)}const y=b;for(const m of le){const v=y[m];v instanceof W&&n.add(v.uuid)}}}});const o=e.info.render.triangles,a=e.info.render.calls;return{mode:i.mode??"threejs",sceneHasEnvironment:t.environment!==null&&t.environment!==void 0,totalTriangles:o>0?o:r,drawCalls:a,activeCustomShaders:l.size,pbrTextureCount:n.size,hasShadows:e.shadowMap.enabled&&s,hasRaycast:i.hasRaycast,renderTier:i.renderTier,fpsRolling:Math.round(i.fpsRolling*10)/10,disposed:i.disposed}}function Ke(t){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=t)}class dt{container;scene;camera;renderer;tierProfile;registry=new ze;scratch=He();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;postProcessor=null;bloomLoadCancelled=!1;activeTier;hasRaycast;rafId=null;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;frameMsEma=16.6;slowFrameStreak=0;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;hwDprScale=1;isModalPaused=!1;resizeRafId=null;activeFence=null;fenceIssuedAtMs=0;scrollingUntilMs=0;paceTimerId=null;constructor(e){this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??110,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.85,this.onResizeCallback=e.onResize,e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new xe({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const i=this.renderer.getContext();this.tierProfile=Ue(i),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=K,this.renderer.toneMapping=Me,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="balanced-swiftshader"?Se:Ce,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const l=this.renderer.domElement;l.parentElement||(l.style.display="block",l.style.width="100%",l.style.height="100%",this.container.appendChild(l)),this.activeTier==="high-gpu"&&!this.isIntegratedHardwareGpu()&&e.enablePostBloomOnHighGpu===!0&&Ye(this.renderer,this.scene,this.camera,e.bloomOptions).then(n=>{if(this.isDisposed||this.bloomLoadCancelled||this.activeTier!=="high-gpu"){n.dispose();return}this.postProcessor=n;const r=this.container.getBoundingClientRect(),s=Math.max(1,Math.floor(r.width||this.container.clientWidth||1280)),o=Math.max(1,Math.floor(r.height||this.container.clientHeight||720));n.setSize(s,o)}).catch(()=>{}),this.resize(),this.attachLifecycleObservers()}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),i=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),l=Math.max(1,Math.floor(e.height||this.container.clientHeight||720)),n=typeof window<"u"&&window.devicePixelRatio||1,r=this.activeTier==="high-gpu"?Math.min(n,this.tierProfile.maxDpr):Math.min(n,this.swiftshaderMaxDpr),s=this.activeTier==="high-gpu"?Math.max(.85,Math.min(r,this.isIntegratedHardwareGpu()?1.25:1.5)*this.hwDprScale):r;this.renderer.setPixelRatio(s),this.renderer.setSize(i,l,!1),this.invalidateShadows(),this.camera instanceof Te&&(this.camera.aspect=i/l,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(i,l),this.onResizeCallback?.(i,l,r)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const i=ie(e);return this.elapsedSec+=i,this.frameCallback?.(i,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(i):this.renderer.render(this.scene,this.camera),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=qe(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,disposed:this.isDisposed,mode:this.mode});return Ke(e),e}handleScrollBurst=()=>{this.scrollingUntilMs=performance.now()+220};isIntegratedHardwareGpu(){return/intel|uhd|iris|radeon\s+graphics|radeon\(tm\)\s+vega|vega\s+\d|mali|adreno|powervr/i.test(this.tierProfile.rendererString||"")}handleModalPause=e=>{const i=!!e.detail?.paused;i!==this.isModalPaused&&(this.isModalPaused=i,!i&&!this.isDisposed&&this.handleVisibilityChange())};stepDownHardwareQuality(){if(this.bloomLoadCancelled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.postProcessor){this.postProcessor.dispose(),this.postProcessor=null;return}const e=this.hwDprScale>.86?.85:this.hwDprScale>.73?.72:this.hwDprScale;e<this.hwDprScale&&(this.hwDprScale=e,this.resize())}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.addEventListener("tvt:pause-bg-webgl",this.handleModalPause)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0})),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const i=e[0];i&&(this.isInViewport=i.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.paceTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2&&typeof window<"u"){const e=Math.max(95,this.swiftshaderMinFrameIntervalMs);this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e);return}this.rafId=requestAnimationFrame(this.tick)}}tick=e=>{if(this.rafId=null,this.isDisposed||this.isModalPaused||this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame();return}if(this.activeFence!==null){const s=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext){const o=s.clientWaitSync(this.activeFence,0,0),a=this.activeTier==="balanced-swiftshader"?2400:220,d=e-this.fenceIssuedAtMs>a;if(o===s.TIMEOUT_EXPIRED&&!d){this.scheduleNextFrame();return}s.deleteSync(this.activeFence)}this.activeFence=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const i=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const l=i*.001,n=ie(l,.05);if(this.elapsedSec+=n,i>.5&&i<1e3){this.frameMsEma=this.frameMsEma*.9+i*.1;const s=1e3/Math.max(this.frameMsEma,1);this.fpsEma=this.fpsEma*.85+s*.15,this.activeTier==="high-gpu"&&this.frameMsEma>24?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.stepDownHardwareQuality())):this.slowFrameStreak=0}this.frameCallback?.(n,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(n):this.renderer.render(this.scene,this.camera);const r=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext&&(this.activeFence=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush(),this.fenceIssuedAtMs=e),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%90===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.bloomLoadCancelled=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.activeFence!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.activeFence),this.activeFence=null}if(typeof document<"u"&&(document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.removeEventListener("tvt:pause-bg-webgl",this.handleModalPause),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof O||e instanceof Pe||e instanceof Re){e.geometry?.dispose();const i=Array.isArray(e.material)?e.material:[e.material];for(const l of i){if(!l)continue;const n=l;for(const r of le){const s=n[r];s instanceof W&&s.dispose()}l.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const e=this.renderer.domElement;e.parentElement===this.container&&this.container.removeChild(e)}this.publishTelemetrySnapshot()}}}function Qe(t,e,i,l,n,r=24){n.set(t[0],t[1],t[2]);const s=e.position.distanceTo(n);n.project(e);const o=n.z>1||n.z<-1,a=(n.x*.5+.5)*i,d=(-n.y*.5+.5)*l,w=!o&&a>=-r&&a<=i+r&&d>=-r&&d<=l+r;return{x:a,y:d,ndcX:n.x,ndcY:n.y,visible:w,behindCamera:o,distanceM:s}}class ht{plane=new _e(new A(0,-1,0),1e3);cutawayMaterials=new Set;maxElevation;active=!1;floorNumber=null;targetY;currentY;constructor(e=180){this.maxElevation=e,this.targetY=e,this.currentY=e,this.plane.constant=e}registerCutawayMaterial(e){this.cutawayMaterials.add(e),te(e,this.currentY,this.active)}unregisterCutawayMaterial(e){this.cutawayMaterials.delete(e)}setCutaway(e,i=null){e===null?(this.active=!1,this.floorNumber=null,this.targetY=this.maxElevation):(this.active=!0,this.floorNumber=i,this.targetY=e)}update(e,i=9){this.currentY=Ge(this.currentY,this.targetY,i,e),this.plane.constant=this.currentY;const l=this.active||Math.abs(this.currentY-this.maxElevation)>.25;for(const n of this.cutawayMaterials)te(n,this.currentY,l);return{active:this.active,currentY:this.currentY,targetY:this.targetY,floorNumber:this.floorNumber}}}class ft{scratch=new A;projectVisiblePins(e,i,l,n,r,s=14){const o=i.maxCompared??3,a=new Set((i.comparedIds??[]).slice(0,o)),d=[];for(const h of e){let b=null;if(i.hoveredId===h.id?b="hovered":i.selectedId===h.id?b="selected":a.has(h.id)&&(b="compared"),!b)continue;const y=Qe(h.worldPos,l,n,r,this.scratch);if(!y.visible)continue;const m=h.widthPx??176,v=h.heightPx??48,x=Math.min(Math.max(y.x+18,s),Math.max(s,n-m-s)),C=Math.min(Math.max(y.y-v-14,s),Math.max(s,r-v-s));d.push({anchor:h,role:b,proj:y,w:m,h:v,cx:x,cy:C})}const w=8;for(let h=0;h<4;h++)for(let b=0;b<d.length;b++)for(let y=b+1;y<d.length;y++){const m=d[b],v=d[y],x=Math.min(m.cx+m.w,v.cx+v.w)-Math.max(m.cx,v.cx)+w,C=Math.min(m.cy+m.h,v.cy+v.h)-Math.max(m.cy,v.cy)+w;if(x>0&&C>0){const p=C*.55;m.cy<=v.cy?(m.cy=Math.max(s,m.cy-p),v.cy=Math.min(Math.max(s,r-v.h-s),v.cy+p)):(v.cy=Math.max(s,v.cy-p),m.cy=Math.min(Math.max(s,r-m.h-s),m.cy+p))}}return d.map(h=>({id:h.anchor.id,anchorX:h.proj.x,anchorY:h.proj.y,cardX:h.cx,cardY:h.cy,widthPx:h.w,heightPx:h.h,role:h.role,title:h.anchor.title,subtitle:h.anchor.subtitle,badge:h.anchor.badge}))}}const Ze=`
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,$e=`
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
`;function mt(t){const e=new _({vertexShader:Ze,fragmentShader:$e,uniforms:{uTime:{value:0},uThermalMode:{value:0},uServiceMode:{value:0},uFailoverActive:{value:0},uRackTemps:{value:new Q(.28,.34,.88,.31)},uRackXs:{value:new Q(t[0],t[1],t[2],t[3])},uSelectedPos:{value:new A(t[2],0,0)},uSelectedActive:{value:1}}});return e.userData.tvtCustomShader="SuperPodCoolantFloorGLSL",e}const je=`
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Je=`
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
`;function pt(){const t=new _({transparent:!0,side:V,vertexShader:je,fragmentShader:Je,uniforms:{uTime:{value:0},uSpeedScale:{value:1},uThermalMode:{value:0},uFaultIntensity:{value:0},uTraceColorA:{value:new P("#f59e0b")},uTraceColorB:{value:new P("#06b6d4")}}});return t.userData.tvtCustomShader="NvlinkBackplanePulseGLSL",t}export{it as C,ft as H,st as O,dt as S,nt as a,ot as b,rt as c,at as d,mt as e,ht as f,lt as g,pt as h,ct as i,Ve as j,ut as u};
