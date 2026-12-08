"use strict";exports.id=9281,exports.ids=[9281],exports.modules={21727:(a,b,c)=>{c.d(b,{rV:()=>f,wq:()=>e});let d={"/":"home","/prestations":"services","/realisations":"realisations","/a-propos":"a-propos","/agents-ia":"agents-ia","/services/identite-de-marque":"identite-de-marque","/services/direction-artistique":"direction-artistique","/services/site-ecommerce":"site-ecommerce","/services/contenu-reseaux":"contenu-reseaux"};function e(a){return d[function(a){let b=((a||"/").split(/[?#]/)[0]??"/").replace(/\/+$/,"");return""===b?"/":b}(a)]??null}function f(a){return e(a)??"home"}},81294:(a,b,c)=>{c.d(b,{B1:()=>f,Gu:()=>g,JX:()=>l,M8:()=>h,o7:()=>j,v8:()=>i,z3:()=>m,zP:()=>k});let d={ready:!1,user:"",slug:"home",editing:!1,pending:!1,publishReady:!1,publishing:!1,publishSeq:0,quitSeq:0},e=new Set;function f(a){return e.add(a),()=>e.delete(a)}function g(){return d}function h(a){let b={...d,...a};Object.keys(b).some(a=>b[a]!==d[a])&&(d=b,e.forEach(a=>a()))}function i(a){if("undefined"==typeof document)return"";let b=document.cookie.split("; ").find(b=>b.startsWith(`${a}=`));return b?decodeURIComponent(b.slice(a.length+1)):""}function j(a){let b="https:"===window.location.protocol?"; secure":"";document.cookie=`${a}=0; path=/; samesite=lax; max-age=0${b}`}function k(){h({editing:!0})}function l(){h({quitSeq:d.quitSeq+1})}function m(){h({publishSeq:d.publishSeq+1})}},89281:(a,b,c)=>{c.r(b),c.d(b,{default:()=>i,hasSessionMarker:()=>g});var d=c(43225),e=c(5340),f=c(81294);function g(){return"1"===(0,f.v8)("sjd_admin_ui")||"1"===(0,f.v8)("sjd_edit")}c(21727);let h=`
/* Le bandeau admin g\xe8re le d\xe9calage du header ; ici on ne r\xe8gle que l'\xe9dition. */
body.sjd-editing .cookie-banner{ display:none !important; }
body.sjd-editing [data-field]{
  cursor:text;
  outline:1.5px dashed rgba(201,52,15,.55);
  outline-offset:4px;
  border-radius:1px;
  transition:outline-color .12s ease, background-color .12s ease;
}
/* La vitrine d\xe9sactive les clics sur certains blocs (pointer-events:none
   sur la copie du hero, liens \xe9tir\xe9s). En \xe9dition, on les r\xe9active sur les
   champs eux-m\xeames pour que le texte redevienne cliquable. */
body.sjd-editing [data-field], body.sjd-editing [data-field] *{ pointer-events:auto; }
body.sjd-editing [data-field]:hover{ outline-color:#C9340F; background:rgba(201,52,15,.06); }
body.sjd-editing [data-field].sjd-selected{ outline:2px solid #C9340F; background:rgba(201,52,15,.07); }
body.sjd-editing [data-field][contenteditable="true"]{ outline:2px solid #C9340F; background:rgba(255,255,255,.5); }
.sjd-tag{
  position:absolute; z-index:2147483001; transform:translateY(-100%);
  background:#C9340F; color:#fff; font:600 10px/1 "Space Grotesk", system-ui, sans-serif;
  letter-spacing:.09em; text-transform:uppercase; padding:6px 8px; border-radius:3px;
  pointer-events:none; white-space:nowrap;
}
.sjd-pop{
  position:fixed; z-index:2147483002; width:min(520px, calc(100vw - 40px));
  background:#0A0A0B; color:#F4F1E8; border-radius:4px; padding:16px;
  box-shadow:0 24px 60px rgba(0,0,0,.45);
  font:400 13px/1.5 "Space Grotesk", system-ui, sans-serif;
}
.sjd-pop h4{ margin:0 0 4px; font:600 11px/1 "Space Grotesk", system-ui, sans-serif; letter-spacing:.09em; text-transform:uppercase; color:#E8B04A; }
.sjd-pop p{ margin:0 0 10px; font-size:11.5px; opacity:.55; }
.sjd-pop textarea{
  width:100%; min-height:110px; resize:vertical; background:rgba(255,255,255,.06);
  color:inherit; border:1px solid rgba(255,255,255,.22); border-radius:3px; padding:10px;
  font:400 13px/1.55 "Space Grotesk", system-ui, sans-serif;
}
.sjd-pop textarea:focus{ outline:2px solid #C9340F; outline-offset:-1px; }
.sjd-pop .row{ display:flex; justify-content:flex-end; gap:8px; margin-top:12px; }
.sjd-pop button{
  font:500 12px/1 "Space Grotesk", system-ui, sans-serif; color:#F4F1E8;
  background:transparent; border:1px solid rgba(255,255,255,.22); border-radius:3px;
  padding:9px 13px; cursor:pointer;
}
.sjd-pop button.primary{ background:#C9340F; border-color:#C9340F; }
.sjd-toast{
  position:fixed; left:50%; bottom:74px; transform:translateX(-50%); z-index:2147483003;
  background:#0A0A0B; color:#F4F1E8; padding:10px 16px; border-radius:3px;
  font:500 12px/1 "Space Grotesk", system-ui, sans-serif; box-shadow:0 12px 30px rgba(0,0,0,.35);
}
.sjd-toast.err{ background:#C9340F; }
`;function i(){let[a,b]=(0,e.useState)((0,f.Gu)()),[c,g]=(0,e.useState)(null),i=(0,e.useRef)(null),[j,k]=(0,e.useState)(!1),[l,m]=(0,e.useState)(null),[n,o]=(0,e.useState)(""),[p,q]=(0,e.useState)(null),[r,s]=(0,e.useState)(!1),[t,u]=(0,e.useState)(!1);(0,e.useRef)(null),(0,e.useRef)("");let v=(0,e.useRef)("home");(0,e.useRef)(!1);let w=(0,e.useRef)(new Map),x=(0,e.useCallback)((a,b=!1)=>{q({text:a,err:b}),window.setTimeout(()=>q(null),2600)},[]),y=(0,e.useCallback)(async(a,b)=>{let c=i.current?.csrf??"";try{let d=await fetch("/api/editor/champ",{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify({path:a,value:b,csrf:c,slug:v.current})}),e=await d.json().catch(()=>({}));if(!d.ok||!e.ok)return{ok:!1,error:e.error??"Enregistrement refus\xe9"};return w.current.set(a,b),"boolean"==typeof e.pending&&k(e.pending),"boolean"==typeof e.pending&&(0,f.M8)({pending:e.pending}),{ok:!0}}catch{return{ok:!1,error:"Serveur injoignable"}}},[]),z=async()=>{if(!l)return;s(!0);let a=await y(l.path,n);if(s(!1),!a.ok)return void x(a.error??"Refus\xe9",!0);document.querySelectorAll(`[data-field="${l.path}"]`).forEach(a=>{if("UL"===a.tagName||"OL"===a.tagName)a.innerHTML="",n.split("\n").map(a=>a.trim()).filter(Boolean).forEach(b=>{let c=document.createElement("li");c.textContent=b,a.appendChild(c)});else a.innerHTML="",n.split("\n").forEach((b,c)=>{c>0&&a.appendChild(document.createElement("br")),a.appendChild(document.createTextNode(b))});a.classList.remove("sjd-selected")}),m(null),x("Enregistr\xe9")};return c?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("style",{dangerouslySetInnerHTML:{__html:h}}),l?(0,d.jsxs)("div",{className:"sjd-pop",style:{top:l.top,left:l.left},children:[(0,d.jsx)("h4",{children:l.label}),(0,d.jsxs)("p",{children:["Une ligne par ligne affich\xe9e sur la page. Champ : ",l.path]}),(0,d.jsx)("textarea",{value:n,onChange:a=>o(a.target.value),autoFocus:!0}),(0,d.jsxs)("div",{className:"row",children:[(0,d.jsx)("button",{type:"button",onClick:()=>{l&&document.querySelectorAll(`[data-field="${l.path}"]`).forEach(a=>a.classList.remove("sjd-selected")),m(null)},children:"Annuler"}),(0,d.jsx)("button",{type:"button",className:"primary",onClick:z,disabled:r,children:r?"…":"Enregistrer"})]})]}):null,p?(0,d.jsx)("div",{className:`sjd-toast${p.err?" err":""}`,children:p.text}):null]}):null}}};