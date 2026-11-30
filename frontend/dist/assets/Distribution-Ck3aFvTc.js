import{c as C,u as ct,e as dt,r as d,j as e,b as se,p as pt,i as xt,T as mt,N as ke,k as ut,o as ht}from"./index-DLDe5IZt.js";import{D as M,p as $,g as Se,a as _e,s as Te,c as ae,b as Ee}from"./routeOptimizer-JkojGpOg.js";import{M as O}from"./map-pin-XK0jGs5J.js";import{R as H}from"./rotate-ccw-BGPzDS2E.js";import{S as De}from"./sparkles-BrtVgTEr.js";import{C as gt}from"./chevron-left-Crt4Q-o7.js";import{C as bt}from"./calendar-Bp3AS1ef.js";import{C as Re}from"./chevron-right-WdLsjgaV.js";import{P as ft}from"./phone-DSMuMGxP.js";import{P as yt}from"./package-KSzZwO5V.js";import{P as wt}from"./printer-B9JDamS1.js";import{C as vt}from"./circle-check-lOFtrxvV.js";import{C as jt}from"./clock-D-kaEf6R.js";import{L as Nt}from"./lock-DWozPUCC.js";import{a as kt,A as St}from"./arrow-up-gIl38S5e.js";import{X as Q}from"./x-yQtF-Sge.js";import{E as _t}from"./external-link-DdBmqWy6.js";/**
 * @license lucide-react v0.380.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=C("ArrowLeftRight",[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]]);/**
 * @license lucide-react v0.380.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=C("Compass",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76",key:"m9r19z"}]]);/**
 * @license lucide-react v0.380.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=C("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.380.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=C("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.380.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=C("SquareCheckBig",[["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}],["path",{d:"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",key:"1jnkn4"}]]);/**
 * @license lucide-react v0.380.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=C("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]),z=x=>typeof x=="string"?x.split("T")[0]:"",V=x=>{const u=(x||"").split("-");return u.length===3?`${u[2]}/${u[1]}/${u[0]}`:x||"Undated"},oe=x=>{try{return new Date(`${x}T00:00:00`).toLocaleDateString("en-IN",{weekday:"long"})}catch{return""}},Ce=x=>{if(x.google_location&&x.google_location.startsWith("http"))return x.google_location;const u=`${x.institution_name}, ${x.complete_address||""}, PIN ${x.pin_code||""}, India`;return`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u)}`},Pe={PENDING:"bg-amber-50 text-amber-700 border-amber-200",OUT_FOR_DELIVERY:"bg-blue-50 text-blue-700 border-blue-200",ARRIVED:"bg-indigo-50 text-indigo-700 border-indigo-200",DELIVERED:"bg-emerald-50 text-emerald-700 border-emerald-200",REJECTED:"bg-rose-50 text-rose-700 border-rose-200"};function Jt(){const{token:x}=ct(),{events:u}=dt(),[v,P]=d.useState([]),[A,Ae]=d.useState([]),[Le,Ie]=d.useState(!0),[h,R]=d.useState(""),[ne,le]=d.useState(null),[T,F]=d.useState([]),[G,q]=d.useState({open:!1,ids:[]}),[ie,ce]=d.useState(!1),[f,X]=d.useState(()=>{try{const t=localStorage.getItem("fb_warehouse_depot");return t?JSON.parse(t):M}catch{return M}}),[Me,U]=d.useState(!1),[b,E]=d.useState(()=>{try{const t=localStorage.getItem("fb_warehouse_depot");return t?JSON.parse(t):M}catch{return M}}),[de,pe]=d.useState(!1),[xe,me]=d.useState({}),[ue,he]=d.useState(!1),[L,Oe]=d.useState({}),[ze,Ve]=d.useState(()=>{try{const t=localStorage.getItem("locked_delivery_stops");return t?JSON.parse(t):[]}catch{return[]}}),[g,k]=d.useState({open:!1,loading:!1,applying:!1,plan:null,respectLocks:!0,schoolTimeAware:!1}),[Fe,Ge]=d.useState(!0),[y,_]=d.useState({open:!1,stop:null,inputVal:"",resolving:!1,error:""}),[K,B]=d.useState(null),w=d.useCallback(async()=>{if(x)try{const t=Date.now(),s={Authorization:`Bearer ${x}`},[a,r,o]=await Promise.all([fetch(`/api/delivery/demands?t=${t}`,{headers:s}),fetch(`/api/delivery/partners?t=${t}`,{headers:s}),fetch(`/api/delivery/warehouse?t=${t}`,{headers:s})]);if(a.ok){const i=await a.json().catch(()=>null);Array.isArray(i)&&P(i)}if(r.ok){const i=await r.json().catch(()=>null);Array.isArray(i)&&Ae(i)}if(o.ok&&(o.headers.get("content-type")||"").includes("application/json")){const l=await o.json().catch(()=>null);l&&l.warehouse&&(X(l.warehouse),E(l.warehouse),localStorage.setItem("fb_warehouse_depot",JSON.stringify(l.warehouse)))}}catch(t){console.error("Distribution fetch error:",t)}finally{Ie(!1)}},[x]);d.useEffect(()=>{w()},[w]),d.useEffect(()=>{(u!=null&&u.DEMAND_UPDATED||u!=null&&u.timestamp)&&w(),u!=null&&u.WAREHOUSE_SETTINGS_UPDATED&&w()},[u==null?void 0:u.DEMAND_UPDATED,u==null?void 0:u.WAREHOUSE_SETTINGS_UPDATED,u==null?void 0:u.timestamp,w]);const[ge,qe]=d.useState(!1),[j,be]=d.useState("DRIVER"),Ue=[{key:"DRIVER",label:"CAR"},{key:"PORTER",label:"PORTER"},{key:"SELF_DELIVERY",label:"SELF DELIVERY"}],Ke=t=>{Ve(s=>{const a=s.includes(t)?s.filter(r=>r!==t):[...s,t];try{localStorage.setItem("locked_delivery_stops",JSON.stringify(a))}catch{}return a})},W=d.useMemo(()=>v.filter(t=>(t.delivery_mode||"DRIVER")!==j?!1:j==="DRIVER"?!!t.delivery_partner_id:!!(t.delivery_partner_id||t.delivery_partner_name)),[v,j]),J=d.useMemo(()=>{const t={};return W.forEach(s=>{const a=z(s.demand_date);t[a]||(t[a]={date:a,stops:0,packets:0}),t[a].stops+=1,t[a].packets+=Number(s.total_quantity)||0}),Object.values(t).sort((s,a)=>s.date<a.date?-1:1)},[W]),Y=()=>{const t=new Date;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},fe=()=>{const t=new Date;return t.setDate(t.getDate()+1),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`};d.useEffect(()=>{h||R(Y())},[h]);const ye=t=>{const s=new Date(`${h||Y()}T00:00:00`);s.setDate(s.getDate()+t),R(`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`)},we=t=>t.sort((s,a)=>{const r=Number(s.delivery_sequence)||0,o=Number(a.delivery_sequence)||0;return r!==o?r-o:(s.id||0)-(a.id||0)});d.useEffect(()=>{if(!v.length||!f)return;const t=v.filter(a=>z(a.demand_date)===h),s={};t.forEach(a=>{const r=$(a.google_location);r?s[a.id]=Se(f,r):s[a.id]={distanceKm:0,durationMin:0,noGeotag:!0}}),me(s)},[v,h,f]);const ve=()=>{he(!0),ae();const t=v.filter(a=>z(a.demand_date)===h),s={};t.forEach(a=>{const r=$(a.google_location);r?s[a.id]=Se(f,r):s[a.id]={distanceKm:0,durationMin:0,noGeotag:!0}}),me(s),setTimeout(()=>he(!1),300)},Z=d.useMemo(()=>v.filter(s=>z(s.demand_date)===h).filter(s=>!$(s.google_location)),[v,h]),I=d.useMemo(()=>{const t=W.filter(a=>z(a.demand_date)===h);if(j==="DRIVER")return A.filter(a=>!["PORTER","SELF_SERVICE"].includes(a.vehicle_type)).map(a=>{const r=we(t.filter(o=>String(o.delivery_partner_id)===String(a.id)));return{key:`p${a.id}`,partnerId:a.id,vehicle_no:a.vehicle_no,name:a.name,phone:a.phone,stops:r}});const s={};return t.forEach(a=>{const r=a.delivery_partner_name||(j==="PORTER"?"Porter":"Self Delivery");s[r]||(s[r]={key:r,partnerId:null,vehicle_no:j==="PORTER"?"PORTER":"SELF DELIVERY",name:r,phone:a.delivery_partner_phone||"",stops:[]}),s[r].stops.push(a)}),Object.values(s).map(a=>({...a,stops:we(a.stops)}))},[W,A,h,j]),ee=d.useMemo(()=>{const t={};return I.forEach(s=>{const a=L[s.key]||{mode:"najdik",schoolTimeAware:!1,departureTime:"07:00"},r=s.stops.map(l=>{const n=$(l.google_location);return{...l,lat:n?n.lat:f.lat+.05,lng:n?n.lng:f.lng+.05}}),o=a.mode==="kam_km"?_e(r,f,{departureTime:a.departureTime}):Te(r,f,{schoolTimeAware:a.schoolTimeAware,departureTime:a.departureTime}),i=a.mode==="kam_km"?Te(r,f,{schoolTimeAware:a.schoolTimeAware,departureTime:a.departureTime}):_e(r,f,{departureTime:a.departureTime});t[s.key]={tour:o,altKm:i.totalKm,altName:a.mode==="kam_km"?"Nearest First":"Shortest Distance (Min Km)",departureTime:a.departureTime||"07:00",mode:a.mode||"najdik",schoolTimeAware:!!a.schoolTimeAware}}),t},[I,L,f]),te=async(t,s=null,a=null)=>{const r=t.key,o=L[r]||{mode:"najdik",schoolTimeAware:!1,departureTime:"07:00"},i=s!==null?s:o.mode,l=a!==null?a:o.schoolTimeAware;B(r);try{const n=await fetch("/api/delivery/optimize-car-route",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({partnerId:t.partnerId,date:h,mode:i,schoolTimeAware:l,departureTime:o.departureTime||"07:00"})}),m=await n.json();if(!n.ok)throw new Error(m.error||"Failed to optimize route");Oe(p=>({...p,[r]:{...o,mode:i,schoolTimeAware:l}})),await w()}catch(n){alert(n.message||"Route optimization error")}finally{B(null)}},Be=async()=>{const t=I.filter(s=>s.partnerId&&s.stops.length>0);if(!t.length){alert("No active cars with assigned stops found for this date.");return}B("ALL");try{for(const s of t){const a=L[s.key]||{mode:"najdik",schoolTimeAware:!1,departureTime:"07:00"};await fetch("/api/delivery/optimize-car-route",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({partnerId:s.partnerId,date:h,mode:a.mode||"najdik",schoolTimeAware:a.schoolTimeAware||!1,departureTime:a.departureTime||"07:00"})})}await w(),alert(`Routes for all ${t.length} vehicles have been successfully optimized and set.`)}catch(s){alert("Error setting routes: "+s.message)}finally{B(null)}},je=async()=>{k(t=>({...t,open:!0,loading:!0,plan:null}));try{const t=await fetch("/api/delivery/auto-plan",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({date:h,respectLocks:g.respectLocks,schoolTimeAware:g.schoolTimeAware})}),s=await t.json();if(!t.ok)throw new Error(s.error||"Failed to generate auto plan");k(a=>({...a,plan:s.plan,loading:!1}))}catch(t){alert(t.message||"Auto plan error"),k(s=>({...s,open:!1,loading:!1}))}},We=async()=>{if(!(!g.plan||!g.plan.carPlans)){k(t=>({...t,applying:!0}));try{const t=await fetch("/api/delivery/apply-auto-plan",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({carPlans:g.plan.carPlans})}),s=await t.json();if(!t.ok)throw new Error(s.error||"Failed to apply auto plan");k({open:!1,loading:!1,applying:!1,plan:null,respectLocks:!0,schoolTimeAware:!1}),await w(),alert(s.message||"Auto Plan successfully applied!")}catch(t){alert(t.message||"Error applying plan"),k(s=>({...s,applying:!1}))}}},Ne=async(t,s,a)=>{const r=a==="UP"?s-1:s+1;if(r<0||r>=t.length)return;const o=[...t];[o[s],o[r]]=[o[r],o[s]];const i=o.map((l,n)=>({id:l.id,delivery_sequence:n+1}));le(t[s].id),P(l=>l.map(n=>{const m=i.find(p=>p.id===n.id);return m?{...n,delivery_sequence:m.delivery_sequence}:n}));try{const l=await fetch("/api/delivery/reorder",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({sequences:i})});if(!l.ok){let n="Failed to save order";try{const m=await l.json();m&&m.error&&(n=m.error)}catch{}throw new Error(n)}}catch(l){alert(l.message),w()}finally{le(null)}},Je=t=>F(s=>s.includes(t)?s.filter(a=>a!==t):[...s,t]),Ye=t=>{const s=t.filter(r=>(r.delivery_status||"PENDING")!=="DELIVERED").map(r=>r.id),a=s.length>0&&s.every(r=>T.includes(r));F(r=>a?r.filter(o=>!s.includes(o)):Array.from(new Set([...r,...s])))},He=d.useMemo(()=>[...A.filter(s=>s.is_active!==0&&!["PORTER","SELF_SERVICE"].includes(s.vehicle_type)).map(s=>({key:"D:"+s.id,mode:"DRIVER",partnerId:s.id,title:s.name?`${s.name} - ${s.vehicle_no||"CAR"}`:s.vehicle_no||"CAR",sub:s.vehicle_model||"Delivery Vehicle",phone:s.phone})),{key:"PORTER",mode:"PORTER",partnerId:null,title:"PORTER",sub:"Handled by Porter"},{key:"SELF_DELIVERY",mode:"SELF_DELIVERY",partnerId:null,title:"SELF DELIVERY",sub:"Admin Direct"}],[A]),Qe=t=>{const s=t.delivery_mode||"DRIVER";return s==="DRIVER"?"D:"+t.delivery_partner_id:s},Xe=async(t,s)=>{if(!t.length||!s)return;ce(!0);const a=v,r=s.mode==="DRIVER"?A.find(o=>o.id===s.partnerId):null;P(o=>o.map(i=>t.includes(i.id)?s.mode==="DRIVER"?{...i,delivery_mode:"DRIVER",delivery_partner_id:s.partnerId,delivery_partner_name:(r==null?void 0:r.name)||i.delivery_partner_name,delivery_partner_phone:(r==null?void 0:r.phone)||"",delivery_partner_vehicle:(r==null?void 0:r.vehicle_no)||"",delivery_sequence:9999}:{...i,delivery_mode:s.mode,delivery_partner_id:null,delivery_partner_name:s.mode==="PORTER"?"Handled by Porter":"Admin Self Delivery",delivery_partner_phone:s.mode==="PORTER"?"Porter Staff":"Self Service Rep",delivery_sequence:9999}:i));try{const o=await fetch("/api/delivery/switch",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({demandIds:t,targetMode:s.mode,targetPartnerId:s.partnerId})}),i=await o.json().catch(()=>({}));if(!o.ok)throw new Error(i.error||"Failed to transfer demand");i.skipped&&i.skipped.length&&alert(`${i.skipped.length} delivered demand(s) were not moved.`),F(l=>l.filter(n=>!t.includes(n))),q({open:!1,ids:[]}),s.mode!==j&&be(s.mode),await w()}catch(o){P(a),alert(o.message||"Failed to transfer demand")}finally{ce(!1)}},Ze=async t=>{t&&t.preventDefault(),pe(!0);try{localStorage.setItem("fb_warehouse_depot",JSON.stringify(b)),X(b);try{const s=await fetch("/api/delivery/warehouse",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify(b)});if((s.headers.get("content-type")||"").includes("application/json")){const r=await s.json().catch(()=>null);r&&r.warehouse&&(X(r.warehouse),localStorage.setItem("fb_warehouse_depot",JSON.stringify(r.warehouse)))}}catch(s){console.warn("Backend warehouse sync error:",s)}U(!1),ae(),ve(),alert("Warehouse Depot settings successfully saved!")}catch(s){alert(s.message||"Error saving warehouse settings")}finally{pe(!1)}},et=async()=>{if(!(!y.inputVal||!y.stop)){_(t=>({...t,resolving:!0,error:""}));try{const t=y.stop.institution_id,s=y.stop.institution_name,a=y.inputVal.trim(),r=$(a),o=r?`${r.lat.toFixed(6)}, ${r.lng.toFixed(6)}`:a;let i=!1;try{const l=await fetch("/api/delivery/resolve-geotag",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({institution_id:t,institution_name:s,google_location:a})});if((l.headers.get("content-type")||"").includes("application/json")){const m=await l.json().catch(()=>null);l.ok&&m&&(i=!0)}}catch(l){console.warn("resolve-geotag route warning:",l)}if(!i&&t)try{(await fetch(`/api/institutions/${t}`,{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${x}`},body:JSON.stringify({google_location:o})})).ok&&(i=!0)}catch(l){console.warn("PUT institutions fallback warning:",l)}P(l=>l.map(n=>t&&n.institution_id===t||s&&n.institution_name===s||n.id===y.stop.id?{...n,google_location:o}:n)),_({open:!1,stop:null,inputVal:"",resolving:!1,error:""}),ae(),w().catch(()=>{})}catch(t){_(s=>({...s,resolving:!1,error:t.message||"Geotag save failed"}))}}},tt=(t,s)=>{const a=t.name?t.vehicle_no&&t.vehicle_no!==t.name?`${t.name} - ${t.vehicle_no}`:t.name:t.vehicle_no||"DRIVER",r=ee[`p${t.partnerId||t.id}`]||{},o=r.tour||{},i=Ee(s,f);let l=`🚚 *DISTRIBUTION LIST - ${a}*
`;l+=`📅 ${V(h)} (${oe(h)})
`,l+=`🏭 *DEPOT:* ${f.name||"Manesar Sector 1"}
`,l+=`⏰ *DEPARTURE:* ${r.departureTime||"07:00"} AM
`,l+=`📍 *TOTAL ROUTE:* ${o.totalKm||0} km • ${Math.floor((o.totalTourMin||0)/60)}h ${(o.totalTourMin||0)%60}m (${s.length} Stops)

`,s.forEach((p,S)=>{const c=xe[p.id]||{},N=p.leg_km||(c.distanceKm?`${c.distanceKm} km`:"—"),D=p.eta||"08:00";l+=`${S+1}. *${(p.institution_name||"").toUpperCase()}* - ${p.total_quantity||0} Pkts
`,l+=`   ⏰ ETA: ${D} | Leg: ${N} (${c.distanceKm||"—"} km from depot)
`,l+=`   PIN ${p.pin_code||"—"}${p.ano_cto_contact?" | 📞 "+p.ano_cto_contact:""}
`,l+=`   ${Ce(p)}

`}),o.returnLeg&&(l+=`🏁 *RETURN TO WAREHOUSE:* ${o.returnLeg.address}
`,l+=`   Return Time: ${o.returnLeg.returnTime} (${o.returnLeg.distanceKm} km return leg)

`),i.length>0&&(l+=`🗺️ *GOOGLE MAPS NAVIGATION (FULL ROUTE):*
`,i.forEach(p=>{l+=`${p.label}:
${p.url}

`}));let n=(t.phone||"").replace(/\D/g,"");n.length===10&&(n="91"+n);const m=n?`https://api.whatsapp.com/send?phone=${n}&text=${encodeURIComponent(l)}`:`https://api.whatsapp.com/send?text=${encodeURIComponent(l)}`;window.open(m,"_blank")},st=(t,s)=>{if(!s||s.length===0)return;const a=window.open("","_blank","width=900,height=1000");if(!a){alert("Please allow popups to print delivery run sheet.");return}const r=s.reduce((c,N)=>c+(Number(N.total_quantity)||0),0),o=V(h),i=oe(h),l=t.name||"DRIVER",n=t.vehicle_no||"CAR",m=ee[`p${t.partnerId||t.id}`]||{},p=m.tour||{},S=Ee(s,f);a.document.open(),a.document.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>Delivery Run Sheet - ${l} (${n}) - ${o}</title>
          <style>
            @page {
              size: A4 portrait;
              margin: 8mm 8mm 10mm 8mm;
            }
            * {
              box-sizing: border-box;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              color: #000000;
              background: #ffffff;
              margin: 0;
              padding: 0;
              font-size: 11px;
              line-height: 1.3;
            }
            .screen-action-bar {
              margin-bottom: 12px;
              padding: 8px 12px;
              background: #ffffff;
              border: 1.5px solid #000000;
              border-radius: 4px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              font-weight: 700;
            }
            .print-button {
              background: #000000;
              color: #ffffff;
              border: none;
              padding: 6px 18px;
              border-radius: 4px;
              font-weight: 900;
              font-size: 12px;
              cursor: pointer;
            }
            .header-bar {
              border-bottom: 2px solid #000000;
              padding-bottom: 6px;
              margin-bottom: 8px;
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
            }
            .org-title {
              font-size: 16px;
              font-weight: 900;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              color: #000000;
              margin: 0;
            }
            .doc-subtitle {
              font-size: 10.5px;
              font-weight: 800;
              color: #000000;
              text-transform: uppercase;
              letter-spacing: 0.4px;
              margin-top: 2px;
            }
            .meta-box {
              text-align: right;
              font-size: 10px;
              color: #000000;
              font-weight: 600;
            }
            .meta-box strong {
              color: #000000;
              font-size: 11px;
              font-weight: 900;
            }
            .summary-grid {
              display: grid;
              grid-template-columns: repeat(5, 1fr);
              gap: 8px;
              background-color: #ffffff;
              border: 1.5px solid #000000;
              border-radius: 4px;
              padding: 6px 10px;
              margin-bottom: 10px;
            }
            .summary-col label {
              display: block;
              font-size: 8px;
              font-weight: 800;
              color: #000000;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              margin-bottom: 2px;
            }
            .summary-col .val {
              font-size: 11px;
              font-weight: 900;
              color: #000000;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 10px;
            }
            th, td {
              border: 1px solid #000000;
              padding: 5px 6px;
              text-align: left;
              vertical-align: middle;
              color: #000000;
            }
            th {
              background-color: #f2f2f2;
              color: #000000;
              font-weight: 900;
              font-size: 9px;
              text-transform: uppercase;
              letter-spacing: 0.4px;
              border: 1.5px solid #000000;
            }
            .seq-cell {
              text-align: center;
              font-weight: 900;
              font-size: 11px;
              width: 30px;
              background-color: #ffffff;
            }
            .inst-title {
              font-weight: 900;
              font-size: 11px;
              color: #000000;
            }
            .inst-addr {
              font-size: 8.5px;
              color: #000000;
              margin-top: 1px;
            }
            .wh-tag {
              display: inline-block;
              font-size: 8px;
              font-weight: 800;
              border: 1px solid #000000;
              padding: 1px 4px;
              margin-top: 2px;
            }
            .pkts-cell {
              text-align: center;
              font-weight: 900;
              font-size: 12px;
              color: #000000;
              background-color: #ffffff;
              width: 55px;
            }
            .eta-cell {
              text-align: center;
              font-weight: 900;
              font-size: 10.5px;
              width: 70px;
            }
            .eta-sub {
              font-size: 8px;
              font-weight: normal;
              margin-top: 1px;
            }
            .pin-cell {
              text-align: center;
              font-weight: 900;
              font-size: 9.5px;
              width: 60px;
            }
            .unit-cell {
              text-align: center;
              font-weight: 800;
              font-size: 9.5px;
              width: 70px;
            }
            .ref-cell {
              text-align: center;
              font-weight: 800;
              font-size: 9px;
              width: 78px;
              white-space: nowrap;
              color: #000000;
            }
            .contact-cell {
              font-size: 9px;
              width: 110px;
              color: #000000;
            }
            .contact-name {
              font-weight: 800;
              color: #000000;
            }
            .contact-phone {
              color: #000000;
              font-weight: 800;
            }
            .sign-cell {
              width: 100px;
              height: 36px;
              background-color: #ffffff;
              text-align: center;
              vertical-align: bottom;
              padding-bottom: 2px;
            }
            .sign-prompt {
              font-size: 8px;
              font-weight: 700;
              color: #000000;
              border-top: 1px dashed #000000;
              padding-top: 2px;
            }
            .total-row {
              background-color: #f2f2f2 !important;
              color: #000000 !important;
              font-weight: 900;
              font-size: 10.5px;
            }
            .total-row td {
              border-top: 2px solid #000000;
              border-bottom: 2px solid #000000;
              color: #000000 !important;
            }
            .return-row {
              background-color: #ffffff;
              border: 1.5px solid #000000;
              font-weight: 900;
              font-size: 10px;
            }
            .qr-section {
              margin-top: 10px;
              margin-bottom: 10px;
              border: 1.5px solid #000000;
              border-radius: 4px;
              padding: 8px;
              page-break-inside: avoid;
            }
            .qr-grid {
              display: flex;
              gap: 16px;
              align-items: center;
              justify-content: space-around;
            }
            .qr-card {
              text-align: center;
            }
            .qr-card img {
              border: 1px solid #000000;
              padding: 2px;
            }
            .qr-card .qr-label {
              font-size: 9px;
              font-weight: 900;
              margin-top: 3px;
              text-transform: uppercase;
            }
            .footer-signatures {
              margin-top: 12px;
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 16px;
              page-break-inside: avoid;
            }
            .sign-box {
              border-top: 1.5px solid #000000;
              padding-top: 4px;
              text-align: center;
              font-size: 9.5px;
              font-weight: 900;
              color: #000000;
            }
            .sign-box .note {
              font-size: 8px;
              color: #000000;
              margin-top: 2px;
              font-weight: 600;
            }
            @media print {
              .screen-action-bar {
                display: none !important;
              }
              body {
                color: #000000 !important;
                background: #ffffff !important;
              }
              * {
                color: #000000 !important;
                border-color: #000000 !important;
              }
              th, .total-row, .total-row td {
                background-color: #f2f2f2 !important;
                color: #000000 !important;
              }
            }
          </style>
        </head>
        <body>
          <div class="screen-action-bar">
            <span>🖨️ <strong>Pure Black & White Portrait Delivery Run Sheet</strong> (A4 Format)</span>
            <div style="display: flex; gap: 8px; align-items: center;">
              <span style="font-size: 10px; font-weight: normal; color: #444;">(Shortcut: Ctrl + P)</span>
              <button id="printManifestBtn" class="print-button" type="button" onclick="window.focus(); window.print();">Print / Save PDF</button>
            </div>
          </div>

          <div class="header-bar">
            <div>
              <h1 class="org-title">NCC Refreshment Supply & Distribution</h1>
              <div class="doc-subtitle">Daily Delivery Run Sheet & Gate Pass • Driver Route Manifest</div>
            </div>
            <div class="meta-box">
              <div>Delivery Date: <strong>${o} (${i})</strong></div>
              <div>Generated: <strong>${new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}</strong></div>
            </div>
          </div>

          <div class="summary-grid">
            <div class="summary-col">
              <label>Assigned Driver</label>
              <div class="val">${l}</div>
            </div>
            <div class="summary-col">
              <label>Vehicle / Car No</label>
              <div class="val">${n}</div>
            </div>
            <div class="summary-col">
              <label>Departure From Depot</label>
              <div class="val">${m.departureTime||"07:00"} AM</div>
            </div>
            <div class="summary-col">
              <label>Total Refreshment Load</label>
              <div class="val">${r.toLocaleString("en-IN")} Pkts (${s.length} Stops)</div>
            </div>
            <div class="summary-col">
              <label>Total Route Distance</label>
              <div class="val">${p.totalKm||0} km • ${Math.floor((p.totalTourMin||0)/60)}h ${(p.totalTourMin||0)%60}m</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 28px; text-align: center;">#</th>
                <th style="width: 84px; text-align: center;">Demand Ref</th>
                <th>Institution Name & Address</th>
                <th style="width: 70px; text-align: center;">ETA / Leg</th>
                <th style="width: 52px; text-align: center;">PIN</th>
                <th style="width: 52px; text-align: center;">Packets</th>
                <th style="width: 105px;">ANO / Contact</th>
                <th style="width: 105px; text-align: center;">Additional Instructions</th>
                <th style="width: 95px; text-align: center;">Receiver Sign & Stamp</th>
              </tr>
            </thead>
            <tbody>
              ${s.map((c,N)=>{const D=Number(c.total_quantity)||0,at=c.demand_number||(c.id?`#${c.id}`:"—"),rt=c.complete_address?`<div class="inst-addr">${c.complete_address}</div>`:"",ot=c.ano_cto_name?`<div class="contact-name">${c.ano_cto_name}</div>`:'<div class="contact-name">ANO / Caretaker</div>',nt=c.ano_cto_contact?`<div class="contact-phone">Tel: ${c.ano_cto_contact}</div>`:"",lt=c.unit_code||c.unit_name||"—",it=c.wh_distance_km?`<div class="wh-tag">${c.wh_distance_km} km from depot</div>`:"";return`
                  <tr>
                    <td class="seq-cell">${N+1}</td>
                    <td class="ref-cell">
                      <div>${at}</div>
                      <div style="font-size: 8.5px; font-weight: 800; color: #333; margin-top: 2px;">${lt}</div>
                    </td>
                    <td>
                      <div class="inst-title">${(c.institution_name||"").toUpperCase()}</div>
                      ${rt}
                      ${it}
                    </td>
                    <td class="eta-cell">
                      <strong>${c.eta||"—"}</strong>
                      <div class="eta-sub">${c.leg_km!==void 0?`Leg: ${c.leg_km} km`:""}</div>
                    </td>
                    <td class="pin-cell">${c.pin_code||"—"}</td>
                    <td class="pkts-cell">${D}</td>
                    <td class="contact-cell">
                      ${ot}
                      ${nt}
                    </td>
                    <td class="notes-cell"></td>
                    <td class="sign-cell">
                      <div class="sign-prompt">Sign & Stamp</div>
                    </td>
                  </tr>
                `}).join("")}
              <tr class="total-row">
                <td colspan="5" style="text-align: right; padding-right: 10px; font-weight: 900;">
                  TOTAL REFRESHMENT LOAD (${s.length} STOPS):
                </td>
                <td class="pkts-cell" style="font-weight: 900; font-size: 13px;">
                  ${r.toLocaleString("en-IN")}
                </td>
                <td colspan="3" style="font-size: 9px; font-weight: 800; padding-left: 8px;">
                  Verified & Dispatched in Full
                </td>
              </tr>
              ${p.returnLeg?`
                <tr class="return-row">
                  <td class="seq-cell" style="background: #f2f2f2;">🏁</td>
                  <td colspan="5">
                    <strong>RETURN: Central Warehouse Depot (${f.name})</strong>
                    <div class="inst-addr">${p.returnLeg.address}</div>
                  </td>
                  <td class="eta-cell" colspan="3" style="text-align: right; padding-right: 10px;">
                    Expected Return In-Time: <strong>${p.returnLeg.returnTime}</strong>
                    <span style="font-size: 8.5px; margin-left: 6px;">(${p.returnLeg.distanceKm} km return leg)</span>
                  </td>
                </tr>
              `:""}
            </tbody>
          </table>

          ${S.length>0?`
            <div class="qr-section">
              <div style="font-size: 9.5px; font-weight: 900; text-transform: uppercase; margin-bottom: 6px; text-align: center;">
                📱 Scan QR Code on Driver Phone for Google Maps Turn-By-Turn Route Navigation
              </div>
              <div class="qr-grid">
                ${S.map(c=>`
                  <div class="qr-card">
                    <img src="${c.qrUrl}" alt="${c.label}" width="84" height="84" />
                    <div class="qr-label">${c.label}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          `:""}

          <div class="footer-signatures">
            <div class="sign-box">
              Driver Route Clearance (${l})
              <div class="note">Packets counted & accepted for delivery</div>
            </div>
            <div class="sign-box">
              Warehouse Dispatch Manager
              <div class="note">Dispatched as per daily demand manifest</div>
            </div>
            <div class="sign-box">
              Central Gate Security
              <div class="note">Vehicle out-time & gate pass verified</div>
            </div>
          </div>

          <script>
            function triggerPrint() {
              try {
                window.focus();
                window.print();
              } catch (err) {
                console.error('Print trigger error:', err);
              }
            }
            var btn = document.getElementById('printManifestBtn');
            if (btn) {
              btn.addEventListener('click', triggerPrint);
            }
            window.addEventListener('load', function() {
              setTimeout(triggerPrint, 300);
            });
            setTimeout(triggerPrint, 500);
          <\/script>
        </body>
      </html>
    `),a.document.close(),setTimeout(()=>{try{if(a&&!a.closed){const c=a.document,N=c?c.getElementById("printManifestBtn"):null;N&&(N.onclick=function(){try{a.focus(),a.print()}catch(D){console.error(D)}},N.addEventListener("click",function(){try{a.focus(),a.print()}catch(D){console.error(D)}})),a.focus(),a.print()}}catch(c){console.warn("Opener direct print trigger:",c)}},400)};return Le?e.jsx("div",{className:"p-12 text-center font-bold text-slate-500",children:"Loading distribution..."}):e.jsxs("div",{className:"space-y-4 max-w-full overflow-x-hidden",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h1",{className:"text-xl font-black text-slate-900 flex items-center gap-2",children:[e.jsx(se,{className:"w-6 h-6 text-cyan-600"})," Distribution & Route Planning"]}),e.jsx("p",{className:"text-xs text-slate-500 font-medium mt-0.5",children:"Automatic warehouse distance, nearest-neighbour route optimization, and balanced car assignment."})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsxs("button",{type:"button",onClick:()=>U(!0),className:"px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-black flex items-center gap-1.5 shadow-2xs cursor-pointer",title:"Edit warehouse depot location & routing settings",children:[e.jsx(O,{className:"w-3.5 h-3.5 text-rose-600"}),e.jsx("span",{className:"hidden sm:inline",children:"Depot:"})," ",f.name.split(",")[0],e.jsx(pt,{className:"w-3 h-3 text-slate-400 ml-0.5"})]}),e.jsxs("button",{type:"button",onClick:ve,disabled:ue,className:"px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1 shadow-2xs cursor-pointer disabled:opacity-50",title:"Recalculate road distances from warehouse",children:[e.jsx(Tt,{className:`w-3.5 h-3.5 text-blue-600 ${ue?"animate-spin":""}`}),e.jsx("span",{className:"hidden md:inline",children:"Refresh Distances"})]}),e.jsxs("button",{type:"button",onClick:Be,disabled:K==="ALL",className:"px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-800 text-xs font-black flex items-center gap-1.5 shadow-2xs cursor-pointer disabled:opacity-50",title:"Run Nearest-First route optimization across all cars",children:[e.jsx(H,{className:`w-3.5 h-3.5 text-indigo-600 ${K==="ALL"?"animate-spin":""}`}),e.jsx("span",{children:"Optimize All Routes"})]}),e.jsxs("button",{type:"button",onClick:je,className:"px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-xs transition-all cursor-pointer",title:"Auto-assign orders across cars with geographic clustering",children:[e.jsx(De,{className:"w-4 h-4 text-slate-950"}),e.jsx("span",{children:"Auto Plan"})]}),e.jsx("button",{onClick:w,className:"p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer",title:"Refresh demands & drivers",children:e.jsx(xt,{className:"w-4 h-4"})})]})]}),Fe&&Z.length>0&&e.jsxs("div",{className:"bg-amber-50 border border-amber-300 rounded-2xl p-3 text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(mt,{className:"w-4 h-4 text-amber-600 shrink-0 mt-0.5"}),e.jsxs("div",{className:"text-xs",children:[e.jsxs("strong",{className:"font-black",children:[Z.length," stops missing GPS Geotags"]})," (Excluded from automated routing).",e.jsx("span",{className:"text-[11px] block text-amber-800 mt-0.5",children:"Stops without GPS coordinates cannot be road-optimized. Set coordinates to include them."})]})]}),e.jsxs("div",{className:"flex items-center gap-2 self-end sm:self-center",children:[e.jsx("button",{type:"button",onClick:()=>_({open:!0,stop:Z[0],inputVal:"",resolving:!1,error:""}),className:"px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-black cursor-pointer shadow-2xs",children:"Set Geotag"}),e.jsx("button",{type:"button",onClick:()=>Ge(!1),className:"text-amber-700 hover:text-amber-900 text-xs font-bold px-1.5 py-0.5",children:"Dismiss"})]})]}),e.jsx("div",{className:"flex items-center bg-slate-100 p-1 rounded-2xl w-fit",children:Ue.map(t=>e.jsx("button",{onClick:()=>be(t.key),className:`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${j===t.key?"bg-white text-blue-700 shadow-sm":"text-slate-600 hover:text-slate-900"}`,children:t.label},t.key))}),e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 shadow-sm p-3 space-y-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsx("button",{onClick:()=>ye(-1),className:"p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 cursor-pointer",title:"Previous day",children:e.jsx(gt,{className:"w-4 h-4"})}),e.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200",children:[e.jsx(bt,{className:"w-4 h-4 text-blue-600"}),e.jsx("input",{type:"date",value:h,onChange:t=>t.target.value&&R(t.target.value),className:"bg-transparent text-xs font-black text-blue-900 focus:outline-none cursor-pointer"}),e.jsx("span",{className:"text-xs font-bold text-blue-700",children:oe(h)})]}),e.jsx("button",{onClick:()=>ye(1),className:"p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 cursor-pointer",title:"Next day",children:e.jsx(Re,{className:"w-4 h-4"})}),e.jsx("button",{type:"button",onClick:()=>R(Y()),className:`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${h===Y()?"bg-slate-900 text-white shadow-xs":"bg-slate-100 text-slate-700 hover:bg-slate-200"}`,children:"Today"}),e.jsx("button",{type:"button",onClick:()=>R(fe()),className:`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${h===fe()?"bg-blue-600 text-white shadow-xs":"bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"}`,children:"Tomorrow"}),J.length>0&&e.jsx("button",{onClick:()=>qe(t=>!t),className:"ml-auto px-3 py-1.5 rounded-xl text-xs font-black bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer",children:ge?"Hide Days":`Show Days (${J.length})`})]}),ge&&J.length>0&&e.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pt-1 pb-3.5",style:{scrollbarWidth:"thin",scrollbarColor:"#94a3b8 #f1f5f9"},children:J.map(t=>e.jsxs("button",{onClick:()=>R(t.date),className:`px-2.5 py-1 rounded-lg text-[11px] font-black whitespace-nowrap border transition-all cursor-pointer ${h===t.date?"bg-blue-600 text-white border-blue-600":"bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`,children:[V(t.date)," (",t.stops," • ",t.packets," Pkts)"]},t.date))})]}),j!=="DRIVER"&&I.length===0&&e.jsxs("div",{className:"text-center text-xs text-slate-400 italic py-8 bg-white rounded-2xl border border-dashed border-slate-200",children:["No ",j==="PORTER"?"Porter":"Self Delivery"," demands on ",V(h)]}),e.jsx("div",{className:"grid grid-cols-1 xl:grid-cols-3 gap-5",children:I.map(t=>{const s=t.stops,a=s.reduce((n,m)=>n+(Number(m.total_quantity)||0),0),r=ee[t.key]||{},o=r.tour||{},i=K===t.key||K==="ALL",l=L[t.key]||{mode:"najdik",schoolTimeAware:!1};return e.jsxs("div",{className:"bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden",children:[e.jsxs("div",{className:"px-3 py-2.5 bg-slate-50/90 border-b border-slate-200 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 flex-nowrap overflow-x-auto",style:{scrollbarWidth:"none",msOverflowStyle:"none"},children:[e.jsx("div",{className:"w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0",children:e.jsx(se,{className:"w-4 h-4"})}),e.jsxs("span",{className:"font-black text-sm text-slate-900 whitespace-nowrap uppercase",children:[t.name||"DRIVER",t.vehicle_no&&t.vehicle_no!==t.name?e.jsxs("span",{className:"font-extrabold text-slate-600",children:[" - ",t.vehicle_no]}):""]}),t.phone&&e.jsxs("a",{href:`tel:${t.phone}`,className:"text-[11px] text-blue-600 font-bold flex items-center gap-0.5 whitespace-nowrap",children:[e.jsx(ft,{className:"w-3 h-3"}),t.phone]}),e.jsxs("span",{className:"px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 text-[10px] font-black whitespace-nowrap",children:[s.length," Stops"]}),e.jsxs("span",{className:"px-1.5 py-0.5 rounded-md bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-black flex items-center gap-1 whitespace-nowrap",children:[e.jsx(yt,{className:"w-3 h-3"}),a," Pkts"]}),e.jsxs("button",{onClick:()=>Ye(s),disabled:s.length===0,className:"ml-auto px-2 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-slate-700 text-[10px] font-black flex items-center gap-1 shrink-0 cursor-pointer",title:"Select all stops of this car",children:[e.jsx($e,{className:"w-3 h-3"})," All"]}),e.jsxs("button",{type:"button",onClick:()=>st(t,s),disabled:s.length===0,className:"px-2 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-[10px] font-black flex items-center gap-1 shrink-0 cursor-pointer shadow-xs active:scale-95 transition-all",title:"Print portrait delivery run sheet for this driver",children:[e.jsx(wt,{className:"w-3 h-3"})," Print"]}),e.jsxs("button",{onClick:()=>tt(t,s),disabled:s.length===0,className:"px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-[10px] font-black flex items-center gap-1 shrink-0 cursor-pointer",title:"Send this day's list on WhatsApp",children:[e.jsx(Dt,{className:"w-3 h-3"})," Share"]})]}),s.length>0&&e.jsxs("div",{className:"pt-1 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-1.5 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded-lg bg-slate-900 text-white font-black text-[11px] flex items-center gap-1",children:[e.jsx(ke,{className:"w-3 h-3 text-cyan-400"}),o.totalKm||0," km • ",Math.floor((o.totalTourMin||0)/60),"h ",(o.totalTourMin||0)%60,"m"]}),e.jsxs("button",{type:"button",onClick:()=>te(t,l.mode==="kam_km"?"najdik":"kam_km"),disabled:i,className:"px-2 py-0.5 rounded-lg bg-white border border-slate-300 hover:border-indigo-400 text-[10px] font-bold text-slate-800 flex items-center gap-1 cursor-pointer",title:"Click to toggle between Nearest First and Min Distance",children:[e.jsx(ut,{className:"w-3 h-3 text-indigo-600"}),l.mode==="kam_km"?"Mode: Min Km":"Mode: Nearest First"]}),e.jsxs("button",{type:"button",onClick:()=>te(t,null,!l.schoolTimeAware),disabled:i,className:`px-1.5 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${l.schoolTimeAware?"bg-amber-100 text-amber-900 border-amber-300":"bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`,title:"Toggle School Time Priority",children:["🕒 School Time ",l.schoolTimeAware?"ON":"OFF"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[r.altKm!==void 0&&e.jsxs("span",{className:"text-[10px] text-slate-500 font-semibold",title:r.altName,children:["Alternative: ",e.jsxs("strong",{className:"text-slate-700",children:[r.altKm," km"]})]}),e.jsxs("button",{type:"button",onClick:()=>te(t),disabled:i,className:"px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-[10px] font-black flex items-center gap-1 cursor-pointer shadow-2xs disabled:opacity-50",title:"Re-order stops starting with stop closest to warehouse",children:[e.jsx(H,{className:`w-3 h-3 ${i?"animate-spin":""}`}),e.jsx("span",{children:"Set Route"})]})]})]})]}),e.jsx("div",{className:"p-3 space-y-2 flex-1",children:s.length===0?e.jsxs("div",{className:"text-center text-xs text-slate-400 italic py-8",children:["Nothing assigned on ",h?V(h):"this day"]}):e.jsxs(e.Fragment,{children:[s.map((n,m)=>{const p=n.delivery_status||"PENDING",S=ze.includes(n.id),c=xe[n.id]||{},N=!!$(n.google_location);return e.jsxs("div",{className:`p-2.5 rounded-xl border bg-white flex items-center gap-2 transition-all ${T.includes(n.id)?"border-blue-400 ring-2 ring-blue-100":S?"border-indigo-200 bg-indigo-50/20":"border-slate-200"}`,children:[e.jsx("button",{type:"button",onClick:()=>Je(n.id),disabled:p==="DELIVERED",className:"shrink-0 text-slate-400 hover:text-blue-600 disabled:opacity-30 cursor-pointer",title:"Select for transfer",children:T.includes(n.id)?e.jsx($e,{className:"w-4 h-4 text-blue-600"}):e.jsx(Rt,{className:"w-4 h-4"})}),e.jsx("span",{className:`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${p==="DELIVERED"?"bg-emerald-600 text-white":m===0?"bg-indigo-600 text-white ring-2 ring-indigo-200":"bg-slate-800 text-white"}`,title:m===0?"Stop #1: Nearest to Depot":`Stop #${m+1}`,children:p==="DELIVERED"?e.jsx(vt,{className:"w-4 h-4"}):m+1}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[e.jsx("span",{className:"font-extrabold text-xs text-slate-900 truncate uppercase",children:(n.institution_name||"").toUpperCase()}),N&&c.distanceKm>0?e.jsxs("span",{className:"px-1.5 py-0.2 rounded text-[9.5px] font-black bg-slate-100 text-slate-700 border border-slate-300",title:`Road distance from warehouse (${f.name})`,children:["📍 ",c.distanceKm," km • ",c.durationMin," min"]}):e.jsx("button",{type:"button",onClick:()=>_({open:!0,stop:n,inputVal:"",resolving:!1,error:""}),className:"px-1.5 py-0.2 rounded text-[9px] font-black bg-rose-50 text-rose-700 border border-rose-300 hover:bg-rose-100 cursor-pointer",title:"Click to set GPS Geotag",children:"⚠️ Pending Geotag"})]}),e.jsxs("div",{className:"text-[10px] text-slate-500 font-medium flex flex-wrap items-center gap-x-1.5 mt-0.5",children:[n.unit_code&&e.jsx("span",{className:"font-bold text-indigo-700",children:n.unit_code}),e.jsxs("span",{className:"flex items-center gap-0.5",children:[e.jsx(O,{className:"w-3 h-3"}),"PIN ",n.pin_code]}),n.demand_time&&e.jsxs("span",{className:"flex items-center gap-0.5",children:[e.jsx(jt,{className:"w-3 h-3"}),n.demand_time]}),n.eta&&e.jsxs("span",{className:"text-slate-700 font-bold bg-blue-50 px-1 rounded border border-blue-200",children:["ETA: ",n.eta]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 mt-1 flex-wrap",children:[e.jsx("span",{className:`inline-block px-1.5 py-0.2 rounded border text-[9px] font-black ${Pe[p]||Pe.PENDING}`,children:p.replace(/_/g," ")}),n.is_odd_time&&e.jsx("span",{className:"text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-300 px-1 rounded",children:"⚠️ Check Delivery Time"}),n.is_late&&e.jsx("span",{className:"text-[9px] font-bold text-rose-700 bg-rose-50 border border-rose-300 px-1 rounded",children:"⚠️ Late vs Demand Time"})]})]}),e.jsx("button",{type:"button",onClick:()=>Ke(n.id),className:`p-1.5 rounded-lg border transition-all cursor-pointer ${S?"bg-indigo-100 text-indigo-800 border-indigo-300":"bg-slate-50 text-slate-400 hover:text-slate-600 border-slate-200"}`,title:S?"Stop is LOCKED (Auto-Plan will not move it)":"Click to LOCK this stop",children:S?e.jsx(Nt,{className:"w-3.5 h-3.5"}):e.jsx(Et,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>q({open:!0,ids:[n.id]}),disabled:p==="DELIVERED",className:"shrink-0 p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-700 disabled:opacity-30 active:scale-95 transition-all cursor-pointer",title:"Switch to another car / Porter / Self Delivery",children:e.jsx(re,{className:"w-3.5 h-3.5"})}),e.jsxs("div",{className:"flex flex-col items-end gap-1 shrink-0",children:[e.jsxs("span",{className:"text-xs font-black text-indigo-900 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md",children:[n.total_quantity||0," Pkts"]}),e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx("a",{href:Ce(n),target:"_blank",rel:"noopener noreferrer",className:"p-1 rounded-md bg-blue-50 text-blue-600 border border-blue-200",title:"Navigate in Google Maps",children:e.jsx(ke,{className:"w-3.5 h-3.5"})}),e.jsx("button",{onClick:()=>Ne(s,m,"UP"),disabled:m===0||ne===n.id,className:"p-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-30 cursor-pointer",title:"Deliver earlier",children:e.jsx(kt,{className:"w-3.5 h-3.5"})}),e.jsx("button",{onClick:()=>Ne(s,m,"DOWN"),disabled:m===s.length-1||ne===n.id,className:"p-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-30 cursor-pointer",title:"Deliver later",children:e.jsx(St,{className:"w-3.5 h-3.5"})})]})]})]},n.id)}),o.returnLeg&&e.jsxs("div",{className:"p-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex items-center justify-between text-xs font-bold text-slate-700",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-7 h-7 rounded-lg bg-slate-200 text-slate-800 font-black text-xs flex items-center justify-center shrink-0",children:"🏁"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-black text-slate-900",children:"Return to Warehouse"}),e.jsx("div",{className:"text-[10px] text-slate-500 font-medium truncate max-w-[180px]",children:o.returnLeg.address})]})]}),e.jsxs("div",{className:"text-right",children:[e.jsxs("div",{className:"font-black text-slate-900",children:["ETA: ",o.returnLeg.returnTime]}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:[o.returnLeg.distanceKm," km return leg"]})]})]})]})})]},t.key)})}),T.length>0&&!G.open&&e.jsxs("div",{className:"fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 flex-wrap justify-center max-w-[95vw]",children:[e.jsxs("span",{className:"text-xs font-black",children:[T.length," selected (",v.filter(t=>T.includes(t.id)).reduce((t,s)=>t+(Number(s.total_quantity)||0),0)," Pkts)"]}),e.jsxs("button",{type:"button",onClick:()=>q({open:!0,ids:T}),className:"px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-black flex items-center gap-1.5 cursor-pointer",children:[e.jsx(re,{className:"w-3.5 h-3.5"})," Transfer"]}),e.jsx("button",{type:"button",onClick:()=>F([]),className:"px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer",children:"Clear"})]}),G.open&&(()=>{const t=v.filter(o=>G.ids.includes(o.id)),s=new Set(t.map(Qe)),a=s.size===1?Array.from(s)[0]:null,r=t.reduce((o,i)=>o+(Number(i.total_quantity)||0),0);return e.jsx("div",{className:"fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",children:e.jsxs("div",{className:"bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between border-b border-slate-100 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-black text-slate-900 flex items-center gap-1.5",children:[e.jsx(re,{className:"w-4 h-4 text-amber-600"})," Transfer ",t.length," demand",t.length!==1?"s":""]}),e.jsx("p",{className:"text-[11px] text-slate-500 font-bold mt-0.5 truncate max-w-[240px]",children:t.length===1?t[0].institution_name:`${r} packets total`})]}),e.jsx("button",{type:"button",onClick:()=>q({open:!1,ids:[]}),className:"p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer",children:e.jsx(Q,{className:"w-5 h-5"})})]}),e.jsx("div",{className:"space-y-2",children:He.filter(o=>o.key!==a).map(o=>e.jsxs("button",{type:"button",disabled:ie,onClick:()=>Xe(G.ids,o),className:"w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 text-left transition-all disabled:opacity-50 cursor-pointer",children:[e.jsx("span",{className:"w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0",children:e.jsx(se,{className:"w-4 h-4"})}),e.jsxs("span",{className:"min-w-0 flex-1",children:[e.jsx("span",{className:"block text-xs font-black text-slate-900",children:o.title}),e.jsxs("span",{className:"block text-[10px] text-slate-500 font-semibold truncate",children:[o.sub,o.phone?` • ${o.phone}`:""]})]}),e.jsx(Re,{className:"w-4 h-4 text-slate-400"})]},o.key))}),ie&&e.jsx("p",{className:"text-center text-[11px] font-bold text-slate-500",children:"Saving..."})]})})})(),g.open&&e.jsx("div",{className:"fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5",children:e.jsxs("div",{className:"bg-white rounded-3xl max-w-3xl w-full p-5 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-black text-slate-900 flex items-center gap-2",children:[e.jsx(De,{className:"w-5 h-5 text-amber-500"}),"Auto Plan Assignment Preview"]}),e.jsx("p",{className:"text-xs text-slate-500 font-medium mt-0.5",children:"Review planned car clusters, balanced packet counts, and route distances before applying."})]}),e.jsx("button",{type:"button",onClick:()=>k(t=>({...t,open:!1})),className:"p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer",children:e.jsx(Q,{className:"w-5 h-5"})})]}),e.jsxs("div",{className:"p-3 bg-slate-50 rounded-2xl flex items-center justify-between flex-wrap gap-2 text-xs",children:[e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer font-bold text-slate-700",children:[e.jsx("input",{type:"checkbox",checked:g.respectLocks,onChange:t=>{const s=t.target.checked;k(a=>({...a,respectLocks:s}))},className:"rounded text-indigo-600 cursor-pointer"}),e.jsx("span",{children:"Respect manually locked stops"})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer font-bold text-slate-700",children:[e.jsx("input",{type:"checkbox",checked:g.schoolTimeAware,onChange:t=>{const s=t.target.checked;k(a=>({...a,schoolTimeAware:s}))},className:"rounded text-indigo-600 cursor-pointer"}),e.jsx("span",{children:"Prioritize School Timings"})]}),e.jsxs("button",{type:"button",onClick:je,disabled:g.loading,className:"px-3 py-1 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-black flex items-center gap-1 cursor-pointer",children:[e.jsx(H,{className:`w-3.5 h-3.5 ${g.loading?"animate-spin":""}`}),e.jsx("span",{children:"Recalculate Plan"})]})]}),g.loading?e.jsxs("div",{className:"py-12 text-center text-slate-500 font-bold flex flex-col items-center justify-center gap-2",children:[e.jsx(H,{className:"w-6 h-6 animate-spin text-indigo-600"}),e.jsx("span",{children:"Computing geographical clusters & road routes..."})]}):g.plan?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2 text-center",children:[e.jsxs("div",{className:"bg-indigo-50 border border-indigo-200 p-2.5 rounded-2xl",children:[e.jsx("span",{className:"text-[10px] font-black uppercase text-indigo-600 block",children:"Total Cars"}),e.jsx("span",{className:"text-base font-black text-indigo-950",children:g.plan.summary.totalCars})]}),e.jsxs("div",{className:"bg-cyan-50 border border-cyan-200 p-2.5 rounded-2xl",children:[e.jsx("span",{className:"text-[10px] font-black uppercase text-cyan-600 block",children:"Total Stops"}),e.jsx("span",{className:"text-base font-black text-cyan-950",children:g.plan.summary.totalStops})]}),e.jsxs("div",{className:"bg-emerald-50 border border-emerald-200 p-2.5 rounded-2xl",children:[e.jsx("span",{className:"text-[10px] font-black uppercase text-emerald-600 block",children:"Total Packets"}),e.jsx("span",{className:"text-base font-black text-emerald-950",children:g.plan.summary.totalPackets})]}),e.jsxs("div",{className:"bg-amber-50 border border-amber-200 p-2.5 rounded-2xl",children:[e.jsx("span",{className:"text-[10px] font-black uppercase text-amber-700 block",children:"Estimated Km"}),e.jsxs("span",{className:"text-base font-black text-amber-950",children:[g.plan.summary.totalKm," km"]})]})]}),e.jsxs("div",{className:"space-y-2.5",children:[e.jsx("h4",{className:"text-xs font-black text-slate-800 uppercase tracking-wider",children:"Car Allocation Preview:"}),g.plan.carPlans.map((t,s)=>e.jsxs("div",{className:"p-3 border border-slate-200 rounded-2xl bg-white hover:border-indigo-300 transition-all space-y-1.5",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs font-black flex items-center justify-center",children:s+1}),e.jsxs("span",{className:"font-black text-xs text-slate-900",children:[t.driver_name," - ",t.vehicle_no]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-900 font-black",children:[t.totalStops," Stops"]}),e.jsxs("span",{className:"px-2 py-0.5 rounded-md bg-cyan-50 border border-cyan-200 text-cyan-900 font-black",children:[t.totalPackets," Pkts"]}),e.jsxs("span",{className:"px-2 py-0.5 rounded-md bg-slate-900 text-white font-black",children:[t.totalKm," km • ",Math.floor((t.totalDurationMin||0)/60),"h ",(t.totalDurationMin||0)%60,"m"]})]})]}),e.jsxs("div",{className:"text-[11px] text-slate-500 font-semibold flex items-center gap-1",children:[e.jsx(O,{className:"w-3 h-3 text-slate-400 shrink-0"}),e.jsxs("span",{children:["Area Coverage: ",e.jsx("strong",{children:t.areaDescription})]}),t.returnLeg&&e.jsxs("span",{className:"ml-auto text-slate-700",children:["Return ETA: ",e.jsx("strong",{children:t.returnLeg.returnTime})]})]})]},s))]}),g.plan.unassignedNoGeo&&g.plan.unassignedNoGeo.length>0&&e.jsxs("div",{className:"p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold",children:["⚠️ ",g.plan.unassignedNoGeo.length," stops without GPS coordinates were excluded from auto-clustering."]})]}):null,e.jsxs("div",{className:"flex items-center justify-end gap-2 pt-3 border-t border-slate-100",children:[e.jsx("button",{type:"button",onClick:()=>k(t=>({...t,open:!1})),className:"px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer",children:"Cancel"}),e.jsxs("button",{type:"button",onClick:We,disabled:g.loading||g.applying||!g.plan,className:"px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-xs",children:[e.jsx(ht,{className:"w-4 h-4"}),e.jsx("span",{children:g.applying?"Applying...":"Apply Plan"})]})]})]})}),Me&&e.jsx("div",{className:"fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5",children:e.jsxs("div",{className:"bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-black text-slate-900 flex items-center gap-2",children:[e.jsx(O,{className:"w-5 h-5 text-rose-600"}),"Warehouse Depot & Routing Settings"]}),e.jsx("p",{className:"text-xs text-slate-500 font-medium mt-0.5",children:"Set warehouse coordinates for distance computation and return loops."})]}),e.jsx("button",{type:"button",onClick:()=>U(!1),className:"p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer",children:e.jsx(Q,{className:"w-5 h-5"})})]}),e.jsxs("form",{onSubmit:Ze,className:"space-y-3.5 text-xs",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block font-black text-slate-700 mb-1",children:"Depot / Warehouse Name *"}),e.jsx("input",{type:"text",required:!0,value:b.name,onChange:t=>E({...b,name:t.target.value}),placeholder:"e.g. Manesar Sector 1, Gurgaon",className:"w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 focus:outline-none focus:border-indigo-500"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-black text-slate-700 mb-1",children:"Address Details"}),e.jsx("input",{type:"text",value:b.address,onChange:t=>E({...b,address:t.target.value}),placeholder:"Sector 1, IMT Manesar, Gurugram, Haryana",className:"w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-medium text-slate-900 focus:outline-none focus:border-indigo-500"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block font-black text-slate-700 mb-1",children:"Latitude (Lat) *"}),e.jsx("input",{type:"number",step:"0.000001",required:!0,value:b.lat,onChange:t=>E({...b,lat:parseFloat(t.target.value)||0}),className:"w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:outline-none focus:border-indigo-500"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-black text-slate-700 mb-1",children:"Longitude (Lng) *"}),e.jsx("input",{type:"number",step:"0.000001",required:!0,value:b.lng,onChange:t=>E({...b,lng:parseFloat(t.target.value)||0}),className:"w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:outline-none focus:border-indigo-500"})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap pt-1",children:[e.jsx("button",{type:"button",onClick:()=>E(M),className:"px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] cursor-pointer",children:"Reset to Manesar Sector 1"}),e.jsx("button",{type:"button",onClick:()=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(t=>{E(s=>({...s,lat:parseFloat(t.coords.latitude.toFixed(6)),lng:parseFloat(t.coords.longitude.toFixed(6))}))}):alert("Geolocation is not supported by your browser.")},className:"px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] cursor-pointer",children:"📍 Use My Current Location"}),e.jsxs("a",{href:`https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}`,target:"_blank",rel:"noopener noreferrer",className:"px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] flex items-center gap-1",children:[e.jsx(_t,{className:"w-3 h-3"})," View on Maps"]})]}),e.jsx("div",{className:"rounded-xl overflow-hidden border border-slate-300 h-44 bg-slate-100 relative",children:e.jsx("iframe",{title:"Warehouse Geotag Preview",width:"100%",height:"100%",frameBorder:"0",src:`https://www.openstreetmap.org/export/embed.html?bbox=${b.lng-.01}%2C${b.lat-.01}%2C${b.lng+.01}%2C${b.lat+.01}&layer=mapnik&marker=${b.lat}%2C${b.lng}`,style:{border:0}})}),e.jsxs("div",{className:"flex items-center justify-end gap-2 pt-2 border-t border-slate-100",children:[e.jsx("button",{type:"button",onClick:()=>U(!1),className:"px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer",children:"Cancel"}),e.jsx("button",{type:"submit",disabled:de,className:"px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black cursor-pointer shadow-xs disabled:opacity-50",children:de?"Saving...":"Save Warehouse"})]})]})]})}),y.open&&y.stop&&e.jsx("div",{className:"fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",children:e.jsxs("div",{className:"bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between border-b border-slate-100 pb-2",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-black text-slate-900 flex items-center gap-1.5",children:[e.jsx(O,{className:"w-4 h-4 text-rose-600"}),"Set GPS Geotag"]}),e.jsx("p",{className:"text-[11px] text-slate-500 font-bold truncate max-w-[240px] mt-0.5",children:y.stop.institution_name})]}),e.jsx("button",{type:"button",onClick:()=>_({open:!1,stop:null,inputVal:"",resolving:!1,error:""}),className:"p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer",children:e.jsx(Q,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"space-y-2 text-xs",children:[e.jsx("label",{className:"block font-black text-slate-700",children:"Enter Lat, Lng or Google Maps Link:"}),e.jsx("input",{type:"text",value:y.inputVal,onChange:t=>_(s=>({...s,inputVal:t.target.value,error:""})),placeholder:"e.g. 28.561285, 77.141532 or maps.app.goo.gl/...",className:"w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-mono text-xs text-slate-900 focus:outline-none focus:border-indigo-500"}),e.jsx("p",{className:"text-[10px] text-slate-400",children:"You can paste a WhatsApp Google location pin or raw decimal coordinates."}),y.error&&e.jsx("p",{className:"text-[11px] text-rose-600 font-bold",children:y.error})]}),e.jsxs("div",{className:"flex items-center justify-end gap-2 pt-2 border-t border-slate-100",children:[e.jsx("button",{type:"button",onClick:()=>_({open:!1,stop:null,inputVal:"",resolving:!1,error:""}),className:"px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer",children:"Cancel"}),e.jsx("button",{type:"button",onClick:et,disabled:y.resolving||!y.inputVal.trim(),className:"px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black cursor-pointer shadow-xs disabled:opacity-50",children:y.resolving?"Resolving...":"Save Geotag"})]})]})})]})}export{Jt as default};
