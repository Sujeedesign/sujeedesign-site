"use strict";exports.id=3430,exports.ids=[3430],exports.modules={21727:(a,b,c)=>{c.d(b,{rV:()=>f,wq:()=>e});let d={"/":"home","/prestations":"services","/realisations":"realisations","/a-propos":"a-propos","/agents-ia":"agents-ia","/services/identite-de-marque":"identite-de-marque","/services/direction-artistique":"direction-artistique","/services/site-ecommerce":"site-ecommerce","/services/contenu-reseaux":"contenu-reseaux"};function e(a){return d[function(a){let b=((a||"/").split(/[?#]/)[0]??"/").replace(/\/+$/,"");return""===b?"/":b}(a)]??null}function f(a){return e(a)??"home"}},63430:(a,b,c)=>{c.r(b),c.d(b,{default:()=>j});var d=c(43225),e=c(5340),f=c(8539),g=c(81294),h=c(21727);let i=`
#sjd-adminbar{
  position:fixed; top:0; left:0; right:0; z-index:2147483000;
  display:flex; align-items:center; gap:10px;
  height:38px; padding:0 14px;
  background:#0A0A0B; color:#F4F1E8;
  font:500 11.5px/1 "Space Grotesk", system-ui, sans-serif;
  letter-spacing:.02em;
  border-bottom:1px solid rgba(255,255,255,.12);
}
#sjd-adminbar .dot{ width:6px; height:6px; border-radius:50%; background:#3ecf8e; flex:none; }
#sjd-adminbar.mode-edit .dot{ background:#C9340F; box-shadow:0 0 0 3px rgba(201,52,15,.22); }
#sjd-adminbar .tag{
  font-weight:600; font-size:9.5px; letter-spacing:.12em; text-transform:uppercase;
  color:#E8B04A; padding:3px 6px; border:1px solid rgba(232,176,74,.45); border-radius:2px;
}
#sjd-adminbar .who{ opacity:.62; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:28ch; }
#sjd-adminbar .state{ opacity:.62; }
#sjd-adminbar.mode-edit .state{ color:#F4F1E8; opacity:1; }
#sjd-adminbar .hint{ opacity:.42; font-size:10.5px; }
#sjd-adminbar .push{ margin-left:auto; }
#sjd-adminbar .pending{
  display:inline-flex; align-items:center; gap:6px; color:#E8B04A;
  font-size:10.5px; letter-spacing:.02em;
}
#sjd-adminbar .pending::before{ content:""; width:5px; height:5px; border-radius:50%; background:#E8B04A; }
#sjd-adminbar button, #sjd-adminbar a.btn{
  font:500 11.5px/1 "Space Grotesk", system-ui, sans-serif; color:#F4F1E8;
  background:transparent; border:1px solid rgba(255,255,255,.2); border-radius:3px;
  padding:8px 12px; cursor:pointer; text-decoration:none; white-space:nowrap;
  transition:background-color .15s ease, border-color .15s ease, color .15s ease, opacity .15s ease;
}
#sjd-adminbar button:hover:not(:disabled), #sjd-adminbar a.btn:hover{ background:rgba(255,255,255,.1); }
#sjd-adminbar button.primary{ background:#C9340F; border-color:#C9340F; color:#fff; }
#sjd-adminbar button.primary:hover:not(:disabled){ background:#e0440f; }
#sjd-adminbar button:disabled{ opacity:.32; cursor:not-allowed; }
/* Publier : gris neutre tant qu'il n'y a rien \xe0 publier, accent d\xe8s qu'une
   modification attend. Plus lisible qu'une simple baisse d'opacit\xe9. */
#sjd-adminbar button.primary:disabled{
  background:rgba(255,255,255,.10); border-color:rgba(255,255,255,.18);
  color:rgba(244,241,232,.42); opacity:1;
}
#sjd-adminbar button.primary:not(:disabled){
  box-shadow:0 0 0 1px rgba(201,52,15,.5), 0 2px 10px rgba(201,52,15,.32);
}
#sjd-adminbar button.ghost{ border-color:transparent; opacity:.7; }
#sjd-adminbar button.ghost:hover{ opacity:1; background:rgba(255,255,255,.08); }
#sjd-adminbar .sep{ width:1px; height:16px; background:rgba(255,255,255,.14); }
/* Page non branch\xe9e sur l'\xe9diteur : on remplace le bouton par une mention
   discr\xe8te, plut\xf4t qu'un bouton qui ne produit rien au clic. */
#sjd-adminbar .locked{
  font-size:10.5px; letter-spacing:.02em; color:rgba(244,241,232,.5);
  border:1px dashed rgba(255,255,255,.18); border-radius:3px;
  padding:6px 9px; white-space:nowrap; cursor:default;
}
/* Bandeau pr\xe9sent : le header est en position fixe, il faut donc le d\xe9caler
   explicitement, puis d\xe9caler le flux de la page de la m\xeame hauteur. */
body.sjd-adminbar-on{ padding-top:var(--sjd-admin-h, 38px); }
body.sjd-adminbar-on .nav{ top:var(--sjd-admin-h, 38px); }
@media (max-width:900px){
  #sjd-adminbar{ height:auto; min-height:38px; flex-wrap:wrap; padding:7px 10px; gap:8px; }
  #sjd-adminbar .who, #sjd-adminbar .hint, #sjd-adminbar .state, #sjd-adminbar .tag,
  #sjd-adminbar .dot, #sjd-adminbar .sep, #sjd-adminbar .locked{ display:none; }
  /* L'\xe9l\xe9ment \xab push \xbb (margin-left:auto) consomme toute la largeur libre et
     provoque un retour \xe0 la ligne des boutons : on l'\xe9carte sur petit \xe9cran. */
  #sjd-adminbar .push{ display:none; }
  /* Les libell\xe9s doivent tenir sur une ligne, sinon la barre double de hauteur. */
  #sjd-adminbar button, #sjd-adminbar a.btn{ white-space:nowrap; }
  #sjd-adminbar a.btn{ display:inline-flex; align-items:center; height:30px; padding:0 10px; }
  /* Le libell\xe9 \xab Non publi\xe9 \xbb fait passer la barre sur deux lignes : on garde
     la pastille, la couleur du bouton Publier dit le reste. */
  #sjd-adminbar .pending{ font-size:0; gap:0; }
  #sjd-adminbar .pending::before{ width:6px; height:6px; }
}
`;function j(){let[a,b]=(0,e.useState)((0,g.Gu)()),[c,j]=(0,e.useState)(!1),[k,l]=(0,e.useState)(!1),[m,n]=(0,e.useState)(!1),o=(0,f.usePathname)();if(!(c&&!m&&(k||a.ready)))return null;let p=a.editing,q=a.pending&&a.publishReady&&!a.publishing,r=null!==(0,h.wq)(o);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("style",{dangerouslySetInnerHTML:{__html:i}}),(0,d.jsxs)("div",{id:"sjd-adminbar",className:p?"mode-edit":"","data-state":p?"edition":"consultation",children:[(0,d.jsx)("span",{className:"dot","aria-hidden":!0}),(0,d.jsx)("span",{className:"tag",children:"Admin"}),a.user?(0,d.jsx)("span",{className:"who",children:a.user}):null,(0,d.jsx)("span",{className:"sep","aria-hidden":!0}),p?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("span",{className:"state",children:"\xc9dition en place"}),(0,d.jsx)("span",{className:"hint",children:"Cliquez un texte \xb7 Entr\xe9e pour enregistrer \xb7 \xc9chap pour annuler"})]}):(0,d.jsx)("span",{className:"state",children:"Consultation"}),(0,d.jsx)("span",{className:"push"}),a.pending?(0,d.jsx)("span",{className:"pending",title:"Des modifications ne sont pas encore visibles par les visiteurs",children:"Non publi\xe9"}):null,p?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("button",{type:"button",className:"primary",onClick:g.z3,disabled:!q,title:a.pending?"Publier les modifications sur le site en ligne":"Aucune modification \xe0 publier",children:a.publishing?"Publication…":"Publier"}),(0,d.jsx)("button",{type:"button",className:"ghost",onClick:g.JX,children:"Quitter l’\xe9dition"})]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("a",{className:"btn",href:"/admin",children:"Tableau de bord"}),r?(0,d.jsx)("button",{type:"button",className:"primary",onClick:g.zP,children:"Modifier la page"}):(0,d.jsx)("span",{className:"locked",title:"Cette page n'est pas encore branch\xe9e sur l'\xe9diteur : son contenu est \xe9crit dans le gabarit. Les fiches catalogue s'\xe9ditent dans le tableau de bord.",children:"Page non \xe9ditable en ligne"})]})]})]})}},81294:(a,b,c)=>{c.d(b,{B1:()=>f,Gu:()=>g,JX:()=>l,M8:()=>h,o7:()=>j,v8:()=>i,z3:()=>m,zP:()=>k});let d={ready:!1,user:"",slug:"home",editing:!1,pending:!1,publishReady:!1,publishing:!1,publishSeq:0,quitSeq:0},e=new Set;function f(a){return e.add(a),()=>e.delete(a)}function g(){return d}function h(a){let b={...d,...a};Object.keys(b).some(a=>b[a]!==d[a])&&(d=b,e.forEach(a=>a()))}function i(a){if("undefined"==typeof document)return"";let b=document.cookie.split("; ").find(b=>b.startsWith(`${a}=`));return b?decodeURIComponent(b.slice(a.length+1)):""}function j(a){let b="https:"===window.location.protocol?"; secure":"";document.cookie=`${a}=0; path=/; samesite=lax; max-age=0${b}`}function k(){h({editing:!0})}function l(){h({quitSeq:d.quitSeq+1})}function m(){h({publishSeq:d.publishSeq+1})}}};