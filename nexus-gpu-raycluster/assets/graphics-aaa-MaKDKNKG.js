import{P as re,S as ce,a as le,b as z,C as P,B as ue,M as B,c as de,d as he,D as H,T as W,e as fe,R as me,U as ve,f as Q,L as pe,g as ye,h as q,N as Y,V as K,i as I,A as we,j as ge,W as be,k as xe,l as Me,m as Se,n as Ce,o as Te,F as Pe,p as Re,q as ke,Q as Ae,r as j,s as O,E as De,t as Ie,u as Ee,O as Fe,v as ze,I as _e,w as Ne}from"./three-DgxT94eb.js";function l(t){const e=t.replace("#",""),r=parseInt(e,16);return{r:(r>>16&255)/255,g:(r>>8&255)/255,b:(r&255)/255}}l("#070d1c"),l("#0f1a33"),l("#1c2a48"),l("#6c84b8"),l("#1a2a4c"),l("#111622"),l("#243352"),l("#06101f"),l("#112238"),l("#223868"),l("#676898"),l("#f0a173"),l("#ffbe88"),l("#95a3cb"),l("#473b36"),l("#f6c3a4"),l("#11263d"),l("#24475e"),l("#1f5aa8"),l("#5d96d6"),l("#c8dff2"),l("#fff0d6"),l("#a6c9ee"),l("#59564e"),l("#f6f8fc"),l("#0e3252"),l("#1f5c78"),l("#1450a3"),l("#4c8fd8"),l("#c9e4f7"),l("#fff9ee"),l("#b8d7f5"),l("#68645a"),l("#ffffff"),l("#0c385a"),l("#1c6985"),l("#1d5299"),l("#6491c4"),l("#e7cfb4"),l("#ffe2b5"),l("#b6c8de"),l("#63584b"),l("#fff0dc"),l("#0e314d"),l("#245a73"),l("#23345e"),l("#7d566d"),l("#f39c55"),l("#ffb464"),l("#c49888"),l("#503d32"),l("#ffc184"),l("#10243b"),l("#2b495f"),l("#0d1936"),l("#21315c"),l("#6f4f5c"),l("#d87b56"),l("#465a8a"),l("#222129"),l("#7d5e72"),l("#091529"),l("#162c47"),l("#050a18"),l("#0c1730"),l("#202f4d"),l("#7b96cc"),l("#263a66"),l("#141720"),l("#223254"),l("#040c1a"),l("#0d1e36"),l("#050916"),l("#0a142a"),l("#192742"),l("#6d88bf"),l("#1f3159"),l("#10131c"),l("#1d2c4a"),l("#040b17"),l("#0b1b30");function ie(t,e,r,c,o,i=.035){const s=new ce,n=[],a=new le(48,32,20),d=new z({side:ue,depthWrite:!1,uniforms:{uZenith:{value:new P(e)},uHorizon:{value:new P(r)},uGround:{value:new P(c)}},vertexShader:`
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
    `}),w=new B(a,d);s.add(w),n.push(a,d);const h=new de(1,1);n.push(h);for(const g of o){const p=new P(g.colorHex).multiplyScalar(g.intensity),v=new he({color:p,side:H,toneMapped:!1}),x=new B(h,v);x.position.set(g.position[0],g.position[1],g.position[2]),x.scale.set(g.size[0],g.size[1],1),x.lookAt(g.lookAt[0],g.lookAt[1],g.lookAt[2]),s.add(x),n.push(v)}const b=t.fromScene(s,i);for(const g of n)g.dispose();return b}class ae{target;defaultIntensity;isDisposed=!1;constructor(e,r){this.target=e,this.defaultIntensity=r}get texture(){return this.target.texture}applyToScene(e,r=this.defaultIntensity){this.isDisposed||(e.environment=this.target.texture,e.environmentIntensity=r)}dispose(){this.isDisposed||(this.isDisposed=!0,this.target.dispose())}}class rt extends ae{constructor(e){const r=new re(e),c=ie(r,"#060b16","#10192b","#04070f",[{position:[-7,22,0],lookAt:[-7,0,0],size:[3.2,28],colorHex:"#d8f3ff",intensity:4.6},{position:[7,22,0],lookAt:[7,0,0],size:[3.2,28],colorHex:"#b3e3ff",intensity:4.2},{position:[-20,7,-12],lookAt:[0,2,0],size:[18,4.5],colorHex:"#46c4ff",intensity:2.8},{position:[20,6,12],lookAt:[0,2,0],size:[14,4],colorHex:"#ffad54",intensity:2.1}],.02);r.dispose(),super(c,.95)}}class it extends ae{constructor(e){const r=new re(e),c=ie(r,"#cdd9e8","#e9eff5","#b8b4ac",[{position:[0,24,0],lookAt:[0,0,0],size:[28,28],colorHex:"#ffffff",intensity:2.9},{position:[22,12,8],lookAt:[0,2,0],size:[16,10],colorHex:"#f5faff",intensity:2.6},{position:[-22,10,-8],lookAt:[0,2,0],size:[16,10],colorHex:"#d4e4f7",intensity:1.75}],.04);r.dispose(),super(c,.92)}}class Le{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof W&&(this.trackedTextures+=1)),e}trackMany(e){for(const r of e)this.track(r)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function F(t,e,r,c){const o=(t%r+r)%r,i=(e%r+r)%r;let s=o*374761393+i*668265263+c*1442695041|0;return s=(s^s>>>13)*1274126177|0,s=s^s>>>16,(s>>>0)/4294967295}function J(t){return t*t*t*(t*(t*6-15)+10)}function Z(t,e,r,c){const o=Math.max(1,Math.round(r)),i=t*o,s=e*o,n=Math.floor(i),a=Math.floor(s),d=J(i-n),w=J(s-a),h=F(n,a,o,c),b=F(n+1,a,o,c),g=F(n,a+1,o,c),p=F(n+1,a+1,o,c),v=h+(b-h)*d,x=g+(p-g)*d;return v+(x-v)*w}function U(t,e,r,c,o,i=.5){let s=0,n=.5,a=0,d=r;for(let w=0;w<c;w++)s+=n*Z(t,e,d,o+w*97),a+=n,d*=2,n*=i;return a>0?s/a:0}function f(t){const e=Math.round(t*255);return e<0?0:e>255?255:e}function L(t){return t<0?0:t>1?1:t}function X(t,e,r){return t+(e-t)*r}function R(t){return new Uint8Array(new ArrayBuffer(t*t*4))}function Be(t,e,r){const c=R(e),o=e-1,i=(e&o)===0,s=(n,a)=>{const d=i?n&o:(n%e+e)%e,w=i?a&o:(a%e+e)%e;return t[w*e+d]};for(let n=0;n<e;n++)for(let a=0;a<e;a++){const d=s(a-1,n-1),w=s(a,n-1),h=s(a+1,n-1),b=s(a-1,n),g=s(a+1,n),p=s(a-1,n+1),v=s(a,n+1),x=s(a+1,n+1),C=(h+2*g+x-(d+2*b+p))*r,m=(p+2*v+x-(d+2*w+h))*r,S=-C,M=-m,A=1,k=1/Math.hypot(S,M,A),T=(n*e+a)*4;c[T]=f(S*k*.5+.5),c[T+1]=f(M*k*.5+.5),c[T+2]=f(A*k*.5+.5),c[T+3]=255}return c}function N(t,e,r,c,o){const i=new fe(t,e,e,me,ve);return i.colorSpace=r,i.wrapS=Q,i.wrapT=Q,i.repeat.set(c,o),i.magFilter=pe,i.minFilter=ye,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function V(t,e,r,c,o,i,s,n,a=!1){const d=i.repeatX??1,w=i.repeatY??1,h=i.normalStrength??2.4,b=Be(c,e,h),g=N(r,e,q,d,w),p=N(b,e,Y,d,w),v=N(o,e,Y,d,w),x=s?N(s,e,Y,d,w):void 0,C=n?N(n,e,q,d,w):void 0,m=[g,p,v];x&&m.push(x),C&&m.push(C),i.registry&&i.registry.trackMany(m);const S={id:t,size:e,map:g,normalMap:p,roughnessMap:v,metalnessMap:x,emissiveMap:C,heightData:a?c:void 0,setRepeat(M,A){for(const k of m)k.repeat.set(M,A);return S},dispose(){for(const M of m)M.dispose()}};return S}function at(t={}){const e=t.size??512,r=t.seed??303,c=t.preset??"fluted-bronze",o=t.flutedRibs??(c==="fluted-bronze"?24:0),s={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[c],n=R(e),a=R(e),d=R(e),w=new Float32Array(e*e);for(let h=0;h<e;h++){const b=h/e;for(let g=0;g<e;g++){const p=g/e,v=U(p*12,b*.35,8,4,r,.52),x=Z(p*48,b*1.5,4,r+41),C=o>0?.5+.5*Math.cos(p*o*Math.PI*2):.5,m=U(p,b,4,3,r+83,.5),S=.86+v*.18+(C-.5)*.14-(1-m)*.06,M=(h*e+g)*4;n[M]=f(s.base[0]*S),n[M+1]=f(s.base[1]*S),n[M+2]=f(s.base[2]*S),n[M+3]=255;const A=L(s.roughBase+(v-.5)*.14+(x-.5)*.08+(1-C)*.08),k=f(A);a[M]=k,a[M+1]=k,a[M+2]=k,a[M+3]=255;const T=f(L(s.metal-(1-m)*.08));d[M]=T,d[M+1]=T,d[M+2]=T,d[M+3]=255,w[h*e+g]=L(.45+C*.42+(v-.5)*.14)}}return V(`brushed-metal-${c}`,e,n,w,a,{normalStrength:o>0?3.2:1.6,...t},d)}function ot(t={}){const e=t.size??512,r=t.seed??404,c=t.cols??4,o=t.rows??4,i=t.includeEmissive??!0,s=R(e),n=R(e),a=R(e),d=i?R(e):void 0,w=new Float32Array(e*e);for(let h=0;h<e;h++){const b=h/e,g=Math.floor(b*o),p=b*o%1;for(let v=0;v<e;v++){const x=v/e,C=Math.floor(x*c),m=x*c%1,S=m<.055||m>.945,M=p<.045||p>.955,A=p<.2,k=S||M,T=U(x,b,6,3,r+19,.45),_=F(C,g,Math.max(c,o),r+61)>.36?1:0,y=(h*e+v)*4;if(k){s[y]=f(.16),s[y+1]=f(.14),s[y+2]=f(.12),s[y+3]=255;const D=f(.32);n[y]=D,n[y+1]=D,n[y+2]=D,n[y+3]=255;const u=f(.88);a[y]=u,a[y+1]=u,a[y+2]=u,a[y+3]=255,w[h*e+v]=.88}else if(A){s[y]=f(.18+T*.05),s[y+1]=f(.22+T*.05),s[y+2]=f(.26+T*.05),s[y+3]=255;const D=f(.24);n[y]=D,n[y+1]=D,n[y+2]=D,n[y+3]=255;const u=f(.45);a[y]=u,a[y+1]=u,a[y+2]=u,a[y+3]=255,w[h*e+v]=.56}else{s[y]=f(.11+T*.04),s[y+1]=f(.18+T*.05),s[y+2]=f(.24+T*.06),s[y+3]=255;const D=f(.06+T*.04);n[y]=D,n[y+1]=D,n[y+2]=D,n[y+3]=255;const u=f(.15);if(a[y]=u,a[y+1]=u,a[y+2]=u,a[y+3]=255,w[h*e+v]=.25+T*.04,d&&_){const E=L(.4+.6*((p-.2)/.75)),G=F(C+7,g+3,32,r+97);d[y]=f(X(.95,1,G)*E*.85),d[y+1]=f(X(.68,.86,G)*E*.85),d[y+2]=f(X(.38,.65,G)*E*.85),d[y+3]=255}}d&&(k||A||!_)&&(d[y]=0,d[y+1]=0,d[y+2]=0,d[y+3]=255)}}return V("curtain-wall-mullion",e,s,w,n,{normalStrength:3.4,...t},a,d)}function nt(t={}){const e=t.size??512,r=t.seed??707,c=t.holesPerTile??8,o=R(e),i=R(e),s=R(e),n=new Float32Array(e*e);for(let a=0;a<e;a++){const d=a/e,w=d*c%1-.5;for(let h=0;h<e;h++){const b=h/e,g=b*c%1-.5,p=Math.hypot(g,w),v=U(b*2,d*16,6,3,r,.5),x=p<.135,C=!x&&p<.19,m=(a*e+h)*4;if(x)o[m]=f(.03),o[m+1]=f(.035),o[m+2]=f(.04),o[m+3]=255,i[m]=i[m+1]=i[m+2]=f(.85),i[m+3]=255,s[m]=s[m+1]=s[m+2]=f(.25),s[m+3]=255,n[a*e+h]=.05;else if(C)o[m]=f(.56),o[m+1]=f(.59),o[m+2]=f(.63),o[m+3]=255,i[m]=i[m+1]=i[m+2]=f(.22),i[m+3]=255,s[m]=s[m+1]=s[m+2]=f(.95),s[m+3]=255,n[a*e+h]=.3+(p-.135)/.055*.52;else{const S=.11+v*.04;o[m]=f(S),o[m+1]=f(S*1.04),o[m+2]=f(S*1.12),o[m+3]=255;const M=f(.34+v*.12);i[m]=i[m+1]=i[m+2]=M,i[m+3]=255;const A=f(.82);s[m]=s[m+1]=s[m+2]=A,s[m+3]=255,n[a*e+h]=.84+(v-.5)*.04}}}return V("optical-breadboard",e,o,n,i,{normalStrength:3.6,...t},s)}function ct(t={}){const e=t.size??512,r=t.seed??808,c=t.solderMask??"obsidian",o=c==="emerald"?[.05,.22,.14]:[.06,.09,.14],i=R(e),s=R(e),n=R(e),a=R(e),d=new Float32Array(e*e),w=16;for(let h=0;h<e;h++){const b=h/e,g=Math.floor(b*w),p=b*w%1;for(let v=0;v<e;v++){const x=v/e,C=Math.floor(x*w),m=x*w%1,S=F(C,g,w,r),M=S>.35&&Math.abs(p-.5)<.09,A=S<.62&&Math.abs(m-.5)<.09,k=S>.72&&Math.abs(m-p)<.08,T=Math.hypot(m-.5,p-.5),$=S>.58&&T<.24&&T>.09,_=S>.58&&T<=.09,y=!_&&(M||A||k),D=S>.84&&y,u=(h*e+v)*4;if(_)i[u]=i[u+1]=i[u+2]=f(.02),i[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.8),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.1),n[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.06;else if($)i[u]=f(.86),i[u+1]=f(.68),i[u+2]=f(.32),i[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.18),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.96),n[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.88;else if(y)i[u]=f(o[0]+.14),i[u+1]=f(o[1]+.11),i[u+2]=f(o[2]+.08),i[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.24),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.68),n[u+3]=255,D?(a[u]=f(.12),a[u+1]=f(.75),a[u+2]=f(.98)):a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.74;else{const E=Z(x*32,b*32,4,r+19)*.03;i[u]=f(o[0]+E),i[u+1]=f(o[1]+E),i[u+2]=f(o[2]+E),i[u+3]=255,s[u]=s[u+1]=s[u+2]=f(.42),s[u+3]=255,n[u]=n[u+1]=n[u+2]=f(.14),n[u+3]=255,a[u]=a[u+1]=a[u+2]=0,a[u+3]=255,d[h*e+v]=.42+E}}}return V(`copper-pcb-${c}`,e,i,d,s,{normalStrength:3,...t},n,a)}const We=`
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
`,Oe=`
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
`;function lt(t={}){const e=new z({side:H,vertexShader:We,fragmentShader:Oe,uniforms:{uClipPlane:{value:new K(0,-1,0,t.cutHeight??1e3)},uCutEnabled:{value:t.cutEnabled?1:0},uRimWidth:{value:t.rimWidth??.16},uBaseColor:{value:new P(t.baseColorHex??"#dfd5c3")},uPocheColor:{value:new P(t.pocheColorHex??"#262930")},uRimColor:{value:new P(t.rimColorHex??"#d6ab67")},uSunDirection:{value:new I(-.7,.55,-.45).normalize()},uSunColor:{value:new P("#ffe0b5")},uAmbientColor:{value:new P("#8ba3c7")}}});return e.userData.tvtCustomShader="SectionCutawayGLSL",e}function ee(t,e,r,c){t.uniforms.uClipPlane.value.set(0,-1,0,e),t.uniforms.uCutEnabled.value=r?1:0}const oe={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},Ue=`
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
`;function ut(t={}){const e=t.mode??"fresnel-barrier",r=t.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),c=new z({transparent:!0,depthWrite:e==="von-mises-fea",side:H,blending:r?we:ge,vertexShader:Ue,fragmentShader:He,uniforms:{uTime:{value:0},uFieldMode:{value:oe[e]},uPrimaryColor:{value:new P(t.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new P(t.accentColorHex??"#f59e0b")},uOpacity:{value:t.opacity??.85},uStressScale:{value:t.stressScale??1},uPulseOrigin:{value:new I(0,0,0)},uPulseRadius:{value:0}}});return c.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,c}function dt(t,e,r){const c=t.uniforms;c.uTime.value=e,r?.mode&&(c.uFieldMode.value=oe[r.mode]),r?.stressScale!==void 0&&(c.uStressScale.value=r.stressScale),r?.pulseRadius!==void 0&&(c.uPulseRadius.value=r.pulseRadius),r?.pulseOrigin&&c.uPulseOrigin.value.set(r.pulseOrigin[0],r.pulseOrigin[1],r.pulseOrigin[2])}const te=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Ve(t){let e="unknown",r="unknown";if(t)try{const o=t.getExtension("WEBGL_debug_renderer_info");if(o){const i=t.getParameter(o.UNMASKED_RENDERER_WEBGL),s=t.getParameter(o.UNMASKED_VENDOR_WEBGL);typeof i=="string"&&(e=i),typeof s=="string"&&(r=s)}else{const i=t.getParameter(t.RENDERER),s=t.getParameter(t.VENDOR);typeof i=="string"&&(e=i),typeof s=="string"&&(r=s)}}catch{}return!t||te.test(e)||te.test(r)?{tier:"balanced-swiftshader",rendererString:e,vendorString:r,maxDpr:.85,shadowMapSize:1024,enableBloom:!1,minFrameIntervalMs:110,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:r,maxDpr:2,shadowMapSize:2048,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function Ge(){return{vec3A:new I,vec3B:new I,vec3C:new I,vec3D:new I,vec2A:new O,vec2B:new O,mat4A:new j,mat4B:new j,quatA:new Ae,colorA:new P,colorB:new P,raycaster:new ke,box3A:new Re,frustumA:new Pe}}function se(t,e=.05){return!Number.isFinite(t)||t<=0?0:t>e?e:t}function Ye(t,e){return 1-Math.exp(-Math.max(0,t)*Math.max(0,e))}function Xe(t,e,r,c){return t+(e-t)*Ye(r,c)}function qe(t,e,r,c={}){const o=c.resolutionScale??.5,i=t.getSize(new O),s=new De(t),n=new Ie(e,r),a=new Ee(new O(Math.max(1,Math.floor(i.x*o)),Math.max(1,Math.floor(i.y*o))),c.strength??.28,c.radius??.45,c.threshold??1.05),d=new Fe;return s.addPass(n),s.addPass(a),s.addPass(d),{render(w){s.render(w)},setSize(w,h){s.setSize(w,h),a.resolution.set(Math.max(1,Math.floor(w*o)),Math.max(1,Math.floor(h*o)))},dispose(){a.dispose(),d.dispose(),s.dispose()}}}const ne=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function Ke(t){const e=t.getIndex();if(e)return Math.floor(e.count/3);const r=t.getAttribute("position");return r?Math.floor(r.count/3):0}function Ze(t,e,r){const c=new Set,o=new Set;let i=0,s=!1;t.environment instanceof W&&o.add(t.environment.uuid),t.traverse(d=>{if(d.visible&&(d instanceof ze&&d.castShadow&&(s=!0),d instanceof B)){(d.castShadow||d.receiveShadow)&&(s=!0);const w=Ke(d.geometry);d instanceof _e?i+=w*d.count:i+=w;const h=Array.isArray(d.material)?d.material:[d.material];for(const b of h){if(!b)continue;if(b instanceof z||b.userData?.tvtCustomShader){const p=typeof b.userData?.tvtCustomShader=="string"?b.userData.tvtCustomShader:b.uuid;c.add(p)}const g=b;for(const p of ne){const v=g[p];v instanceof W&&o.add(v.uuid)}}}});const n=e.info.render.triangles,a=e.info.render.calls;return{mode:r.mode??"threejs",sceneHasEnvironment:t.environment!==null&&t.environment!==void 0,totalTriangles:n>0?n:i,drawCalls:a,activeCustomShaders:c.size,pbrTextureCount:o.size,hasShadows:e.shadowMap.enabled&&s,hasRaycast:r.hasRaycast,renderTier:r.renderTier,fpsRolling:Math.round(r.fpsRolling*10)/10,disposed:r.disposed}}function $e(t){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=t)}class ht{container;scene;camera;renderer;tierProfile;registry=new Le;scratch=Ge();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;postProcessor=null;activeTier;hasRaycast;rafId=null;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;frameMsEma=16.6;slowFrameStreak=0;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;activeFence=null;fenceIssuedAtMs=0;scrollingUntilMs=0;paceTimerId=null;constructor(e){this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??110,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.85,this.onResizeCallback=e.onResize,e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new be({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const r=this.renderer.getContext();this.tierProfile=Ve(r),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=q,this.renderer.toneMapping=xe,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Me,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const c=this.renderer.domElement;c.parentElement||(c.style.display="block",c.style.width="100%",c.style.height="100%",this.container.appendChild(c)),this.activeTier==="high-gpu"&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=qe(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),r=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),c=Math.max(1,Math.floor(e.height||this.container.clientHeight||720)),o=typeof window<"u"&&window.devicePixelRatio||1,i=this.activeTier==="high-gpu"?Math.min(o,this.tierProfile.maxDpr):Math.min(o,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(i),this.renderer.setSize(r,c,!1),this.invalidateShadows(),this.camera instanceof Se&&(this.camera.aspect=r/c,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(r,c),this.onResizeCallback?.(r,c,i)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const r=se(e);return this.elapsedSec+=r,this.frameCallback?.(r,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(r):this.renderer.render(this.scene,this.camera),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Ze(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,disposed:this.isDisposed,mode:this.mode});return $e(e),e}handleScrollBurst=()=>{this.scrollingUntilMs=performance.now()+120};handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0})),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const r=e[0];r&&(this.isInViewport=r.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.paceTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2&&typeof window<"u"){const e=Math.max(95,this.swiftshaderMinFrameIntervalMs);this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e);return}this.rafId=requestAnimationFrame(this.tick)}}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame();return}if(this.activeFence!==null){const s=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext){const n=s.clientWaitSync(this.activeFence,0,0),a=e-this.fenceIssuedAtMs>160;if(n===s.TIMEOUT_EXPIRED&&!a){this.scheduleNextFrame();return}s.deleteSync(this.activeFence)}this.activeFence=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const r=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const c=r*.001,o=se(c,.05);if(this.elapsedSec+=o,r>.5&&r<1e3){this.frameMsEma=this.frameMsEma*.9+r*.1;const s=1e3/Math.max(this.frameMsEma,1);this.fpsEma=this.fpsEma*.85+s*.15,this.activeTier==="high-gpu"&&this.frameMsEma>28?(this.slowFrameStreak+=1,this.slowFrameStreak>=10&&(this.activeTier="balanced-swiftshader",this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.postProcessor&&(this.postProcessor.dispose(),this.postProcessor=null),this.resize())):this.slowFrameStreak=0}this.frameCallback?.(o,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(o):this.renderer.render(this.scene,this.camera);const i=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext&&(this.activeFence=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),this.fenceIssuedAtMs=e),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%15===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.activeFence!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.activeFence),this.activeFence=null}if(typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof B||e instanceof Ce||e instanceof Te){e.geometry?.dispose();const r=Array.isArray(e.material)?e.material:[e.material];for(const c of r){if(!c)continue;const o=c;for(const i of ne){const s=o[i];s instanceof W&&s.dispose()}c.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const e=this.renderer.domElement;e.parentElement===this.container&&this.container.removeChild(e)}this.publishTelemetrySnapshot()}}}function Qe(t,e,r,c,o,i=24){o.set(t[0],t[1],t[2]);const s=e.position.distanceTo(o);o.project(e);const n=o.z>1||o.z<-1,a=(o.x*.5+.5)*r,d=(-o.y*.5+.5)*c,w=!n&&a>=-i&&a<=r+i&&d>=-i&&d<=c+i;return{x:a,y:d,ndcX:o.x,ndcY:o.y,visible:w,behindCamera:n,distanceM:s}}class ft{plane=new Ne(new I(0,-1,0),1e3);cutawayMaterials=new Set;maxElevation;active=!1;floorNumber=null;targetY;currentY;constructor(e=180){this.maxElevation=e,this.targetY=e,this.currentY=e,this.plane.constant=e}registerCutawayMaterial(e){this.cutawayMaterials.add(e),ee(e,this.currentY,this.active)}unregisterCutawayMaterial(e){this.cutawayMaterials.delete(e)}setCutaway(e,r=null){e===null?(this.active=!1,this.floorNumber=null,this.targetY=this.maxElevation):(this.active=!0,this.floorNumber=r,this.targetY=e)}update(e,r=9){this.currentY=Xe(this.currentY,this.targetY,r,e),this.plane.constant=this.currentY;const c=this.active||Math.abs(this.currentY-this.maxElevation)>.25;for(const o of this.cutawayMaterials)ee(o,this.currentY,c);return{active:this.active,currentY:this.currentY,targetY:this.targetY,floorNumber:this.floorNumber}}}class mt{scratch=new I;projectVisiblePins(e,r,c,o,i,s=14){const n=r.maxCompared??3,a=new Set((r.comparedIds??[]).slice(0,n)),d=[];for(const h of e){let b=null;if(r.hoveredId===h.id?b="hovered":r.selectedId===h.id?b="selected":a.has(h.id)&&(b="compared"),!b)continue;const g=Qe(h.worldPos,c,o,i,this.scratch);if(!g.visible)continue;const p=h.widthPx??176,v=h.heightPx??48,x=Math.min(Math.max(g.x+18,s),Math.max(s,o-p-s)),C=Math.min(Math.max(g.y-v-14,s),Math.max(s,i-v-s));d.push({anchor:h,role:b,proj:g,w:p,h:v,cx:x,cy:C})}const w=8;for(let h=0;h<4;h++)for(let b=0;b<d.length;b++)for(let g=b+1;g<d.length;g++){const p=d[b],v=d[g],x=Math.min(p.cx+p.w,v.cx+v.w)-Math.max(p.cx,v.cx)+w,C=Math.min(p.cy+p.h,v.cy+v.h)-Math.max(p.cy,v.cy)+w;if(x>0&&C>0){const m=C*.55;p.cy<=v.cy?(p.cy=Math.max(s,p.cy-m),v.cy=Math.min(Math.max(s,i-v.h-s),v.cy+m)):(v.cy=Math.max(s,v.cy-m),p.cy=Math.min(Math.max(s,i-p.h-s),p.cy+m))}}return d.map(h=>({id:h.anchor.id,anchorX:h.proj.x,anchorY:h.proj.y,cardX:h.cx,cardY:h.cy,widthPx:h.w,heightPx:h.h,role:h.role,title:h.anchor.title,subtitle:h.anchor.subtitle,badge:h.anchor.badge}))}}const je=`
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
`;function vt(t){const e=new z({vertexShader:je,fragmentShader:Je,uniforms:{uTime:{value:0},uThermalMode:{value:0},uServiceMode:{value:0},uFailoverActive:{value:0},uRackTemps:{value:new K(.28,.34,.88,.31)},uRackXs:{value:new K(t[0],t[1],t[2],t[3])},uSelectedPos:{value:new I(t[2],0,0)},uSelectedActive:{value:1}}});return e.userData.tvtCustomShader="SuperPodCoolantFloorGLSL",e}const et=`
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
`;function pt(){const t=new z({transparent:!0,side:H,vertexShader:et,fragmentShader:tt,uniforms:{uTime:{value:0},uSpeedScale:{value:1},uThermalMode:{value:0},uFaultIntensity:{value:0},uTraceColorA:{value:new P("#f59e0b")},uTraceColorB:{value:new P("#06b6d4")}}});return t.userData.tvtCustomShader="NvlinkBackplanePulseGLSL",t}export{it as C,mt as H,rt as O,ht as S,ct as a,nt as b,at as c,ot as d,vt as e,ft as f,lt as g,pt as h,ut as i,Ye as j,dt as u};
