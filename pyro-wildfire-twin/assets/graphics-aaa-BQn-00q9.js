var qt=Object.defineProperty;var jt=(a,e,t)=>e in a?qt(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var g=(a,e,t)=>jt(a,typeof e!="symbol"?e+"":e,t);import{P as Jt,F as Qt,S as zt,a as ct,b as be,C as V,B as Wt,M as X,c as De,d as Oe,D as Re,T as Ze,e as lt,R as ht,U as dt,f as St,L as ut,g as mt,h as pt,N as Pe,V as oe,A as en,i as gt,W as tn,j as nn,k as an,l as on,m as Gt,n as sn,o as rn,p as cn,q as ln,r as hn,Q as dn,s as Ct,t as K,E as un,u as mn,v as pn,O as fn,w as _n,I as _e,x as We,y as vn,z as gn,H as Mn,G as yn,J as le,K as Ce,X as Ie,Y as Bt,Z as wn,_ as bn,$ as kt,a0 as xn,a1 as Sn,a2 as Nt,a3 as Tt,a4 as Cn,a5 as nt,a6 as Ut,a7 as kn,a8 as Tn,a9 as at,aa as ot}from"./three-D95BNxWF.js";const Rn=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];function de(a,e){return a>>>e|a<<32-e}function An(a){const e=new TextEncoder().encode(a),t=e.length*8,n=Math.ceil((e.length+9)/64)*64,o=new Uint8Array(n);o.set(e),o[e.length]=128;const i=new DataView(o.buffer),s=Math.floor(t/4294967296),r=t>>>0;i.setUint32(n-8,s,!1),i.setUint32(n-4,r,!1);let c=1779033703,h=3144134277,u=1013904242,d=2773480762,p=1359893119,l=2600822924,_=528734635,f=1541459225;const m=new Uint32Array(64);for(let y=0;y<n;y+=64){for(let v=0;v<16;v+=1)m[v]=i.getUint32(y+v*4,!1);for(let v=16;v<64;v+=1){const A=de(m[v-15],7)^de(m[v-15],18)^m[v-15]>>>3,R=de(m[v-2],17)^de(m[v-2],19)^m[v-2]>>>10;m[v]=m[v-16]+A+m[v-7]+R>>>0}let M=c,b=h,x=u,k=d,w=p,S=l,F=_,E=f;for(let v=0;v<64;v+=1){const A=de(w,6)^de(w,11)^de(w,25),R=w&S^~w&F,P=E+A+R+Rn[v]+m[v]>>>0,L=de(M,2)^de(M,13)^de(M,22),z=M&b^M&x^b&x,W=L+z>>>0;E=F,F=S,S=w,w=k+P>>>0,k=x,x=b,b=M,M=P+W>>>0}c=c+M>>>0,h=h+b>>>0,u=u+x>>>0,d=d+k>>>0,p=p+w>>>0,l=l+S>>>0,_=_+F>>>0,f=f+E>>>0}return[c,h,u,d,p,l,_,f].map(y=>y.toString(16).padStart(8,"0")).join("")}function ft(a){if(a===null||typeof a!="object")return JSON.stringify(a);if(Array.isArray(a))return`[${a.map(n=>ft(n)).join(",")}]`;const e=a;return`{${Object.keys(e).sort().map(n=>`${JSON.stringify(n)}:${ft(e[n])}`).join(",")}}`}function Ke(a){return An(ft(a))}const Fn=.0555,Dn=.01,Pn=54.68066491688539,Ln=.3048,In=.18927518,En=11.3565267,Hn=.40746,Rt=111320,Mt={fuel_model_id:"FM4_CHAPARRAL",wind_speed_kmh:24,wind_azimuth_deg:45,slope_deg:16,fuel_moisture_pct:7,ambient_temp_c:34,relative_humidity_pct:18,duration_minutes:120,retardant_deployed:!0,retardant_drop_distance_m:680,retardant_coverage_level:5},we={FM1_SHORT_GRASS:{id:"FM1_SHORT_GRASS",anderson_code:1,name_en:"Anderson FM1 - Short Grass",name_vi:"Anderson FM1 - Cỏ Ngắn Khô",category:"Grass",w0_lb_ft2:.034,w0_kg_m2:.166,sav_ft_inv:3500,bed_depth_ft:1,bed_depth_m:.305,moisture_extinction:.12,heat_content_btu_lb:8e3,particle_density_lb_ft3:32,wind_adjustment_factor:.4,typical_behavior:"Rapid flash spread driven by wind; fine fuel cures quickly and reacts immediately to gusts."},FM4_CHAPARRAL:{id:"FM4_CHAPARRAL",anderson_code:4,name_en:"Anderson FM4 - Chaparral",name_vi:"Anderson FM4 - Bụi Rậm Chaparral",category:"Shrub",w0_lb_ft2:.23,w0_kg_m2:1.123,sav_ft_inv:1739,bed_depth_ft:2.5,bed_depth_m:.762,moisture_extinction:.2,heat_content_btu_lb:8e3,particle_density_lb_ft3:32,wind_adjustment_factor:.32,typical_behavior:"High-intensity fast-moving crown-shrub front with tall flame lengths and severe ember spotting."},FM8_TIMBER_LITTER:{id:"FM8_TIMBER_LITTER",anderson_code:8,name_en:"Anderson FM8 - Closed Timber Litter",name_vi:"Anderson FM8 - Thảm Lá Rừng Kín",category:"Timber",w0_lb_ft2:.23,w0_kg_m2:1.123,sav_ft_inv:1889,bed_depth_ft:.2,bed_depth_m:.061,moisture_extinction:.3,heat_content_btu_lb:8e3,particle_density_lb_ft3:32,wind_adjustment_factor:.25,typical_behavior:"Compact slow-burning understory needle litter; low flame height unless wind penetrates canopy."},FM12_SLASH:{id:"FM12_SLASH",anderson_code:12,name_en:"Anderson FM12 - Medium Logging Slash",name_vi:"Anderson FM12 - Cành Khô Khai Thác Gỗ",category:"Slash",w0_lb_ft2:.26,w0_kg_m2:1.269,sav_ft_inv:1150,bed_depth_ft:1.4,bed_depth_m:.427,moisture_extinction:.2,heat_content_btu_lb:8e3,particle_density_lb_ft3:32,wind_adjustment_factor:.25,typical_behavior:"Heavy continuous woody debris producing sustained Byram fireline intensity and long-range spotting."}},Pa=[we.FM1_SHORT_GRASS,we.FM4_CHAPARRAL,we.FM8_TIMBER_LITTER,we.FM12_SLASH],it={VLAT_DC10:{aircraft_id:"VLAT_DC10",model_name:"DC-10-30 Air Tanker (VLAT)",role:"Heavy Anchor Retardant Wall",capacity_liters:35580,cruise_kmh:590,swath_width_m:30,turnaround_min:22,cost_per_sortie_usd:18500},LAT_BAE146:{aircraft_id:"LAT_BAE146",model_name:"BAe-146 / RJ85 (LAT)",role:"Canyon Flank & Ridge Line",capacity_liters:11356,cruise_kmh:510,swath_width_m:22,turnaround_min:16,cost_per_sortie_usd:8200},SEAT_AT802:{aircraft_id:"SEAT_AT802",model_name:"AT-802F Fire Boss (SEAT)",role:"Initial Attack & Spot Suppression",capacity_liters:3028,cruise_kmh:310,swath_width_m:15,turnaround_min:11,cost_per_sortie_usd:2900},HELI_CH47:{aircraft_id:"HELI_CH47",model_name:"CH-47D Helitanker (Type-1)",role:"Precision Gorge & Hot-Spot Mopup",capacity_liters:1e4,cruise_kmh:240,swath_width_m:18,turnaround_min:9,cost_per_sortie_usd:6400}};function T(a,e=4){const t=Math.pow(10,e),n=a>=0?Math.floor(a*t+.5+1e-12)/t:-Math.floor(-a*t+.5+1e-12)/t;return n===0?0:n}function q(a,e){return T(a,e).toFixed(e)}function J(a,e,t){return Math.max(e,Math.min(t,a))}function $e(a){return a*Math.PI/180}function Le(a,e,t,n,o,i){const s=a.w0_lb_ft2,r=a.sav_ft_inv,c=a.bed_depth_ft,h=a.moisture_extinction,u=a.heat_content_btu_lb,d=a.particle_density_lb_ft3,p=n/100,l=s*(1-Fn),_=s/c,f=_/d,m=3.348*Math.pow(r,-.8189),y=f/m,M=Math.pow(r,1.5),b=M/(495+.0594*M),x=133*Math.pow(r,-.7913),k=b*Math.pow(y,x)*Math.exp(x*(1-y)),w=Math.min(p/h,1);let S=Math.max(0,1-2.59*w+5.11*Math.pow(w,2)-3.52*Math.pow(w,3));const F=p>=h||S<=1e-6;F&&(S=0);const E=Math.min(1,.174*Math.pow(Dn,-.19)),v=k*l*u*S*E,A=v*In,R=Math.exp((.792+.681*Math.pow(r,.5))*(f+.1))/(192+.2595*r),P=e*a.wind_adjustment_factor,L=P*Pn,z=v>0?Math.min(L,.9*v):0,W=7.47*Math.exp(-.133*Math.pow(r,.55)),U=.02526*Math.pow(r,.54),B=.715*Math.exp(-359e-6*r),D=z>0?W*Math.pow(z,U)*Math.pow(y,-B):0,I=Math.tan($e(t)),G=5.275*Math.pow(f,-.3)*Math.pow(I,2),Y=Math.exp(-138/r),N=250+1116*p,j=(F?0:v*R*(1+D+G)/(_*Y*N))*Ln,Q=j*.06,re=384/r,ie=v*re*En,ce=ie*j/60,Ae=ce>0?.0775*Math.pow(ce,.46):0,pe=J(1+.0012*Math.pow(e,2.15),1,8),qe=j>0?j/Math.pow(pe,2):0,je=j>0?j/pe:0,Je=e/3.6,Qe=ce<100||F?0:J(14.5*Math.pow(ce/1e3,.38)*Math.pow(Je,1.15)*(1+.45*I),0,4500),et=F?0:J(.95-.011*i-.022*n+.008*(o-20),.05,.98);let ge;ce<350?ge="DIRECT_HAND":ce<1700?ge="DOZER_SEAT":ce<3500?ge="LAT_VLAT_INDIRECT":ge="EXTREME_CROWN";const tt={net_fuel_load_lb_ft2:T(l,4),bulk_density_lb_ft3:T(_,4),packing_ratio_beta:T(f,6),optimum_packing_ratio:T(m,6),relative_packing_ratio:T(y,4),reaction_velocity_per_min:T(k,4),moisture_damping_eta_m:T(S,4),mineral_damping_eta_s:T(E,4),reaction_intensity_btu_ft2_min:T(v,2),reaction_intensity_kw_m2:T(A,2),propagating_flux_ratio_xi:T(R,5),midflame_wind_ft_min:T(L,2),midflame_wind_kmh:T(P,2),wind_coefficient_phi_w:T(D,4),slope_coefficient_phi_s:T(G,4),effective_heating_number:T(Y,4),heat_of_preignition_btu_lb:T(N,2),residence_time_min:T(re,4),heat_per_unit_area_kj_m2:T(ie,2)};return{extinguished:F,ros_m_min:j,ros_km_h:Q,backing_ros_m_min:qe,flanking_ros_m_min:je,byram_kw_m:ce,flame_length_m:Ae,spotting_m:Qe,spot_prob:et,lb_ratio:pe,suppression_class:ge,intermediates:tt}}function Ye(a,e,t){const n=.5*(a+e),o=t>0?n/t:n;if(n<=0||o<=0)return[0,0];const i=Math.PI*n*o/1e4,s=Math.PI*(3*(n+o)-Math.sqrt((3*n+o)*(n+3*o)));return[i,s]}function zn(a,e,t,n){if(!n)return 0;const o=Math.trunc(J(Math.ceil(1.2+a*1.1),2,8)),i=J(t/o,.25,1.15),s=e>90?J((e-90)/1800,0,.32):0;return J(.84*i-s,.2,.96)}function Xe(a={}){const e={...Mt,...a},t=we[e.fuel_model_id],n=Le(t,e.wind_speed_kmh,e.slope_deg,e.fuel_moisture_pct,e.ambient_temp_c,e.relative_humidity_pct),o=n.ros_m_min,i=n.backing_ros_m_min,s=n.lb_ratio,r=zn(n.flame_length_m,n.spotting_m,e.retardant_coverage_level,e.retardant_deployed),c=1-r,h=12,u=[];for(let l=0;l<=h;l+=1){const _=Math.trunc(T(e.duration_minutes*l/h,0)),f=o*_,m=i*_,[y,M]=Ye(f,m,s);let b=f,x=y,k=M;if(e.retardant_deployed&&f>e.retardant_drop_distance_m){const S=f-e.retardant_drop_distance_m;b=e.retardant_drop_distance_m+S*c;const F=m*(.45+.55*c);[x,k]=Ye(b,F,s)}const w=Math.max(0,y-x);u.push({minute:_,head_distance_uncontained_m:T(f,2),head_distance_contained_m:T(b,2),burned_area_uncontained_ha:T(y,3),burned_area_contained_ha:T(x,3),perimeter_uncontained_m:T(M,2),perimeter_contained_m:T(k,2),hectares_saved:T(w,3)})}const d=u[u.length-1],p={area_c:q(d.burned_area_contained_ha,3),area_u:q(d.burned_area_uncontained_ha,3),byram:q(n.byram_kw_m,2),flame:q(n.flame_length_m,3),fuel:e.fuel_model_id,moisture:q(e.fuel_moisture_pct,2),ros:q(o,4),slope:q(e.slope_deg,2),wind:q(e.wind_speed_kmh,2)};return{fuel_model:t,extinguished:n.extinguished,rate_of_spread_m_min:T(o,4),rate_of_spread_km_h:T(n.ros_km_h,4),backing_ros_m_min:T(i,4),flanking_ros_m_min:T(n.flanking_ros_m_min,4),byram_intensity_kw_m:T(n.byram_kw_m,2),flame_length_m:T(n.flame_length_m,3),spotting_distance_m:T(n.spotting_m,2),spot_ignition_probability:T(n.spot_prob,4),length_to_breadth_ratio:T(s,3),suppression_class:n.suppression_class,final_head_distance_uncontained_m:d.head_distance_uncontained_m,final_head_distance_contained_m:d.head_distance_contained_m,final_area_uncontained_ha:d.burned_area_uncontained_ha,final_area_contained_ha:d.burned_area_contained_ha,hectares_saved:d.hectares_saved,containment_effectiveness_pct:T(r*100,2),intermediates:n.intermediates,timeline:u,sha256_digest:Ke(p)}}function La(a={}){const e={fuel_model_id:a.fuel_model_id??"FM4_CHAPARRAL",wind_speed_kmh:a.wind_speed_kmh??24,slope_deg:a.slope_deg??16,fuel_moisture_pct:a.fuel_moisture_pct??7,ambient_temp_c:a.ambient_temp_c??34,relative_humidity_pct:a.relative_humidity_pct??18,retardant_drop_distance_m:a.retardant_drop_distance_m??680,retardant_coverage_level:a.retardant_coverage_level??5,airtanker_base_distance_km:a.airtanker_base_distance_km??48,strategy:a.strategy??"BALANCED"},t=we[e.fuel_model_id],n=Le(t,e.wind_speed_kmh,e.slope_deg,e.fuel_moisture_pct,e.ambient_temp_c,e.relative_humidity_pct),o=n.ros_m_min,i=n.lb_ratio,s=n.flame_length_m,r=n.spotting_m,c=o>.05?e.retardant_drop_distance_m/o:999,h=e.retardant_drop_distance_m,u=h/Math.pow(i,2),p=.5*(h+u)/i,l=Math.max(240,2*p*1.25),_=Math.trunc(J(Math.ceil(1.2+s*1.1),2,8)),f=e.retardant_coverage_level*Hn,m=D=>{const I=it[D];return I.capacity_liters/(I.swath_width_m*f)},y=D=>{const I=it[D];return 4.5+e.airtanker_base_distance_km*(D==="HELI_CH47"?.4:1)/I.cruise_kmh*60},M={VLAT_DC10:0,LAT_BAE146:0,SEAT_AT802:0,HELI_CH47:0};let b=l;if(e.strategy==="VLAT_HEAVY"){const D=m("VLAT_DC10"),I=Math.max(1,Math.min(4,Math.ceil(b*.85/D)));if(M.VLAT_DC10=I,b=Math.max(0,b-I*D),b>0){const G=m("LAT_BAE146");M.LAT_BAE146=Math.max(1,Math.ceil(b/G))}}else if(e.strategy==="RAPID_ATTACK"){const D=m("HELI_CH47"),I=m("SEAT_AT802"),G=m("LAT_BAE146");M.HELI_CH47=2,b=Math.max(0,b-2*D),M.SEAT_AT802=2,b=Math.max(0,b-2*I),b>0&&(M.LAT_BAE146=Math.max(1,Math.ceil(b/G)))}else{const D=m("VLAT_DC10"),I=m("LAT_BAE146"),G=m("HELI_CH47");if(n.byram_kw_m>=1500||l>=520){const Y=Math.floor(b*.65/D)||1;M.VLAT_DC10=Math.max(1,Math.min(3,Y)),b=Math.max(0,b-M.VLAT_DC10*D)}b>0&&(M.LAT_BAE146=Math.max(1,Math.min(4,Math.ceil(b*.75/I))),b=Math.max(0,b-M.LAT_BAE146*I)),(b>0||r>100)&&(M.HELI_CH47=b>0?Math.max(1,Math.ceil(b/G)):1),n.byram_kw_m<1200&&M.VLAT_DC10===0&&(M.SEAT_AT802=1)}const x=[];let k=0,w=0,S=0,F=0,E=999;for(const D of["VLAT_DC10","LAT_BAE146","SEAT_AT802","HELI_CH47"]){const I=M[D];if(I<=0)continue;const G=it[D],Y=m(D),N=Y*I,te=y(D),j=G.capacity_liters*I,Q=G.cost_per_sortie_usd*I;k+=N,w+=j,S+=Q,F+=I,E=Math.min(E,te),x.push({aircraft_id:G.aircraft_id,model_name:G.model_name,role:G.role,sorties:I,capacity_liters:G.capacity_liters,total_retardant_liters:j,swath_width_m:G.swath_width_m,line_length_per_drop_m:T(Y,2),total_line_length_m:T(N,2),eta_first_drop_min:T(te,2),turnaround_min:G.turnaround_min,estimated_cost_usd:Q})}const v=c-E,A=v>=8?1:J(.35+v/12*.65,.1,1),R=J(k/l,.25,1.05),P=J(e.retardant_coverage_level/_,.3,1.08);let L=r>60?J(r/650*n.spot_prob*100,2,78):2;M.HELI_CH47>0&&(L=Math.max(2,L*.78));const z=J((.4*A+.3*Math.min(1,R)+.3*Math.min(1,P))*100-L*.38,8,97);let W,U;z>=72&&v>=2?(W="HOLDING_HIGH",U=`Anchor Phos-Chek LC95A Level-${e.retardant_coverage_level} corridor at ${Math.trunc(e.retardant_drop_distance_m)}m downwind; fleet arrives ${T(v,1)} min ahead of head fire with strong containment margin.`):z>=48?(W="MARGINAL_REINFORCE",U=`Marginal barrier hold (${T(z,1)}%). Increase coverage to Level-${_}, extend drop standoff distance, or dispatch additional VLAT DC-10 flank sortie for ember spotting.`):(W="BREACH_LIKELY",U=`High breach risk due to firefront ETA (${T(c,1)} min) or extreme intensity (${T(n.byram_kw_m,0)} kW/m). Reposition indirect retardant anchor further downwind immediately.`);const B={cost:S,dep_line:q(k,2),fuel:e.fuel_model_id,hold_prob:q(z,2),liters:w,req_line:q(l,2),strategy:e.strategy};return{strategy:e.strategy,required_line_length_m:T(l,2),deployed_line_length_m:T(k,2),required_coverage_level:_,applied_coverage_level:e.retardant_coverage_level,phos_chek_liters_per_m2:T(f,3),fire_arrival_eta_min:T(Math.min(c,999),2),first_drop_eta_min:T(E,2),arrival_margin_min:T(J(v,-999,999),2),spotting_breach_risk_pct:T(L,2),barrier_holding_probability_pct:T(z,2),containment_status:W,total_sorties:F,total_retardant_liters:w,total_mission_cost_usd:S,allocations:x,tactical_recommendation:U,sha256_digest:Ke(B)}}function _t(a,e,t,n){const o=Math.max(.15,Math.cos($e(e))),i=a+t/(Rt*o),s=e+n/Rt;return[T(i,6),T(s,6)]}function At(a,e,t,n,o,i,s=36){const r=Math.max(15,.5*(t+n)),c=Math.max(10,r/o),h=.5*(t-n),u=$e(i),d=Math.sin(u),p=Math.cos(u),l=Math.cos(u),_=-Math.sin(u),f=[];for(let m=0;m<s;m+=1){const y=2*Math.PI*m/s,M=h+r*Math.cos(y),b=c*Math.sin(y),x=M*d+b*l,k=M*p+b*_;f.push(_t(a,e,x,k))}return f.push([f[0][0],f[0][1]]),f}function Ia(a={}){const e={...Mt,origin_lat:a.origin_lat??38.742,origin_lon:a.origin_lon??-120.418,incident_name:a.incident_name??"SIERRA-RIDGE-048",...a},t=Xe(e),n=$e(e.wind_azimuth_deg),o=Math.sin(n),i=Math.cos(n),s=Math.cos(n),r=-Math.sin(n),c=t.final_head_distance_uncontained_m,h=t.backing_ros_m_min*e.duration_minutes,u=t.final_head_distance_contained_m,d=h*(e.retardant_deployed?.55:1),p=At(e.origin_lon,e.origin_lat,c,h,t.length_to_breadth_ratio,e.wind_azimuth_deg),l=At(e.origin_lon,e.origin_lat,u,d,t.length_to_breadth_ratio,e.wind_azimuth_deg),_=Math.max(160,c/Math.max(t.length_to_breadth_ratio,1)*.65),f=e.retardant_drop_distance_m,m=[];for(let R=-4;R<=4;R+=1){const P=R/4,L=-.08*_*Math.pow(P,2),z=(f+L)*o+P*_*s,W=(f+L)*i+P*_*r;m.push(_t(e.origin_lon,e.origin_lat,z,W))}const y=u+Math.max(80,t.spotting_distance_m*.65),M=Math.max(40,t.spotting_distance_m*.35),b=Math.max(35,M*.55),x=[];for(let R=0;R<18;R+=1){const P=2*Math.PI*R/18,L=y+M*Math.cos(P),z=b*Math.sin(P);x.push(_t(e.origin_lon,e.origin_lat,L*o+z*s,L*i+z*r))}x.push([x[0][0],x[0][1]]);const k=[{type:"Feature",id:"ignition-origin",properties:{layer:"ignition_origin",fuel_model:e.fuel_model_id,wind_azimuth_deg:e.wind_azimuth_deg,slope_deg:e.slope_deg},geometry:{type:"Point",coordinates:[T(e.origin_lon,6),T(e.origin_lat,6)]}},{type:"Feature",id:"perimeter-uncontained",properties:{layer:"fire_perimeter_uncontained",area_ha:t.final_area_uncontained_ha,head_distance_m:t.final_head_distance_uncontained_m,byram_intensity_kw_m:t.byram_intensity_kw_m},geometry:{type:"Polygon",coordinates:[p]}},{type:"Feature",id:"perimeter-contained",properties:{layer:"fire_perimeter_contained",retardant_deployed:e.retardant_deployed,area_ha:t.final_area_contained_ha,hectares_saved:t.hectares_saved},geometry:{type:"Polygon",coordinates:[l]}},{type:"Feature",id:"retardant-corridor",properties:{layer:"retardant_corridor",active:e.retardant_deployed,drop_distance_m:e.retardant_drop_distance_m,coverage_level:e.retardant_coverage_level,agent:"Phos-Chek LC95A"},geometry:{type:"LineString",coordinates:m}},{type:"Feature",id:"spotting-hazard-zone",properties:{layer:"spotting_hazard_zone",spotting_distance_m:t.spotting_distance_m,spot_ignition_probability:t.spot_ignition_probability},geometry:{type:"Polygon",coordinates:[x]}}];let w,S;t.byram_intensity_kw_m>=3500?(w="Extreme",S="Immediate"):t.byram_intensity_kw_m>=1700?(w="Severe",S="Immediate"):t.byram_intensity_kw_m>=350?(w="Moderate",S="Expected"):(w="Minor",S="Future");const F=T(Math.max(500,t.final_head_distance_uncontained_m+t.spotting_distance_m*1.2),1),E={identifier:`CAP-PYROTWIN-${e.incident_name}`,sender:"dispatch@pyrotwin.fire-ops.local",status:"Actual",msg_type:"Alert",event:"Wildfire Red Flag Containment Alert",urgency:S,severity:w,certainty:t.extinguished?"Likely":"Observed",evacuation_radius_m:F,headline:`${w.toUpperCase()} Wildfire Incident ${e.incident_name}: ROS ${t.rate_of_spread_m_min.toFixed(1)} m/min, Byram ${t.byram_intensity_kw_m.toFixed(0)} kW/m`,instruction:`Maintain aerial Phos-Chek Level-${e.retardant_coverage_level} corridor at ${Math.trunc(e.retardant_drop_distance_m)}m heading ${Math.trunc(e.wind_azimuth_deg)} deg; enforce downwind evacuation buffer of ${Math.trunc(F)}m.`},v={fuel_model_id:e.fuel_model_id,rate_of_spread_m_min:t.rate_of_spread_m_min,byram_intensity_kw_m:t.byram_intensity_kw_m,flame_length_m:t.flame_length_m,spotting_distance_m:t.spotting_distance_m,area_uncontained_ha:t.final_area_uncontained_ha,area_contained_ha:t.final_area_contained_ha,hectares_saved:t.hectares_saved},A=Ke({area_c:q(t.final_area_contained_ha,3),area_u:q(t.final_area_uncontained_ha,3),byram:q(t.byram_intensity_kw_m,2),fuel:e.fuel_model_id,incident:e.incident_name,ros:q(t.rate_of_spread_m_min,4),saved:q(t.hectares_saved,3),severity:w});return{incident_name:e.incident_name,cap_alert:E,geojson:{type:"FeatureCollection",name:e.incident_name,features:k},summary:v,sha256_digest:A}}function Ea(a,e,t,n){const o=we[a];return[0,8,16,24,32,40,48,56,64,72].map(s=>({windKmh:s,slope0:T(Le(o,s,0,e,t,n).ros_m_min,2),slope15:T(Le(o,s,15,e,t,n).ros_m_min,2),slope30:T(Le(o,s,30,e,t,n).ros_m_min,2)}))}function Ha(a={}){const e={...Mt,...a},t={...e,wind_speed_kmh:J(T(e.wind_speed_kmh*.72,2),0,100),fuel_moisture_pct:J(T(e.fuel_moisture_pct+1.5,2),2,40)},n={...e,wind_speed_kmh:J(T(e.wind_speed_kmh*1.32,2),0,100),fuel_moisture_pct:J(T(e.fuel_moisture_pct-1.5,2),2,40)},o=Xe(t),i=Xe(e),s=Xe(n),r=i.timeline.map((h,u)=>{const d=o.timeline[u],p=s.timeline[u];return{minute:h.minute,p10_head_m:d.head_distance_uncontained_m,p50_head_m:h.head_distance_uncontained_m,p90_head_m:p.head_distance_uncontained_m,p10_area_ha:d.burned_area_uncontained_ha,p50_area_ha:h.burned_area_uncontained_ha,p90_area_ha:p.burned_area_uncontained_ha,p50_contained_area_ha:h.burned_area_contained_ha}}),c=Ke({fuel:e.fuel_model_id,p10_area:q(o.final_area_uncontained_ha,3),p10_ros:q(o.rate_of_spread_m_min,4),p50_area:q(i.final_area_uncontained_ha,3),p50_ros:q(i.rate_of_spread_m_min,4),p90_area:q(s.final_area_uncontained_ha,3),p90_ros:q(s.rate_of_spread_m_min,4)});return{fuel_model_id:e.fuel_model_id,p10_ros_m_min:o.rate_of_spread_m_min,p50_ros_m_min:i.rate_of_spread_m_min,p90_ros_m_min:s.rate_of_spread_m_min,p10_final_area_ha:o.final_area_uncontained_ha,p50_final_area_ha:i.final_area_uncontained_ha,p90_final_area_ha:s.final_area_uncontained_ha,p50_contained_area_ha:i.final_area_contained_ha,bands:r,sha256_digest:c}}function Wn(a,e,t){const n=J(t,0,Math.max(e.duration_minutes,240)),o=a.rate_of_spread_m_min,i=a.backing_ros_m_min,s=Math.max(1,a.length_to_breadth_ratio),c=1-a.containment_effectiveness_pct/100,h=o*n,u=i*n,[d]=Ye(h,u,s);let p=h,l=u,_=d,f=!1;if(e.retardant_deployed&&h>e.retardant_drop_distance_m){f=!0;const m=h-e.retardant_drop_distance_m;p=e.retardant_drop_distance_m+m*c,l=u*(.45+.55*c),[_]=Ye(p,l,s)}return{minute:T(n,1),headUncontainedM:T(h,2),headContainedM:T(p,2),backUncontainedM:T(u,2),backContainedM:T(l,2),areaUncontainedHa:T(d,3),areaContainedHa:T(_,3),hectaresSaved:T(Math.max(0,d-_),3),barrierEngaged:f}}const st={dawnToNoon:8.5,noonToGolden:15.25,goldenToNight:18.75},Gn={dawn:6,noon:12.5,golden:17.25,night:20.5},Bn={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function C(a){const e=a.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function ue(a){const e=Math.round(he(a.r)*255),t=Math.round(he(a.g)*255),n=Math.round(he(a.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}`}function he(a){return a<0?0:a>1?1:a}function Ot(a){const e=he(a);return e*e*(3-2*e)}function xe(a,e,t){return a+(e-a)*t}function fe(a,e,t){return{r:a.r+(e.r-a.r)*t,g:a.g+(e.g-a.g)*t,b:a.b+(e.b-a.b)*t}}function ne(a,e,t){return e===a?t<a?0:1:Ot((t-a)/(e-a))}const Me=[{hour:4.5,zenith:C("#070d1c"),midSky:C("#0f1a33"),horizon:C("#1c2a48"),sun:C("#6c84b8"),ambientSky:C("#1a2a4c"),ambientGround:C("#111622"),cloudTint:C("#243352"),waterDeep:C("#06101f"),waterShallow:C("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:C("#223868"),midSky:C("#676898"),horizon:C("#f0a173"),sun:C("#ffbe88"),ambientSky:C("#95a3cb"),ambientGround:C("#473b36"),cloudTint:C("#f6c3a4"),waterDeep:C("#11263d"),waterShallow:C("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:C("#1f5aa8"),midSky:C("#5d96d6"),horizon:C("#c8dff2"),sun:C("#fff0d6"),ambientSky:C("#a6c9ee"),ambientGround:C("#59564e"),cloudTint:C("#f6f8fc"),waterDeep:C("#0e3252"),waterShallow:C("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:C("#1450a3"),midSky:C("#4c8fd8"),horizon:C("#c9e4f7"),sun:C("#fff9ee"),ambientSky:C("#b8d7f5"),ambientGround:C("#68645a"),cloudTint:C("#ffffff"),waterDeep:C("#0c385a"),waterShallow:C("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.25,zenith:C("#1d5299"),midSky:C("#6491c4"),horizon:C("#e7cfb4"),sun:C("#ffe2b5"),ambientSky:C("#b6c8de"),ambientGround:C("#63584b"),cloudTint:C("#fff0dc"),waterDeep:C("#0e314d"),waterShallow:C("#245a73"),sunIntensity:3.15,hemiIntensity:.96,envIntensity:1.04,exposure:1.08,fogDensity:46e-5},{hour:17.25,zenith:C("#23345e"),midSky:C("#7d566d"),horizon:C("#f39c55"),sun:C("#ffb464"),ambientSky:C("#c49888"),ambientGround:C("#503d32"),cloudTint:C("#ffc184"),waterDeep:C("#10243b"),waterShallow:C("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:C("#0d1936"),midSky:C("#21315c"),horizon:C("#6f4f5c"),sun:C("#d87b56"),ambientSky:C("#465a8a"),ambientGround:C("#222129"),cloudTint:C("#7d5e72"),waterDeep:C("#091529"),waterShallow:C("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:C("#050a18"),midSky:C("#0c1730"),horizon:C("#202f4d"),sun:C("#7b96cc"),ambientSky:C("#263a66"),ambientGround:C("#141720"),cloudTint:C("#223254"),waterDeep:C("#040c1a"),waterShallow:C("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:C("#050916"),midSky:C("#0a142a"),horizon:C("#192742"),sun:C("#6d88bf"),ambientSky:C("#1f3159"),ambientGround:C("#10131c"),cloudTint:C("#1d2c4a"),waterDeep:C("#040b17"),waterShallow:C("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function Nn(a){return a<st.dawnToNoon?a<4.75?"night":"dawn":a<st.noonToGolden?"noon":a<st.goldenToNight?"golden":"night"}function vt(a,e="vernal",t=10.77){const n=(a%24+24)%24;let o=Me[0],i=Me[Me.length-1];for(let ze=0;ze<Me.length-1;ze++){const bt=Me[ze],xt=Me[ze+1];if(n>=bt.hour&&n<=xt.hour){o=bt,i=xt;break}}const s=Math.max(i.hour-o.hour,1e-4),r=n<Me[0].hour?0:Ot((n-o.hour)/s),c=Bn[e]*Math.PI/180,h=t*Math.PI/180,u=(n-12.15)*15*Math.PI/180,d=Math.sin(h)*Math.sin(c)+Math.cos(h)*Math.cos(c)*Math.cos(u),p=Math.max(-1,Math.min(1,d)),l=Math.asin(p),_=l*180/Math.PI,f=Math.max(Math.cos(l),1e-4),m=Math.max(-1,Math.min(1,(Math.sin(c)-Math.sin(h)*p)/(Math.cos(h)*f)));let y=Math.acos(m)*180/Math.PI;u>0&&(y=360-y);const M=y*Math.PI/180,b=Math.max(l,-12*Math.PI/180),x=Math.cos(b)*Math.sin(M),k=Math.sin(b),w=-Math.cos(b)*Math.cos(M),S=Math.hypot(x,k,w)||1,F=[x/S,k/S,w/S],E=M+Math.PI*.78,v=34*Math.PI/180,A=Math.cos(v)*Math.sin(E),R=Math.sin(v),P=-Math.cos(v)*Math.cos(E),L=Math.hypot(A,R,P)||1,z=[A/L,R/L,P/L],W=he((_+4)/72),U=ne(5.2,6.1,n)*(1-ne(6.8,8.2,n)),B=ne(15.6,17.2,n)*(1-ne(17.7,18.8,n)),D=he(Math.max(U,B)),I=ne(4.7,5.4,n)*(1-ne(5.7,6.4,n)),G=ne(17.9,18.65,n)*(1-ne(19.1,20.1,n)),Y=he(Math.max(I,G)),N=he(Math.max(1-ne(5.1,6.2,n),ne(18,19.6,n))),te=he(Math.max(1-ne(5.8,7.2,n),.18+.82*ne(16.2,18.9,n))),j=he(Math.max(1-ne(4.8,5.7,n),ne(18.6,20.2,n))),Q=he(Math.max(1-ne(5,6.1,n),ne(17.6,19.5,n))),re=fe(o.zenith,i.zenith,r),He=fe(o.midSky,i.midSky,r),ie=fe(o.horizon,i.horizon,r),ce=fe(o.sun,i.sun,r),Ae=fe(o.ambientSky,i.ambientSky,r),pe=fe(o.ambientGround,i.ambientGround,r),qe=fe(o.cloudTint,i.cloudTint,r),je=fe(o.waterDeep,i.waterDeep,r),Je=fe(o.waterShallow,i.waterShallow,r),Qe=e==="summer"?.03:e==="winter"?-.03:0,et=xe(o.envIntensity,i.envIntensity,r)+Qe,ge=Math.max(.65,Math.min(1.15,et)),tt=xe(o.sunIntensity,i.sunIntensity,r),Vt=xe(.05,.72,N),Zt=xe(o.hemiIntensity,i.hemiIntensity,r),Yt=xe(o.exposure,i.exposure,r),Kt=xe(o.fogDensity,i.fogDensity,r),$t=.55+.65*D+.35*N;return{hours:n,season:e,activeKeyframe:Nn(n),sunElevationDeg:_,sunAzimuthDeg:y,sunDirection:F,moonDirection:z,sunAltitudeFactor:W,goldenFactor:D,blueHourFactor:Y,nightFactor:N,interiorWarmthFactor:te,starVisibility:j,cityGlowIntensity:Q,sunIntensity:tt,moonIntensity:Vt,hemiIntensity:Zt,envIntensity:ge,exposure:Yt,fogDensity:Kt,specularGlitterStrength:$t,zenithColorHex:ue(re),midSkyColorHex:ue(He),horizonColorHex:ue(ie),fogColorHex:ue(ie),sunColorHex:ue(ce),moonColorHex:"#9bb8eb",ambientSkyHex:ue(Ae),ambientGroundHex:ue(pe),cloudTintHex:ue(qe),cityGlowColorHex:"#ff9d52",waterDeepHex:ue(je),waterShallowHex:ue(Je)}}function Un(a,e,t,n,o,i=.035){const s=new zt,r=[],c=new ct(48,32,20),h=new be({side:Wt,depthWrite:!1,uniforms:{uZenith:{value:new V(e)},uHorizon:{value:new V(t)},uGround:{value:new V(n)}},vertexShader:`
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
    `}),u=new X(c,h);s.add(u),r.push(c,h);const d=new De(1,1);r.push(d);for(const l of o){const _=new V(l.colorHex).multiplyScalar(l.intensity),f=new Oe({color:_,side:Re,toneMapped:!1}),m=new X(d,f);m.position.set(l.position[0],l.position[1],l.position[2]),m.scale.set(l.size[0],l.size[1],1),m.lookAt(l.lookAt[0],l.lookAt[1],l.lookAt[2]),s.add(m),r.push(f)}const p=a.fromScene(s,i);for(const l of r)l.dispose();return p}class On{constructor(e,t="vernal"){g(this,"targets");g(this,"lastKeyframe",null);g(this,"lastShadowHours",null);g(this,"lastShadowSeason",null);g(this,"isDisposed",!1);const n=new Jt(e);n.compileEquirectangularShader(),this.targets={dawn:this.bakeKeyframe(n,"dawn",t),noon:this.bakeKeyframe(n,"noon",t),golden:this.bakeKeyframe(n,"golden",t),night:this.bakeKeyframe(n,"night",t)},n.dispose()}bakeKeyframe(e,t,n){const o=vt(Gn[t],n),[i,s,r]=o.sunDirection,c=[i*24,Math.max(s*24,3.2),r*24],h=[];if(t==="night"){const[u,d,p]=o.moonDirection;h.push({position:[u*24,d*24,p*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?h.push({position:c,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[c[0]*.9,3,c[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-c[0],11,-c[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?h.push({position:c,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[c[0]*.85,3.2,c[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-c[0],12,-c[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):h.push({position:c,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return Un(e,o.zenithColorHex,o.horizonColorHex,o.ambientGroundHex,h,.032)}getKeyframeTexture(e){return this.targets[e].texture}applyToScene(e,t,n,o="vernal",i){const s=vt(n,o);if(!this.isDisposed&&this.lastKeyframe!==s.activeKeyframe&&(e.environment=this.targets[s.activeKeyframe].texture,this.lastKeyframe=s.activeKeyframe),e.environmentIntensity=s.envIntensity,t.toneMappingExposure=s.exposure,i){const r=i.sunDistance??180;if(i.sunLight){const[c,h,u]=s.sunDirection;i.sunLight.position.set(c*r,Math.max(h*r,12),u*r),i.sunLight.color.set(s.sunColorHex),i.sunLight.intensity=s.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-n)>.001||this.lastShadowSeason!==o)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=n,this.lastShadowSeason=o)}if(i.moonLight){const[c,h,u]=s.moonDirection;i.moonLight.position.set(c*r,h*r,u*r),i.moonLight.color.set(s.moonColorHex),i.moonLight.intensity=s.moonIntensity}i.hemiLight&&(i.hemiLight.color.set(s.ambientSkyHex),i.hemiLight.groundColor.set(s.ambientGroundHex),i.hemiLight.intensity=s.hemiIntensity),i.fog&&(i.fog.color.set(s.fogColorHex),i.fog instanceof Qt&&(i.fog.density=s.fogDensity))}return s}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets.dawn.dispose(),this.targets.noon.dispose(),this.targets.golden.dispose(),this.targets.night.dispose())}}class Xn{constructor(){g(this,"resources",new Set);g(this,"trackedTextures",0)}track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof Ze&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function ve(a,e,t,n){const o=(a%t+t)%t,i=(e%t+t)%t;let s=o*374761393+i*668265263+n*1442695041|0;return s=(s^s>>>13)*1274126177|0,s=s^s>>>16,(s>>>0)/4294967295}function Ft(a){return a*a*a*(a*(a*6-15)+10)}function yt(a,e,t,n){const o=Math.max(1,Math.round(t)),i=a*o,s=e*o,r=Math.floor(i),c=Math.floor(s),h=Ft(i-r),u=Ft(s-c),d=ve(r,c,o,n),p=ve(r+1,c,o,n),l=ve(r,c+1,o,n),_=ve(r+1,c+1,o,n),f=d+(p-d)*h,m=l+(_-l)*h;return f+(m-f)*u}function me(a,e,t,n,o,i=.5){let s=0,r=.5,c=0,h=t;for(let u=0;u<n;u++)s+=r*yt(a,e,h,o+u*97),c+=r,h*=2,r*=i;return c>0?s/c:0}function H(a){const e=Math.round(a*255);return e<0?0:e>255?255:e}function ee(a){return a<0?0:a>1?1:a}function O(a,e,t){return a+(e-a)*t}function se(a){return new Uint8Array(new ArrayBuffer(a*a*4))}function Vn(a,e,t){const n=se(e),o=e-1,i=(e&o)===0,s=(r,c)=>{const h=i?r&o:(r%e+e)%e,u=i?c&o:(c%e+e)%e;return a[u*e+h]};for(let r=0;r<e;r++)for(let c=0;c<e;c++){const h=s(c-1,r-1),u=s(c,r-1),d=s(c+1,r-1),p=s(c-1,r),l=s(c+1,r),_=s(c-1,r+1),f=s(c,r+1),m=s(c+1,r+1),y=(d+2*l+m-(h+2*p+_))*t,M=(_+2*f+m-(h+2*u+d))*t,b=-y,x=-M,k=1,w=1/Math.hypot(b,x,k),S=(r*e+c)*4;n[S]=H(b*w*.5+.5),n[S+1]=H(x*w*.5+.5),n[S+2]=H(k*w*.5+.5),n[S+3]=255}return n}function Fe(a,e,t,n,o){const i=new lt(a,e,e,ht,dt);return i.colorSpace=t,i.wrapS=St,i.wrapT=St,i.repeat.set(n,o),i.magFilter=ut,i.minFilter=mt,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function Ee(a,e,t,n,o,i,s,r,c=!1){const h=i.repeatX??1,u=i.repeatY??1,d=i.normalStrength??2.4,p=Vn(n,e,d),l=Fe(t,e,pt,h,u),_=Fe(p,e,Pe,h,u),f=Fe(o,e,Pe,h,u),m=s?Fe(s,e,Pe,h,u):void 0,y=r?Fe(r,e,pt,h,u):void 0,M=[l,_,f];m&&M.push(m),y&&M.push(y),i.registry&&i.registry.trackMany(M);const b={id:a,size:e,map:l,normalMap:_,roughnessMap:f,metalnessMap:m,emissiveMap:y,heightData:c?n:void 0,setRepeat(x,k){for(const w of M)w.repeat.set(x,k);return b},dispose(){for(const x of M)x.dispose()}};return b}function Zn(a={}){const e=a.size??512,t=a.seed??202,n=se(e),o=se(e),i=new Float32Array(e*e),s=8;for(let r=0;r<e;r++){const c=r/e,h=Math.floor(c*s),u=c*s%1,d=ve(h,3,64,t)*.08-.04,p=u<.025||u>.975?1:0;for(let l=0;l<e;l++){const _=l/e,f=me(_,c,12,5,t+11,.55),m=me(_,c,3,3,t+47,.5),y=me(_*.5,c*4,8,3,t+89+h*7,.5),M=(_*2+.25)%1-.5,b=(c*4+.5)%1-.5,x=Math.hypot(M,b*.5),k=x<.032?1-x/.032:0,w=.52+d+(m-.5)*.14+(f-.5)*.12,S=ee(w-p*.14-k*.22),F=ee(.55+(f-.5)*.24+(y-.5)*.1-p*.35-k*.55),E=ee(.68+(1-f)*.2+p*.12),v=(r*e+l)*4;n[v]=H(S*.99),n[v+1]=H(S*.98),n[v+2]=H(S*.95),n[v+3]=255;const A=H(E);o[v]=A,o[v+1]=A,o[v+2]=A,o[v+3]=255,i[r*e+l]=F}}return Ee("architectural-concrete",e,n,i,o,{normalStrength:2.6,...a})}function Yn(a={}){const e=a.size??512,t=a.seed??303,n=a.preset??"fluted-bronze",o=a.flutedRibs??(n==="fluted-bronze"?24:0),s={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[n],r=se(e),c=se(e),h=se(e),u=new Float32Array(e*e);for(let d=0;d<e;d++){const p=d/e;for(let l=0;l<e;l++){const _=l/e,f=me(_*12,p*.35,8,4,t,.52),m=yt(_*48,p*1.5,4,t+41),y=o>0?.5+.5*Math.cos(_*o*Math.PI*2):.5,M=me(_,p,4,3,t+83,.5),b=.86+f*.18+(y-.5)*.14-(1-M)*.06,x=(d*e+l)*4;r[x]=H(s.base[0]*b),r[x+1]=H(s.base[1]*b),r[x+2]=H(s.base[2]*b),r[x+3]=255;const k=ee(s.roughBase+(f-.5)*.14+(m-.5)*.08+(1-y)*.08),w=H(k);c[x]=w,c[x+1]=w,c[x+2]=w,c[x+3]=255;const S=H(ee(s.metal-(1-M)*.08));h[x]=S,h[x+1]=S,h[x+2]=S,h[x+3]=255,u[d*e+l]=ee(.45+y*.42+(f-.5)*.14)}}return Ee(`brushed-metal-${n}`,e,r,u,c,{normalStrength:o>0?3.2:1.6,...a},h)}function Kn(a={}){const e=a.size??512,t=a.seed??404,n=a.cols??4,o=a.rows??4,i=a.includeEmissive??!0,s=se(e),r=se(e),c=se(e),h=i?se(e):void 0,u=new Float32Array(e*e);for(let d=0;d<e;d++){const p=d/e,l=Math.floor(p*o),_=p*o%1;for(let f=0;f<e;f++){const m=f/e,y=Math.floor(m*n),M=m*n%1,b=M<.055||M>.945,x=_<.045||_>.955,k=_<.2,w=b||x,S=me(m,p,6,3,t+19,.45),E=ve(y,l,Math.max(n,o),t+61)>.36?1:0,v=(d*e+f)*4;if(w){s[v]=H(.16),s[v+1]=H(.14),s[v+2]=H(.12),s[v+3]=255;const A=H(.32);r[v]=A,r[v+1]=A,r[v+2]=A,r[v+3]=255;const R=H(.88);c[v]=R,c[v+1]=R,c[v+2]=R,c[v+3]=255,u[d*e+f]=.88}else if(k){s[v]=H(.18+S*.05),s[v+1]=H(.22+S*.05),s[v+2]=H(.26+S*.05),s[v+3]=255;const A=H(.24);r[v]=A,r[v+1]=A,r[v+2]=A,r[v+3]=255;const R=H(.45);c[v]=R,c[v+1]=R,c[v+2]=R,c[v+3]=255,u[d*e+f]=.56}else{s[v]=H(.11+S*.04),s[v+1]=H(.18+S*.05),s[v+2]=H(.24+S*.06),s[v+3]=255;const A=H(.06+S*.04);r[v]=A,r[v+1]=A,r[v+2]=A,r[v+3]=255;const R=H(.15);if(c[v]=R,c[v+1]=R,c[v+2]=R,c[v+3]=255,u[d*e+f]=.25+S*.04,h&&E){const P=ee(.4+.6*((_-.2)/.75)),L=ve(y+7,l+3,32,t+97);h[v]=H(O(.95,1,L)*P*.85),h[v+1]=H(O(.68,.86,L)*P*.85),h[v+2]=H(O(.38,.65,L)*P*.85),h[v+3]=255}}h&&(w||k||!E)&&(h[v]=0,h[v+1]=0,h[v+2]=0,h[v+3]=255)}}return Ee("curtain-wall-mullion",e,s,u,r,{normalStrength:3.4,...a},c,h)}function Dt(a={}){const e=a.size??512,t=a.seed??606,n=a.preset??"smoked-oak",o=a.planks??6,s={"smoked-oak":{light:[.34,.24,.17],dark:[.16,.11,.08],rough:.56},"hinoki-cypress":{light:[.85,.74,.58],dark:[.68,.55,.39],rough:.48},"walnut-slat":{light:[.43,.28,.18],dark:[.21,.13,.08],rough:.44}}[n],r=se(e),c=se(e),h=new Float32Array(e*e);for(let u=0;u<e;u++){const d=u/e;for(let p=0;p<e;p++){const l=p/e,_=Math.floor(l*o),f=l*o%1,m=f<.025||f>.975?1:0,y=ve(_,5,32,t)*3.7,M=me(l*1.5,d*.4,4,4,t+_*13,.52),b=(l*o*1.3+M*2.4+y)*Math.PI*2,x=.5+.5*Math.sin(b),k=yt(l*40,d*4,4,t+71),w=ee(Math.pow(x,.75)*.78+k*.22),S=(u*e+p)*4;r[S]=H(O(s.dark[0],s.light[0],w)*(1-m*.55)),r[S+1]=H(O(s.dark[1],s.light[1],w)*(1-m*.55)),r[S+2]=H(O(s.dark[2],s.light[2],w)*(1-m*.55)),r[S+3]=255;const F=H(ee(s.rough+(1-w)*.18+m*.22));c[S]=F,c[S+1]=F,c[S+2]=F,c[S+3]=255,h[u*e+p]=ee(.55+(w-.5)*.22-m*.5)}}return Ee(`wood-${n}`,e,r,h,c,{normalStrength:2.3,...a})}function $n(a={}){const e=a.size??512,t=a.seed??909,n=a.biome??"alpine-fjord",o=se(e),i=se(e),s=new Float32Array(e*e);for(let u=0;u<e;u++){const d=u/e;for(let p=0;p<e;p++){const l=p/e,_=me(l,d,3,5,t,.52),f=1-Math.abs(me(l,d,5,4,t+41,.5)*2-1),m=f*f,y=me(l,d,18,3,t+89,.5);s[u*e+p]=ee(_*.56+m*.34+y*.1)}}const r=e-1,c=(e&r)===0,h=(u,d)=>{const p=c?u&r:(u%e+e)%e,l=c?d&r:(d%e+e)%e;return s[l*e+p]};for(let u=0;u<e;u++)for(let d=0;d<e;d++){const p=s[u*e+d],l=(h(d+1,u)-h(d-1,u))*e*.18,_=(h(d,u+1)-h(d,u-1))*e*.18,f=ee(Math.hypot(l,_)*1.4);let m=.25,y=.35,M=.22,b=.82;if(n==="tropical-estuary"){const w=ee((p-.18)/.45);m=O(.46,.17,w),y=O(.42,.33,w),M=O(.32,.18,w),m=O(m,.26,f),y=O(y,.25,f),M=O(M,.24,f),b=O(.55,.88,ee(p*1.2))}else if(n==="arid-ridge"){const w=ee((p-.2)/.65);m=O(.58,.44,w),y=O(.44,.34,w),M=O(.31,.27,w),m=O(m,.35,f),y=O(y,.28,f),M=O(M,.24,f),b=.88-f*.14}else{const w=ee((p-.15)/.35),S=ee((p-.72)/.18)*(1-f*.75);m=O(.32,.2,w),y=O(.31,.34,w),M=O(.28,.21,w),m=O(m,.37,f),y=O(y,.38,f),M=O(M,.4,f),m=O(m,.91,S),y=O(y,.93,S),M=O(M,.96,S),b=O(.86,.42,S)}const x=(u*e+d)*4;o[x]=H(m),o[x+1]=H(y),o[x+2]=H(M),o[x+3]=255;const k=H(b);i[x]=k,i[x+1]=k,i[x+2]=k,i[x+3]=255}return Ee(`terrain-${n}`,e,o,s,i,{normalStrength:4,...a},void 0,void 0,!0)}const qn=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,jn=`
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

  float fbm3Sky(vec2 p) {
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

    // 2-layer animated 3-octave FBM smoke/cloud veil with warm solar silver-lining
    if (dir.y > 0.015 && uCloudCoverage > 0.01) {
      vec2 cloudUv = dir.xz / (dir.y + 0.16);
      float layer1 = fbm3Sky(cloudUv * 0.95 + vec2(uTime * 0.008, uTime * 0.004));
      float layer2 = fbm3Sky(cloudUv * 2.15 - vec2(uTime * 0.013, -uTime * 0.006));
      float density = smoothstep(0.50 - uCloudCoverage * 0.18, 0.82, layer1 * 0.68 + layer2 * 0.32);
      float horizonFade = smoothstep(0.015, 0.22, dir.y);
      float silverLining = pow(mu, 7.0) * 0.65 * sunVis;
      vec3 cloudColor = uCloudTint * (0.82 + layer2 * 0.22) + uSunColor * silverLining;
      sky = mix(sky, cloudColor, density * horizonFade * 0.72 * uCloudCoverage);
    }

    // Crisp jittered pinpoint starfield at night (zero blocky grid artifacts)
    if (uStarVisibility > 0.02 && dir.y > 0.04) {
      vec2 starPos = (dir.xz / (dir.y + 0.45)) * 165.0;
      vec2 starCell = floor(starPos);
      vec2 starFrac = fract(starPos);
      float rnd = hash21(starCell);
      if (rnd > 0.986) {
        vec2 jitter = vec2(hash21(starCell + 13.7), hash21(starCell + 41.3)) * 0.68 + 0.16;
        float d = length(starFrac - jitter);
        float pinpoint = smoothstep(0.16, 0.02, d);
        float twinkle = 0.65 + 0.35 * sin(uTime * (2.5 + rnd * 6.0) + rnd * 62.8);
        float starAlpha = smoothstep(0.04, 0.32, dir.y) * uStarVisibility * twinkle * pinpoint;
        vec3 starTint = mix(vec3(0.82, 0.90, 1.0), vec3(1.0, 0.93, 0.82), fract(rnd * 17.3));
        sky += starTint * starAlpha * 1.65;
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
`;function Jn(a=.62){const e=new be({side:Wt,depthWrite:!1,vertexShader:qn,fragmentShader:jn,uniforms:{uTime:{value:0},uSunDirection:{value:new oe(-.85,.24,-.45).normalize()},uSunColor:{value:new V("#ffb464")},uMoonDirection:{value:new oe(.55,.56,.62).normalize()},uZenithColor:{value:new V("#23345e")},uMidSkyColor:{value:new V("#7d566d")},uHorizonColor:{value:new V("#f39c55")},uCloudTint:{value:new V("#ffc184")},uCityGlowColor:{value:new V("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:a}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function Qn(a,e,t){const n=a.uniforms;n.uTime.value=t,n.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),n.uSunColor.value.set(e.sunColorHex),n.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),n.uZenithColor.value.set(e.zenithColorHex),n.uMidSkyColor.value.set(e.midSkyColorHex),n.uHorizonColor.value.set(e.horizonColorHex),n.uCloudTint.value.set(e.cloudTintHex),n.uCityGlowColor.value.set(e.cityGlowColorHex),n.uCityGlowIntensity.value=e.cityGlowIntensity,n.uStarVisibility.value=e.starVisibility,n.uGoldenFactor.value=e.goldenFactor}const ea={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},ta=`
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
`,na=`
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
`;function aa(a={}){const e=a.mode??"fresnel-barrier",t=a.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),n=new be({transparent:!0,depthWrite:e==="von-mises-fea",side:Re,blending:t?en:gt,vertexShader:ta,fragmentShader:na,uniforms:{uTime:{value:0},uFieldMode:{value:ea[e]},uPrimaryColor:{value:new V(a.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new V(a.accentColorHex??"#f59e0b")},uOpacity:{value:a.opacity??.85},uStressScale:{value:a.stressScale??1},uPulseOrigin:{value:new oe(0,0,0)},uPulseRadius:{value:0}}});return n.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,n}function oa(a,e,t){const n=a.uniforms;n.uTime.value=e}const Pt=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function ia(a){let e="unknown",t="unknown";if(a)try{const o=a.getExtension("WEBGL_debug_renderer_info");if(o){const i=a.getParameter(o.UNMASKED_RENDERER_WEBGL),s=a.getParameter(o.UNMASKED_VENDOR_WEBGL);typeof i=="string"&&(e=i),typeof s=="string"&&(t=s)}else{const i=a.getParameter(a.RENDERER),s=a.getParameter(a.VENDOR);typeof i=="string"&&(e=i),typeof s=="string"&&(t=s)}}catch{}return!a||Pt.test(e)||Pt.test(t)?{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:.85,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:110,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:2,shadowMapSize:2048,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function sa(){return{vec3A:new oe,vec3B:new oe,vec3C:new oe,vec3D:new oe,vec2A:new K,vec2B:new K,mat4A:new Ct,mat4B:new Ct,quatA:new dn,colorA:new V,colorB:new V,raycaster:new hn,box3A:new ln,frustumA:new cn}}function Lt(a,e=.05){return!Number.isFinite(a)||a<=0?0:a>e?e:a}function It(a,e){return 1-Math.exp(-Math.max(0,a)*Math.max(0,e))}function ra(a,e,t,n={}){const o=n.resolutionScale??.5,i=a.getSize(new K),s=new un(a),r=new mn(e,t),c=new pn(new K(Math.max(1,Math.floor(i.x*o)),Math.max(1,Math.floor(i.y*o))),n.strength??.28,n.radius??.45,n.threshold??1.05),h=new fn;return s.addPass(r),s.addPass(c),s.addPass(h),{render(u){s.render(u)},setSize(u,d){s.setSize(u,d),c.resolution.set(Math.max(1,Math.floor(u*o)),Math.max(1,Math.floor(d*o)))},dispose(){c.dispose(),h.dispose(),s.dispose()}}}const Xt=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function ca(a){const e=a.getIndex();if(e)return Math.floor(e.count/3);const t=a.getAttribute("position");return t?Math.floor(t.count/3):0}function la(a,e,t){const n=new Set,o=new Set;let i=0,s=!1;a.environment instanceof Ze&&o.add(a.environment.uuid),a.traverse(h=>{if(h.visible&&(h instanceof _n&&h.castShadow&&(s=!0),h instanceof X)){(h.castShadow||h.receiveShadow)&&(s=!0);const u=ca(h.geometry);h instanceof _e?i+=u*h.count:i+=u;const d=Array.isArray(h.material)?h.material:[h.material];for(const p of d){if(!p)continue;if(p instanceof be||p.userData?.tvtCustomShader){const _=typeof p.userData?.tvtCustomShader=="string"?p.userData.tvtCustomShader:p.uuid;n.add(_)}const l=p;for(const _ of Xt){const f=l[_];f instanceof Ze&&o.add(f.uuid)}}}});const r=e.info.render.triangles,c=e.info.render.calls;return{mode:t.mode??"threejs",sceneHasEnvironment:a.environment!==null&&a.environment!==void 0,totalTriangles:r>0?r:i,drawCalls:c,activeCustomShaders:n.size,pbrTextureCount:o.size,hasShadows:e.shadowMap.enabled&&s,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:Math.round(t.fpsRolling*10)/10,disposed:t.disposed}}function ha(a){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=a)}class da{constructor(e){g(this,"container");g(this,"scene");g(this,"camera");g(this,"renderer");g(this,"tierProfile");g(this,"registry",new Xn);g(this,"scratch",sa());g(this,"ownsRenderer");g(this,"mode");g(this,"swiftshaderMinFrameIntervalMs");g(this,"swiftshaderMaxDpr");g(this,"onResizeCallback");g(this,"postProcessor",null);g(this,"activeTier");g(this,"hasRaycast");g(this,"rafId",null);g(this,"frameCallback",null);g(this,"lastTimestampMs",0);g(this,"lastRenderMs",0);g(this,"elapsedSec",0);g(this,"frameCounter",0);g(this,"fpsEma",60);g(this,"frameMsEma",16.6);g(this,"slowFrameStreak",0);g(this,"isDocumentHidden",!1);g(this,"isInViewport",!0);g(this,"isDisposed",!1);g(this,"resizeObserver",null);g(this,"intersectionObserver",null);g(this,"hwDprScale",1);g(this,"isModalPaused",!1);g(this,"resizeRafId",null);g(this,"activeFence",null);g(this,"fenceIssuedAtMs",0);g(this,"scrollingUntilMs",0);g(this,"paceTimerId",null);g(this,"handleScrollBurst",()=>{this.scrollingUntilMs=performance.now()+220});g(this,"handleModalPause",e=>{const t=!!e.detail?.paused;t!==this.isModalPaused&&(this.isModalPaused=t,!t&&!this.isDisposed&&this.handleVisibilityChange())});g(this,"handleVisibilityChange",()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))});g(this,"tick",e=>{if(this.rafId=null,this.isDisposed||this.isModalPaused||this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame();return}if(this.activeFence!==null){const s=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext){const r=s.clientWaitSync(this.activeFence,0,0),c=e-this.fenceIssuedAtMs>160;if(r===s.TIMEOUT_EXPIRED&&!c){this.scheduleNextFrame();return}s.deleteSync(this.activeFence)}this.activeFence=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const t=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const n=t*.001,o=Lt(n,.05);if(this.elapsedSec+=o,t>.5&&t<1e3){this.frameMsEma=this.frameMsEma*.9+t*.1;const s=1e3/Math.max(this.frameMsEma,1);this.fpsEma=this.fpsEma*.85+s*.15,this.activeTier==="high-gpu"&&this.frameMsEma>24?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.stepDownHardwareQuality())):this.slowFrameStreak=0}this.frameCallback?.(o,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(o):this.renderer.render(this.scene,this.camera);const i=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext&&(this.activeFence=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),this.fenceIssuedAtMs=e),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%90===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()});this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??110,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.85,this.onResizeCallback=e.onResize,e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new tn({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const t=this.renderer.getContext();this.tierProfile=ia(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=pt,this.renderer.toneMapping=nn,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?an:on,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const n=this.renderer.domElement;n.classList.add("tvt-webgl-canvas"),n.parentElement||this.container.appendChild(n),this.activeTier==="high-gpu"&&!this.isIntegratedHardwareGpu()&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=ra(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),n=Math.max(1,Math.floor(e.height||this.container.clientHeight||720)),o=typeof window<"u"&&window.devicePixelRatio||1,i=this.activeTier==="high-gpu"?Math.min(o,this.tierProfile.maxDpr):Math.min(o,this.swiftshaderMaxDpr),s=this.activeTier==="high-gpu"?Math.max(.85,Math.min(i,this.isIntegratedHardwareGpu()?1.25:1.5)*this.hwDprScale):i;this.renderer.setPixelRatio(s),this.renderer.setSize(t,n,!1),this.invalidateShadows(),this.camera instanceof Gt&&(this.camera.aspect=t/n,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(t,n),this.onResizeCallback?.(t,n,i)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=Lt(e);return this.elapsedSec+=t,this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=la(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,disposed:this.isDisposed,mode:this.mode});return ha(e),e}isIntegratedHardwareGpu(){return/intel|uhd|iris|radeon\s+graphics|radeon\(tm\)\s+vega|vega\s+\d|mali|adreno|powervr/i.test(this.tierProfile.rendererString||"")}stepDownHardwareQuality(){this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const e=this;if(e.postProcessor){e.postProcessor.dispose(),e.postProcessor=null;return}const t=this.hwDprScale>.86?.85:this.hwDprScale>.73?.72:this.hwDprScale;t<this.hwDprScale&&(this.hwDprScale=t,this.resize())}attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.addEventListener("tvt:pause-bg-webgl",this.handleModalPause)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0})),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.paceTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2&&typeof window<"u"){const e=Math.max(95,this.swiftshaderMinFrameIntervalMs);this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e);return}this.rafId=requestAnimationFrame(this.tick)}}dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.activeFence!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.activeFence),this.activeFence=null}if(typeof document<"u"&&(document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.removeEventListener("tvt:pause-bg-webgl",this.handleModalPause),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof X||e instanceof sn||e instanceof rn){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t){if(!n)continue;const o=n;for(const i of Xt){const s=o[i];s instanceof Ze&&s.dispose()}n.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const e=this.renderer.domElement;e.parentElement===this.container&&this.container.removeChild(e)}this.publishTelemetrySnapshot()}}}function ua(a,e,t,n,o,i=24){o.set(a[0],a[1],a[2]);const s=e.position.distanceTo(o);o.project(e);const r=o.z>1||o.z<-1,c=(o.x*.5+.5)*t,h=(-o.y*.5+.5)*n,u=!r&&c>=-i&&c<=t+i&&h>=-i&&h<=n+i;return{x:c,y:h,ndcX:o.x,ndcY:o.y,visible:u,behindCamera:r,distanceM:s}}class ma{constructor(){g(this,"scratch",new oe)}projectVisiblePins(e,t,n,o,i,s=14){const r=t.maxCompared??3,c=new Set((t.comparedIds??[]).slice(0,r)),h=[];for(const d of e){let p=null;if(t.hoveredId===d.id?p="hovered":t.selectedId===d.id?p="selected":c.has(d.id)&&(p="compared"),!p)continue;const l=ua(d.worldPos,n,o,i,this.scratch);if(!l.visible)continue;const _=d.widthPx??176,f=d.heightPx??48,m=Math.min(Math.max(l.x+18,s),Math.max(s,o-_-s)),y=Math.min(Math.max(l.y-f-14,s),Math.max(s,i-f-s));h.push({anchor:d,role:p,proj:l,w:_,h:f,cx:m,cy:y})}const u=8;for(let d=0;d<4;d++)for(let p=0;p<h.length;p++)for(let l=p+1;l<h.length;l++){const _=h[p],f=h[l],m=Math.min(_.cx+_.w,f.cx+f.w)-Math.max(_.cx,f.cx)+u,y=Math.min(_.cy+_.h,f.cy+f.h)-Math.max(_.cy,f.cy)+u;if(m>0&&y>0){const M=y*.55;_.cy<=f.cy?(_.cy=Math.max(s,_.cy-M),f.cy=Math.min(Math.max(s,i-f.h-s),f.cy+M)):(f.cy=Math.max(s,f.cy-M),_.cy=Math.min(Math.max(s,i-_.h-s),_.cy+M))}}return h.map(d=>({id:d.anchor.id,anchorX:d.proj.x,anchorY:d.proj.y,cardX:d.cx,cardY:d.cy,widthPx:d.w,heightPx:d.h,role:d.role,title:d.anchor.title,subtitle:d.anchor.subtitle,badge:d.anchor.badge}))}}const ae=128,Z=ae*.5,Et=112,Ge=38,ke=[25,-24],Te=[34,-34];function pa(a){return a-Math.floor(a)}function Be(a,e){const t=Math.sin(a*127.1+e*311.7)*43758.5453123;return pa(t)}function Ve(a,e){const t=Math.floor(a),n=Math.floor(e),o=a-t,i=e-n,s=o*o*(3-2*o),r=i*i*(3-2*i),c=Be(t,n),h=Be(t+1,n),u=Be(t,n+1),d=Be(t+1,n+1);return c+(h-c)*s+(u-c)*r+(c-h-u+d)*s*r}function fa(a,e){let t=0,n=.55,o=1;for(let i=0;i<4;i++){const s=Ve(a*o+17.3*i,e*o-11.7*i),r=1-Math.abs(s*2-1);t+=r*r*n,o*=2.08,n*=.48}return t}function wt(a,e){const t=6.5+a*.42+Math.sin(a*.085+.4)*7.5+Math.cos(a*.04)*3.2;return Math.abs(e-t)}function $(a,e,t=16){const n=.52+Math.max(0,Math.min(45,t))/45*.92,o=(a*.145-e*.155)*n,i=5.8*fa(a*.026+3.1,e*.026+1.4)+2.4*Math.sin(a*.068+.55)*Math.cos(e*.062-.35),s=.95*Math.sin(a*.19-e*.14)+.52*Math.cos(a*.31+e*.27),r=wt(a,e),c=-4.6*Math.exp(-Math.pow(r/6.8,2)),h=Math.min(1,Math.hypot(a,e)/Z),u=Math.atan2(e,a),d=.55+.45*Math.sin(u*5+.8)*Math.cos(u*3-.4),p=Math.max(0,(h-.58)/.42),l=p*p*(3-2*p)*7.8*d,_=Math.hypot(a-Te[0],e-Te[1]),f=3.8*Math.exp(-Math.pow(_/11.5,2)),m=Math.hypot(a-ke[0],e-ke[1]),y=Math.exp(-Math.pow(m/9,2)),M=2.6+o+i+s+c+l+f,b=6.2+n*4.8,x=M*(1-y*.58)+b*(y*.58);return Math.max(-2.8,x)}function Ne(a,e,t=16){const o=$(a,e,t),i=$(a-.75,e,t),s=$(a+.75,e,t),r=$(a,e-.75,t),c=$(a,e+.75,t),h=(s-i)/(2*.75),u=(c-r)/(2*.75),d=-h,p=1,l=-u,_=1/Math.hypot(d,p,l),f=Math.hypot(h,u),m=Math.min(44,Math.max(0,Math.atan(f)*180/Math.PI));return{normal:[d*_,p*_,l*_],localSlopeDeg:m,elevation:o}}function ye(a){const e=Math.round(a*255);return e<0?0:e>255?255:e}function _a(a=16,e=512,t){const n=new Float32Array(e*e);let o=1/0,i=-1/0;for(let l=0;l<e;l++){const f=(l/(e-1)-.5)*ae;for(let m=0;m<e;m++){const M=(m/(e-1)-.5)*ae,b=$(M,f,a);n[l*e+m]=b,b<o&&(o=b),b>i&&(i=b)}}const s=Math.max(i-o,1),r=ae/(e-1),c=new Uint8Array(new ArrayBuffer(e*e*4)),h=new Uint8Array(new ArrayBuffer(e*e*4)),u=(l,_)=>{const f=l<0?0:l>=e?e-1:l,m=_<0?0:_>=e?e-1:_;return n[m*e+f]};for(let l=0;l<e;l++){const f=(l/(e-1)-.5)*ae;for(let m=0;m<e;m++){const M=(m/(e-1)-.5)*ae,b=u(m,l),x=u(m-1,l),k=u(m+1,l),w=u(m,l-1),S=u(m,l+1),F=(k-x)/(2*r),E=(S-w)/(2*r),v=(Ve(M*.72+4.1,f*.72-2.3)-.5)*.22,A=(Ve(M*.72-9.4,f*.72+6.7)-.5)*.22,R=-(F+v),P=1,L=-(E+A),z=1/Math.hypot(R,P,L),W=(b-o)/s,U=Math.min(1,Math.hypot(F,E)*1.45),B=(x+k+w+S-4*b)/(r*r),D=(Ve(M*.16,f*.16)-.5)*.28,I=Math.max(0,Math.min(1,.5-B*1.8+D)),G=wt(M,f),Y=Math.max(0,Math.min(1,1-G/8.5)),N=(l*e+m)*4;c[N]=ye(W),c[N+1]=ye(U),c[N+2]=ye(I),c[N+3]=ye(Y),h[N]=ye(R*z*.5+.5),h[N+1]=ye(P*z*.5+.5),h[N+2]=ye(L*z*.5+.5),h[N+3]=255}}const d=new lt(c,e,e,ht,dt);d.colorSpace=Pe,d.wrapS=We,d.wrapT=We,d.magFilter=ut,d.minFilter=mt,d.generateMipmaps=!0,d.needsUpdate=!0;const p=new lt(h,e,e,ht,dt);return p.colorSpace=Pe,p.wrapS=We,p.wrapT=We,p.magFilter=ut,p.minFilter=mt,p.generateMipmaps=!0,p.needsUpdate=!0,t?.trackMany([d,p]),{splatDataTexture:d,normalDataTexture:p,minHeight:o,maxHeight:i,dispose(){d.dispose(),p.dispose()}}}function Ht(a,e){const t=a.attributes.position;for(let n=0;n<t.count;n++){const o=t.getX(n),i=t.getZ(n);t.setY(n,$(o,i,e))}t.needsUpdate=!0,a.computeVertexNormals()}const rt={visual:0,flir:1,byram:2,spotting:3};function va(a,e=.68,t="summer"){const n=vt(a,t,38.74),o=Math.max(0,Math.min(1,e)),i=(1-n.nightFactor)*o,s=(d,p,l)=>{const _=parseInt(d.replace("#",""),16),f=parseInt(p.replace("#",""),16),m=_>>16&255,y=_>>8&255,M=_&255,b=f>>16&255,x=f>>8&255,k=f&255,w=Math.round(m+(b-m)*l),S=Math.round(y+(x-y)*l),F=Math.round(M+(k-M)*l);return`#${w.toString(16).padStart(2,"0")}${S.toString(16).padStart(2,"0")}${F.toString(16).padStart(2,"0")}`},r=n.nightFactor>.6?s(n.horizonColorHex,"#2c1e24",o*.45):s(n.horizonColorHex,"#e27d42",i*.48),c=n.nightFactor>.6?s(n.midSkyColorHex,"#181829",o*.3):s(n.midSkyColorHex,"#99523f",i*.42),h=n.nightFactor>.6?n.zenithColorHex:s(n.zenithColorHex,"#2c2944",i*.35),u=n.nightFactor>.6?s(n.cloudTintHex,"#4a2e33",o*.4):s(n.cloudTintHex,"#f29f64",i*.45);return{...n,zenithColorHex:h,midSkyColorHex:c,horizonColorHex:r,fogColorHex:r,cloudTintHex:u,fogDensity:.0022+.0012*o}}const ga=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vTerrainUv;
  varying float vDistToCam;

  uniform float uTerrainWorldSize;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vTerrainUv = (wp.xz / uTerrainWorldSize) + vec2(0.5);
    vDistToCam = length(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ma=`
  uniform sampler2D uSplatMap;
  uniform sampler2D uNormalMap;
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;

  // Rothermel coupled fire ellipse uniforms (world units)
  uniform vec2 uIgnitionXZ;
  uniform vec2 uWindDir;          // unit vector (ux, uz) in world XZ
  uniform float uFireHead;        // active head radius (contained) in world units
  uniform float uFireHeadUncont;  // uncontained head radius (for P90 / breach ghost)
  uniform float uFireBack;        // active backing radius in world units
  uniform float uLbRatio;         // Anderson L/B(U) aspect ratio
  uniform float uByramNorm;       // normalized Byram intensity [0..1]
  uniform float uExtinguished;    // 1.0 when moisture >= M_x

  // Phos-Chek crimson-magenta aerial retardant barrier (world XZ)
  uniform float uRetardantActive;
  uniform float uRetardantDist;   // downwind distance along wind vector
  uniform vec2 uRetardantCenter;  // world XZ anchor center (click-painted ridge)
  uniform vec2 uRetardantTangent; // unit tangent along barrier line
  uniform float uRetardantHalfLen;
  uniform float uRetardantWidth;
  uniform float uRetardantCoverageNorm; // 0..1 from L1..L8
  uniform float uSpottingRadius;  // downwind spotting distance in world units

  // Tactical overlay: 0=visual, 1=flir, 2=byram, 3=spotting
  uniform int uOverlayMode;
  uniform float uContourStrength;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vTerrainUv;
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

  // 2-octave fast fire-edge perturbation (SwiftShader 60 FPS safe)
  float fbm2(vec2 p) {
    return 0.62 * vnoise(p) + 0.38 * vnoise(p * 2.13 + vec2(4.7, -3.1));
  }

  // Ironbow FLIR Thermal IR palette (cold obsidian -> royal indigo -> magenta -> amber -> white-hot)
  vec3 flirIronbow(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 c0 = vec3(0.03, 0.05, 0.14);
    vec3 c1 = vec3(0.18, 0.10, 0.42);
    vec3 c2 = vec3(0.76, 0.16, 0.46);
    vec3 c3 = vec3(0.98, 0.56, 0.12);
    vec3 c4 = vec3(1.00, 0.98, 0.88);
    if (t < 0.25) return mix(c0, c1, t / 0.25);
    if (t < 0.52) return mix(c1, c2, (t - 0.25) / 0.27);
    if (t < 0.80) return mix(c2, c3, (t - 0.52) / 0.28);
    return mix(c3, c4, (t - 0.80) / 0.20);
  }

  void main() {
    vec4 splat = texture2D(uSplatMap, clamp(vTerrainUv, 0.002, 0.998));
    vec3 bakedN = normalize(texture2D(uNormalMap, clamp(vTerrainUv, 0.002, 0.998)).xyz * 2.0 - 1.0);
    vec3 N = normalize(mix(normalize(vWorldNormal), bakedN, 0.72));
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);

    float elev = splat.r;
    float slope = splat.g;
    float curv = splat.b;
    float creek = splat.a;

    // 1. Physically Linear-Space Sierra Nevada Biome Splatting (rendered through ACESFilmic + sRGB)
    vec3 riparianMoss = vec3(0.024, 0.072, 0.022);
    vec3 chaparralOlive = vec3(0.088, 0.082, 0.032);
    vec3 pineDuff = vec3(0.028, 0.056, 0.022);
    vec3 graniteWarm = vec3(0.145, 0.132, 0.118);
    vec3 graniteRidge = vec3(0.245, 0.228, 0.208);
    vec3 creekBed = vec3(0.014, 0.042, 0.068);

    vec3 biome = mix(chaparralOlive, pineDuff, smoothstep(0.18, 0.56, elev));
    biome = mix(biome, riparianMoss, smoothstep(0.24, 0.72, creek));
    // Exposed striated Sierra granite cliffs on steep slopes & high elevation ridges
    float rockMask = clamp(smoothstep(0.30, 0.64, slope) + smoothstep(0.64, 0.90, elev) * 0.78, 0.0, 1.0);
    float strata = 0.80 + 0.20 * sin(vWorldPos.y * 2.8 + curv * 6.5);
    vec3 rockCol = mix(graniteWarm, graniteRidge, smoothstep(0.42, 0.88, elev)) * strata;
    biome = mix(biome, rockCol, rockMask);
    // Subtle warm sunlit lichen highlights on ridge crests
    biome += vec3(0.022, 0.018, 0.010) * smoothstep(0.60, 0.92, curv) * (1.0 - creek);
    // Creek channel water bed
    float creekChannel = smoothstep(0.74, 0.94, creek);
    biome = mix(biome, creekBed, creekChannel * 0.82);

    // 2. Rothermel Elliptical Fire Coordinates (aligned to uWindDir & uLbRatio)
    vec2 rel = vWorldPos.xz - uIgnitionXZ;
    vec2 perp = vec2(-uWindDir.y, uWindDir.x);
    float along = dot(rel, uWindDir);
    float across = dot(rel, perp);

    float aActive = max(0.35, 0.5 * (uFireHead + uFireBack));
    float bActive = max(0.30, aActive / max(uLbRatio, 1.0));
    float cShift = 0.5 * (uFireHead - uFireBack);

    float edgeJitter = (fbm2(vWorldPos.xz * 0.16 + vec2(uTime * 0.04, -uTime * 0.03)) - 0.5) * 0.13;
    float qx = (along - cShift) / aActive;
    float qy = across / bActive;
    float ellipDist = sqrt(qx * qx + qy * qy) + edgeJitter;

    // Uncontained reference perimeter (for subtle forecast ghost line)
    float aUncont = max(0.35, 0.5 * (uFireHeadUncont + uFireBack));
    float bUncont = max(0.30, aUncont / max(uLbRatio, 1.0));
    float cShiftU = 0.5 * (uFireHeadUncont - uFireBack);
    float uEllipDist = length(vec2((along - cShiftU) / aUncont, across / bUncont));

    // 3. Phos-Chek Crimson-Magenta Retardant Line Geometry (curved ridge barrier)
    vec2 relRet = vWorldPos.xz - uRetardantCenter;
    vec2 retNorm = vec2(-uRetardantTangent.y, uRetardantTangent.x);
    // Ensure retNorm points roughly downwind
    if (dot(retNorm, uWindDir) < 0.0) {
      retNorm = -retNorm;
    }
    float retTangProj = dot(relRet, uRetardantTangent);
    float retNormProj = dot(relRet, retNorm);
    // Slight convex tactical arc curving back along fire flanks
    float tangFrac = clamp(retTangProj / max(uRetardantHalfLen, 1.0), -1.4, 1.4);
    float arcBow = -0.14 * uRetardantHalfLen * tangFrac * tangFrac;
    float signedBarrierDist = retNormProj - arcBow;
    float withinSpan = 1.0 - smoothstep(uRetardantHalfLen * 0.82, uRetardantHalfLen * 1.06, abs(retTangProj));
    float retBand = uRetardantActive * withinSpan *
      (1.0 - smoothstep(uRetardantWidth * 0.45, uRetardantWidth * 1.18, abs(signedBarrierDist)));

    // Fire attenuation strictly behind/across the painted Phos-Chek ridge barrier
    float behindBarrier = uRetardantActive * withinSpan * smoothstep(-uRetardantWidth * 0.3, uRetardantWidth * 0.8, signedBarrierDist);
    float barrierHoldFactor = mix(1.0, 1.0 - (0.72 + 0.24 * uRetardantCoverageNorm), behindBarrier);

    // Burn scar & active firefront ring
    float activeFire = (1.0 - uExtinguished);
    float effectiveEllip = ellipDist + behindBarrier * (0.48 * uRetardantCoverageNorm + 0.22);
    float burnedMask = activeFire * (1.0 - smoothstep(0.92, 1.04, effectiveEllip));
    float frontRing = activeFire * barrierHoldFactor *
      smoothstep(0.76, 0.96, effectiveEllip) * (1.0 - smoothstep(0.97, 1.12, effectiveEllip));
    float smolderRing = activeFire * smoothstep(0.45, 0.94, effectiveEllip) * (1.0 - smoothstep(0.94, 1.03, effectiveEllip));

    // Apply deep linear-space volcanic blackened char scar & glowing ember fissures
    float coalNoise = fbm2(vWorldPos.xz * 0.52 - uWindDir * uTime * 0.14);
    vec3 charAsh = mix(vec3(0.006, 0.005, 0.005), vec3(0.022, 0.014, 0.011), coalNoise);
    biome = mix(biome, charAsh, burnedMask * 0.98);

    // Apply vivid saturated linear-space USFS Phos-Chek LC95A iron-oxide crimson-magenta retardant stain
    vec3 phosChekDeep = vec3(0.28, 0.008, 0.075);
    vec3 phosChekBright = vec3(0.68, 0.024, 0.185);
    float slurryVar = 0.55 + 0.45 * coalNoise;
    vec3 phosChekCol = mix(phosChekDeep, phosChekBright, slurryVar * (0.55 + 0.45 * uRetardantCoverageNorm));
    biome = mix(biome, phosChekCol, retBand * 0.92);

    // 4. Lighting (Crisp directional sunset modeling + hemisphere bounce + creek glint + localized firelight)
    float NdotL = max(dot(N, L), 0.0);
    float hemi = 0.5 + 0.5 * N.y;
    vec3 ambient = mix(uAmbientGround * 0.55, uAmbientSky * 0.72, hemi) * (0.56 + 0.34 * (1.0 - uNightFactor));
    vec3 sunContrib = uSunColor * NdotL * (1.42 - 1.05 * uNightFactor);

    // Creek Fresnel water glint
    vec3 H = normalize(V + L);
    float creekSpec = pow(max(dot(N, H), 0.0), 72.0) * creekChannel * (1.0 - uNightFactor * 0.65);

    vec3 lit = biome * (ambient + sunContrib) + uSunColor * creekSpec * 1.1;

    // Single-pass HDR incandescent firefront emission + localized perimeter firelight bounce (black interior preserved!)
    float flicker = 0.82 + 0.18 * sin(uTime * 6.4 + vWorldPos.x * 0.7 + vWorldPos.z * 0.6);
    float emberPulse = smoothstep(0.54, 0.88, coalNoise) * smolderRing;
    vec3 fireCore = mix(vec3(1.85, 0.28, 0.02), vec3(3.15, 1.38, 0.18), clamp(uByramNorm * 0.65 + flicker * 0.35, 0.0, 1.0));
    lit += fireCore * frontRing * (1.15 + uByramNorm * 0.95) * flicker;
    lit += vec3(1.10, 0.18, 0.02) * emberPulse * 0.65 * barrierHoldFactor;

    // Localized firelight bounce strictly hugging the active fire perimeter (decays both inward & outward!)
    float perimDelta = effectiveEllip - 1.0;
    float nearFireBounce = activeFire * exp(-perimDelta * perimDelta * 26.0) * (0.45 + 0.55 * uByramNorm);
    lit += vec3(0.75, 0.18, 0.02) * nearFireBounce * 0.52 * barrierHoldFactor;

    // Crisp topographic elevation iso-contours
    float contourWave = abs(fract(vWorldPos.y * 0.55) - 0.5);
    float contourLine = 1.0 - smoothstep(0.012, 0.042, contourWave);
    lit = mix(lit, lit + vec3(0.045, 0.040, 0.032), contourLine * uContourStrength * 0.42);

    // Subtle uncontained forecast P90 reference dashed contour on terrain
    float uncontRing = activeFire * uRetardantActive *
      (1.0 - smoothstep(0.0, 0.032, abs(uEllipDist - 1.0))) *
      step(0.45, fract((along + across) * 0.35));
    lit = mix(lit, vec3(1.0, 0.52, 0.14), uncontRing * 0.55);

    // 5. Tactical Overlay Modes (1: FLIR Thermal IR, 2: Byram kW/m Heat, 3: Spotting Cone)
    if (uOverlayMode == 1) {
      // Airborne FLIR Thermal IR
      float baseTemp = 0.06 + elev * 0.08 + (1.0 - creekChannel) * 0.04;
      float scarTemp = burnedMask * (0.36 + 0.18 * coalNoise);
      float frontTemp = frontRing * (0.80 + 0.20 * flicker);
      float cooledRetardant = retBand * 0.26;
      float thermal = clamp(baseTemp + scarTemp + frontTemp - cooledRetardant, 0.02, 1.0);
      vec3 irCol = flirIronbow(thermal);
      // Crisp FLIR isotherm contour lines
      irCol += vec3(0.24, 0.22, 0.30) * contourLine * 0.42;
      // Mark Phos-Chek cold thermal line clearly in deep cyan-blue
      irCol = mix(irCol, vec3(0.06, 0.72, 0.96), retBand * 0.68);
      lit = irCol;
    } else if (uOverlayMode == 2) {
      // Byram kW/m Fireline Heat Flux contours
      float heatField = activeFire * exp(-pow(max(effectiveEllip - 0.88, 0.0) * 2.2, 2.0)) * (0.35 + 0.65 * uByramNorm) * barrierHoldFactor;
      float bands = 1.0 - smoothstep(0.02, 0.08, abs(fract(heatField * 6.0) - 0.5));
      vec3 heatCol = mix(vec3(0.14, 0.45, 0.92), vec3(0.98, 0.22, 0.08), clamp(heatField * 1.4, 0.0, 1.0));
      lit = mix(lit * 0.76, heatCol * (0.95 + bands * 0.55), clamp(heatField * 1.35 + frontRing * 0.6, 0.0, 0.88));
      lit = mix(lit, vec3(0.92, 0.18, 0.48), retBand * 0.88);
    } else if (uOverlayMode == 3) {
      // Downwind Ember Spotting Cone receptor projection
      float spotCenter = uFireHead + max(2.2, uSpottingRadius * 0.58);
      float spotRx = max(1.8, uSpottingRadius * 0.46);
      float spotRy = max(1.4, spotRx * 0.54);
      float spotD = length(vec2((along - spotCenter) / spotRx, across / spotRy));
      float spotFill = activeFire * (1.0 - smoothstep(0.75, 1.04, spotD));
      float spotEdge = activeFire * (1.0 - smoothstep(0.0, 0.055, abs(spotD - 1.0)));
      float scanPulse = 0.65 + 0.35 * sin(along * 0.85 - uTime * 3.8);
      lit = mix(lit, vec3(1.0, 0.64, 0.12), spotFill * 0.38 * scanPulse + spotEdge * 0.78);
    }

    // 6. Analytic Distance Haze locked 1:1 to AtmosphericSkyGLSL uHorizonColor (ZERO horizon seam, crisp near/mid terrain!)
    float farDist = max(0.0, vDistToCam - 62.0);
    float fogFactor = 1.0 - exp(-pow(farDist * (uFogDensity * 2.2), 1.45));
    vec3 fogTarget = uOverlayMode == 1 ? vec3(0.03, 0.05, 0.13) : uHorizonColor;
    // Soft radial outer terrain skirt dissolves invisibly into sunset haze
    float edgeFade = smoothstep(0.43, 0.50, max(abs(vTerrainUv.x - 0.5), abs(vTerrainUv.y - 0.5)));
    float totalHaze = clamp(max(fogFactor * 0.88, edgeFade * 0.96), 0.0, 0.98);
    lit = mix(lit, fogTarget, totalHaze);

    gl_FragColor = vec4(lit, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ya(a,e){const t=new be({vertexShader:ga,fragmentShader:Ma,uniforms:{uSplatMap:{value:a},uNormalMap:{value:e},uTerrainWorldSize:{value:ae},uTime:{value:0},uSunDirection:{value:new oe(-.78,.25,-.56).normalize()},uSunColor:{value:new V("#ffad60")},uAmbientSky:{value:new V("#c28c7a")},uAmbientGround:{value:new V("#3b2d26")},uHorizonColor:{value:new V("#e2864b")},uFogDensity:{value:.0046},uNightFactor:{value:0},uIgnitionXZ:{value:new K(-16,16)},uWindDir:{value:new K(.707,-.707)},uFireHead:{value:18},uFireHeadUncont:{value:26},uFireBack:{value:4.5},uLbRatio:{value:2.11},uByramNorm:{value:.72},uExtinguished:{value:0},uRetardantActive:{value:1},uRetardantDist:{value:18},uRetardantCenter:{value:new K(-3.3,3.3)},uRetardantTangent:{value:new K(.707,.707)},uRetardantHalfLen:{value:16},uRetardantWidth:{value:2.6},uRetardantCoverageNorm:{value:.625},uSpottingRadius:{value:9},uOverlayMode:{value:0},uContourStrength:{value:.55}}});return t.userData.tvtCustomShader="TerrainSplatFogGLSL",t}const wa=`
  uniform float uTime;
  uniform float uFlameHeight;
  uniform vec2 uWindDir;
  uniform float uWindLean;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vFlameProgress;

  void main() {
    vUv = uv;
    vFlameProgress = uv.y;

    // Dynamic wind-driven flame lean + harmonic tongue sway (zero CPU vertex loop in rAF)
    vec3 pos = position;
    float sway = sin(uTime * 5.2 + uv.x * 37.7) * 0.24 + cos(uTime * 8.4 - uv.x * 62.8) * 0.12;
    float leanFactor = uv.y * uv.y;
    pos.x += (uWindDir.x * uWindLean + sway * 0.65) * leanFactor * uFlameHeight;
    pos.z += (uWindDir.y * uWindLean + sway * 0.65) * leanFactor * uFlameHeight;
    pos.y += sway * 0.14 * uv.y * uFlameHeight;

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ba=`
  uniform float uTime;
  uniform float uByramNorm;
  uniform float uExtinguished;
  uniform float uRetardantActive;
  uniform vec2 uRetardantCenter;
  uniform vec2 uRetardantTangent;
  uniform vec2 uWindDir;
  uniform float uRetardantHalfLen;
  uniform float uRetardantWidth;
  uniform float uRetardantCoverageNorm;
  uniform int uOverlayMode;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vFlameProgress;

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

  // 2-octave upward-curling flame turbulence (strict SwiftShader 2-3 octave cap)
  float curlFlame2(vec2 p, float t) {
    vec2 q = p + vec2(sin(p.y * 2.2 - t * 3.1) * 0.25, -t * 1.85);
    float n1 = vnoise(q * 3.2);
    vec2 q2 = q * 2.1 + vec2(n1 * 0.65, -t * 1.4);
    float n2 = vnoise(q2 * 3.2);
    return n1 * 0.62 + n2 * 0.38;
  }

  void main() {
    if (uExtinguished > 0.5) {
      discard;
    }

    // Evaluate Phos-Chek suppression mask directly in world XZ
    vec2 relRet = vWorldPos.xz - uRetardantCenter;
    vec2 retNorm = vec2(-uRetardantTangent.y, uRetardantTangent.x);
    if (dot(retNorm, uWindDir) < 0.0) {
      retNorm = -retNorm;
    }
    float retTang = dot(relRet, uRetardantTangent);
    float retN = dot(relRet, retNorm);
    float tangFrac = clamp(retTang / max(uRetardantHalfLen, 1.0), -1.4, 1.4);
    float arcBow = -0.14 * uRetardantHalfLen * tangFrac * tangFrac;
    float signedDist = retN - arcBow;
    float inSpan = 1.0 - smoothstep(uRetardantHalfLen * 0.85, uRetardantHalfLen * 1.08, abs(retTang));
    float suppressed = uRetardantActive * inSpan *
      smoothstep(-uRetardantWidth * 0.55, uRetardantWidth * 0.55, signedDist) *
      (0.75 + 0.25 * uRetardantCoverageNorm);

    // 2-octave buoyant flame curtain shape
    float turb = curlFlame2(vec2(vUv.x * 16.0, vFlameProgress * 1.8), uTime * (1.2 + uByramNorm * 0.9));
    float flameReach = (0.58 + 0.52 * turb) * (1.0 - suppressed * 0.78);
    float shapeMask = smoothstep(flameReach, flameReach - 0.34, vFlameProgress);
    float baseFade = smoothstep(0.0, 0.09, vFlameProgress);
    float alpha = shapeMask * baseFade;

    if (alpha < 0.03) {
      discard;
    }

    // Blackbody HDR fire ramp: incandescent amber-gold base -> blazing fiery orange -> crimson -> curling smoke crown
    float heat = clamp((1.0 - vFlameProgress / max(flameReach, 0.15)) * (0.72 + 0.45 * turb), 0.0, 1.0);
    vec3 colSmoke = vec3(0.15, 0.10, 0.09);
    vec3 colCrimson = vec3(1.38, 0.18, 0.02);
    vec3 colAmber = vec3(2.45, 0.78, 0.08);
    vec3 colWhiteHot = vec3(3.10, 2.25, 0.82);

    vec3 flameCol = mix(colSmoke, colCrimson, smoothstep(0.04, 0.34, heat));
    flameCol = mix(flameCol, colAmber, smoothstep(0.32, 0.68, heat));
    flameCol = mix(flameCol, colWhiteHot, smoothstep(0.70, 0.98, heat));

    // Where Phos-Chek suppresses flames, transition to steamy pink-grey vapor
    vec3 steamCol = vec3(0.68, 0.46, 0.54);
    flameCol = mix(flameCol, steamCol, suppressed * 0.85);

    // Airborne FLIR Thermal IR renders flame wall incandescent white-gold
    if (uOverlayMode == 1) {
      flameCol = mix(vec3(0.92, 0.24, 0.42), vec3(2.8, 2.7, 2.2), heat);
      flameCol = mix(flameCol, vec3(0.18, 0.52, 0.82), suppressed * 0.85);
    }

    gl_FragColor = vec4(flameCol, clamp(alpha * (0.86 - suppressed * 0.45), 0.0, 0.96));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function xa(){const a=new be({transparent:!0,depthWrite:!1,side:Re,blending:gt,vertexShader:wa,fragmentShader:ba,uniforms:{uTime:{value:0},uFlameHeight:{value:4.5},uWindDir:{value:new K(.707,-.707)},uWindLean:{value:.35},uByramNorm:{value:.72},uExtinguished:{value:0},uRetardantActive:{value:1},uRetardantCenter:{value:new K(-3.3,3.3)},uRetardantTangent:{value:new K(.707,.707)},uRetardantHalfLen:{value:16},uRetardantWidth:{value:2.6},uRetardantCoverageNorm:{value:.625},uOverlayMode:{value:0}}});return a.userData.tvtCustomShader="WildfireFrontGLSL",a}const Sa=`
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ca=`
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uEdgeColor;
  uniform float uOpacity;
  uniform int uOverlayMode;

  varying vec2 vUv;
  varying vec3 vWorldPos;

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

  // 2-octave continuous falling aerosol mist (SwiftShader 60 FPS safe, zero periodic bands)
  float mist2(vec2 p, float t) {
    float n1 = vnoise(p * vec2(2.6, 3.2) + vec2(t * 0.45, -t * 2.1));
    float n2 = vnoise(p * vec2(5.8, 6.4) + vec2(-t * 0.3, -t * 3.4) + n1 * 0.7);
    return n1 * 0.62 + n2 * 0.38;
  }

  void main() {
    // vUv.x: 0 = VLAT belly release nozzle, 1 = trailing mist tail
    // vUv.y: 1 = top at aircraft belly, 0 = ground ridge impact (PlaneGeometry UV)
    float dropFrac = 1.0 - vUv.y;
    float mist = mist2(vec2(vUv.x * 1.8, dropFrac * 1.6), uTime);

    // Continuous cohesive sheet envelope: crisp release stream -> billowing aerosol drape -> soft trailing tail
    float leadFade = smoothstep(0.0, 0.07, vUv.x);
    float trailFade = 1.0 - smoothstep(0.62, 1.0, vUv.x);
    float topFade = smoothstep(0.0, 0.12, dropFrac);
    float bottomFade = 1.0 - smoothstep(0.88, 1.0, dropFrac) * 0.45;

    // Cohesive body density modulated gently by aerosol billows (no hard vertical gaps!)
    float body = (0.64 + 0.36 * mist) * leadFade * trailFade * topFade * bottomFade;
    float alpha = clamp(body * uOpacity, 0.0, 0.90);
    if (alpha < 0.02) {
      discard;
    }

    // Rich crimson-magenta slurry core with sunlit coral-rose spray rim
    float rim = smoothstep(0.42, 0.85, mist) * (0.4 + 0.6 * dropFrac);
    vec3 col = mix(uCoreColor, uEdgeColor, rim);

    // Airborne FLIR Thermal IR renders cold liquid slurry crisp cyan-blue
    if (uOverlayMode == 1) {
      col = mix(vec3(0.06, 0.48, 0.88), vec3(0.28, 0.84, 1.0), rim);
    }

    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ka(){const a=new be({transparent:!0,depthWrite:!1,side:Re,blending:gt,vertexShader:Sa,fragmentShader:Ca,uniforms:{uTime:{value:0},uCoreColor:{value:new V("#c81450")},uEdgeColor:{value:new V("#ff5e8e")},uOpacity:{value:.84},uOverlayMode:{value:0}}});return a.userData.tvtCustomShader="PhosChekCurtainGLSL",a}const Se={hero:{pos:[-43,18,42],target:[8,9.6,-9]},ridge:{pos:[24,15.8,35],target:[6,9.4,-8]},flir:{pos:[2,74,18],target:[2,4.5,-3]}};function Ue(a){let e=a|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ta(){const a=[{yBase:.72,height:1.55,radius:1.02,radialSegs:8},{yBase:1.58,height:1.48,radius:.78,radialSegs:8},{yBase:2.42,height:1.38,radius:.5,radialSegs:8}],e=[],t=[],n=[];for(let i=0;i<a.length;i++){const s=a[i],r=i*.52,c=s.yBase+s.height,h=Math.hypot(s.radius,s.height),u=s.radius/h,d=s.height/h;for(let p=0;p<s.radialSegs;p++){const l=r+p/s.radialSegs*Math.PI*2,_=r+(p+1)/s.radialSegs*Math.PI*2,f=(l+_)*.5,m=Math.cos(l)*s.radius,y=Math.sin(l)*s.radius,M=Math.cos(_)*s.radius,b=Math.sin(_)*s.radius,x=(p%2===0?-.07:.03)*s.radius;e.push(0,c,0,M,s.yBase+x,b,m,s.yBase+x,y);const k=Math.cos(f)*d,w=Math.sin(f)*d;t.push(k,u,w,Math.cos(_)*d,u,Math.sin(_)*d,Math.cos(l)*d,u,Math.sin(l)*d);const S=p/s.radialSegs,F=(p+1)/s.radialSegs,E=i/a.length,v=(i+1)/a.length;n.push((S+F)*.5,v,F,E,S,E)}}const o=new Nt;return o.setAttribute("position",new nt(e,3)),o.setAttribute("normal",new nt(t,3)),o.setAttribute("uv",new nt(n,2)),o}function Ra(a,e,t,n){const o=new Ut;o.name="dc10-vlat-hero";const i=[new K(.01,-4.6),new K(.28,-3.5),new K(.5,-2.2),new K(.58,-.8),new K(.6,1.8),new K(.54,3.1),new K(.36,3.9),new K(.15,4.35),new K(.01,4.55)],s=new kn(i,14);s.rotateX(Math.PI/2);const r=new X(s,a);r.castShadow=!0,o.add(r);const c=new Ce(.615,.615,3.6,12,1,!0,-.5,1);c.rotateX(Math.PI/2);const h=new X(c,e);h.position.set(0,.04,.5),o.add(h);const u=new Ce(.45,.52,.65,10,1,!1,-.85,1.7);u.rotateX(Math.PI/2);const d=new X(u,n);d.position.set(0,.14,3.35),o.add(d);const p=new Tn(.34,3.1,6,10);p.rotateX(Math.PI/2);const l=new X(p,e);l.position.set(0,-.58,.15),l.castShadow=!0,o.add(l);const _=new at;_.moveTo(.42,1.05),_.lineTo(4.95,-1.35),_.lineTo(4.95,-1.88),_.lineTo(.42,-.72),_.closePath();const f={depth:.11,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1},m=new ot(_,f);m.rotateX(Math.PI/2);const y=new X(m,a);y.position.set(0,-.05,.35),y.rotation.z=.065,y.castShadow=!0,o.add(y);const M=y.clone();M.scale.x=-1,M.rotation.z=-.065,o.add(M);const b=new Ie(.1,.56,.58),x=new X(b,e);x.position.set(4.94,.44,-1.26),x.rotation.z=-.22,o.add(x);const k=x.clone();k.position.x=-4.94,k.rotation.z=.22,o.add(k);const w=new at;w.moveTo(.18,.38),w.lineTo(1.92,-.68),w.lineTo(1.92,-1.04),w.lineTo(.18,-.35),w.closePath();const S=new ot(w,{depth:.07,bevelEnabled:!1});S.rotateX(Math.PI/2);const F=new X(S,a);F.position.set(0,.14,-3.55),o.add(F);const E=F.clone();E.scale.x=-1,o.add(E);const v=new at;v.moveTo(-.35,.25),v.lineTo(-1.35,2.35),v.lineTo(-2.05,2.35),v.lineTo(-1.65,.15),v.closePath();const A=new ot(v,{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1});A.rotateY(Math.PI/2);const R=new X(A,e);R.position.set(-.06,.18,-2.55),R.castShadow=!0,o.add(R);const P=new Ce(.29,.26,1.38,12);P.rotateX(Math.PI/2);const L=new Ce(.24,.24,.12,10);L.rotateX(Math.PI/2);const z=new X(P,a);z.position.set(0,1.02,-3.45),o.add(z);const W=new X(L,t);W.position.set(0,1.02,-2.75),o.add(W);for(const U of[-1,1]){const B=new X(P,a);B.position.set(U*2.05,-.42,.18),B.scale.set(.92,.92,.92),o.add(B);const D=new X(L,t);D.position.set(U*2.05,-.42,.8),D.scale.set(.92,.92,.92),o.add(D)}return o}function Aa(a,e,t){const n=new Ut;n.name="sierra-lookout-tower";const o=new Ce(.11,.15,4.4,6),i=[[-.95,-.95],[.95,-.95],[.95,.95],[-.95,.95]];for(const[h,u]of i){const d=new X(o,a);d.position.set(h*.85,2.2,u*.85),d.rotation.z=h>0?.08:-.08,d.rotation.x=u>0?-.08:.08,d.castShadow=!0,n.add(d)}const s=new X(new Ie(2.6,.18,2.6),a);s.position.y=4.35,s.castShadow=!0,n.add(s);const r=new X(new Ie(1.75,1.25,1.75),t);r.position.y=5.05,r.castShadow=!0,n.add(r);const c=new X(new Bt(1.72,.82,4),e);return c.position.y=6.08,c.rotation.y=Math.PI*.25,c.castShadow=!0,n.add(c),n}class za{constructor(e,t,n={}){g(this,"runtime");g(this,"scene");g(this,"camera");g(this,"controls");g(this,"pmrem");g(this,"callbacks");g(this,"sunLight");g(this,"hemiLight");g(this,"skyMat");g(this,"terrainGeo");g(this,"terrainMat");g(this,"terrainMesh");g(this,"creekGeo");g(this,"creekMesh");g(this,"outerFlameGeo");g(this,"innerFlameGeo");g(this,"flameMat");g(this,"flameOuterMesh");g(this,"flameInnerMesh");g(this,"vlatGroup");g(this,"dropCurtainGeo");g(this,"dropCurtainMat");g(this,"dropCurtainMesh");g(this,"windStreamMeshes",[]);g(this,"windStreamMat");g(this,"coniferTrunkMesh");g(this,"coniferCrownMesh");g(this,"coniferSites",[]);g(this,"emberMesh");g(this,"emberSeeds",[]);g(this,"smokeMesh");g(this,"smokeSeeds",[]);g(this,"ignitionBeacon");g(this,"dropReticle");g(this,"lookoutTower");g(this,"wuiWallMesh");g(this,"wuiRoofMesh");g(this,"wuiWinMesh");g(this,"wuiCoords",[]);g(this,"boulderMesh");g(this,"boulderCoords",[]);g(this,"calloutManager",new ma);g(this,"state");g(this,"lastSlopeRendered",-999);g(this,"lastFireSignature","");g(this,"lastHoverEmitMs",0);g(this,"hoveredAnchorId",null);g(this,"pointerDownPos",[0,0]);g(this,"isCameraLerping",!1);g(this,"dropPulseAge",0);g(this,"targetCamPos",new oe(...Se.hero.pos));g(this,"targetCamLook",new oe(...Se.hero.target));g(this,"scratchDummy",new vn);g(this,"scratchColor",new V);g(this,"scratchBaseGreen",new V("#86c476"));g(this,"scratchCharColor",new V("#241d1b"));g(this,"scratchEmberTint",new V("#ff9234"));g(this,"scratchPhosTint",new V("#ff3e8a"));g(this,"scratchFlirCold",new V("#1d2d5c"));g(this,"scratchFlirHot",new V("#fbbf24"));g(this,"vlatWorldPos",new oe(0,16,0));g(this,"retCenterXZ",new K(0,0));g(this,"retTangentXZ",new K(.707,.707));g(this,"windDirXZ",new K(.707,-.707));g(this,"flameSegsU",84);g(this,"flameSegsV",4);g(this,"handleOrbitStart",()=>{this.isCameraLerping=!1});g(this,"handlePointerDown",e=>{this.pointerDownPos=[e.clientX,e.clientY]});g(this,"handlePointerUp",e=>{const t=e.clientX-this.pointerDownPos[0],n=e.clientY-this.pointerDownPos[1];if(Math.hypot(t,n)>6)return;const o=this.raycastTerrain(e.clientX,e.clientY);if(!o)return;const{x:i,z:s}=o,{localSlopeDeg:r,elevation:c}=Ne(i,s,this.state.params.slope_deg),[h,u]=this.state.ignitionXZ,d=Math.hypot(i-h,s-u),p=Math.max(200,Math.min(2e3,Math.round(d*Ge/20)*20)),l=Math.atan2(i-h,-(s-u))*180/Math.PI,_=Math.round((l+360)%360/5)*5%360;this.callbacks.onTerrainClick?.({x:Math.round(i*10)/10,z:Math.round(s*10)/10,elevation:Math.round(c*10)/10,localSlopeDeg:Math.round(r),standoffM:p,bearingDeg:_})});g(this,"handlePointerMove",e=>{const t=performance.now();if(t-this.lastHoverEmitMs<65)return;this.lastHoverEmitMs=t;const n=this.raycastTerrain(e.clientX,e.clientY);if(!n){this.hoveredAnchorId!==null&&(this.hoveredAnchorId=null,this.callbacks.onHoverCallout?.([]));return}const o=this.buildCalloutAnchors();let i=null,s=11.5;for(const r of o){const c=Math.hypot(n.x-r.worldPos[0],n.z-r.worldPos[2]);c<s&&(s=c,i=r.id)}if(this.hoveredAnchorId=i,i){const r=this.runtime.renderer.domElement.getBoundingClientRect(),c=this.calloutManager.projectVisiblePins(o,{hoveredId:i,selectedId:null},this.camera,r.width,r.height);this.callbacks.onHoverCallout?.(c)}else this.callbacks.onHoverCallout?.([])});g(this,"handlePointerLeave",()=>{this.hoveredAnchorId!==null&&(this.hoveredAnchorId=null,this.callbacks.onHoverCallout?.([]))});g(this,"onFrame",(e,t)=>{const n=this.state,o=n.isPlaying?t:1.85,i=n.params.slope_deg;this.skyMat.uniforms.uTime.value=o,this.terrainMat.uniforms.uTime.value=o,this.flameMat.uniforms.uTime.value=o,this.dropCurtainMat.uniforms.uTime.value=o,oa(this.windStreamMat,o*(.65+n.params.wind_speed_kmh/45));const s=o*.145%1,r=this.retTangentXZ.x,c=this.retTangentXZ.y,h=this.computeFireWorldMetrics(n),u=Math.max(24,h.retHalfLen*1.45),d=s*Math.PI*2,p=Math.sin(d)*u,l=(Math.cos(d)-1)*11.5;let _=-c,f=r;_*this.windDirXZ.x+f*this.windDirXZ.y<0&&(_=-_,f=-f);const m=this.retCenterXZ.x+r*p+_*l,y=this.retCenterXZ.y+c*p+f*l,b=$(Math.max(-Z+2,Math.min(Z-2,m)),Math.max(-Z+2,Math.min(Z-2,y)),i)+10.2+Math.sin(d*2)*1.2,x=Math.cos(d)*u,k=-Math.sin(d)*11.5,w=r*x+_*k,S=c*x+f*k,F=Math.atan2(w,S),E=Math.sin(d)*.36;if(this.vlatWorldPos.set(m,b,y),this.vlatGroup.position.copy(this.vlatWorldPos),this.vlatGroup.rotation.set(-.04,F,E),this.dropCurtainMesh.visible){const v=this.dropCurtainGeo.attributes.position,A=25,R=7,P=Math.hypot(w,S)||1,L=-w/P,z=-S/P;for(let W=0;W<R;W++){const U=W/(R-1);for(let B=0;B<A;B++){const D=B/(A-1),I=D*22,G=U*U*2.6,Y=m+L*I+this.windDirXZ.x*G,N=y+z*I+this.windDirXZ.y*G,te=$(Math.max(-Z+2,Math.min(Z-2,Y)),Math.max(-Z+2,Math.min(Z-2,N)),i),Q=(b-.85-D*D*2.4)*(1-U)+(te+.25)*U;v.setXYZ(W*A+B,Y,Q,N)}}v.needsUpdate=!0,this.dropCurtainGeo.computeBoundingSphere()}if(this.emberMesh.visible){const[v,A]=n.ignitionXZ,R=this.windDirXZ.x,P=this.windDirXZ.y,L=-P,z=R,W=Math.max(6,h.spottingWorld),U=Math.max(3.5,h.headWorld/h.lbRatio*.72);for(let B=0;B<this.emberSeeds.length;B++){const D=this.emberSeeds[B],I=(D.phase+o*D.speed*.32)%1,G=h.headWorld*.78+I*W,Y=D.lateral*U*(.65+I*.85),N=Math.max(-Z+2,Math.min(Z-2,v+G*R+Y*L)),te=Math.max(-Z+2,Math.min(Z-2,A+G*P+Y*z)),Q=$(N,te,i)+.6+Math.sin(I*Math.PI)*(D.arcHeight+h.flameHeightWorld*.55),re=D.scale*Math.sin(I*Math.PI)*(.65+h.byramNorm*.65);this.scratchDummy.position.set(N,Q,te),this.scratchDummy.rotation.set(o*2.4+B,o*1.7,0),this.scratchDummy.scale.set(re,re*1.5,re),this.scratchDummy.updateMatrix(),this.emberMesh.setMatrixAt(B,this.scratchDummy.matrix)}this.emberMesh.instanceMatrix.needsUpdate=!0}if(this.smokeMesh.visible){const[v,A]=n.ignitionXZ,R=this.windDirXZ.x,P=this.windDirXZ.y,L=-P,z=R,W=Math.max(4,h.headWorld/h.lbRatio*.65);for(let U=0;U<this.smokeSeeds.length;U++){const B=this.smokeSeeds[U],D=(B.phase+o*.08*B.drift)%1,I=h.headWorld*.55+D*(16+n.params.wind_speed_kmh*.35),G=B.lateral*W*(.6+D*1.1),Y=Math.max(-Z+2,Math.min(Z-2,v+I*R+G*L)),N=Math.max(-Z+2,Math.min(Z-2,A+I*P+G*z)),j=$(Y,N,i)+h.flameHeightWorld*.8+D*(14.5+h.byramNorm*6),Q=B.size*(.55+D*1.75)*(1-D*.45);this.scratchDummy.position.set(Y,j,N),this.scratchDummy.rotation.set(D*1.2,U*.7,D*.8),this.scratchDummy.scale.set(Q*1.35,Q*.82,Q*1.2),this.scratchDummy.updateMatrix(),this.smokeMesh.setMatrixAt(U,this.scratchDummy.matrix)}this.smokeMesh.instanceMatrix.needsUpdate=!0}if(this.dropPulseAge>.01){this.dropPulseAge=Math.max(0,this.dropPulseAge-e*.85);const v=1+(1-this.dropPulseAge)*2.2;this.dropReticle.scale.set(v,v,v)}else{const v=1+.08*Math.sin(o*3);this.dropReticle.scale.set(v,v,v)}if(n.cameraPreset==="tanker"){const v=Math.hypot(w,S)||1,A=w/v,R=S/v;this.targetCamPos.set(m-A*16.5-R*5.2,b+5.8,y-R*16.5+A*5.2),this.targetCamLook.set(m+A*6,b-4.2,y+R*6);const P=It(4.5,e);this.camera.position.lerp(this.targetCamPos,P),this.controls.target.lerp(this.targetCamLook,P)}else if(this.isCameraLerping){const v=It(6.2,e);this.camera.position.lerp(this.targetCamPos,v),this.controls.target.lerp(this.targetCamLook,v),this.camera.position.distanceTo(this.targetCamPos)<.2&&this.controls.target.distanceTo(this.targetCamLook)<.2&&(this.isCameraLerping=!1)}this.controls.update()});this.state=t,this.callbacks=n,this.scene=new zt;const o=Math.max(e.clientWidth||1100,320),i=Math.max(e.clientHeight||680,280);this.camera=new Gt(44,o/i,.5,420),this.camera.position.set(...Se.hero.pos),this.runtime=new da({container:e,scene:this.scene,camera:this.camera,hasRaycast:!0,enablePostBloomOnHighGpu:!1,swiftshaderMinFrameIntervalMs:110,swiftshaderMaxDpr:1}),this.controls=new gn(this.camera,this.runtime.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.maxPolarAngle=Math.PI*.47,this.controls.minDistance=16,this.controls.maxDistance=128,this.controls.target.set(...Se.hero.target),this.controls.update(),this.controls.addEventListener("start",this.handleOrbitStart),this.pmrem=new On(this.runtime.renderer,"summer"),this.hemiLight=new Mn("#c49888","#3c2d24",.88),this.scene.add(this.hemiLight),this.sunLight=new yn("#ffb464",2.85),this.sunLight.position.set(-72,34,-52),this.sunLight.castShadow=!0;const s=this.runtime.tierProfile.shadowMapSize;this.sunLight.shadow.mapSize.set(s,s),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const r=56;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-6e-4,this.scene.add(this.sunLight),this.skyMat=Jn(.58);const c=new ct(240,28,18),h=new X(c,this.skyMat);h.frustumCulled=!1,this.scene.add(h),this.runtime.registry.trackMany([c,this.skyMat]);const u=_a(t.params.slope_deg,512,this.runtime.registry);this.terrainGeo=new De(ae,ae,Et,Et),this.terrainGeo.rotateX(-Math.PI/2),Ht(this.terrainGeo,t.params.slope_deg),this.lastSlopeRendered=t.params.slope_deg,this.terrainMat=ya(u.splatDataTexture,u.normalDataTexture),this.terrainMesh=new X(this.terrainGeo,this.terrainMat),this.terrainMesh.name="sierra-canyon-terrain",this.terrainMesh.receiveShadow=!0,this.scene.add(this.terrainMesh),this.runtime.registry.trackMany([this.terrainGeo,this.terrainMat]),this.creekGeo=this.buildCreekRibbonGeometry(t.params.slope_deg);const d=new le({color:"#1e506b",roughness:.12,metalness:.36,transparent:!0,opacity:.86});this.creekMesh=new X(this.creekGeo,d),this.scene.add(this.creekMesh),this.runtime.registry.trackMany([this.creekGeo,d]);const p=Dt({preset:"walnut-slat",size:256,seed:410,repeatX:2,repeatY:2,registry:this.runtime.registry}),l=Dt({preset:"smoked-oak",size:256,seed:512,repeatX:1,repeatY:3,registry:this.runtime.registry}),_=$n({biome:"alpine-fjord",size:256,seed:618,repeatX:2,repeatY:2,registry:this.runtime.registry}),f=Yn({preset:"brushed-titanium",size:256,seed:707,flutedRibs:0,registry:this.runtime.registry}),m=Zn({size:256,seed:808,repeatX:2,repeatY:2,registry:this.runtime.registry}),y=Kn({size:256,seed:912,cols:2,rows:2,includeEmissive:!0,registry:this.runtime.registry}),M=new Ce(.11,.21,1.35,5);M.translate(0,.675,0);const b=Ta(),x=new le({color:"#6b4c3b",map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,roughness:.9,metalness:.04}),k=new le({color:"#ffffff",map:_.map,normalMap:_.normalMap,roughnessMap:_.roughnessMap,roughness:.86,metalness:.03});this.generateConiferSites(265),this.coniferTrunkMesh=new _e(M,x,this.coniferSites.length),this.coniferCrownMesh=new _e(b,k,this.coniferSites.length),this.coniferTrunkMesh.castShadow=!0,this.coniferCrownMesh.castShadow=!0,this.coniferCrownMesh.receiveShadow=!0,this.scene.add(this.coniferTrunkMesh,this.coniferCrownMesh),this.runtime.registry.trackMany([M,b,x,k]);const w=new Ie(2.1,1.25,1.65);w.translate(0,.625,0);const S=new Bt(1.75,.95,4);S.rotateY(Math.PI*.25),S.translate(0,1.68,0);const F=new Ie(2.16,.56,1.7);F.translate(0,.68,0);const E=new le({color:"#c9a078",map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,roughness:.72,metalness:.05}),v=new le({color:"#3f454d",map:m.map,normalMap:m.normalMap,roughnessMap:m.roughnessMap,roughness:.78,metalness:.18}),A=new le({color:"#d8dee9",map:y.map,normalMap:y.normalMap,roughnessMap:y.roughnessMap,metalnessMap:y.metalnessMap,emissiveMap:y.emissiveMap,emissive:new V("#ffbe66"),emissiveIntensity:1.35,roughness:.22,metalness:.35});this.generateWuiVillageSites(),this.wuiWallMesh=new _e(w,E,this.wuiCoords.length),this.wuiRoofMesh=new _e(S,v,this.wuiCoords.length),this.wuiWinMesh=new _e(F,A,this.wuiCoords.length),this.wuiWallMesh.castShadow=!0,this.wuiRoofMesh.castShadow=!0,this.scene.add(this.wuiWallMesh,this.wuiRoofMesh,this.wuiWinMesh),this.lookoutTower=Aa(E,v,A),this.scene.add(this.lookoutTower),this.runtime.registry.trackMany([w,S,F,E,v,A]);const R=new wn(1,0),P=new le({color:"#9b948b",map:m.map,normalMap:m.normalMap,roughnessMap:m.roughnessMap,roughness:.88,metalness:.05});this.generateBoulderSites(48),this.boulderMesh=new _e(R,P,this.boulderCoords.length),this.boulderMesh.castShadow=!0,this.boulderMesh.receiveShadow=!0,this.scene.add(this.boulderMesh),this.runtime.registry.trackMany([R,P]),this.flameMat=xa(),this.outerFlameGeo=new De(1,1,this.flameSegsU,this.flameSegsV),this.innerFlameGeo=new De(1,1,this.flameSegsU,this.flameSegsV),this.flameOuterMesh=new X(this.outerFlameGeo,this.flameMat),this.flameInnerMesh=new X(this.innerFlameGeo,this.flameMat),this.flameOuterMesh.renderOrder=4,this.flameInnerMesh.renderOrder=3,this.scene.add(this.flameOuterMesh,this.flameInnerMesh),this.runtime.registry.trackMany([this.outerFlameGeo,this.innerFlameGeo,this.flameMat]);const L=new le({color:"#edf2f7",map:f.map,normalMap:f.normalMap,roughnessMap:f.roughnessMap,metalnessMap:f.metalnessMap,roughness:.28,metalness:.78}),z=new le({color:"#d91f48",normalMap:f.normalMap,roughnessMap:f.roughnessMap,roughness:.34,metalness:.24}),W=new le({color:"#19202a",roughness:.42,metalness:.72}),U=new le({color:"#111926",roughness:.12,metalness:.65});this.vlatGroup=Ra(L,z,W,U),this.vlatGroup.scale.setScalar(1.38),this.scene.add(this.vlatGroup),this.runtime.registry.trackMany([L,z,W,U]),this.dropCurtainGeo=new De(1,1,24,6),this.dropCurtainMat=ka(),this.dropCurtainMesh=new X(this.dropCurtainGeo,this.dropCurtainMat),this.dropCurtainMesh.renderOrder=5,this.scene.add(this.dropCurtainMesh),this.runtime.registry.trackMany([this.dropCurtainGeo,this.dropCurtainMat]),this.windStreamMat=aa({mode:"streamline-ribbon",primaryColorHex:"#38bdf8",accentColorHex:"#fbbf24",opacity:.24,additive:!0}),this.runtime.registry.track(this.windStreamMat);for(let ie=0;ie<4;ie++){const ce=new bn(new oe(0,14,0),new oe(1,14,0)),Ae=new kt(ce,28,.075,4,!1),pe=new X(Ae,this.windStreamMat);pe.renderOrder=6,this.scene.add(pe),this.windStreamMeshes.push(pe)}const B=new xn(.18,0),D=new Oe({color:"#ffaa33",toneMapped:!1});this.emberMesh=new _e(B,D,160);const I=Ue(9901);for(let ie=0;ie<160;ie++)this.emberSeeds.push({phase:I(),lateral:(I()-.5)*2,arcHeight:1.8+I()*5.2,speed:.35+I()*.55,scale:.65+I()*1.1});this.scene.add(this.emberMesh),this.runtime.registry.trackMany([B,D]);const G=new ct(1,8,6),Y=new le({color:"#523c34",roughness:1,metalness:0,transparent:!0,opacity:.11,depthWrite:!1});this.smokeMesh=new _e(G,Y,14);const N=Ue(7741);for(let ie=0;ie<14;ie++)this.smokeSeeds.push({phase:N(),lateral:(N()-.5)*1.2,drift:.6+N()*.5,size:1.6+N()*1.8});this.scene.add(this.smokeMesh),this.runtime.registry.trackMany([G,Y]);const te=new Sn(.52,.76,24);te.rotateX(-Math.PI/2);const j=new Oe({color:"#fbbf24",side:Re,transparent:!0,opacity:.78,depthWrite:!1});this.ignitionBeacon=new X(te,j);const Q=new Oe({color:"#f472b6",side:Re,transparent:!0,opacity:.76,depthWrite:!1});this.dropReticle=new X(te,Q),this.scene.add(this.ignitionBeacon,this.dropReticle),this.runtime.registry.trackMany([te,j,Q]),this.placeTerrainProps(t.params.slope_deg),this.syncStateToScene(t,!0);const re=this.runtime.renderer.domElement;re.addEventListener("pointerdown",this.handlePointerDown),re.addEventListener("pointerup",this.handlePointerUp),re.addEventListener("pointermove",this.handlePointerMove),re.addEventListener("pointerleave",this.handlePointerLeave),this.runtime.start(this.onFrame);const He=this.runtime.renderSingleFrame(.016);this.callbacks.onMetrics?.(He)}updateState(e){const t=this.state.cameraPreset,n=this.state.retardantAnchorXZ;if(this.state=e,e.cameraPreset!==t&&e.cameraPreset!=="tanker"){const o=Se[e.cameraPreset];this.targetCamPos.set(o.pos[0],o.pos[1],o.pos[2]),this.targetCamLook.set(o.target[0],o.target[1],o.target[2]),this.runtime.tierProfile.tier==="balanced-swiftshader"?(this.camera.position.copy(this.targetCamPos),this.controls.target.copy(this.targetCamLook),this.controls.update(),this.isCameraLerping=!1):this.isCameraLerping=!0}e.retardantAnchorXZ!==n&&e.retardantAnchorXZ!==null&&(this.dropPulseAge=1),this.syncStateToScene(e,!1)}resetCamera(){const e=Se.hero;this.targetCamPos.set(e.pos[0],e.pos[1],e.pos[2]),this.targetCamLook.set(e.target[0],e.target[1],e.target[2]),this.runtime.tierProfile.tier==="balanced-swiftshader"?(this.camera.position.copy(this.targetCamPos),this.controls.target.copy(this.targetCamLook),this.controls.update(),this.isCameraLerping=!1):this.isCameraLerping=!0}dispose(){const e=this.runtime.renderer.domElement;e.removeEventListener("pointerdown",this.handlePointerDown),e.removeEventListener("pointerup",this.handlePointerUp),e.removeEventListener("pointermove",this.handlePointerMove),e.removeEventListener("pointerleave",this.handlePointerLeave),this.controls.removeEventListener("start",this.handleOrbitStart),this.controls.dispose(),this.pmrem.dispose(),this.runtime.dispose()}raycastTerrain(e,t){const o=this.runtime.renderer.domElement.getBoundingClientRect();if(o.width<=0||o.height<=0)return null;const i=(e-o.left)/o.width*2-1,s=-((t-o.top)/o.height)*2+1;this.runtime.scratch.vec2A.set(i,s),this.runtime.scratch.raycaster.setFromCamera(this.runtime.scratch.vec2A,this.camera);const r=this.runtime.scratch.raycaster.intersectObject(this.terrainMesh,!1);return r.length>0?r[0].point:null}buildCalloutAnchors(){const e=this.state.params.slope_deg,[t,n]=this.state.ignitionXZ,[o,i]=ke,[s,r]=Te;return[{id:"ignition",worldPos:[t,$(t,n,e)+2.5,n],title:"Ignition Origin",subtitle:`ROS ${this.state.sim.rate_of_spread_m_min.toFixed(1)} m/min | L/B ${this.state.sim.length_to_breadth_ratio.toFixed(2)}`,badge:this.state.params.fuel_model_id.split("_")[0]},{id:"retardant",worldPos:[this.retCenterXZ.x,$(this.retCenterXZ.x,this.retCenterXZ.y,e)+2.8,this.retCenterXZ.y],title:"Phos-Chek LC95A Line",subtitle:`Level ${this.state.params.retardant_coverage_level} | Standoff ${this.state.params.retardant_drop_distance_m}m`,badge:this.state.params.retardant_deployed?"ACTIVE":"OFF"},{id:"wui",worldPos:[o,$(o,i,e)+3,i],title:"Sierra Pine WUI Village",subtitle:"12 Timber Residences | Evac Priority Sector",badge:"WUI"},{id:"lookout",worldPos:[s,$(s,r,e)+7.2,r],title:"Sierra Ridge Lookout",subtitle:"Air Attack Optical & FLIR Relay Station",badge:"OBS"}]}generateConiferSites(e){const t=Ue(202612);let n=0;for(;this.coniferSites.length<e&&n<e*8;){n+=1;const o=(t()-.5)*(ae-16),i=(t()-.5)*(ae-16);if(wt(o,i)<3.4||Math.hypot(o-ke[0],i-ke[1])<10.5||Math.hypot(o-Te[0],i-Te[1])<5.5)continue;const{localSlopeDeg:s}=Ne(o,i,16);s>33||this.coniferSites.push({x:o,z:i,scale:.72+t()*.78,rotY:t()*Math.PI*2,hueShift:(t()-.5)*.14})}}generateWuiVillageSites(){const[e,t]=ke,n=[[-6.5,-3.5,.42,1.05],[-3.2,-5.2,.35,.95],[.6,-4.6,.62,1.12],[4.2,-3,.25,.98],[-5.6,.8,.78,1.02],[-1.8,-.4,.45,1.18],[2.4,.6,.52,.96],[6,1.2,.18,1.04],[-3.8,4.4,.68,.92],[.2,4.2,.38,1.08],[4,4.6,.55,.94],[-.8,-7.8,.48,1]];for(const[o,i,s,r]of n)this.wuiCoords.push({x:e+o,z:t+i,rotY:s,scale:r})}generateBoulderSites(e){const t=Ue(44881);for(let n=0;n<e;n++){const o=n<20,i=o?(t()-.5)*(ae-20):(t()-.5)*(ae-14),s=6.5+i*.42+Math.sin(i*.085+.4)*7.5+Math.cos(i*.04)*3.2,r=o?s+(t()>.5?1:-1)*(2.6+t()*3.8):(t()-.5)*(ae-14);this.boulderCoords.push({x:i,z:r,sx:.75+t()*1.45,sy:.48+t()*.95,sz:.75+t()*1.45,rotY:t()*Math.PI*2})}}buildCreekRibbonGeometry(e){const o=new Float32Array(390),i=new Float32Array(260),s=[];for(let c=0;c<=64;c++){const h=c/64,u=(h-.5)*(ae-8),d=6.5+u*.42+Math.sin(u*.085+.4)*7.5+Math.cos(u*.04)*3.2,p=$(u,d,e)+.24,l=c*2*3;o[l]=u,o[l+1]=p,o[l+2]=d-3.2*.5,o[l+3]=u,o[l+4]=p,o[l+5]=d+3.2*.5;const _=c*2*2;if(i[_]=h*8,i[_+1]=0,i[_+2]=h*8,i[_+3]=1,c<64){const f=c*2,m=f+1,y=f+2,M=f+3;s.push(f,m,y,m,M,y)}}const r=new Nt;return r.setAttribute("position",new Tt(o,3)),r.setAttribute("uv",new Tt(i,2)),r.setIndex(s),r.computeVertexNormals(),r}placeTerrainProps(e){for(let o=0;o<this.coniferSites.length;o++){const i=this.coniferSites[o],s=$(i.x,i.z,e)-.15;this.scratchDummy.position.set(i.x,s,i.z),this.scratchDummy.rotation.set(0,i.rotY,0),this.scratchDummy.scale.set(i.scale,i.scale,i.scale),this.scratchDummy.updateMatrix(),this.coniferTrunkMesh.setMatrixAt(o,this.scratchDummy.matrix),this.coniferCrownMesh.setMatrixAt(o,this.scratchDummy.matrix)}this.coniferTrunkMesh.instanceMatrix.needsUpdate=!0,this.coniferCrownMesh.instanceMatrix.needsUpdate=!0;for(let o=0;o<this.wuiCoords.length;o++){const i=this.wuiCoords[o],s=$(i.x,i.z,e)-.12;this.scratchDummy.position.set(i.x,s,i.z),this.scratchDummy.rotation.set(0,i.rotY,0),this.scratchDummy.scale.set(i.scale,i.scale,i.scale),this.scratchDummy.updateMatrix(),this.wuiWallMesh.setMatrixAt(o,this.scratchDummy.matrix),this.wuiRoofMesh.setMatrixAt(o,this.scratchDummy.matrix),this.wuiWinMesh.setMatrixAt(o,this.scratchDummy.matrix)}this.wuiWallMesh.instanceMatrix.needsUpdate=!0,this.wuiRoofMesh.instanceMatrix.needsUpdate=!0,this.wuiWinMesh.instanceMatrix.needsUpdate=!0;const[t,n]=Te;this.lookoutTower.position.set(t,$(t,n,e)-.2,n);for(let o=0;o<this.boulderCoords.length;o++){const i=this.boulderCoords[o],s=$(i.x,i.z,e)-i.sy*.22;this.scratchDummy.position.set(i.x,s,i.z),this.scratchDummy.rotation.set(i.rotY*.3,i.rotY,.2),this.scratchDummy.scale.set(i.sx,i.sy,i.sz),this.scratchDummy.updateMatrix(),this.boulderMesh.setMatrixAt(o,this.scratchDummy.matrix)}this.boulderMesh.instanceMatrix.needsUpdate=!0}computeFireWorldMetrics(e){const t=Wn(e.sim,e.params,e.forecastMinute),n=_=>Math.min(48,_/Ge),o=e.sim.extinguished?.4:Math.max(2.6,n(t.headContainedM)),i=e.sim.extinguished?.4:Math.max(2.6,n(t.headUncontainedM)),s=e.sim.extinguished?.4:Math.max(1.8,n(t.backContainedM)),r=Math.max(1,e.sim.length_to_breadth_ratio),c=e.sim.extinguished?0:Math.max(1.3,Math.min(7.2,e.sim.flame_length_m*.92)),h=Math.max(4.5,Math.min(44,e.params.retardant_drop_distance_m/Ge)),u=.5*(Math.max(i,h)+s),d=Math.max(10.5,Math.min(26,u/r*1.48)),p=Math.min(30,e.sim.spotting_distance_m/Ge),l=Math.min(1,e.sim.byram_intensity_kw_m/11e3);return{headWorld:o,headUncontWorld:i,backWorld:s,lbRatio:r,flameHeightWorld:c,retDistWorld:h,retHalfLen:d,spottingWorld:p,byramNorm:l}}syncStateToScene(e,t){const n=e.params.slope_deg,i=e.overlayMode==="flir"?21.2:e.timeOfDayHours,s=e.sim.extinguished?.15:.42+Math.min(.48,e.sim.byram_intensity_kw_m/12e3),r=va(i,s,"summer");if(this.pmrem.applyToScene(this.scene,this.runtime.renderer,i,"summer",{sunLight:this.sunLight,hemiLight:this.hemiLight,sunDistance:120}),Qn(this.skyMat,r,0),t||Math.abs(n-this.lastSlopeRendered)>.15){Ht(this.terrainGeo,n);const k=this.buildCreekRibbonGeometry(n);this.creekMesh.geometry.dispose(),this.creekMesh.geometry=k,this.placeTerrainProps(n),this.lastSlopeRendered=n,this.runtime.invalidateShadows()}const c=e.params.wind_azimuth_deg*Math.PI/180,h=Math.sin(c),u=-Math.cos(c);this.windDirXZ.set(h,u);const[d,p]=e.ignitionXZ,l=this.computeFireWorldMetrics(e);if(e.retardantAnchorXZ){this.retCenterXZ.set(e.retardantAnchorXZ[0],e.retardantAnchorXZ[1]);const k=e.retardantAnchorXZ[0]-d,w=e.retardantAnchorXZ[1]-p,S=Math.hypot(k,w)||1;this.retTangentXZ.set(-w/S,k/S)}else this.retCenterXZ.set(d+h*l.retDistWorld,p+u*l.retDistWorld),this.retTangentXZ.set(-u,h);const _=1.9+e.params.retardant_coverage_level/8*1.45,f=e.params.retardant_coverage_level/8,m=this.terrainMat.uniforms;m.uSunDirection.value.set(r.sunDirection[0],r.sunDirection[1],r.sunDirection[2]),m.uSunColor.value.set(r.sunColorHex),m.uAmbientSky.value.set(r.ambientSkyHex),m.uAmbientGround.value.set(r.ambientGroundHex),m.uHorizonColor.value.set(r.horizonColorHex),m.uFogDensity.value=r.fogDensity,m.uNightFactor.value=r.nightFactor,m.uIgnitionXZ.value.set(d,p),m.uWindDir.value.copy(this.windDirXZ),m.uFireHead.value=l.headWorld,m.uFireHeadUncont.value=l.headUncontWorld,m.uFireBack.value=l.backWorld,m.uLbRatio.value=l.lbRatio,m.uByramNorm.value=l.byramNorm,m.uExtinguished.value=e.sim.extinguished?1:0,m.uRetardantActive.value=e.params.retardant_deployed?1:0,m.uRetardantDist.value=l.retDistWorld,m.uRetardantCenter.value.copy(this.retCenterXZ),m.uRetardantTangent.value.copy(this.retTangentXZ),m.uRetardantHalfLen.value=l.retHalfLen,m.uRetardantWidth.value=_,m.uRetardantCoverageNorm.value=f,m.uSpottingRadius.value=l.spottingWorld,m.uOverlayMode.value=rt[e.overlayMode],m.uContourStrength.value=e.overlayMode==="byram"||e.overlayMode==="flir"?.95:.45;const y=this.flameMat.uniforms;y.uFlameHeight.value=l.flameHeightWorld,y.uWindDir.value.copy(this.windDirXZ),y.uWindLean.value=Math.min(.65,e.params.wind_speed_kmh/72),y.uByramNorm.value=l.byramNorm,y.uExtinguished.value=e.sim.extinguished?1:0,y.uRetardantActive.value=e.params.retardant_deployed?1:0,y.uRetardantCenter.value.copy(this.retCenterXZ),y.uRetardantTangent.value.copy(this.retTangentXZ),y.uRetardantHalfLen.value=l.retHalfLen,y.uRetardantWidth.value=_,y.uRetardantCoverageNorm.value=f,y.uOverlayMode.value=rt[e.overlayMode];const M=Ne(d,p,n);this.runtime.scratch.vec3A.set(0,1,0),this.runtime.scratch.vec3B.set(M.normal[0],M.normal[1],M.normal[2]),this.ignitionBeacon.quaternion.setFromUnitVectors(this.runtime.scratch.vec3A,this.runtime.scratch.vec3B),this.ignitionBeacon.position.set(d+M.normal[0]*.24,M.elevation+M.normal[1]*.24,p+M.normal[2]*.24),this.dropReticle.visible=e.params.retardant_deployed;const b=Ne(this.retCenterXZ.x,this.retCenterXZ.y,n);this.runtime.scratch.vec3B.set(b.normal[0],b.normal[1],b.normal[2]),this.dropReticle.quaternion.setFromUnitVectors(this.runtime.scratch.vec3A,this.runtime.scratch.vec3B),this.dropReticle.position.set(this.retCenterXZ.x+b.normal[0]*.26,b.elevation+b.normal[1]*.26,this.retCenterXZ.y+b.normal[2]*.26),this.dropCurtainMat.uniforms.uOverlayMode.value=rt[e.overlayMode];const x=[n.toFixed(1),d.toFixed(1),p.toFixed(1),e.params.wind_azimuth_deg.toFixed(0),l.headWorld.toFixed(2),l.backWorld.toFixed(2),l.lbRatio.toFixed(2),l.flameHeightWorld.toFixed(2),e.params.retardant_deployed?"1":"0",this.retCenterXZ.x.toFixed(1),this.retCenterXZ.y.toFixed(1),e.overlayMode,e.sim.extinguished?"X":"A"].join("|");if((t||x!==this.lastFireSignature)&&(this.lastFireSignature=x,this.rebuildFlameCurtainGeometry(this.outerFlameGeo,d,p,l.headWorld,l.backWorld,l.lbRatio,l.flameHeightWorld,1,n),this.rebuildFlameCurtainGeometry(this.innerFlameGeo,d,p,l.headWorld,l.backWorld,l.lbRatio,l.flameHeightWorld*.78,.84,n),this.recolorConifers(d,p,l.headWorld,l.backWorld,l.lbRatio,l.retHalfLen,_,e),this.rebuildWindStreamlines(n)),this.dropCurtainMesh.visible=e.params.retardant_deployed&&!e.sim.extinguished,this.flameOuterMesh.visible=!e.sim.extinguished,this.flameInnerMesh.visible=!e.sim.extinguished,this.emberMesh.visible=!e.sim.extinguished,this.smokeMesh.visible=!1,this.windStreamMat.uniforms.uOpacity.value=e.overlayMode==="spotting"||e.overlayMode==="byram"?.56:.22,this.hoveredAnchorId!==null){const k=this.runtime.renderer.domElement.getBoundingClientRect();if(k.width>0&&k.height>0){const w=this.calloutManager.projectVisiblePins(this.buildCalloutAnchors(),{hoveredId:this.hoveredAnchorId,selectedId:null},this.camera,k.width,k.height);this.callbacks.onHoverCallout?.(w)}}}rebuildFlameCurtainGeometry(e,t,n,o,i,s,r,c,h){const u=e.attributes.position,d=this.windDirXZ.x,p=this.windDirXZ.y,l=-p,_=d,f=Math.max(.5,.5*(o+i)*c),m=Math.max(.45,f/s),y=.5*(o-i)*c,M=this.flameSegsU+1,b=this.flameSegsV+1;for(let x=0;x<b;x++){const k=1-x/this.flameSegsV;for(let w=0;w<M;w++){const F=w/this.flameSegsU*Math.PI*2,E=y+f*Math.cos(F),v=m*Math.sin(F),A=Math.max(-Z+2,Math.min(Z-2,t+E*d+v*l)),R=Math.max(-Z+2,Math.min(Z-2,n+E*p+v*_)),P=$(A,R,h)-.15,L=.45+.55*(.5+.5*Math.cos(F)),z=P+k*r*L,W=x*M+w;u.setXYZ(W,A,z,R)}}u.needsUpdate=!0,e.computeBoundingSphere()}recolorConifers(e,t,n,o,i,s,r,c){const h=this.windDirXZ.x,u=this.windDirXZ.y,d=-u,p=h,l=Math.max(.5,.5*(n+o)),_=Math.max(.45,l/i),f=.5*(n-o),m=c.overlayMode==="flir",y=this.retTangentXZ.x,M=this.retTangentXZ.y;let b=-M,x=y;b*h+x*u<0&&(b=-b,x=-x);for(let k=0;k<this.coniferSites.length;k++){const w=this.coniferSites[k],S=w.x-e,F=w.z-t,E=S*h+F*u,v=S*d+F*p,A=Math.hypot((E-f)/l,v/_),R=w.x-this.retCenterXZ.x,P=w.z-this.retCenterXZ.y,L=R*y+P*M,z=R*b+P*x,W=Math.max(-1.4,Math.min(1.4,L/Math.max(s,1))),U=-.14*s*W*W,B=c.params.retardant_deployed&&Math.abs(L)<s*1.05&&Math.abs(z-U)<r*1.15;m?!c.sim.extinguished&&A<1.12&&A>.72?this.scratchColor.copy(this.scratchFlirHot):this.scratchColor.copy(this.scratchFlirCold):B?this.scratchColor.copy(this.scratchPhosTint):!c.sim.extinguished&&A<.92?this.scratchColor.copy(this.scratchCharColor):!c.sim.extinguished&&A<1.16?this.scratchColor.copy(this.scratchBaseGreen).lerp(this.scratchEmberTint,.72):(this.scratchColor.copy(this.scratchBaseGreen),this.scratchColor.offsetHSL(w.hueShift*.25,w.hueShift*.3,w.hueShift*.2)),this.coniferCrownMesh.setColorAt(k,this.scratchColor)}this.coniferCrownMesh.instanceColor&&(this.coniferCrownMesh.instanceColor.needsUpdate=!0)}rebuildWindStreamlines(e){const t=this.windDirXZ.x,n=this.windDirXZ.y,o=-n,i=t;for(let s=0;s<this.windStreamMeshes.length;s++){const r=(s-1.5)*16.5,c=[];for(let d=0;d<=12;d++){const p=-42+d/12*84,l=Math.max(-Z+4,Math.min(Z-4,p*t+r*o)),_=Math.max(-Z+4,Math.min(Z-4,p*n+r*i)),f=$(l,_,e)+11.2+Math.sin(d*.55+s)*1.1;c.push(new oe(l,f,_))}const h=new Cn(c),u=new kt(h,28,.075,4,!1);this.windStreamMeshes[s].geometry.dispose(),this.windStreamMeshes[s].geometry=u}}}export{Mt as D,Pa as F,za as S,Ha as a,Wn as b,Ea as c,La as d,Ia as e,Xe as s};
