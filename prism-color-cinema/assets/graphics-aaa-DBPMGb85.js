const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three-BLBVvh-5.js"])))=>i.map(i=>d[i]);
var Xn=Object.defineProperty;var Yn=(s,e,t)=>e in s?Xn(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var S=(s,e,t)=>Yn(s,typeof e!="symbol"?e+"":e,t);import{_ as is,R as qn,r as $,j as ee}from"./react-DsUz0TtK.js";import{S as to,A as dt,D as bo,C as B,V as H,N as Kn,P as Zn,a as Pn,b as ve,B as $n,M as r,c as Vo,d as Se,G as F,e as D,f as X,g as R,T as Ae,h as ds,O as Jn,I as Qt,i as An,j as Ho,k as eo,L as ps,l as on,m as tn,n as Qn,o as us,p as Tn,R as Dn,Q as En,q as hs,U as ea,r as Mn,s as ta,t as oa,u as Ks,F as Zs,v as N,H as sa,w as na,x as $s,y as aa,z as Sn,W as ra,E as ia,J as ca,K as la,X as da,Y as pa,Z as ua,_ as ha,$ as fa,a0 as ma}from"./three-BLBVvh-5.js";import{M as wa,s as Js,b as va,C as ga,a as ba,g as Ma,c as yn,S as cs}from"./color-engine-BYgLsQjR.js";const Sa=`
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
`,ya=`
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
`;function ka(){const s=wa.map(([,t])=>new H(Js(t[0]),Js(t[1]),Js(t[2]))),e=new to({vertexShader:Sa,fragmentShader:ya,uniforms:{uWipeX:{value:.44},uTime:{value:0},uCdlSlope:{value:new H(1.08,1.01,.92)},uCdlOffset:{value:new H(-.005,0,.005)},uCdlPower:{value:new H(1.06,1.1,1.14)},uCdlSat:{value:1.14},uHalation:{value:.35},uFilmGrain:{value:.22},uTargetMode:{value:0},uSelectedPatch:{value:1},uMacbethLinear:{value:s}},toneMapped:!1});return e.userData.tvtCustomShader="OpticalBrdfWipeGLSL",e}const xa=`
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
`,Ra=`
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
`;function Ca(s,e,t=2.4){const c=new to({vertexShader:xa,fragmentShader:Ra,uniforms:{uAccentColor:{value:new B(s)},uOpacity:{value:e},uRimPower:{value:t},uHighlight:{value:0}},transparent:!0,depthWrite:!1,side:bo,blending:Kn});return c.userData.tvtCustomShader="GamutFresnelHullGLSL",c}const Ga=`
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
`,Pa=`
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
`;function Aa(){const s=new to({vertexShader:Ga,fragmentShader:Pa,uniforms:{uBeamColor:{value:new B("#b8d9ff")},uIntensity:{value:.14},uTime:{value:0}},transparent:!0,depthWrite:!1,side:bo,blending:dt});return s.userData.tvtCustomShader="OpticalFilmGateProjectionGLSL",s}const Ta=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Da=`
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
`;function Ea(){const s=new to({vertexShader:Ta,fragmentShader:Da,uniforms:{uBiasColor:{value:new B("#b8c8dc")},uIntensity:{value:.55}},transparent:!0,depthWrite:!1,blending:dt});return s.userData.tvtCustomShader="DarkroomBiasHaloGLSL",s}const Ia=`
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
`,La=`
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
`;function Qs(s){const e=new to({vertexShader:Ia,fragmentShader:La,uniforms:{uRingColor:{value:new B(s)},uGlowStrength:{value:1.15}}});return e.userData.tvtCustomShader="ConsoleTrackballGlowGLSL",e}function kn(s,e,t,c,n,a=.025){const i=new Pn,o=[],l=new ve(42,24,16),d=new to({side:$n,depthWrite:!1,uniforms:{uZenith:{value:new B(e)},uHorizon:{value:new B(t)},uGround:{value:new B(c)}},vertexShader:`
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
    `});i.add(new r(l,d)),o.push(l,d);const f=new Vo(1,1);o.push(f);for(const w of n){const M=new B(w.colorHex).multiplyScalar(w.intensity),g=new Se({color:M,side:bo,toneMapped:!1}),b=new r(f,g);b.position.set(w.position[0],w.position[1],w.position[2]),b.scale.set(w.size[0],w.size[1],1),b.lookAt(w.lookAt[0],w.lookAt[1],w.lookAt[2]),i.add(b),o.push(g)}const v=s.fromScene(i,a);for(const w of o)w.dispose();return v}class Ba{constructor(e){S(this,"targets");S(this,"activeMode",null);S(this,"isDisposed",!1);const t=new Zn(e);t.compileEquirectangularShader(),this.targets={"d65-mastering":kn(t,"#0c0d10","#181a1f","#0a0a0c",[{position:[-6,18,2],lookAt:[-2,0,0],size:[3.2,22],colorHex:"#e8f2ff",intensity:4.4},{position:[6,18,2],lookAt:[2,0,0],size:[3,22],colorHex:"#dcecff",intensity:3.8},{position:[16,6,11],lookAt:[0,1,0],size:[11,3.6],colorHex:"#f5a536",intensity:2.3},{position:[-18,7,-10],lookAt:[0,1,0],size:[14,3.6],colorHex:"#55c2e6",intensity:2}],.022),"tungsten-print":kn(t,"#120d0a","#221811","#0c0907",[{position:[-5,18,2],lookAt:[-2,0,0],size:[4,22],colorHex:"#ffd196",intensity:4.5},{position:[6,18,2],lookAt:[2,0,0],size:[3.6,20],colorHex:"#ffb969",intensity:3.6},{position:[17,6,10],lookAt:[0,1,0],size:[14,4.2],colorHex:"#ff9e3d",intensity:2.8},{position:[-18,8,-10],lookAt:[0,1,0],size:[12,4],colorHex:"#7b8ba6",intensity:1.5}],.026)},t.dispose()}applyToScene(e,t,c,n,a){this.isDisposed||(this.activeMode!==t&&(e.environment=this.targets[t].texture,this.activeMode=t),t==="d65-mastering"?(e.environmentIntensity=.98,c&&(c.color.set("#edf4ff"),c.intensity=2.35,c.position.set(5.5,9.2,6.4)),n&&(n.color.set("#b6c6dc"),n.groundColor.set("#1a191b"),n.intensity=.72),a&&(a.toneMappingExposure=1.06)):(e.environmentIntensity=1.06,c&&(c.color.set("#ffd199"),c.intensity=2.55,c.position.set(-4.8,8.8,6.2)),n&&(n.color.set("#f2c89b"),n.groundColor.set("#1c1410"),n.intensity=.78),a&&(a.toneMappingExposure=1.1)))}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets["d65-mastering"].dispose(),this.targets["tungsten-print"].dispose())}}function fs(s,e,t,c){if(typeof document<"u"){const i=document.createElement("canvas");i.width=s,i.height=e;const o=i.getContext("2d");if(o){t(o,s,e);const l=new Qn(i);return l.colorSpace=us,l.needsUpdate=!0,c.track(l)}}const n=new Uint8Array([245,180,48,255]),a=new Tn(n,1,1,Dn);return a.colorSpace=us,a.needsUpdate=!0,c.track(a)}function Ua(s){return fs(256,192,(e,t,c)=>{e.fillStyle="#121419",e.fillRect(0,0,t,c),e.strokeStyle="#f59e0b",e.lineWidth=4,e.strokeRect(6,6,t-12,c-12),e.strokeStyle="#2d3340",e.lineWidth=2,e.beginPath(),e.moveTo(14,54),e.lineTo(t-14,54),e.moveTo(14,118),e.lineTo(t-14,118),e.moveTo(t*.5,54),e.lineTo(t*.5,118),e.stroke(),e.fillStyle="#f59e0b",e.font="bold 20px monospace",e.fillText("PRISM DI · ACES 2.0",18,38),e.fillStyle="#94a3b8",e.font="bold 12px monospace",e.fillText("GAMUT",18,74),e.fillText("PEAK ODT",t*.5+10,74),e.fillStyle="#f8fafc",e.font="bold 18px monospace",e.fillText("DCI-P3",18,102),e.fillText("1000 NIT",t*.5+10,102),e.fillStyle="rgba(52, 211, 153, 0.22)",e.fillRect(18,132,t-36,40),e.strokeStyle="#34d399",e.lineWidth=2,e.strokeRect(18,132,t-36,40),e.fillStyle="#34d399",e.font="bold 19px monospace",e.fillText("MASTER APPROVED",36,159)},s)}function za(s){return fs(256,48,(e,t,c)=>{e.fillStyle="#111318",e.fillRect(0,0,t,c),e.fillStyle="#f1f5f9";for(let n=-32;n<t+32;n+=48)e.beginPath(),e.moveTo(n,c),e.lineTo(n+22,c),e.lineTo(n+40,0),e.lineTo(n+18,0),e.closePath(),e.fill();e.fillStyle="#f59e0b",e.fillRect(0,c-5,t,5)},s)}function Na(s){return fs(256,256,(e,t,c)=>{const n=t*.5,a=c*.5;e.clearRect(0,0,t,c);const i=e.createRadialGradient(n,a,14,n,a,118);i.addColorStop(0,"#3b2609"),i.addColorStop(.68,"#1c150c"),i.addColorStop(1,"#0d0c0e"),e.fillStyle=i,e.beginPath(),e.arc(n,a,118,0,Math.PI*2),e.fill(),e.strokeStyle="#fbbf24",e.lineWidth=6,e.beginPath(),e.arc(n,a,114,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(251, 191, 36, 0.55)",e.lineWidth=2,e.beginPath(),e.arc(n,a,98,0,Math.PI*2),e.stroke(),e.strokeStyle="#fde68a",e.lineWidth=3,e.beginPath(),e.moveTo(n,54),e.lineTo(n+30,102),e.lineTo(n-30,102),e.closePath(),e.stroke(),e.fillStyle="#38bdf8",e.beginPath(),e.arc(n,84,5,0,Math.PI*2),e.fill(),e.textAlign="center",e.fillStyle="#fde68a",e.font="bold 20px monospace",e.fillText("DOLBY VISION",n,134),e.fillStyle="#f59e0b",e.font="bold 17px monospace",e.fillText("ACES 2.0",n,158),e.fillStyle="#34d399",e.font="bold 16px monospace",e.fillText("MASTER LOCK",n,184),e.fillStyle="#cbd5e1",e.font="bold 12px monospace",e.fillText("DCI-P3 · 1000 NIT",n,206)},s)}function Fa(s){return fs(256,96,(e,t,c)=>{e.fillStyle="#0b0d11",e.fillRect(0,0,t,c),e.strokeStyle="#222936",e.lineWidth=1;for(let a=16;a<c;a+=16)e.beginPath(),e.moveTo(8,a),e.lineTo(t-8,a),e.stroke();const n=["#f87171","#34d399","#38bdf8"];for(let a=0;a<3;a++){e.strokeStyle=n[a],e.lineWidth=2.2,e.beginPath();const i=14+a*78;for(let o=0;o<=18;o++){const l=i+o/18*68,d=52+Math.sin(o*.65+a*1.4)*18+Math.cos(o*1.3-a)*8;o===0?e.moveTo(l,d):e.lineTo(l,d)}e.stroke()}e.fillStyle="#f59e0b",e.font="bold 10px monospace",e.fillText("ACEScg PARADE · 1000 NIT",12,14)},s)}function Ha(s){const{scene:e,consoleGroup:t,roomGroup:c,obsidianMetalMat:n,bronzeMetalMat:a,woodSlatMat:i,registry:o}=s,l=new F;l.name="di-master-colorist",l.position.set(.42,0,-.56),t.add(l);const d=o.track(new D({color:"#e9bc9a",emissive:new B("#3b1f12"),emissiveIntensity:.18,roughness:.56,metalness:.02})),f=o.track(new D({color:"#df8b7b",emissive:new B("#3b1510"),emissiveIntensity:.12,roughness:.65,metalness:0})),v=o.track(new D({color:"#c66c62",emissive:new B("#451814"),emissiveIntensity:.22,roughness:.45,metalness:.02})),w=o.track(new Se({color:"#f6f3eb"})),M=o.track(new D({color:"#fafcff",emissive:new B("#d9e6f6"),emissiveIntensity:.34,roughness:.22,metalness:0})),g=o.track(new D({color:"#573620",emissive:new B("#2b170b"),emissiveIntensity:.22,roughness:.24,metalness:.06})),b=o.track(new Se({color:"#0b0d12"})),G=o.track(new Se({color:"#ffffff"})),A=o.track(new D({color:"#2b221e",roughness:.66,metalness:.08})),m=o.track(new D({color:"#b7beca",roughness:.52,metalness:.14})),x=o.track(new D({color:"#2c211b",roughness:.72,metalness:.04})),P=o.track(new D({color:"#8a4b1f",emissive:new B("#3a1b06"),emissiveIntensity:.25,roughness:.24,metalness:.22})),U=o.track(new D({color:"#88d4fb",emissive:new B("#2b6a96"),emissiveIntensity:.18,transparent:!0,opacity:.14,roughness:.1,metalness:.1,depthWrite:!1})),O=o.track(new D({color:"#333944",emissive:new B("#11151d"),emissiveIntensity:.16,roughness:.84,metalness:.05})),te=o.track(new D({color:"#232831",roughness:.88,metalness:.05})),le=o.track(new D({color:"#f2eadb",emissive:new B("#3b3224"),emissiveIntensity:.16,roughness:.68,metalness:.02})),Te=o.track(new D({color:"#20242c",roughness:.86,metalness:.04})),ot=o.track(new D({color:"#23252b",roughness:.56,metalness:.12})),Ie=new F;Ie.position.set(0,0,-.1),l.add(Ie);const Le=o.track(new X(.06,.075,.08,16)),ae=new r(Le,n);ae.position.set(0,.07,0),Ie.add(ae);const pt=o.track(new R(.045,.035,.34)),ut=o.track(new X(.028,.028,.03,12));for(let p=0;p<5;p++){const u=p/5*Math.PI*2+.3,k=new r(pt,n);k.position.set(Math.sin(u)*.16,.06,Math.cos(u)*.16),k.rotation.y=u;const Q=new r(ut,n);Q.rotation.z=Math.PI/2,Q.position.set(Math.sin(u)*.31,.028,Math.cos(u)*.31),Ie.add(k,Q)}const qe=o.track(new X(.032,.038,.38,14)),Ke=new r(qe,a);Ke.position.set(0,.28,0),Ie.add(Ke);const Ge=o.track(new R(.54,.045,.48)),oe=new r(Ge,i);oe.position.set(0,.48,.04);const kt=o.track(new R(.5,.075,.45)),st=new r(kt,ot);st.position.set(0,.53,.05),st.castShadow=!0,Ie.add(oe,st);const ht=o.track(new R(.09,.52,.045)),ft=new r(ht,a);ft.position.set(0,.74,-.21),ft.rotation.x=-.1;const nt=o.track(new R(.48,.44,.04)),xt=new r(nt,i);xt.position.set(0,.86,-.22),xt.rotation.x=-.08;const oo=o.track(new R(.44,.4,.06)),at=new r(oo,ot);at.position.set(0,.86,-.18),at.rotation.x=-.08,Ie.add(ft,xt,at);const Ze=o.track(new R(.4,.14,.26)),_=new r(Ze,Te);_.position.set(0,.61,-.02),l.add(_);const T=o.track(new X(.082,.072,.42,12)),z=o.track(new X(.066,.052,.46,12));for(const p of[-1,1]){const u=new r(T,Te);u.rotation.x=Math.PI/2-.08,u.position.set(p*.115,.59,.18);const k=new r(z,Te);k.position.set(p*.115,.34,.37),l.add(u,k)}const y=new F;y.position.set(0,.66,-.02),l.add(y);const V=o.track(new X(.215,.185,.5,18)),ge=new r(V,O);ge.scale.set(1.16,1,.66),ge.position.set(0,.26,0),ge.castShadow=!0,y.add(ge);const Oe=o.track(new ve(.115,16,12)),Rt=new r(Oe,O);Rt.position.set(-.225,.45,0),Rt.scale.set(1.05,.92,.92);const ye=new r(Oe,O);ye.position.set(.225,.45,0),ye.scale.set(1.05,.92,.92),y.add(Rt,ye);const $e=o.track(new X(.082,.024,.22,12)),De=new r($e,le);De.scale.set(1.25,1,.45),De.position.set(0,.41,.125),y.add(De);const Ct=o.track(new R(.088,.052,.024)),He=new r(Ct,le);He.position.set(-.056,.505,.092),He.rotation.set(.18,.44,-.26);const mt=new r(Ct,le);mt.position.set(.056,.505,.092),mt.rotation.set(.18,-.44,.26);const Gt=o.track(new Ae(.082,.02,8,18,Math.PI*1.15)),W=new r(Gt,le);W.rotation.x=Math.PI/2,W.rotation.z=-Math.PI*.08,W.position.set(0,.515,-.005),y.add(He,mt,W);const wt=o.track(new R(.032,.24,.022)),Pt=new r(wt,te);Pt.position.set(-.056,.41,.138),Pt.rotation.z=.28;const rt=new r(wt,te);rt.position.set(.056,.41,.138),rt.rotation.z=-.28;const C=o.track(new R(.034,.26,.02)),se=new r(C,te);se.position.set(0,.17,.135),y.add(Pt,rt,se);const Y=o.track(new X(.011,.011,.009,10));for(let p=0;p<3;p++){const u=new r(Y,a);u.rotation.x=Math.PI/2,u.position.set(0,.25-p*.075,.146),y.add(u)}const ke=o.track(new R(.048,.024,.01)),Be=new r(ke,a);Be.position.set(-.125,.36,.132),Be.rotation.y=-.22,y.add(Be);const q=o.track(new X(.058,.068,.11,14)),Vt=new r(q,d);Vt.position.set(0,.545,.008),y.add(Vt);const Je=new F;Je.position.set(0,.61,.012),y.add(Je);const So=o.track(new ve(.155,24,18)),he=new r(So,d);he.position.set(0,.125,0),he.scale.set(.95,1.06,.96),he.castShadow=!0,Je.add(he);const fe=new F;fe.position.set(0,.125,0),Je.add(fe);const ws=o.track(new ve(.032,10,8));for(const p of[-1,1]){const u=new r(ws,d);u.scale.set(.45,1.05,.72),u.position.set(p*.146,-.004,-.012),fe.add(u)}const vs=o.track(new ve(.022,12,10)),We=new r(vs,d);We.scale.set(.75,1.12,1.05),We.position.set(0,-.008,.146),fe.add(We);const gs=o.track(new ve(.026,10,8));for(const p of[-1,1]){const u=new r(gs,f);u.scale.set(1.1,.68,.35),u.position.set(p*.072,-.024,.125),fe.add(u)}const Oo=o.track(new ve(.025,14,12)),yo=o.track(new ve(.0148,12,10)),bs=o.track(new ve(.0086,10,8)),ko=o.track(new ve(.0046,8,8)),Ms=o.track(new ve(.027,12,8,0,Math.PI*2,0,Math.PI*.5)),Ot=[];for(const p of[-1,1]){const u=new F;u.position.set(p*.052,.022,.128),fe.add(u);const k=new r(Oo,M);k.scale.set(1.02,.92,.62),u.add(k);const Q=new r(yo,g);Q.scale.set(1,1,.55),Q.position.set(0,0,.0115),u.add(Q);const ne=new r(bs,b);ne.scale.set(1,1,.5),ne.position.set(0,0,.016),u.add(ne);const Fe=new r(ko,G);Fe.position.set(.0052,.0058,.0195),u.add(Fe);const Ye=new r(Ms,d);Ye.scale.set(1.06,.98,.72),Ye.rotation.x=-1.15,u.add(Ye),Ot.push(Ye)}const Ss=o.track(new Ae(.036,.0056,8,14,Math.PI*.46)),so=[];for(const p of[-1,1]){const u=new r(Ss,x);u.position.set(p*.052,.042,.132),u.rotation.z=Math.PI*.27-p*.05,fe.add(u),so.push(u)}const Wt=new F;Wt.position.set(0,-.044,.132),fe.add(Wt);const Wo=o.track(new Ae(.034,.0068,8,18,Math.PI*.68)),jo=new r(Wo,v);jo.rotation.z=Math.PI+Math.PI*.16,Wt.add(jo);const ys=o.track(new Ae(.028,.0036,6,14,Math.PI*.52)),jt=new r(ys,w);jt.rotation.z=Math.PI+Math.PI*.24,jt.position.set(0,.002,-.002),Wt.add(jt);const xe=new F;xe.position.set(0,.022,.153),fe.add(xe);const ks=o.track(new Ae(.035,.0052,10,24)),xs=o.track(new ds(.032,20)),Rs=o.track(new R(.005,.008,.175)),At=o.track(new R(.011,.007,.008));for(const p of[-1,1]){const u=new r(ks,P);u.scale.set(1.12,.9,1),u.position.set(p*.053,0,0),xe.add(u);const k=new r(xs,U);k.scale.set(1.08,.86,1),k.position.set(p*.053,0,-.002),xe.add(k);const Q=new r(At,a);Q.position.set(p*.095,.006,-.004),xe.add(Q);const ne=new r(Rs,P);ne.position.set(p*.122,.005,-.088),ne.rotation.y=p*-.26,xe.add(ne)}const xo=o.track(new Ae(.014,.0042,8,12,Math.PI)),Tt=new r(xo,P);Tt.position.set(0,.003,.001),xe.add(Tt);const Re=o.track(new ve(.168,22,16,0,Math.PI*2,0,Math.PI*.48)),Qe=new r(Re,A);Qe.position.set(0,.044,-.048),Qe.rotation.x=-.62,Qe.scale.set(1.02,1.08,1.04),fe.add(Qe);const Xo=o.track(new ve(.115,16,12)),no=new r(Xo,A);no.scale.set(1.18,.56,.92),no.position.set(-.014,.162,-.012),no.rotation.set(-.28,.06,-.1),fe.add(no);const Pe=new r(Xo,m);Pe.scale.set(.68,.34,.72),Pe.position.set(.064,.15,-.018),Pe.rotation.set(-.24,-.18,.22),fe.add(Pe);const Yo=o.track(new ve(.146,16,12)),ao=new r(Yo,A);ao.position.set(0,-.004,-.074),ao.scale.set(.98,1,.76),fe.add(ao);const qo=o.track(new ve(.06,12,10));for(const p of[-1,1]){const u=new r(qo,A);u.scale.set(.62,1.24,1.3),u.position.set(p*.136,.052,-.042);const k=new r(qo,m);k.scale.set(.36,.62,1),k.position.set(p*.144,.038,-.028),fe.add(u,k)}const ro=.37,Dt=.35,Ko=o.track(new X(.056,.048,ro,12));Ko.translate(0,ro*.5,0);const Et=o.track(new ve(.048,12,10)),It=o.track(new X(.046,.038,Dt,12));It.translate(0,Dt*.5,0);const Cs=o.track(new X(.042,.041,.028,12)),Gs=o.track(new R(.076,.032,.082)),_e=o.track(new R(.015,.022,.048)),Ps=o.track(new R(.018,.022,.04)),Ro=p=>{const u=new F,k=new r(Ko,O);k.castShadow=!0,u.add(k);const Q=new r(Et,O);Q.position.set(0,ro,0),u.add(Q),t.add(u);const ne=new F,Fe=new r(It,O);Fe.castShadow=!0,ne.add(Fe);const Ye=new r(Cs,le);Ye.position.set(0,Dt-.016,0),ne.add(Ye),t.add(ne);const I=new F,be=new r(Gs,d);be.position.set(0,0,.025),I.add(be);for(let Me=0;Me<4;Me++){const Ft=new r(_e,d);Ft.position.set(-.026+Me*.0175,-.008,.078),Ft.rotation.x=.36,I.add(Ft)}const L=new r(Ps,d);return L.position.set(-p*.044,-.006,.042),L.rotation.y=p*.5,I.add(L),t.add(I),{shoulderOffset:new H(p*.23,.45,.01),upperArmGroup:u,forearmGroup:ne,handGroup:I,upperLen:ro,lowerLen:Dt,poleDir:new H(p*.82,-.45,-.35).normalize()}},As=Ro(-1),Xt=Ro(1),de=new F;de.position.set(.06,.12,.02),de.rotation.set(.08,-.24,.04),Xt.handGroup.add(de);const io=Ua(o),co=za(o),Co=o.track(new D({map:io,emissive:new B("#f59e0b"),emissiveMap:io,emissiveIntensity:.48,roughness:.32,metalness:.14})),Lt=o.track(new D({color:"#1a1d24",roughness:.55,metalness:.25})),lo=o.track(new D({map:co,emissive:new B("#ffffff"),emissiveMap:co,emissiveIntensity:.22,roughness:.35,metalness:.1})),Ts=o.track(new R(.42,.3,.022)),po=new r(Ts,[Lt,Lt,Lt,Lt,Co,Lt]);po.position.set(0,.12,0),de.add(po);const Yt=new F;Yt.position.set(-.21,.275,0),de.add(Yt);const Go=o.track(new R(.42,.056,.026));Go.translate(.21,.028,0);const Ds=new r(Go,lo);Yt.add(Ds);const Es=Fa(o),Is=o.track(new Se({map:Es})),uo=new F;uo.position.set(-1.54,.94,.16),uo.rotation.set(-.36,.34,0),t.add(uo);const Ls=o.track(new R(.62,.19,.028)),Bt=new r(Ls,n),Zo=o.track(new Vo(.57,.15)),$o=new r(Zo,Is);$o.position.set(0,0,.016),uo.add(Bt,$o);const vt=new F;vt.name="dual-laser-beam-living",e.add(vt);const ho=new F;ho.position.set(-1.95,5.26,1.46),c.add(ho);const Po=o.track(new R(1.18,.46,.06)),Bs=o.track(new D({color:"#7dd3fc",emissive:new B("#0ea5e9"),emissiveIntensity:.3,transparent:!0,opacity:.22,roughness:.08,metalness:.2,depthWrite:!1})),Us=new r(Po,Bs);ho.add(Us);const fo=o.track(new X(.055,.068,.08,16)),Ao=o.track(new Se({color:"#38bdf8"})),je=o.track(new Se({color:"#f59e0b"})),gt=new r(fo,Ao);gt.rotation.x=Math.PI/2-.56,gt.position.set(-.2,.02,-.02);const Ve=new r(fo,je);Ve.rotation.x=Math.PI/2-.56,Ve.position.set(.2,.02,-.02),ho.add(gt,Ve);const Ee=44,To=o.track(new Jn(.024,0)),zs=o.track(new Se({color:"#ffffff",transparent:!0,opacity:.72,blending:dt,depthWrite:!1})),it=new Qt(To,zs,Ee);it.instanceMatrix.setUsage(An);const bt=new Float32Array(Ee*4),h=new B,re=["#38bdf8","#f59e0b","#ec4899","#e0f2fe","#34d399"];for(let p=0;p<Ee;p++){const u=p/Ee,k=Math.sin(p*12.9898)*43758.5453,Q=k-Math.floor(k),ne=Math.sin(p*78.233+1.3)*24634.6345,Fe=ne-Math.floor(ne);bt[p*4]=u,bt[p*4+1]=Q*Math.PI*2,bt[p*4+2]=.25+Fe*.75,bt[p*4+3]=.65+p%5*.16,h.set(re[p%re.length]),it.setColorAt(p,h)}it.instanceColor&&(it.instanceColor.needsUpdate=!0),vt.add(it);const Ce=32,Ue=[{hex:"#f59e0b",phaseOff:0,lateralOff:-.18},{hex:"#34d399",phaseOff:2.09,lateralOff:0},{hex:"#38bdf8",phaseOff:4.18,lateralOff:.18}],pe=[];for(const p of Ue){const u=new Float32Array(Ce*3),k=o.track(new Ho);k.setAttribute("position",new eo(u,3));const Q=o.track(new ps({color:p.hex,transparent:!0,opacity:.62,blending:dt,depthWrite:!1})),ne=new on(k,Q);vt.add(ne),pe.push({line:ne,positions:u,phaseOff:p.phaseOff,lateralOff:p.lateralOff,mat:Q})}const ue=new F;ue.name="cie-gamut-probe-drone",ue.position.set(-1.95,2.38,-.58),e.add(ue);const ze=o.track(new D({color:"#cbd5e1",emissive:new B("#1e293b"),emissiveIntensity:.24,roughness:.28,metalness:.78})),Ns=o.track(new X(.11,.13,.24,20)),ct=new r(Ns,n);ct.rotation.x=Math.PI/2,ct.castShadow=!0,ue.add(ct);const Fs=o.track(new X(.128,.128,.09,20)),Jo=new r(Fs,ze);Jo.rotation.x=Math.PI/2,ue.add(Jo);const Hs=o.track(new Ae(.115,.018,10,28)),Qo=new r(Hs,a);Qo.position.set(0,0,.12),ue.add(Qo);const es=o.track(new Se({color:"#38bdf8"})),_s=o.track(new ve(.068,14,10)),Do=new r(_s,es);Do.scale.set(1,1,.45),Do.position.set(0,0,.13),ue.add(Do);const Vs=o.track(new Ae(.22,.012,8,32)),ts=new r(Vs,a),Ut=o.track(new Ae(.175,.01,8,28)),ie=o.track(new Se({color:"#06b6d4",transparent:!0,opacity:.9})),ce=new r(Ut,ie);ue.add(ts,ce);const me=o.track(new R(.14,.032,.08)),zt=o.track(new X(.025,.03,.015,12)),Mt=o.track(new Se({color:"#38bdf8",transparent:!0,opacity:.85,blending:dt,depthWrite:!1}));for(const p of[-1,1]){const u=new r(me,n);u.position.set(p*.24,.01,-.02);const k=new r(zt,Mt);k.position.set(p*.27,-.018,-.02),ue.add(u,k)}const K=o.track(new X(.055,.42,.68,24,1,!0));K.rotateX(Math.PI/2),K.translate(0,0,.46);const J=o.track(new Se({color:"#06b6d4",transparent:!0,opacity:.24,side:bo,blending:dt,depthWrite:!1})),j=new r(K,J);ue.add(j);const we=o.track(new Se({color:"#22d3ee",transparent:!0,opacity:.88,blending:dt,depthWrite:!1})),St=o.track(new Se({color:"#fbbf24",transparent:!0,opacity:.85,blending:dt,depthWrite:!1})),Xe=o.track(new Ae(.4,.013,8,36)),Ne=new r(Xe,we);Ne.position.set(0,0,.78);const os=o.track(new Ae(.24,.011,8,28)),qt=new r(os,St);qt.position.set(0,0,.76);const Eo=o.track(new R(.014,.09,.008)),mo=new F;mo.position.set(0,0,.79);for(let p=0;p<4;p++){const u=p/4*Math.PI*2,k=new r(Eo,St);k.position.set(Math.sin(u)*.32,Math.cos(u)*.32,0),k.rotation.z=-u,mo.add(k)}ue.add(Ne,qt,mo);const Kt=new F;Kt.name="dolby-aces-master-seal",Kt.position.set(1.66,.84,.22),Kt.rotation.y=-.32,t.add(Kt);const Bn=o.track(new X(.16,.2,.055,24)),nn=new r(Bn,n);nn.position.set(0,.028,0);const Un=o.track(new Ae(.17,.013,10,32)),Os=new r(Un,a);Os.rotation.x=Math.PI/2,Os.position.set(0,.056,0);const zn=o.track(new X(.02,.028,.16,14)),an=new r(zn,a);an.position.set(0,.125,0),Kt.add(nn,Os,an);const Nt=new F;Nt.position.set(0,.3,0),Kt.add(Nt);const Nn=Na(o),rn=o.track(new Se({map:Nn,transparent:!0,opacity:.95,side:bo})),Fn=o.track(new ds(.24,32)),Hn=new r(Fn,rn);Nt.add(Hn);const _n=o.track(new Ae(.265,.014,10,40)),cn=o.track(new D({color:"#fbbf24",emissive:new B("#f59e0b"),emissiveIntensity:.9,roughness:.24,metalness:.85})),ln=new r(_n,cn);Nt.add(ln);const Vn=o.track(new Ae(.31,.008,8,8)),dn=o.track(new Se({color:"#fde68a",transparent:!0,opacity:.72,blending:dt,depthWrite:!1})),pn=new r(Vn,dn);Nt.add(pn);const On=o.track(new ds(.38,28)),un=o.track(new Se({color:"#f59e0b",transparent:!0,opacity:.28,blending:dt,depthWrite:!1,side:bo})),hn=new r(On,un);hn.position.set(0,0,-.02),Nt.add(hn);const fn=new H(0,1,0),Zt=new H,Ws=new H,js=new H,wo=new H,mn=new H,Io=new H,Lo=new H,Bo=new H,ss=new En,Uo=new tn,Xs=new H(-1.95,5.15,1.48),wn=new H(-1.95,2.34,-1.68),ns=new H,as=new H,Ys=new H,vo=new H,vn=(p,u,k,Q,ne)=>{Zt.copy(p.shoulderOffset),y.localToWorld(Zt),t.worldToLocal(Zt),Ws.set(u,k,Q),js.subVectors(Ws,Zt);const Fe=js.length(),Ye=p.upperLen+p.lowerLen-.015,I=Math.abs(p.upperLen-p.lowerLen)+.06,be=Math.max(I,Math.min(Ye,Fe));Fe>1e-4?wo.copy(js).multiplyScalar(1/Fe):wo.set(0,-1,0);const L=(p.upperLen*p.upperLen+be*be-p.lowerLen*p.lowerLen)/(2*p.upperLen*be),Me=Math.max(-1,Math.min(1,L)),Ft=Math.sqrt(Math.max(0,1-Me*Me));Io.copy(p.poleDir).addScaledVector(wo,-p.poleDir.dot(wo)),Io.lengthSq()<1e-4&&(mn.set(1,0,0),Io.crossVectors(wo,mn)),Io.normalize(),Lo.copy(Zt).addScaledVector(wo,p.upperLen*Me).addScaledVector(Io,p.upperLen*Ft),p.upperArmGroup.position.copy(Zt),Bo.subVectors(Lo,Zt).normalize(),ss.setFromUnitVectors(fn,Bo),p.upperArmGroup.quaternion.copy(ss),p.forearmGroup.position.copy(Lo),Bo.subVectors(Ws,Lo).normalize(),ss.setFromUnitVectors(fn,Bo),p.forearmGroup.quaternion.copy(ss),p.handGroup.position.copy(Lo).addScaledVector(Bo,p.lowerLen),p.handGroup.rotation.set(.18,ne,0)};let qs=!0;return{coloristRoot:l,probeDroneGroup:ue,masterSealGroup:Kt,beamEnhancementGroup:vt,setProjectorBeamVisible:p=>{qs=p,vt.visible=p},update:(p,u,k,Q,ne,Fe,Ye)=>{const I=p.colorist,be=p.projector,L=p.probe,Me=p.seal;y.position.y=.66+I.breathOffset,y.rotation.set(I.torsoPitch,I.torsoYaw,0),Je.rotation.set(I.headPitch,I.headYaw,I.headRoll);const Ft=-1.15+I.blinkFactor*1.2;Ot[0].rotation.x=Ft,Ot[1].rotation.x=Ft,so[0].position.y=.042+I.browLift,so[1].position.y=.042+I.browLift;const Wn=.92+I.smileLift*.16;Wt.scale.set(Wn,.9+I.smileLift*.15,1),y.updateWorldMatrix(!0,!1),vn(As,I.leftHandTarget[0],I.leftHandTarget[1],I.leftHandTarget[2],-.18),vn(Xt,I.rightHandTarget[0],I.rightHandTarget[1],I.rightHandTarget[2],I.slateVisibleWeight>.35?-.15:.12);const gn=I.slateVisibleWeight>.04;if(de.visible=gn,gn){const Z=.35+I.slateVisibleWeight*.65;de.scale.setScalar(Z),Yt.rotation.z=I.slateClapAngle}for(let Z=0;Z<3;Z++){const et=I.trackballSpinRate[Z];Q[Z].rotation.x+=et*u*.95,Q[Z].rotation.z-=et*u*.65;const $t=1.08+Math.min(.65,et*.22)*(.7+.3*Math.sin(k*4+Z*1.7));ne[Z].uniforms.uGlowStrength.value=$t}if(Fe.rotation.z=be.sweepYaw,Fe.rotation.x=.88+be.sweepPitch,Ye.uniforms.uIntensity.value=be.beamIntensity,Ye.uniforms.uBeamColor.value.setRGB(be.beamRgb[0],be.beamRgb[1],be.beamRgb[2]),vt.visible=qs,qs){wn.set(-1.95+be.sweepYaw*3.8,2.34+be.sweepPitch*2.2,-1.66),ns.subVectors(wn,Xs),as.set(1,0,0),Ys.crossVectors(as,ns).normalize();for(let Z=0;Z<Ee;Z++){const et=bt[Z*4],$t=bt[Z*4+1],go=bt[Z*4+2],Jt=bt[Z*4+3],zo=(et+k*.055)%1,No=(.14+zo*1.22)*go,rs=$t+k*(.35+Z%3*.14);vo.copy(Xs).addScaledVector(ns,zo).addScaledVector(as,Math.cos(rs)*No).addScaledVector(Ys,Math.sin(rs)*No*.72),Uo.position.copy(vo),Uo.rotation.set(k*.8+Z,k*1.1+Z*.5,0);const Fo=Math.sin(zo*Math.PI);Uo.scale.setScalar(Jt*(.35+.65*Fo)),Uo.updateMatrix(),it.setMatrixAt(Z,Uo.matrix)}it.instanceMatrix.needsUpdate=!0;for(let Z=0;Z<pe.length;Z++){const et=pe[Z],$t=et.positions;for(let go=0;go<Ce;go++){const Jt=go/(Ce-1),zo=Math.sin(Jt*Math.PI),No=Math.sin(Jt*11.5-k*be.waveSpeed+et.phaseOff)*be.waveAmplitude*(.28+.95*Jt)*zo,rs=et.lateralOff*(.25+1.65*Jt);vo.copy(Xs).addScaledVector(ns,Jt).addScaledVector(as,rs+No*.85).addScaledVector(Ys,No*.6);const Fo=go*3;$t[Fo]=vo.x,$t[Fo+1]=vo.y,$t[Fo+2]=vo.z}et.line.geometry.getAttribute("position").needsUpdate=!0,et.mat.opacity=.32+be.beamIntensity*1.15}}ue.position.set(L.pos[0],L.pos[1],L.pos[2]),ue.rotation.set(L.pitch,L.yaw,L.roll),ts.rotation.set(L.gimbalSpin*.7,L.gimbalSpin*.45,0),ce.rotation.set(-L.gimbalSpin*.5,0,L.gimbalSpin*.9),ie.color.setRGB(L.probeRgb[0],L.probeRgb[1],L.probeRgb[2]),es.color.setRGB(L.probeRgb[0],L.probeRgb[1],L.probeRgb[2]),Mt.color.setRGB(L.probeRgb[0],L.probeRgb[1],L.probeRgb[2]);const lt=L.scanRingStrength,bn=.88+.16*Math.sin(L.ringPulsePhase);j.visible=lt>.1,Ne.visible=lt>.1,qt.visible=lt>.1,mo.visible=lt>.1,J.opacity=lt*.24,J.color.setRGB(L.probeRgb[0],L.probeRgb[1],L.probeRgb[2]),we.opacity=lt*.9,St.opacity=lt*.88,Ne.scale.setScalar(.65+lt*.4*bn),qt.scale.setScalar(.6+lt*.42*(1.88-bn)),mo.rotation.z=k*.85,mo.scale.setScalar(.75+lt*.3),Nt.position.y=.29+Me.elevationOffset*1.2;const jn=.62+Me.activeWeight*.44;Nt.scale.setScalar(jn),ln.rotation.z=Me.haloSpin,pn.rotation.z=-Me.haloSpin*1.4,cn.emissiveIntensity=.14+Me.activeWeight*1.25*Me.glowPulse,rn.opacity=.28+Me.activeWeight*.72,dn.opacity=.08+Me.activeWeight*.8,un.opacity=.02+Me.activeWeight*.38*Me.glowPulse}}}class _a{constructor(){S(this,"resources",new Set);S(this,"trackedTextures",0)}track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof hs&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function _o(s,e,t,c){const n=(s%t+t)%t,a=(e%t+t)%t;let i=n*374761393+a*668265263+c*1442695041|0;return i=(i^i>>>13)*1274126177|0,i=i^i>>>16,(i>>>0)/4294967295}function xn(s){return s*s*s*(s*(s*6-15)+10)}function sn(s,e,t,c){const n=Math.max(1,Math.round(t)),a=s*n,i=e*n,o=Math.floor(a),l=Math.floor(i),d=xn(a-o),f=xn(i-l),v=_o(o,l,n,c),w=_o(o+1,l,n,c),M=_o(o,l+1,n,c),g=_o(o+1,l+1,n,c),b=v+(w-v)*d,G=M+(g-M)*d;return b+(G-b)*f}function Mo(s,e,t,c,n,a=.5){let i=0,o=.5,l=0,d=t;for(let f=0;f<c;f++)i+=o*sn(s,e,d,n+f*97),l+=o,d*=2,o*=a;return l>0?i/l:0}function E(s){const e=Math.round(s*255);return e<0?0:e>255?255:e}function yt(s){return s<0?0:s>1?1:s}function en(s,e,t){return s+(e-s)*t}function tt(s){return new Uint8Array(new ArrayBuffer(s*s*4))}function Va(s,e,t){const c=tt(e),n=e-1,a=(e&n)===0,i=Math.min(t,.65),o=(l,d)=>{const f=a?l&n:(l%e+e)%e,v=a?d&n:(d%e+e)%e;return s[v*e+f]};for(let l=0;l<e;l++)for(let d=0;d<e;d++){const f=o(d-1,l-1),v=o(d,l-1),w=o(d+1,l-1),M=o(d-1,l),g=o(d+1,l),b=o(d-1,l+1),G=o(d,l+1),A=o(d+1,l+1),m=(w+2*g+A-(f+2*M+b))*i,x=(b+2*G+A-(f+2*v+w))*i,P=-m,U=-x,O=1,te=1/Math.hypot(P,U,O),le=(l*e+d)*4;c[le]=E(P*te*.5+.5),c[le+1]=E(U*te*.5+.5),c[le+2]=E(O*te*.5+.5),c[le+3]=255}return c}function ls(s,e,t,c,n){const a=new Tn(s,e,e,Dn,ea);return a.colorSpace=t,a.wrapS=Mn,a.wrapT=Mn,a.repeat.set(Math.max(.35,c),Math.max(.35,n)),a.magFilter=ta,a.minFilter=oa,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function ms(s,e,t,c,n,a,i){const o=Math.max(.35,a.repeatX??1),l=Math.max(.35,a.repeatY??1),d=Math.min(.65,a.normalStrength??.55),f=Va(c,e,d),v=ls(t,e,us,o,l),w=ls(f,e,Ks,o,l),M=ls(n,e,Ks,o,l),g=i?ls(i,e,Ks,o,l):void 0,b=[v,w,M];g&&b.push(g),a.registry&&a.registry.trackMany(b);const G={id:s,size:e,map:v,normalMap:w,roughnessMap:M,metalnessMap:g,setRepeat(A,m){const x=Math.max(.35,A),P=Math.max(.35,m);for(const U of b)U.repeat.set(x,P);return G},dispose(){for(const A of b)A.dispose()}};return G}function Ht(s,e=1.4){s.computeVertexNormals();const t=s.getAttribute("position"),c=s.getAttribute("normal");if(!t||!c)return;const n=new Float32Array(t.count*2),a=1/Math.max(.25,e);for(let i=0;i<t.count;i++){const o=t.getX(i),l=t.getY(i),d=t.getZ(i),f=Math.abs(c.getX(i)),v=Math.abs(c.getY(i)),w=Math.abs(c.getZ(i));v>=f&&v>=w?(n[i*2]=o*a,n[i*2+1]=d*a):f>=w?(n[i*2]=d*a,n[i*2+1]=l*a):(n[i*2]=o*a,n[i*2+1]=l*a)}s.setAttribute("uv",new eo(n,2))}function Oa(s={}){const e=s.size??256,t=s.seed??202,c=tt(e),n=tt(e),a=new Float32Array(e*e);for(let i=0;i<e;i++){const o=i/e,l=o*4%1,d=l<.012||l>.988?1:0;for(let f=0;f<e;f++){const v=f/e,w=v*4%1,M=w<.012||w>.988?1:0,g=Math.max(M,d),b=Mo(v,o,10,4,t+11,.52),A=.145+(Mo(v,o,3,3,t+47,.5)-.5)*.045+(b-.5)*.035,m=yt(A-g*.05),x=(i*e+f)*4;c[x]=E(m),c[x+1]=E(m*1.01),c[x+2]=E(m*1.04),c[x+3]=255;const P=E(yt(.56+(1-b)*.16+g*.18));n[x]=P,n[x+1]=P,n[x+2]=P,n[x+3]=255,a[i*e+f]=yt(.55+(b-.5)*.22-g*.35)}}return ms("darkroom-concrete",e,c,a,n,{normalStrength:.48,...s})}function Rn(s={}){const e=s.size??256,t=s.seed??303,c=s.preset??"anodized-obsidian",n=s.flutedRibs??(c==="fluted-bronze"?16:0),i={"fluted-bronze":{base:[.68,.5,.28],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.5],metal:.94,roughBase:.24},"brushed-titanium":{base:[.56,.59,.63],metal:.92,roughBase:.28},"anodized-obsidian":{base:[.16,.17,.19],metal:.84,roughBase:.34}}[c],o=tt(e),l=tt(e),d=tt(e),f=new Float32Array(e*e);for(let v=0;v<e;v++){const w=v/e;for(let M=0;M<e;M++){const g=M/e,b=Mo(g*10,w*.4,8,3,t,.52),G=sn(g*36,w*1.5,4,t+41),A=n>0?.5+.5*Math.cos(g*n*Math.PI*2):.5,m=Mo(g,w,4,3,t+83,.5),x=.88+b*.16+(A-.5)*.12-(1-m)*.05,P=(v*e+M)*4;o[P]=E(i.base[0]*x),o[P+1]=E(i.base[1]*x),o[P+2]=E(i.base[2]*x),o[P+3]=255;const U=E(yt(i.roughBase+(b-.5)*.12+(G-.5)*.06+(1-A)*.06));l[P]=U,l[P+1]=U,l[P+2]=U,l[P+3]=255;const O=E(yt(i.metal-(1-m)*.06));d[P]=O,d[P+1]=O,d[P+2]=O,d[P+3]=255,f[v*e+M]=yt(.45+A*.36+(b-.5)*.14)}}return ms(`brushed-metal-${c}`,e,o,f,l,{normalStrength:n>0?.58:.46,...s},d)}function Wa(s={}){const e=s.size??256,t=s.seed??606,c=s.preset??"walnut-slat",n=s.planks??6,i={"smoked-oak":{light:[.28,.21,.16],dark:[.13,.095,.075],rough:.58},"walnut-slat":{light:[.34,.23,.15],dark:[.15,.1,.07],rough:.48}}[c],o=tt(e),l=tt(e),d=new Float32Array(e*e);for(let f=0;f<e;f++){const v=f/e;for(let w=0;w<e;w++){const M=w/e,g=Math.floor(M*n),b=M*n%1,G=b<.03||b>.97?1:0,A=_o(g,5,32,t)*3.7,m=Mo(M*1.4,v*.4,4,3,t+g*13,.5),x=(M*n*1.2+m*2.1+A)*Math.PI*2,P=.5+.5*Math.sin(x),U=sn(M*32,v*4,4,t+71),O=yt(Math.pow(P,.78)*.78+U*.22),te=(f*e+w)*4;o[te]=E(en(i.dark[0],i.light[0],O)*(1-G*.5)),o[te+1]=E(en(i.dark[1],i.light[1],O)*(1-G*.5)),o[te+2]=E(en(i.dark[2],i.light[2],O)*(1-G*.5)),o[te+3]=255;const le=E(yt(i.rough+(1-O)*.16+G*.2));l[te]=le,l[te+1]=le,l[te+2]=le,l[te+3]=255,d[f*e+w]=yt(.55+(O-.5)*.2-G*.42)}}return ms(`wood-${c}`,e,o,d,l,{normalStrength:.52,...s})}function ja(s={}){const e=s.size??256,t=s.seed??707,c=s.holesPerTile??6,n=tt(e),a=tt(e),i=tt(e),o=new Float32Array(e*e);for(let l=0;l<e;l++){const d=l/e,f=d*c%1-.5;for(let v=0;v<e;v++){const w=v/e,M=w*c%1-.5,g=Math.hypot(M,f),b=Mo(w*2,d*12,6,3,t,.5),G=g<.12,A=!G&&g<.175,m=(l*e+v)*4;if(G)n[m]=E(.03),n[m+1]=E(.035),n[m+2]=E(.04),n[m+3]=255,a[m]=a[m+1]=a[m+2]=E(.84),a[m+3]=255,i[m]=i[m+1]=i[m+2]=E(.25),i[m+3]=255,o[l*e+v]=.12;else if(A)n[m]=E(.48),n[m+1]=E(.5),n[m+2]=E(.53),n[m+3]=255,a[m]=a[m+1]=a[m+2]=E(.24),a[m+3]=255,i[m]=i[m+1]=i[m+2]=E(.92),i[m+3]=255,o[l*e+v]=.35+(g-.12)/.055*.45;else{const x=.12+b*.035;n[m]=E(x),n[m+1]=E(x*1.02),n[m+2]=E(x*1.06),n[m+3]=255;const P=E(.36+b*.1);a[m]=a[m+1]=a[m+2]=P,a[m+3]=255;const U=E(.82);i[m]=i[m+1]=i[m+2]=U,i[m+3]=255,o[l*e+v]=.82+(b-.5)*.04}}}return ms("optical-breadboard",e,n,o,a,{normalStrength:.54,...s},i)}const _t={DUAL_HERO:{pos:[.35,2.42,6.52],target:[.22,1.88,-1.05]},WALL_WIPE:{pos:[-1.85,2.34,2.45],target:[-1.95,2.28,-1.65]},GAMUT_MACRO:{pos:[4.65,2.75,2.35],target:[2.72,2.15,-.58]},LUT_WARP:{pos:[1.35,3.62,1.85],target:[2.72,2.15,-.58]}};function In(s,e,t,c=40,n=16){const a=new Vo(s,e,c,n),i=a.getAttribute("position");for(let o=0;o<i.count;o++){const d=i.getX(o)/t,f=Math.sin(d)*t,v=t-Math.cos(d)*t;i.setXYZ(o,f,i.getY(o),v)}return a.computeVertexNormals(),a}function Xa(s,e,t,c=.12){const n=In(s+c*2,e+c*2,t+.08,36,12);return n.translate(0,0,-.055),n}function Ya(s,e,t,c){s.background=new B("#141518"),s.fog=new Zs("#141518",.032);const n=new Ba(e),a=256,i=Oa({size:a,repeatX:5,repeatY:4,registry:t}),o=Wa({size:a,preset:"walnut-slat",repeatX:1,repeatY:2,registry:t}),l=Rn({size:a,preset:"anodized-obsidian",repeatX:2,repeatY:2,registry:t}),d=Rn({size:a,preset:"fluted-bronze",repeatX:3,repeatY:1,registry:t}),f=ja({size:a,repeatX:3,repeatY:3,registry:t}),v=t.track(new D({map:i.map,normalMap:i.normalMap,normalScale:new N(.22,.22),roughnessMap:i.roughnessMap,roughness:.78,metalness:.14})),w=t.track(new D({map:o.map,normalMap:o.normalMap,normalScale:new N(.24,.24),roughnessMap:o.roughnessMap,roughness:.62,metalness:.06})),M=t.track(new D({map:l.map,normalMap:l.normalMap,normalScale:new N(.22,.22),roughnessMap:l.roughnessMap,metalnessMap:l.metalnessMap,roughness:.38,metalness:.85})),g=t.track(new D({map:d.map,normalMap:d.normalMap,normalScale:new N(.24,.24),roughnessMap:d.roughnessMap,metalnessMap:d.metalnessMap,roughness:.3,metalness:.92})),b=t.track(new D({map:f.map,normalMap:f.normalMap,normalScale:new N(.24,.24),roughnessMap:f.roughnessMap,metalnessMap:f.metalnessMap,roughness:.42,metalness:.82})),G=t.track(new D({color:"#16171a",roughness:.94,metalness:.04})),A=t.track(new D({color:"#e6f0ff",emissive:new B("#c8dfff"),emissiveIntensity:1.4,roughness:.2,metalness:.1})),m=new sa("#b6c6dc","#1a191b",.72);s.add(m);const x=new na("#edf4ff",2.35);x.position.set(5.5,9.2,6.4),x.castShadow=!0;const P=c?512:1024;x.shadow.mapSize.set(P,P),x.shadow.camera.near=1,x.shadow.camera.far=26,x.shadow.camera.left=-8.5,x.shadow.camera.right=8.5,x.shadow.camera.top=7.5,x.shadow.camera.bottom=-3.5,x.shadow.bias=-5e-4,s.add(x),n.applyToScene(s,"d65-mastering",x,m,e);const U=new F;s.add(U);const O=t.track(new Vo(24,18,1,1)),te=new r(O,v);te.rotation.x=-Math.PI/2,te.receiveShadow=!0,U.add(te);const le=t.track(new R(10.8,.015,.06)),Te=new r(le,g);Te.position.set(.3,.008,.65);const ot=new r(le,g);ot.position.set(.3,.008,-2.55),U.add(Te,ot);const Ie=t.track(new R(16.5,6.4,.25)),Le=new r(Ie,G);Le.position.set(.4,3.2,-3.25),Le.receiveShadow=!0,U.add(Le);const ae=t.track(new R(.24,6.4,10.5)),pt=new r(ae,G);pt.position.set(-7.6,3.2,1.4);const ut=new r(ae,G);ut.position.set(8.3,3.2,1.4),U.add(pt,ut);const qe=52,Ke=t.track(new R(.11,5.8,.14));Ht(Ke,1.6);const Ge=new Qt(Ke,w,qe);Ge.castShadow=!1,Ge.receiveShadow=!0;const oe=new tn;for(let h=0;h<qe;h++){const Ce=-7.2+h/(qe-1)*15.1;oe.position.set(Ce,3.05,-3.08),oe.rotation.set(0,0,0),oe.scale.set(1,1,1),oe.updateMatrix(),Ge.setMatrixAt(h,oe.matrix)}Ge.instanceMatrix.needsUpdate=!0,U.add(Ge);const kt=t.track(new R(16.6,.24,11)),st=new r(kt,G);st.position.set(.4,6.15,.8),U.add(st);const ht=t.track(new R(11.4,.16,.22)),ft=new r(ht,M);ft.position.set(.3,5.82,-.6);const nt=new r(ht,M);nt.position.set(.3,5.82,2),U.add(ft,nt);const xt=t.track(new R(3.8,.045,.14)),oo=new r(xt,A);oo.position.set(-2.1,5.72,-.6);const at=new r(xt,A);at.position.set(2.7,5.72,-.6),U.add(oo,at);const Ze=new F;Ze.position.set(-1.95,5.38,2),U.add(Ze);const _=t.track(new X(.08,.11,.48,16)),T=new r(_,M);T.position.set(0,.24,0),Ze.add(T);const z=t.track(new R(.76,.34,.92));Ht(z,.9);const y=new r(z,M);y.position.set(0,-.05,0),Ze.add(y);const V=[new N(0,0),new N(.14,0),new N(.145,.12),new N(.165,.16),new N(.165,.29),new N(.135,.33),new N(.115,.33),new N(.115,.26)],ge=t.track(new $s(V,28)),Oe=new r(ge,g);Oe.rotation.x=-Math.PI/2-.56,Oe.position.set(0,-.1,-.42),Ze.add(Oe);const Rt=t.track(new X(.12,1.55,4.45,28,1,!0)),ye=t.track(Aa()),$e=new r(Rt,ye);$e.position.set(-1.95,3.76,.22),$e.rotation.x=.88,s.add($e);const De=new F;De.position.set(-1.95,2.34,-1.78),De.rotation.y=.14,s.add(De);const Ct=t.track(new Vo(7.2,4.4)),He=t.track(Ea()),mt=new r(Ct,He);mt.position.set(0,0,-.32),De.add(mt);const Gt=5.15,W=2.95,wt=11.5,Pt=t.track(Xa(Gt,W,wt,.13)),rt=new r(Pt,M);rt.castShadow=!0,rt.receiveShadow=!0,De.add(rt);const C=t.track(new R(Gt+.18,.045,.08)),se=new r(C,g);se.position.set(0,W*.5+.13,.02);const Y=new r(C,g);Y.position.set(0,-W*.5-.13,.02),De.add(se,Y);const ke=t.track(new R(.22,.82,.34));Ht(ke,.8);const Be=new r(ke,M);Be.position.set(-1.65,-W*.5-.52,-.05),Be.castShadow=!0;const q=new r(ke,M);q.position.set(1.65,-W*.5-.52,-.05),q.castShadow=!0;const Vt=t.track(new R(4.4,.14,.72));Ht(Vt,1);const Je=new r(Vt,M);Je.position.set(0,-2.27,-.04),Je.receiveShadow=!0,De.add(Be,q,Je);const So=t.track(In(Gt,W,wt,40,16)),he=t.track(ka()),fe=new r(So,he);fe.position.set(0,0,.02),fe.name="cinema-wall-4k",De.add(fe);const ws=2.72,vs=-.58,We=new F;We.position.set(ws,0,vs),s.add(We);const gs=[new N(0,0),new N(1.62,0),new N(1.58,.11),new N(1.42,.16),new N(1.36,.56),new N(1.48,.64),new N(1.48,.76),new N(0,.76)],Oo=t.track(new $s(gs,48));Ht(Oo,1.2);const yo=new r(Oo,M);yo.castShadow=!0,yo.receiveShadow=!0,We.add(yo);const bs=t.track(new X(1.42,1.44,.04,48)),ko=new r(bs,b);ko.position.set(0,.78,0),ko.receiveShadow=!0,We.add(ko);const Ms=t.track(new Ae(1.46,.036,14,64)),Ot=new r(Ms,g);Ot.rotation.x=Math.PI/2,Ot.position.set(0,.75,0),We.add(Ot);const Ss=t.track(new X(.11,.16,.14,24)),so=new r(Ss,g);so.position.set(0,.85,0);const Wt=t.track(new X(.018,.024,.34,16)),Wo=new r(Wt,M);Wo.position.set(0,1.02,0),We.add(so,Wo);const jo=t.track(new ds(1.88,36)),ys=t.track(new Se({color:"#07080a",transparent:!0,opacity:.45,depthWrite:!1})),jt=new r(jo,ys);jt.rotation.x=-Math.PI/2,jt.position.set(0,.005,0),We.add(jt);const xe=new F;xe.position.set(0,2.18,0),xe.scale.setScalar(.84),We.add(xe);const ks=t.track(new Ho().setFromPoints([new H(0,-1.48,0),new H(0,1.48,0)])),xs=t.track(new ps({color:"#d1d5db",transparent:!0,opacity:.55}));xe.add(new on(ks,xs));const Rs={sRGB:{hex:"#e5e7eb",opacity:.16,rim:2.2},DisplayP3:{hex:"#ec4899",opacity:.2,rim:2.4},Rec2020:{hex:"#06b6d4",opacity:.22,rim:2.6},ACEScg:{hex:"#f59e0b",opacity:.26,rim:2.8}},At={},xo={};for(const h of["sRGB","DisplayP3","Rec2020","ACEScg"]){const{positions:re,colors:Ce}=va(h,10),Ue=t.track(new Ho);Ue.setAttribute("position",new eo(re,3)),Ue.setAttribute("color",new eo(Ce,3)),Ue.computeVertexNormals();const pe=Rs[h],ue=t.track(Ca(pe.hex,pe.opacity,pe.rim)),ze=new r(Ue,ue);ze.renderOrder=h==="ACEScg"?4:h==="Rec2020"?3:h==="DisplayP3"?2:1,At[h]=ze,xo[h]=ue,xe.add(ze)}const Tt=new F;xe.add(Tt);const Re=9,Qe=Re*Re*Re,Xo=t.track(new aa(.038,0)),no=t.track(new D({color:"#ffffff",roughness:.28,metalness:.15})),Pe=new Qt(Xo,no,Qe);Pe.instanceMatrix.setUsage(An);const Yo=new B("#888888");for(let h=0;h<Qe;h++)Pe.setColorAt(h,Yo);Pe.instanceColor&&(Pe.instanceColor.needsUpdate=!0),Tt.add(Pe);const ao=3*(Re-1)*Re*Re*2,qo=new Float32Array(ao*3),ro=new Float32Array(ao*3),Dt=t.track(new Ho);Dt.setAttribute("position",new eo(qo,3)),Dt.setAttribute("color",new eo(ro,3));const Ko=t.track(new ps({vertexColors:!0,transparent:!0,opacity:.26})),Et=new Sn(Dt,Ko);Tt.add(Et);const It=new F;xe.add(It);const Cs=t.track(new ve(.056,14,10)),Gs=t.track(new D({color:"#ffffff",roughness:.22,metalness:.1})),_e=new Qt(Cs,Gs,24);_e.name="macbeth-beacons";for(let h=0;h<24;h++)_e.setColorAt(h,Yo);_e.instanceColor&&(_e.instanceColor.needsUpdate=!0),It.add(_e);const Ps=new Float32Array(144),Ro=t.track(new Ho);Ro.setAttribute("position",new eo(Ps,3));const As=t.track(new ps({color:"#f59e0b",transparent:!0,opacity:.85})),Xt=new Sn(Ro,As);It.add(Xt);const de=new F;de.position.set(.06,0,2.36),s.add(de);const io=t.track(new R(.32,.72,.84));Ht(io,.8);const co=new r(io,M);co.position.set(-1.55,.36,0),co.castShadow=!0;const Co=new r(io,M);Co.position.set(1.55,.36,0),Co.castShadow=!0,de.add(co,Co);const Lt=t.track(new R(3.85,.1,.96));Ht(Lt,1.2);const lo=new r(Lt,M);lo.position.set(0,.76,0),lo.castShadow=!0,lo.receiveShadow=!0,de.add(lo);const Ts=t.track(new R(3.52,.04,.76)),po=new r(Ts,b);po.position.set(0,.83,-.02),po.rotation.x=.08,de.add(po);const Yt=t.track(new R(3.75,.075,.14));Ht(Yt,1.1);const Go=new r(Yt,w);Go.position.set(0,.835,.41),de.add(Go);const Ds=[new N(.18,0),new N(.24,0),new N(.25,.045),new N(.21,.06),new N(.17,.042)],Es=t.track(new $s(Ds,32)),Is=t.track(new ve(.155,24,18)),uo=t.track(new Ae(.215,.014,10,36)),Ls=t.track(new D({color:"#c7cbd1",roughness:.18,metalness:.72})),Bt=[t.track(Qs("#38bdf8")),t.track(Qs("#f59e0b")),t.track(Qs("#f97316"))],Zo=[],$o=[-.86,0,.86],vt=["trackball-lift","trackball-gamma","trackball-gain"];for(let h=0;h<3;h++){const re=$o[h],Ce=new r(Es,g);Ce.position.set(re,.84,.04),Ce.rotation.x=.08,de.add(Ce);const Ue=new r(uo,Bt[h]);Ue.position.set(re,.895,.04),Ue.rotation.x=Math.PI/2+.08,de.add(Ue);const pe=new r(Is,Ls);pe.position.set(re,.915,.04),pe.name=vt[h],pe.castShadow=!0,de.add(pe),Zo.push(pe)}const ho=t.track(new X(.042,.048,.075,18)),Po=new Qt(ho,g,12);for(let h=0;h<12;h++){const re=-1.48+h*.27;oe.position.set(re,.885,-.29),oe.rotation.set(.08,0,0),oe.scale.set(1,1,1),oe.updateMatrix(),Po.setMatrixAt(h,oe.matrix)}Po.instanceMatrix.needsUpdate=!0,de.add(Po);const Bs=t.track(new R(.062,.025,.048)),Us=t.track(new D({color:"#22252b",emissive:new B("#f59e0b"),emissiveIntensity:.22,roughness:.45,metalness:.3})),fo=new Qt(Bs,Us,24);for(let h=0;h<2;h++)for(let re=0;re<12;re++){const Ce=h*12+re;oe.position.set(-1.42+re*.258,.865-h*.005,-.17+h*.075),oe.rotation.set(.08,0,0),oe.scale.set(1,1,1),oe.updateMatrix(),fo.setMatrixAt(Ce,oe.matrix)}fo.instanceMatrix.needsUpdate=!0,de.add(fo);const Ao=Ha({scene:s,consoleGroup:de,roomGroup:U,obsidianMetalMat:M,bronzeMetalMat:g,woodSlatMat:w,registry:t}),je=new tn,gt=new B,Ve=new Float32Array(Qe*3),Ee=new Float32Array(Qe*3),To=h=>[h[1]*3.85,(h[0]-.5)*2.55,h[2]*3.85],zs=(h,re,Ce,Ue,pe,ue,ze,Ns)=>{n.applyToScene(s,ue,x,m,Ns);const ct=s.background instanceof B?s.background:null;ue==="d65-mastering"?(ct==null||ct.set("#141518"),s.fog instanceof Zs&&s.fog.color.set("#141518"),He.uniforms.uBiasColor.value.set("#bcd2ea"),He.uniforms.uIntensity.value=.56,ye.uniforms.uBeamColor.value.set("#b8d9ff"),ye.uniforms.uIntensity.value=.14):(ct==null||ct.set("#1e1510"),s.fog instanceof Zs&&s.fog.color.set("#1e1510"),He.uniforms.uBiasColor.value.set("#ff9f43"),He.uniforms.uIntensity.value=.92,ye.uniforms.uBeamColor.value.set("#ffc67a"),ye.uniforms.uIntensity.value=.22),he.uniforms.uWipeX.value=re,he.uniforms.uCdlSlope.value.set(...h.cdlSlope),he.uniforms.uCdlOffset.value.set(...h.cdlOffset),he.uniforms.uCdlPower.value.set(...h.cdlPower),he.uniforms.uCdlSat.value=h.cdlSaturation,he.uniforms.uHalation.value=Ce,he.uniforms.uFilmGrain.value=Ue,he.uniforms.uTargetMode.value=h.grade.targetDisplay==="SDR_100"?0:h.grade.targetDisplay==="HDR_PQ_1000"?1:2,he.uniforms.uSelectedPatch.value=pe;const[Fs,Jo,Hs]=h.grade.lift,[Qo,es,_s]=h.grade.gamma,[Do,Vs,ts]=h.grade.gain;Bt[0].uniforms.uRingColor.value.setRGB(Math.min(1,Math.max(.15,.32+Fs*2.4)),Math.min(1,Math.max(.15,.68+Jo*2.4)),Math.min(1,Math.max(.2,.92+Hs*2.4))),Bt[1].uniforms.uRingColor.value.setRGB(Math.min(1,Math.max(.2,.92+(Qo-1)*1.4)),Math.min(1,Math.max(.2,.62+(es-1)*1.4)),Math.min(1,Math.max(.12,.14+(_s-1)*1.4))),Bt[2].uniforms.uRingColor.value.setRGB(Math.min(1,Math.max(.2,.94+(Do-1)*1.2)),Math.min(1,Math.max(.2,.56+(Vs-1)*1.2)),Math.min(1,Math.max(.12,.22+(ts-1)*1.2))),At.sRGB.visible=ze.sRGB,At.DisplayP3.visible=ze.DisplayP3,At.Rec2020.visible=ze.Rec2020,At.ACEScg.visible=ze.ACEScg;for(const ie of["sRGB","DisplayP3","Rec2020","ACEScg"])xo[ie].uniforms.uHighlight.value=ie===h.grade.workingSpace?1:0;if(Tt.visible=ze.lattice,It.visible=ze.patches,$e.visible=ze.projectorBeam,Ao.setProjectorBeamVisible(ze.projectorBeam),h.lattice.length===Qe){for(let K=0;K<Qe;K++){const J=h.lattice[K],[j,we,St]=To(J.oklabPos),Xe=K*3;Ve[Xe]=j,Ve[Xe+1]=we,Ve[Xe+2]=St;const Ne=Math.min(1,J.previewSrgb[0]*1.08+.05),os=Math.min(1,J.previewSrgb[1]*1.08+.05),qt=Math.min(1,J.previewSrgb[2]*1.08+.05);Ee[Xe]=Ne,Ee[Xe+1]=os,Ee[Xe+2]=qt,je.position.set(j,we,St),je.rotation.set(0,0,0);const Eo=J.outOfGamut?1.22:.92;je.scale.set(Eo,Eo,Eo),je.updateMatrix(),Pe.setMatrixAt(K,je.matrix),gt.setRGB(Ne,os,qt),Pe.setColorAt(K,gt)}Pe.instanceMatrix.needsUpdate=!0,Pe.instanceColor&&(Pe.instanceColor.needsUpdate=!0);const ie=Et.geometry.getAttribute("position").array,ce=Et.geometry.getAttribute("color").array;let me=0;const zt=(K,J)=>{const j=K*3,we=J*3;ie[me]=Ve[j],ie[me+1]=Ve[j+1],ie[me+2]=Ve[j+2],ce[me]=Ee[j],ce[me+1]=Ee[j+1],ce[me+2]=Ee[j+2],me+=3,ie[me]=Ve[we],ie[me+1]=Ve[we+1],ie[me+2]=Ve[we+2],ce[me]=Ee[we],ce[me+1]=Ee[we+1],ce[me+2]=Ee[we+2],me+=3},Mt=(K,J,j)=>j*Re*Re+J*Re+K;for(let K=0;K<Re;K++)for(let J=0;J<Re;J++)for(let j=0;j<Re;j++){const we=Mt(j,J,K);j+1<Re&&zt(we,Mt(j+1,J,K)),J+1<Re&&zt(we,Mt(j,J+1,K)),K+1<Re&&zt(we,Mt(j,J,K+1))}Et.geometry.getAttribute("position").needsUpdate=!0,Et.geometry.getAttribute("color").needsUpdate=!0}const Ut=Xt.geometry.getAttribute("position").array;for(let ie=0;ie<h.patches.length;ie++){const ce=h.patches[ie],me=ce.referenceOklch[2]*Math.PI/180,zt=ce.gradedOklch[2]*Math.PI/180,[Mt,K,J]=To([ce.referenceOklch[0],ce.referenceOklch[1]*Math.cos(me),ce.referenceOklch[1]*Math.sin(me)]),[j,we,St]=To([ce.gradedOklch[0],ce.gradedOklch[1]*Math.cos(zt),ce.gradedOklch[1]*Math.sin(zt)]);je.position.set(j,we,St),je.rotation.set(0,0,0);const Xe=ie===pe?1.85:1;je.scale.set(Xe,Xe,Xe),je.updateMatrix(),_e.setMatrixAt(ie,je.matrix),ie===pe?gt.set("#f59e0b"):gt.setRGB(ce.gradedSrgb[0],ce.gradedSrgb[1],ce.gradedSrgb[2]),_e.setColorAt(ie,gt);const Ne=ie*6;Ut[Ne]=Mt,Ut[Ne+1]=K,Ut[Ne+2]=J,Ut[Ne+3]=j,Ut[Ne+4]=we,Ut[Ne+5]=St}_e.instanceMatrix.needsUpdate=!0,_e.instanceColor&&(_e.instanceColor.needsUpdate=!0),Xt.geometry.getAttribute("position").needsUpdate=!0},it=Zo;return{pmrem:n,keyLight:x,hemiLight:m,wallMesh:fe,wallMaterial:he,biasHaloMaterial:He,projectorBeamMesh:$e,projectorBeamMaterial:ye,trackballRingMats:Bt,trackballMeshes:it,gamutTurntable:xe,hullMeshes:At,hullMaterials:xo,latticeInstanced:Pe,latticeLines:Et,latticeGroup:Tt,patchInstanced:_e,patchShiftLines:Xt,patchGroup:It,livingActors:Ao,syncGradeState:zs,updateAnimatedUniforms:(h,re,Ce,Ue,pe)=>{he.uniforms.uTime.value=h,ye.uniforms.uTime.value=h,Ce&&(xe.rotation.y+=.14*re*Ue),pe&&Ao.update(pe,re,h,it,Bt,$e,ye)},dispose(){n.dispose()}}}const qa=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast|intel|uhd|iris|radeon(?:\(tm\))?\s+(?:graphics|vega)|vega\s+\d|mali|adreno|powervr|^unknown$/i;function Ka(s,e){return!(s!=="high-gpu"||!e||qa.test(e))}async function Za(s,e,t,c,n,a){const[{EffectComposer:i},{RenderPass:o},{UnrealBloomPass:l},{OutputPass:d}]=await Promise.all([is(()=>import("./three-postprocessing-BjqGppT4.js").then(b=>b.E),__vite__mapDeps([0]),import.meta.url),is(()=>import("./three-postprocessing-BjqGppT4.js").then(b=>b.R),__vite__mapDeps([0]),import.meta.url),is(()=>import("./three-postprocessing-BjqGppT4.js").then(b=>b.U),__vite__mapDeps([0]),import.meta.url),is(()=>import("./three-postprocessing-BjqGppT4.js").then(b=>b.O),__vite__mapDeps([0]),import.meta.url)]),f=new i(s);f.setPixelRatio(Math.min(a,1.5)),f.setSize(c,n);const v=new o(e,t),w=new l(new N(Math.max(1,c),Math.max(1,n)),.22,.34,.92),M=new d;f.addPass(v),f.addPass(w),f.addPass(M);let g=!1;return{render(){g||f.render()},setSize(b,G,A){g||(f.setPixelRatio(Math.min(A,1.5)),f.setSize(Math.max(1,b),Math.max(1,G)),w.resolution.set(Math.max(1,b),Math.max(1,G)))},dispose(){g||(g=!0,w.dispose(),M.dispose(),f.dispose())}}}const Cn=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function $a(s){let e="unknown",t="unknown";if(s)try{const n=s.getExtension("WEBGL_debug_renderer_info");if(n){const a=s.getParameter(n.UNMASKED_RENDERER_WEBGL),i=s.getParameter(n.UNMASKED_VENDOR_WEBGL);typeof a=="string"&&(e=a),typeof i=="string"&&(t=i)}else{const a=s.getParameter(s.RENDERER),i=s.getParameter(s.VENDOR);typeof a=="string"&&(e=a),typeof i=="string"&&(t=i)}}catch{}return!s||Cn.test(e)||Cn.test(t)?{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:1,shadowMapSize:512,minFrameIntervalMs:145,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:2,shadowMapSize:1024,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function Ja(){return{vec3A:new H,vec3B:new H,vec3C:new H,vec2A:new N,mat4A:new ua,quatA:new En,colorA:new B,raycaster:new pa}}function Qa(s,e=.05){return!Number.isFinite(s)||s<=0?0:s>e?e:s}function er(s,e){return 1-Math.exp(-Math.max(0,s)*Math.max(0,e))}function Gn(s,e,t,c){const n=er(t,c);return s.x+=(e.x-s.x)*n,s.y+=(e.y-s.y)*n,s.z+=(e.z-s.z)*n,s}const Ln=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap"];function tr(s){const e=s.getIndex();if(e)return Math.floor(e.count/3);const t=s.getAttribute("position");return t?Math.floor(t.count/3):0}function or(s,e,t){const c=new Set,n=new Set;let a=0,i=!1;s.environment instanceof hs&&n.add(s.environment.uuid),s.traverse(d=>{var f,v;if(d.visible&&(d instanceof ha&&d.castShadow&&(i=!0),d instanceof r)){(d.castShadow||d.receiveShadow)&&(i=!0);const w=tr(d.geometry);a+=d instanceof Qt?w*d.count:w;const M=Array.isArray(d.material)?d.material:[d.material];for(const g of M){if(!g)continue;if(g instanceof to||(f=g.userData)!=null&&f.tvtCustomShader){const G=typeof((v=g.userData)==null?void 0:v.tvtCustomShader)=="string"?g.userData.tvtCustomShader:g.uuid;c.add(G)}const b=g;for(const G of Ln){const A=b[G];A instanceof hs&&n.add(A.uuid)}}}});const o=e.info.render.triangles,l=e.info.render.calls;return{mode:t.mode??"threejs",sceneHasEnvironment:s.environment!==null&&s.environment!==void 0,totalTriangles:o>0?o:a,drawCalls:l,activeCustomShaders:c.size,pbrTextureCount:n.size,hasShadows:e.shadowMap.enabled&&i,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:Math.min(60,Math.round(t.fpsRolling)),disposed:t.disposed}}function sr(s){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=s)}class nr{constructor(e){S(this,"container");S(this,"scene");S(this,"camera");S(this,"renderer");S(this,"tierProfile");S(this,"registry",new _a);S(this,"scratch",Ja());S(this,"swiftshaderMinFrameIntervalMs");S(this,"swiftshaderMaxDpr");S(this,"onResizeCallback");S(this,"onHudFrameStats");S(this,"gl2",null);S(this,"activeTier");S(this,"hasRaycast");S(this,"rafId",null);S(this,"timerId",null);S(this,"pendingSync",null);S(this,"pendingSyncSinceMs",0);S(this,"frameCallback",null);S(this,"lastTimestampMs",0);S(this,"elapsedSec",0);S(this,"frameCounter",0);S(this,"cpuFrameMsEma",4.5);S(this,"fpsClamped",60);S(this,"isDocumentHidden",!1);S(this,"isInViewport",!0);S(this,"isDisposed",!1);S(this,"resizeObserver",null);S(this,"intersectionObserver",null);S(this,"hwDprScale",1);S(this,"isModalPaused",!1);S(this,"resizeRafId",null);S(this,"scrollingUntilMs",0);S(this,"hwSlowStreak",0);S(this,"postProcessor",null);S(this,"postBloomLoadRequested",!1);S(this,"handleModalPause",e=>{var c;const t=!!((c=e.detail)!=null&&c.paused);t!==this.isModalPaused&&(this.isModalPaused=t,!t&&!this.isDisposed&&this.handleVisibilityChange())});S(this,"handleScrollBurst",()=>{this.scrollingUntilMs=performance.now()+220});S(this,"handleVisibilityChange",()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback?(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)):this.isDocumentHidden&&this.clearPendingSchedules())});S(this,"tick",e=>{var f,v;if(this.rafId=null,this.isDisposed||this.isModalPaused)return;const t=this.lastTimestampMs>0?e-this.lastTimestampMs:0;if(this.activeTier==="high-gpu"&&e>=this.scrollingUntilMs&&this.frameCounter>=6&&t>24&&t<400?(this.hwSlowStreak+=1,this.hwSlowStreak>=6&&(this.hwSlowStreak=0,this.stepDownHardwareQuality())):this.hwSlowStreak>0&&(this.hwSlowStreak-=1),this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e;const w=Math.min(120,Math.max(24,Math.ceil(this.scrollingUntilMs-e)));this.scheduleNextFrame(w);return}if(this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.activeTier==="balanced-swiftshader"&&!this.checkWebgl2FenceReady(e)){this.scheduleNextFrame(35);return}const c=Math.max(0,e-this.lastTimestampMs);this.lastTimestampMs=e;const n=Qa(c*.001,.05),a=Math.min(.25,c*.001);this.elapsedSec+=n,(f=this.frameCallback)==null||f.call(this,n,this.elapsedSec,this.scratch,a);const i=performance.now();this.postProcessor?this.postProcessor.render():this.renderer.render(this.scene,this.camera);const o=Math.max(.4,performance.now()-i);this.insertWebgl2Fence(e),this.frameCounter+=1,this.frameCounter===3?this.cpuFrameMsEma=Math.min(o,18):this.frameCounter>3&&(this.cpuFrameMsEma=this.cpuFrameMsEma*.85+o*.15);const l=1e3/Math.max(this.cpuFrameMsEma,16.667);this.fpsClamped=Math.min(60,Math.max(1,Math.round(l))),(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%8===0)&&(this.publishTelemetrySnapshot(),(v=this.onHudFrameStats)==null||v.call(this,this.fpsClamped,this.cpuFrameMsEma,this.activeTier));const d=this.activeTier==="balanced-swiftshader"?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(d)});this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??145,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,this.onHudFrameStats=e.onHudFrameStats,this.renderer=new ra({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const t=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext&&(this.gl2=t),this.tierProfile=$a(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=us,this.renderer.toneMapping=ia,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?ca:la,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const c=this.renderer.domElement;c.style.display="block",c.style.width="100%",c.style.height="100%",this.container.replaceChildren(c),this.resize(),this.attachLifecycleObservers(),this.maybeInitDiscretePostBloom()}maybeInitDiscretePostBloom(){if(this.postBloomLoadRequested||this.isDisposed||!Ka(this.activeTier,this.tierProfile.rendererString))return;this.postBloomLoadRequested=!0;const e=this.container.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width||this.container.clientWidth||1040)),c=Math.max(1,Math.floor(e.height||this.container.clientHeight||600)),n=Math.min(typeof window<"u"&&window.devicePixelRatio||1,1.5);Za(this.renderer,this.scene,this.camera,t,c,n).then(a=>{if(this.isDisposed){a.dispose();return}this.postProcessor=a}).catch(()=>{})}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){var o,l;if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width||this.container.clientWidth||1040)),c=Math.max(1,Math.floor(e.height||this.container.clientHeight||600)),n=typeof window<"u"&&window.devicePixelRatio||1,a=this.activeTier==="high-gpu"?Math.min(n,this.tierProfile.maxDpr):Math.min(n,this.swiftshaderMaxDpr),i=this.activeTier==="high-gpu"?Math.max(.85,Math.min(a,this.isIntegratedHardwareGpu()?1.25:1.5)*this.hwDprScale):a;this.renderer.setPixelRatio(i),this.renderer.setSize(t,c,!1),(o=this.postProcessor)==null||o.setSize(t,c,i),this.invalidateShadows(),this.camera.aspect=t/c,this.camera.updateProjectionMatrix(),(l=this.onResizeCallback)==null||l.call(this,t,c,a)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}requestImmediateRender(){this.isDisposed||!this.frameCallback||(this.clearPendingSchedules(),this.scheduleNextFrame(0))}publishTelemetrySnapshot(){const e=or(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsClamped,disposed:this.isDisposed,mode:"threejs"});return sr(e),e}isIntegratedHardwareGpu(){return/intel|uhd|iris|radeon(?:\(tm\))?\s+(?:graphics|vega)|vega\s+\d|mali|adreno|powervr/i.test(this.tierProfile.rendererString||"")}stepDownHardwareQuality(){if(this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.postProcessor){this.postProcessor.dispose(),this.postProcessor=null;return}const e=this.hwDprScale>.86?.85:this.hwDprScale>.73?.72:this.hwDprScale;e<this.hwDprScale&&(this.hwDprScale=e,this.resize())}attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.addEventListener("tvt:pause-bg-webgl",this.handleModalPause),window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0}))),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback?(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)):this.isInViewport||this.clearPendingSchedules())},{threshold:.05}),this.intersectionObserver.observe(this.container))}clearPendingSchedules(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null)}scheduleNextFrame(e){this.isDisposed||this.rafId!==null||this.timerId!==null||(e>0?this.timerId=window.setTimeout(()=>{this.timerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}checkWebgl2FenceReady(e){return!this.gl2||!this.pendingSync?!0:this.gl2.getSyncParameter(this.pendingSync,this.gl2.SYNC_STATUS)===this.gl2.SIGNALED||e-this.pendingSyncSinceMs>600?(this.gl2.deleteSync(this.pendingSync),this.pendingSync=null,!0):!1}insertWebgl2Fence(e){if(!this.gl2||this.activeTier!=="balanced-swiftshader")return;this.pendingSync&&(this.gl2.deleteSync(this.pendingSync),this.pendingSync=null);const t=this.gl2.fenceSync(this.gl2.SYNC_GPU_COMMANDS_COMPLETE,0);t&&(this.gl2.flush(),this.pendingSync=t,this.pendingSyncSinceMs=e)}dispose(){var e,t;this.isDisposed||(this.isDisposed=!0,this.clearPendingSchedules(),this.gl2&&this.pendingSync&&(this.gl2.deleteSync(this.pendingSync),this.pendingSync=null),typeof document<"u"&&(document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.removeEventListener("tvt:pause-bg-webgl",this.handleModalPause),window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null)),(e=this.resizeObserver)==null||e.disconnect(),this.resizeObserver=null,(t=this.intersectionObserver)==null||t.disconnect(),this.intersectionObserver=null,this.postProcessor&&(this.postProcessor.dispose(),this.postProcessor=null),this.registry.disposeAll(),this.scene.traverse(c=>{var n;if(c instanceof r||c instanceof on||c instanceof da){(n=c.geometry)==null||n.dispose();const a=Array.isArray(c.material)?c.material:[c.material];for(const i of a){if(!i)continue;const o=i;for(const l of Ln){const d=o[l];d instanceof hs&&d.dispose()}i.dispose()}}}),this.renderer.dispose(),this.container.replaceChildren(),this.publishTelemetrySnapshot())}}const ar=qn.forwardRef(({pipeline:s,cameraPreset:e,cameraResetSignal:t,lightingMode:c,wipeX:n,halation:a,filmGrain:i,selectedPatchIdx:o,isPlaying:l,activityPhase:d,autoCycle:f,tourActive:v,tourStopIndex:w,layers:M,fpsPillRef:g,calloutRef:b,onWipeChange:G,onSelectPatch:A,onFocusTrackball:m,onTourStopChange:x,onCancelTour:P,lang:U,t:O},te)=>{const le=$.useRef(null),Te=$.useRef(null),ot=$.useRef(null),Ie=$.useRef(null),Le=$.useRef(new ga(d,!1)),ae=$.useRef(new ba),pt=$.useRef([..._t.DUAL_HERO.pos]),ut=$.useRef([..._t.DUAL_HERO.target]),qe=$.useRef(new H(..._t.DUAL_HERO.pos)),Ke=$.useRef(new H(..._t.DUAL_HERO.target)),Ge=$.useRef(!1),oe=$.useRef(l);oe.current=l;const kt=$.useRef(G);kt.current=G;const st=$.useRef(A);st.current=A;const ht=$.useRef(m);ht.current=m;const ft=$.useRef(x);ft.current=x;const nt=$.useRef(P);nt.current=P;const[xt,oo]=$.useState(!1);if($.useImperativeHandle(te,()=>({zoomBy(_){const T=Te.current,z=Ie.current;if(!T||!z)return;ae.current.isActive()&&(ae.current.stop(),nt.current()),Ge.current=!1;const y=T.scratch.vec3A.copy(T.camera.position).sub(z.target),V=Math.min(11.5,Math.max(2.3,y.length()*_));y.setLength(V),T.camera.position.copy(z.target).add(y),z.update(),T.requestImmediateRender()},resetCamera(){var T;ae.current.isActive()&&(ae.current.stop(),nt.current());const _=_t.DUAL_HERO;qe.current.set(..._.pos),Ke.current.set(..._.target),Ge.current=!0,(T=Te.current)==null||T.requestImmediateRender()}})),$.useEffect(()=>{var rt;const _=le.current;if(!_)return;const T=new Pn,z=new fa(41,16/10,.1,48);z.position.set(..._t.DUAL_HERO.pos);let y;try{y=new nr({container:_,scene:T,camera:z,hasRaycast:!0,swiftshaderMinFrameIntervalMs:145,swiftshaderMaxDpr:1,onHudFrameStats:(C,se,Y)=>{if(g.current){const ke=Y==="high-gpu"?"GPU":"SW";g.current.textContent=`${C} FPS · ${se.toFixed(1)}ms | ${ke}`}}})}catch{oo(!0);return}Te.current=y;const V=new ma(z,y.renderer.domElement);V.enableDamping=!0,V.dampingFactor=.08,V.enableZoom=!1,V.minDistance=2.3,V.maxDistance=11.5,V.maxPolarAngle=Math.PI*.49,V.minPolarAngle=.18,V.target.set(..._t.DUAL_HERO.target),V.update(),Ie.current=V;const ge=Ya(T,y.renderer,y.registry,y.renderTier==="balanced-swiftshader");ot.current=ge,ge.syncGradeState(s,n,a,i,o,c,M,y.renderer),Le.current.step(.016,!0,1),ge.updateAnimatedUniforms(0,.016,!1,1,Le.current.getSnapshot());const Oe=y.renderer.domElement,Rt=C=>{if(!(C.ctrlKey||C.metaKey||C.altKey))return;C.preventDefault(),ae.current.isActive()&&(ae.current.stop(),nt.current()),Ge.current=!1;const se=C.deltaY>0?1.1:.9,Y=y.scratch.vec3A.copy(z.position).sub(V.target),ke=Math.min(11.5,Math.max(2.3,Y.length()*se));Y.setLength(ke),z.position.copy(V.target).add(Y),V.update(),y.requestImmediateRender()};Oe.addEventListener("wheel",Rt,{passive:!1});let ye=!1,$e=0,De=0;const Ct=(C,se)=>{const Y=Oe.getBoundingClientRect();y.scratch.vec2A.set((C-Y.left)/Math.max(Y.width,1)*2-1,-((se-Y.top)/Math.max(Y.height,1))*2+1),y.scratch.raycaster.setFromCamera(y.scratch.vec2A,z)},He=C=>{ae.current.isActive()&&(ae.current.stop(),nt.current()),Ge.current=!1,$e=C.clientX,De=C.clientY,Ct(C.clientX,C.clientY);const se=y.scratch.raycaster.intersectObject(ge.wallMesh,!1);if(se.length>0&&se[0].uv){const Y=se[0].uv,ke=Number(ge.wallMaterial.uniforms.uWipeX.value);Y.y>=.21&&Math.abs(Y.x-ke)<.12&&(ye=!0,V.enabled=!1,kt.current(Math.max(.05,Math.min(.95,Y.x))))}},mt=C=>{if(!ye)return;Ct(C.clientX,C.clientY);const se=y.scratch.raycaster.intersectObject(ge.wallMesh,!1);se.length>0&&se[0].uv&&kt.current(Math.max(.05,Math.min(.95,se[0].uv.x)))},Gt=C=>{if(ye){ye=!1,V.enabled=!0;return}if(Math.hypot(C.clientX-$e,C.clientY-De)>7)return;Ct(C.clientX,C.clientY);const Y=y.scratch.raycaster.intersectObject(ge.patchInstanced,!1);if(Y.length>0&&typeof Y[0].instanceId=="number"){st.current(Y[0].instanceId);return}const ke=y.scratch.raycaster.intersectObject(ge.wallMesh,!1);if(ke.length>0&&ke[0].uv){const q=ke[0].uv;if(q.y<.205&&q.x>.015&&q.x<.985){const Vt=(q.x-.015)/.97,Je=(q.y/.205-.05)/.89,So=Math.min(11,Math.max(0,Math.floor(Vt*12))),he=1-Math.min(1,Math.max(0,Math.floor(Je*2)));st.current(he*12+So)}else q.y>=.21&&kt.current(Math.max(.05,Math.min(.95,q.x)));return}const Be=y.scratch.raycaster.intersectObjects(ge.trackballMeshes,!1);if(Be.length>0){const q=Be[0].object.name;q==="trackball-lift"?ht.current("lift"):q==="trackball-gamma"?ht.current("gamma"):q==="trackball-gain"&&ht.current("gain")}};Oe.addEventListener("pointerdown",He),window.addEventListener("pointermove",mt),window.addEventListener("pointerup",Gt);const W=typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let wt=(W==null?void 0:W.matches)??!1;const Pt=C=>{wt=C.matches};return(rt=W==null?void 0:W.addEventListener)==null||rt.call(W,"change",Pt),y.start((C,se,Y,ke)=>{const Be=wt?.18:1;if(ae.current.isActive()){const q=ae.current.sample(ke,pt.current,ut.current,Be);z.position.set(pt.current[0],pt.current[1],pt.current[2]),V.target.set(ut.current[0],ut.current[1],ut.current[2]),q.stopChanged&&ft.current(q.stopIndex,q.stop)}else if(Ge.current){const q=wt?16:8.5;Gn(z.position,qe.current,q,C),Gn(V.target,Ke.current,q,C),z.position.distanceTo(qe.current)<.015&&V.target.distanceTo(Ke.current)<.015&&(z.position.copy(qe.current),V.target.copy(Ke.current),Ge.current=!1)}Le.current.step(C,oe.current,Be),ge.updateAnimatedUniforms(se,C,oe.current,Be,Le.current.getSnapshot()),V.update()}),()=>{var C;Oe.removeEventListener("wheel",Rt),Oe.removeEventListener("pointerdown",He),window.removeEventListener("pointermove",mt),window.removeEventListener("pointerup",Gt),(C=W==null?void 0:W.removeEventListener)==null||C.call(W,"change",Pt),ae.current.stop(),V.dispose(),ge.dispose(),y.dispose(),Te.current=null,ot.current=null,Ie.current=null}},[]),$.useEffect(()=>{const _=Te.current,T=Ie.current;if(!v){ae.current.stop();return}if(!_||!T)return;Ge.current=!1;const z=[_.camera.position.x,_.camera.position.y,_.camera.position.z],y=[T.target.x,T.target.y,T.target.z];(!ae.current.isActive()||ae.current.getCurrentStopIndex()!==w)&&ae.current.start(z,y,w),_.requestImmediateRender()},[v,w]),$.useEffect(()=>{var T;Le.current.setPhase(d,!1);const _=ot.current;if(_){for(let z=0;z<14;z++)Le.current.step(.05,!0,1);_.updateAnimatedUniforms(Le.current.getSnapshot().totalTimeSec,.032,!1,1,Le.current.getSnapshot())}(T=Te.current)==null||T.requestImmediateRender()},[d,f]),$.useEffect(()=>{var T;if(v)return;const _=_t[e];qe.current.set(..._.pos),Ke.current.set(..._.target),Ge.current=!0,(T=Te.current)==null||T.requestImmediateRender()},[e,t,v]),$.useEffect(()=>{const _=ot.current,T=Te.current;if(!(!_||!T)&&(_.syncGradeState(s,n,a,i,o,c,M,T.renderer),T.invalidateShadows(),T.requestImmediateRender(),b.current)){const z=s.patches[o]??s.patches[0];b.current.textContent=`#${String(z.index).padStart(2,"0")} ${z.name} · dE00 ${z.deltaE2000.toFixed(2)} · Wipe ${Math.round(n*100)}%`}},[s,n,a,i,o,c,M,b]),xt)return ee.jsx("div",{className:"webgl-fallback-box",children:ee.jsx("p",{children:O.fallbackViewportNote})});const at=Ma(d),Ze=yn[w]??yn[0];return ee.jsxs("div",{className:"di-stage-shell",children:[ee.jsx("div",{ref:le,className:"di-canvas-mount"}),ee.jsxs("div",{className:"stage-hud-top-left","aria-live":"polite",children:[ee.jsx("span",{className:"stage-chip chip-log",children:"ACEScct RAW"}),ee.jsx("span",{className:"stage-chip chip-aces",children:"ACES 2.0 GRADED"}),ee.jsxs("span",{className:"stage-chip chip-phase","data-testid":"stage-phase-pill",children:[ee.jsx("i",{className:"swatch-dot",style:{backgroundColor:at.accentHex}}),U==="en"?at.labelEn:at.labelVi]}),v&&ee.jsxs("span",{className:"stage-chip chip-tour","data-testid":"stage-tour-pill",children:[ee.jsx("i",{className:"swatch-dot",style:{backgroundColor:"#38bdf8"}}),O.tourActivePrefix," ",Ze.code,"/04 ·"," ",U==="en"?Ze.shortLabelEn:Ze.shortLabelVi]}),ee.jsxs("div",{ref:b,className:"stage-chip chip-callout","data-testid":"stage-callout",children:["#02 Light Skin · dE00 0.00 · Wipe ",Math.round(n*100),"%"]})]}),ee.jsxs("div",{className:"stage-hud-bottom",children:[ee.jsxs("div",{className:"stage-gamut-legend",children:[ee.jsxs("span",{className:"stage-pill",children:[ee.jsx("i",{className:"swatch-dot",style:{backgroundColor:cs.ACEScg.hexColor}}),"ACEScg AP1"]}),ee.jsxs("span",{className:"stage-pill",children:[ee.jsx("i",{className:"swatch-dot",style:{backgroundColor:cs.Rec2020.hexColor}}),"Rec.2020"]}),ee.jsxs("span",{className:"stage-pill",children:[ee.jsx("i",{className:"swatch-dot",style:{backgroundColor:cs.DisplayP3.hexColor}}),"Display P3"]}),ee.jsxs("span",{className:"stage-pill",children:[ee.jsx("i",{className:"swatch-dot",style:{backgroundColor:cs.sRGB.hexColor}}),"sRGB"]})]}),ee.jsx("span",{className:"stage-hint",children:O.viewportHint})]})]})});ar.displayName="DiTheaterViewport";export{ar as DiTheaterViewport,ar as default};
