(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))l(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&l(o)}).observe(document,{childList:!0,subtree:!0});function r(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(i){if(i.ep)return;i.ep=!0;const s=r(i);fetch(i.href,s)}})();const u=(e,t,r,l=0,i=0,s=1,o=1)=>`<linearGradient id="${e}" x1="${l}" y1="${i}" x2="${s}" y2="${o}"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${r}"/></linearGradient>`,c=`<defs>
${u("gDark","#1b3a22","#0b2412",0,0,0,1)}
${u("gDeep","#0d2a14","#061602",0,0,0,1)}
${u("gForest","#27462b","#102a15",0,0,0,1)}
${u("gMist","rgba(254,253,251,0.16)","rgba(254,253,251,0)")}
${u("gSand","#e8e6e1","#d9d7ce")}
${u("gCream","#f7f5ee","#e8e6e1")}
${u("gCard","#dce7d3","#b6c7a4",0,0,1,1)}
${u("gCard2","#e9e4d8","#cbc3ae",0,0,1,1)}
${u("gCard3","#d3e0ec","#a3bccb",0,0,1,1)}
${u("gSteel","#8d9790","#5c6a61")}
${u("gSteelD","#3c403b","#232820")}
${u("gSky","#31402c","#0d2411")}
</defs>`;function m(e,t,r,l){let i="";return e.forEach((s,o)=>{const g=t+o*r*.9;i+=`<path d="M0 ${g} Q 18 ${g-r} 36 ${g} T 72 ${g} T 100 ${g} L100 100 L0 100 Z" fill="${l[o%l.length]}" opacity="${.85-o*.12}"/>`}),i}function B(e,t,r,l,i=1){let s="";for(let o=0;o<i;o++)s+=`<path d="M${e+o*r} ${t} l${r*.5} ${-r*.9} l${r*.5} ${r*.9} Z" fill="${l}"/>`;return s}function V(e,t,r){return`<path d="M0 ${e+10} C 20 ${e} 45 ${e+4} 70 ${e-2} L100 ${e-16} L100 ${e-10} C 45 ${e+10} 20 ${e+6} 0 ${e+16} Z" fill="${r}"/>
  <path d="M0 ${e+13} C 20 ${e+3} 45 ${e+7} 70 ${e+1} L100 ${e-13} L100 ${e-11} C 45 ${e+12} 20 ${e+9} 0 ${e+19} Z" fill="rgba(254,253,251,0.05)"/>`}function he(){return`<svg viewBox="0 0 1440 765" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1440" height="765" fill="url(#gDark)"/>
  ${m([0,1,2,3,4],300,90,["#1d3d24","#193a20","#16331c","#122b17","#0d2411"])}
  ${m([0,1,2,3],560,110,["#122b17","#0d2411","#0a1e0e","#071a0b"])}
  <g fill="#0a1e0e">${B(2,470,30,0,5)}${B(20,520,34,0,4)}${B(60,440,26,0,5)}${B(80,510,30,0,4)}</g>
  ${V(480,1400,"rgba(254,253,251,0.10)")}
  <rect width="1440" height="765" fill="url(#gMist)" opacity="0.5"/>
  <circle cx="1220" cy="120" r="210" fill="rgba(91,214,64,0.05)"/>
  <circle cx="1240" cy="140" r="120" fill="rgba(91,214,64,0.06)"/>
</svg>`}function fe(){return`<svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1440" height="800" fill="url(#gDeep)"/>
  ${m([0,1,2,3],430,130,["#17301a","#122a15","#0d2411","#081d0c"])}
  <rect width="1440" height="800" fill="url(#gMist)" opacity="0.45"/>
</svg>`}function x(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect x="112" y="40" width="16" height="190" rx="8" fill="url(#gSteelD)"/>
  <rect x="60" y="24" width="120" height="78" rx="14" fill="url(#gSteel)"/>
  <rect x="72" y="36" width="96" height="54" rx="8" fill="#141a15"/>
  <circle cx="120" cy="63" r="20" fill="#1c241d" stroke="#3d4a40" stroke-width="3"/>
  <circle cx="120" cy="63" r="9" fill="#4a5c4d"/>
  <rect x="96" y="102" width="48" height="8" rx="4" fill="#232820"/>
  <rect x="120" y="230" width="30" height="10" rx="3" fill="#232820"/>
  <ellipse cx="120" cy="252" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function y(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect x="112" y="60" width="16" height="160" rx="8" fill="url(#gSteelD)"/>
  <path d="M120 40 a34 34 0 0 1 0 68 Z" fill="url(#gSteel)"/>
  <rect x="84" y="72" width="72" height="16" rx="8" fill="#2c332c"/>
  <path d="M120 34 a34 34 0 0 1 0 68" fill="none" stroke="rgba(254,253,251,0.14)" stroke-width="2"/>
  <ellipse cx="120" cy="230" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function b(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect x="112" y="56" width="16" height="170" rx="8" fill="url(#gSteelD)"/>
  <rect x="82" y="34" width="76" height="54" rx="10" fill="url(#gSteel)"/>
  <rect x="94" y="46" width="52" height="30" rx="6" fill="#141a15"/>
  <circle cx="120" cy="61" r="11" fill="#4a5c4d"/>
  <rect x="100" y="88" width="40" height="10" rx="5" fill="#232820"/>
  <ellipse cx="120" cy="238" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function R(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect x="52" y="120" width="136" height="86" rx="12" fill="url(#gSteel)"/>
  <rect x="60" y="128" width="120" height="40" rx="6" fill="#1a211b"/>
  <rect x="66" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="88" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="110" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="132" y="134" width="14" height="10" rx="3" fill="#4a5c4d"/>
  <rect x="60" y="174" width="26" height="10" rx="3" fill="#3d4a40"/>
  <rect x="94" y="174" width="26" height="10" rx="3" fill="#3d4a40"/>
  <rect x="112" y="56" width="12" height="64" rx="6" fill="url(#gSteelD)"/>
  <rect x="96" y="40" width="44" height="30" rx="8" fill="url(#gSteel)"/>
  <circle cx="118" cy="55" r="9" fill="#4a5c4d"/>
  <rect x="118" y="108" width="40" height="10" rx="4" fill="#232820"/>
  <rect x="60" y="206" width="10" height="10" rx="2" fill="#5bd640"/>
  <rect x="78" y="206" width="10" height="10" rx="2" fill="#5bd640"/>
  <circle cx="78" cy="232" r="16" fill="#1c231c" stroke="#3d4a40" stroke-width="4"/>
  <circle cx="78" cy="232" r="6" fill="#4a5c4d"/>
  <circle cx="162" cy="232" r="16" fill="#1c231c" stroke="#3d4a40" stroke-width="4"/>
  <circle cx="162" cy="232" r="6" fill="#4a5c4d"/>
</svg>`}function L(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect x="112" y="80" width="16" height="150" rx="8" fill="url(#gSteelD)"/>
  <circle cx="120" cy="66" r="34" fill="url(#gSteel)"/>
  <circle cx="120" cy="66" r="20" fill="#141a15"/>
  <circle cx="120" cy="66" r="8" fill="#5bd640"/>
  <path d="M84 52 a44 44 0 0 1 72 0" fill="none" stroke="rgba(91,214,64,0.55)" stroke-width="3" stroke-linecap="round"/>
  <path d="M74 38 a58 58 0 0 1 92 0" fill="none" stroke="rgba(91,214,64,0.3)" stroke-width="3" stroke-linecap="round"/>
  <rect x="120" y="230" width="30" height="10" rx="3" fill="#232820"/>
  <ellipse cx="120" cy="252" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function se(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect x="30" y="150" width="180" height="10" rx="5" fill="url(#gSteelD)"/>
  <circle cx="40" cy="150" r="16" fill="#141a15" stroke="#3d4a40" stroke-width="2"/>
  <circle cx="200" cy="150" r="16" fill="#141a15" stroke="#3d4a40" stroke-width="2"/>
  <circle cx="40" cy="136" r="12" fill="none" stroke="#3d4a40" stroke-width="2"/>
  <circle cx="200" cy="136" r="12" fill="none" stroke="#3d4a40" stroke-width="2"/>
  <rect x="96" y="132" width="48" height="36" rx="10" fill="url(#gSteel)"/>
  <circle cx="120" y="170" r="10" fill="#141a15"/>
  <circle cx="120" cy="170" r="4" fill="#5bd640"/>
  <path d="M70 210 q20 18 40 6" fill="none" stroke="rgba(254,253,251,0.2)" stroke-width="2" stroke-dasharray="3 4"/>
  <path d="M130 216 q20 18 40 6" fill="none" stroke="rgba(254,253,251,0.2)" stroke-width="2" stroke-dasharray="3 4"/>
</svg>`}function ge(){return`<svg viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="900" height="560" fill="url(#gSand)"/>
  <rect width="900" height="560" fill="url(#gMist)" opacity="0.6"/>
  <rect y="470" width="900" height="90" fill="#cfcdc3"/>
  <rect y="468" width="900" height="6" fill="#b9b7ad"/>
  <g transform="translate(90,180) scale(1.05)">${x()}</g>
  <g transform="translate(320,150) scale(1.2)">${y()}</g>
  <g transform="translate(560,160) scale(1.05)">${b()}</g>
  <g transform="translate(760,190) scale(0.8)">${L()}</g>
  <ellipse cx="450" cy="480" rx="380" ry="14" fill="rgba(6,22,2,0.12)"/>
</svg>`}function W(){return`<svg viewBox="0 0 1361 766" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1361" height="766" fill="url(#gForest)"/>
  ${m([0,1,2],420,120,["#1b3a22","#142f1a","#0d2411"])}
  <rect y="640" width="1361" height="126" fill="#0d2411"/>
  <g transform="translate(210,250) scale(1.5)">${x()}</g>
  <g transform="translate(560,210) scale(1.7)">${y()}</g>
  <g transform="translate(900,220) scale(1.5)">${b()}</g>
  <g transform="translate(1180,280) scale(1.1)">${L()}</g>
  <rect width="1361" height="766" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function F(){return`<svg viewBox="0 0 640 512" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="640" height="512" fill="url(#gForest)"/>
  ${m([0,1,2,3],220,90,["#22422a","#1a3720","#132e18","#0d2411"])}
  <g fill="#0a1e0e">${B(6,300,36,0,4)}${B(50,330,42,0,3)}</g>
  <circle cx="480" cy="120" r="46" fill="#f4efdc" opacity="0.85"/>
  <circle cx="498" cy="108" r="38" fill="url(#gForest)"/>
  <rect width="640" height="512" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function j(){return`<svg viewBox="0 0 1312 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1312" height="560" fill="url(#gDeep)"/>
  ${m([0,1,2],240,100,["#17301a","#122a15","#0d2411"])}
  ${V(380,1312,"rgba(254,253,251,0.08)")}
  <rect x="60" y="380" width="60" height="26" rx="4" fill="#5bd640" opacity="0.85"/>
  <rect x="60" y="350" width="34" height="22" rx="4" fill="#8a8f88"/>
  <rect width="1312" height="560" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function Z(){return`<svg viewBox="0 0 1312 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1312" height="640" fill="url(#gSky)"/>
  ${m([0,1,2,3],320,90,["#1d3d24","#18361f","#132e18","#0e2713"])}
  <g fill="#0c2110">
    <rect x="120" y="420" width="56" height="180" rx="4"/><rect x="200" y="360" width="80" height="240" rx="4"/>
    <rect x="330" y="440" width="50" height="160" rx="4"/><rect x="420" y="380" width="90" height="220" rx="4"/>
    <rect x="900" y="430" width="60" height="170" rx="4"/><rect x="990" y="370" width="84" height="230" rx="4"/>
    <rect x="1100" y="450" width="54" height="150" rx="4"/>
  </g>
  <g fill="#5bd640" opacity="0.5">
    <rect x="214" y="378" width="8" height="8"/><rect x="238" y="378" width="8" height="8"/><rect x="262" y="378" width="8" height="8"/>
    <rect x="434" y="398" width="8" height="8"/><rect x="458" y="398" width="8" height="8"/>
    <rect x="1004" y="388" width="8" height="8"/><rect x="1028" y="388" width="8" height="8"/><rect x="1052" y="388" width="8" height="8"/>
  </g>
  <rect width="1312" height="640" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function G(){return`<svg viewBox="0 0 640 512" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="640" height="512" fill="url(#gSand)"/>
  <rect y="380" width="640" height="132" fill="#cfcdc3"/>
  <rect x="120" y="180" width="400" height="200" rx="16" fill="url(#gCard)"/>
  <rect x="140" y="120" width="360" height="60" rx="10" fill="url(#gCard2)"/>
  <circle cx="320" cy="280" r="56" fill="#e9e4d8" stroke="#a8a08c" stroke-width="6"/>
  <path d="M320 250 a30 30 0 0 1 0 60 Z" fill="#a8a08c" opacity="0.5"/>
  <rect width="640" height="512" fill="url(#gMist)" opacity="0.5"/>
</svg>`}function I(){return`<svg viewBox="0 0 1312 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="accBase" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#071d10"/>
      <stop offset="48%" stop-color="#0f311c"/>
      <stop offset="100%" stop-color="#06160b"/>
    </linearGradient>
    <radialGradient id="accHalo" cx="50%" cy="48%" r="48%">
      <stop offset="0%" stop-color="#5bd640" stop-opacity="0.22"/>
      <stop offset="45%" stop-color="#2a7a42" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#071d10" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="accTopRight" cx="85%" cy="15%" r="42%">
      <stop offset="0%" stop-color="#7fe868" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#071d10" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="accBottomLeft" cx="14%" cy="88%" r="40%">
      <stop offset="0%" stop-color="#3ca36a" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#071d10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accWave" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5bd640" stop-opacity="0"/>
      <stop offset="50%" stop-color="#8ff07a" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#5bd640" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1312" height="640" fill="url(#accBase)"/>
  <rect width="1312" height="640" fill="url(#accTopRight)"/>
  <rect width="1312" height="640" fill="url(#accBottomLeft)"/>
  <rect width="1312" height="640" fill="url(#accHalo)"/>
  <!-- subtle full-width contour waves -->
  <path d="M -40 470 Q 320 395 656 445 T 1352 415" fill="none" stroke="url(#accWave)" stroke-width="1.2"/>
  <path d="M -40 520 Q 350 455 656 500 T 1352 470" fill="none" stroke="url(#accWave)" stroke-width="1" opacity="0.7"/>
  <path d="M -40 165 Q 340 225 656 175 T 1352 205" fill="none" stroke="url(#accWave)" stroke-width="1" opacity="0.55"/>
  <!-- precision concentric boundary rings -->
  <g transform="translate(656 320)">
    <circle r="440" fill="none" stroke="rgba(254,253,251,0.05)" stroke-width="1"/>
    <circle r="330" fill="none" stroke="rgba(91,214,64,0.12)" stroke-width="1" stroke-dasharray="2 10"/>
    <circle r="235" fill="none" stroke="rgba(91,214,64,0.22)" stroke-width="1.25" stroke-dasharray="6 12"/>
    <circle r="155" fill="rgba(91,214,64,0.045)" stroke="rgba(254,253,251,0.08)" stroke-width="1"/>
    <line x1="-470" y1="0" x2="-250" y2="0" stroke="rgba(91,214,64,0.12)" stroke-width="1"/>
    <line x1="250" y1="0" x2="470" y2="0" stroke="rgba(91,214,64,0.12)" stroke-width="1"/>
  </g>
  <!-- balanced subtle network nodes on left and right flanks -->
  <g stroke="rgba(91,214,64,0.16)" stroke-width="1" fill="none">
    <path d="M 110 190 L 215 245 L 175 385 L 285 435"/>
    <path d="M 215 245 L 315 195"/>
    <path d="M 1202 185 L 1095 245 L 1138 390 L 1025 440"/>
    <path d="M 1095 245 L 995 195"/>
  </g>
  <g fill="#5bd640">
    <circle cx="110" cy="190" r="3" opacity="0.45"/>
    <circle cx="215" cy="245" r="4" opacity="0.65"/>
    <circle cx="315" cy="195" r="2.5" opacity="0.4"/>
    <circle cx="175" cy="385" r="3" opacity="0.45"/>
    <circle cx="285" cy="435" r="3.5" opacity="0.5"/>
    <circle cx="1202" cy="185" r="3" opacity="0.45"/>
    <circle cx="1095" cy="245" r="4" opacity="0.65"/>
    <circle cx="995" cy="195" r="2.5" opacity="0.4"/>
    <circle cx="1138" cy="390" r="3" opacity="0.45"/>
    <circle cx="1025" cy="440" r="3.5" opacity="0.5"/>
  </g>
</svg>`}function T(e){const t=[["#dce7d3","#b6c7a4","gCard","shield"],["#e9e4d8","#cbc3ae","gCard2","road"],["#d3e0ec","#a3bccb","gCard3","people"]],[r,l,i,s]=t[(e-1+3)%3];let o="";return s==="shield"?o=`<path d="M210 90 l70 26 v52 c0 44 -30 74 -70 92 c-40 -18 -70 -48 -70 -92 v-52 Z" fill="rgba(255,255,255,0.55)"/>
      <path d="M210 112 l44 16 v34 c0 28 -18 47 -44 60 c-26 -13 -44 -32 -44 -60 v-34 Z" fill="rgba(48,72,51,0.5)"/>`:s==="road"?o=`<path d="M60 250 Q 150 190 250 210 T 420 180" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="10" stroke-linecap="round"/>
      <path d="M60 250 Q 150 190 250 210 T 420 180" fill="none" stroke="rgba(48,72,51,0.35)" stroke-width="3" stroke-dasharray="12 14"/>`:o=`<circle cx="130" cy="140" r="26" fill="rgba(48,72,51,0.55)"/><circle cx="240" cy="120" r="20" fill="rgba(255,255,255,0.6)"/>
      <path d="M120 200 a26 26 0 0 1 0 -52 Z M240 180 a20 20 0 0 1 0 -40 Z" fill="rgba(48,72,51,0.4)"/>
      <rect x="150" y="230" width="140" height="14" rx="7" fill="rgba(48,72,51,0.3)"/>`,`<svg viewBox="0 0 421 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}<rect width="421" height="300" fill="url(#${i})"/>
  ${o}
  <rect width="421" height="300" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function H(e){const t=[["#dce7d3","#8ca97f"],["#e9e4d8","#c9a97f"],["#d3e0ec","#7fa8c9"]],[r,l]=t[(e-1)%3];return`<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
  ${c}<rect width="96" height="96" fill="${r}"/><rect width="96" height="96" fill="${l}" opacity="0.35"/>
  ${e===1?'<circle cx="48" cy="42" r="22" fill="rgba(255,255,255,0.6)"/><path d="M48 60 a22 22 0 0 1 0 -44 Z" fill="rgba(48,72,51,0.5)"/>':e===2?'<rect x="24" y="30" width="48" height="34" rx="8" fill="rgba(255,255,255,0.6)"/><path d="M24 50 l12 -14 10 10 8 -8 18 18 v8 H24 Z" fill="rgba(48,72,51,0.5)"/>':'<path d="M20 66 L48 30 L76 66 Z" fill="rgba(255,255,255,0.6)"/><circle cx="48" cy="58" r="8" fill="rgba(48,72,51,0.5)"/>'}</svg>`}function C(e){return`<svg viewBox="0 0 240 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}<rect width="240" height="360" fill="url(#gCard)"/>
  <g transform="translate(0,26)">${({lpr:x,video:y,trailer:R,dfr:se,audio:L,ptz:b}[e]||x)()}</g>
</svg>`}function A(e){const r=e==="network"?Z():`<g transform="translate(30,0) scale(1.15)">${({lpr:x,video:y,trailer:R,dfr:se,audio:L,network:Z}[e]||x)()}</g>`;return`<svg viewBox="0 0 311 311" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="311" height="311" fill="${e==="network"?"url(#gCard3)":"url(#gCard)"}"/>
  ${e==="network"?"":'<rect width="311" height="311" fill="url(#gCard)" opacity="0.55"/>'}
  ${r}</svg>`}function we(e){const t="rgba(254,253,251,0.9)",r="#5bd640",l={target:`<circle cx="24" cy="24" r="14" fill="none" stroke="${r}" stroke-width="2.5"/><circle cx="24" cy="24" r="7" fill="none" stroke="${t}" stroke-width="2.5"/><circle cx="24" cy="24" r="2.5" fill="${r}"/>`,tire:`<circle cx="24" cy="24" r="15" fill="none" stroke="${t}" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="none" stroke="${r}" stroke-width="3"/><circle cx="24" cy="24" r="2.5" fill="${t}"/>`,crash:`<path d="M10 32 h8 l4 -9 5 13 4 -6 5 2 h12" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="14" cy="36" r="4" fill="${r}"/><circle cx="36" cy="36" r="4" fill="${r}"/>
      <path d="M26 12 l2 -4 2 4 -2 4 Z" fill="${r}"/>`,fireworks:`<path d="M24 10 v6" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M24 20 l-8 10 M24 20 l8 10 M24 20 l-10 4 M24 20 l10 4" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="20" r="4" fill="${r}"/>`,log:`<rect x="10" y="7" width="28" height="34" rx="4" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M17 16 h14 M17 23 h14 M17 30 h8" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,rules:`<path d="M14 8 l20 8 -20 8 v-6 l14 -2 -14 -2 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="14" cy="24" r="10" fill="none" stroke="${r}" stroke-width="2.5"/>
      <path d="M14 20 v8 l5 3" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>`,dash:`<rect x="7" y="10" width="34" height="28" rx="5" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M11 22 h9 M24 22 h13" stroke="${r}" stroke-width="3" stroke-linecap="round"/>
      <rect x="7" y="42" width="34" height="4" rx="2" fill="${t}"/>`,rtcc:`<rect x="8" y="10" width="22" height="17" rx="3" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M30 24 l10 10 v13 a4 4 0 0 1 -4 4 h-13" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="17" cy="18" r="4" fill="${r}"/>`,tamper:`<path d="M24 8 a12 12 0 0 1 12 12 v14 h-6 V20 a6 6 0 0 0 -12 0 v14 h-6 V20 A12 12 0 0 1 24 8 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="24" cy="32" r="3" fill="${r}"/>`,shield:`<path d="M24 7 l14 5 v10 c0 10 -6 17 -14 21 c-8 -4 -14 -11 -14 -21 V12 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M17 24 l5 5 9 -10" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,globe:`<circle cx="24" cy="24" r="16" fill="none" stroke="${t}" stroke-width="2.5"/>
      <ellipse cx="24" cy="24" rx="7" ry="16" fill="none" stroke="${t}" stroke-width="2"/>
      <path d="M8 24 h32 M10 16 h28 M10 32 h28" stroke="${t}" stroke-width="1.8"/>
      <path d="M24 8 c6 10 6 22 0 32 c-6 -10 -6 -22 0 -32" fill="none" stroke="${r}" stroke-width="1.8"/>`,eye:`<path d="M6 24 c6 -10 12 -15 18 -15 s12 5 18 15 c-6 10 -12 15 -18 15 s-12 -5 -18 -15 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="6" fill="${r}"/>
      <path d="M24 6 v6" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>`,sun:`<circle cx="24" cy="24" r="9" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M24 6 v6 M24 36 v6 M6 24 h6 M36 24 h6 M11 11 l4 4 M33 33 l4 4 M37 11 l-4 4 M15 33 l-4 4" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,bolt:`<path d="M26 6 L12 28 h9 l-3 14 L34 20 h-9 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M26 6 L12 28 h9 l-3 14" fill="none" stroke="${r}" stroke-width="1.5"/>`,phone:`<rect x="13" y="6" width="22" height="36" rx="5" fill="none" stroke="${t}" stroke-width="2.5"/>
      <circle cx="24" cy="35" r="2.5" fill="${r}"/><path d="M20 12 h8" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`,search:`<circle cx="21" cy="21" r="11" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M29 29 l9 9" stroke="${r}" stroke-width="3" stroke-linecap="round"/>`,mount:`<path d="M12 44 v-10 M36 44 v-10 M24 44 v-22" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="12" r="7" fill="none" stroke="${r}" stroke-width="2.5"/>`,mount2:`<rect x="10" y="36" width="28" height="8" rx="3" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M24 36 v-16" stroke="${t}" stroke-width="2.5"/><rect x="15" y="10" width="18" height="14" rx="4" fill="none" stroke="${r}" stroke-width="2.5"/>`,vsearch:`<circle cx="20" cy="20" r="12" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M29 29 l9 9" stroke="${r}" stroke-width="3" stroke-linecap="round"/>
      <path d="M14 20 h12" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,platform:`<rect x="8" y="14" width="18" height="18" rx="4" fill="none" stroke="${t}" stroke-width="2.5"/>
      <rect x="22" y="22" width="18" height="18" rx="4" fill="none" stroke="${r}" stroke-width="2.5"/>
      <path d="M17 32 h14 M32 17 v14" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`,alerts:`<path d="M24 6 l16 26 H8 Z" fill="none" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M24 18 v6" stroke="${r}" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="29" r="2" fill="${r}"/>`,talk:`<path d="M12 20 v-6 a6 6 0 0 1 6 -6 h4 a6 6 0 0 1 6 6 v6" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M8 26 a16 16 0 0 0 32 0" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M12 32 a24 24 0 0 0 24 0" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`,video:`<rect x="8" y="13" width="22" height="22" rx="5" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M30 21 l10 -6 v18 l-10 -6 Z" fill="${r}"/>`,spark:`<path d="M24 6 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="${r}" opacity="0.9"/>
      <circle cx="38" cy="38" r="4" fill="${t}"/>`,ai:`<circle cx="20" cy="20" r="9" fill="none" stroke="${t}" stroke-width="2.5"/>
      <path d="M28 28 l8 -8 8 8" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M33 25 l3 -3 3 3" fill="none" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`,check:`<circle cx="24" cy="24" r="17" fill="none" stroke="${r}" stroke-width="2.5"/>
      <path d="M16 24 l6 6 10 -12" fill="none" stroke="${r}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,x:`<circle cx="24" cy="24" r="17" fill="none" stroke="#b86f52" stroke-width="2.5"/>
      <path d="M17 17 l14 14 M31 17 l-14 14" stroke="#b86f52" stroke-width="3" stroke-linecap="round"/>`,star:`<path d="M24 7 l5 11 12 1.6 -8.8 8.3 2.2 11.8 L24 34 l-10.4 5.7 2.2 -11.8 L7 19.6 19 18 Z" fill="none" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>`};return`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${l[e]||l.shield}</svg>`}function pe(e){const t={soc2:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><path d="M29 5 l21 7 v15 c0 12 -9 21 -21 26 c-12 -5 -21 -14 -21 -26 V12 Z" fill="none" stroke="#5bd640" stroke-width="3" stroke-linejoin="round"/><path d="M20 29 l7 7 12 -14" fill="none" stroke="#5bd640" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',iso:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><circle cx="29" cy="29" r="24" fill="none" stroke="#5bd640" stroke-width="3"/><ellipse cx="29" cy="29" rx="10" ry="24" fill="none" stroke="#5bd640" stroke-width="2"/><path d="M5 29 h48 M13 17 h32 M13 41 h32" stroke="#5bd640" stroke-width="2"/></svg>',privacy:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><path d="M10 29 c8 -14 18 -21 29 -21 c6 14 6 28 0 42" fill="none" stroke="#5bd640" stroke-width="3" stroke-linecap="round" transform="rotate(180 29 29)"/><circle cx="29" cy="29" r="9" fill="#5bd640"/></svg>'};return t[e]||t.soc2}function ue(){return`<svg viewBox="0 0 150 24" xmlns="http://www.w3.org/2000/svg" aria-label="Nimitr Safety">
  <path d="M4 16 q5 -9 11 -9 q3 0 5 2 q-1 3 -3 5 q-2 -2 -4 -1 q-3 2 -1 6 l4 1 q2 -5 6 -7 q6 -3 11 0 q-4 1 -8 5 l7 3 q-4 4 -10 3 q-2 4 -6 4 q-3 0 -4 -2 q5 -2 5 -6 q-5 1 -9 -2 q-2 -1 -4 -2 Z" fill="#5bd640"/>
  <text x="30" y="17" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700" fill="#fefdfb">Nimitr Safety</text>
</svg>`}function xe(){return`<svg viewBox="0 0 207 48" xmlns="http://www.w3.org/2000/svg" aria-label="Nimitr Safety">
  <path d="M10 36 q10 -18 22 -18 q6 0 10 4 q-2 6 -6 10 q-4 -4 -8 -2 q-6 4 -2 12 l8 2 q4 -10 12 -14 q12 -6 22 0 q-8 2 -16 10 l14 6 q-8 8 -20 6 q-4 8 -12 8 q-6 0 -8 -4 q10 -4 10 -12 q-10 2 -18 -4 q-4 -2 -8 -4 Z" fill="#5bd640"/>
  <text x="56" y="34" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="#fefdfb">Nimitr Safety</text>
</svg>`}function ye(e){const t={instagram:'<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="12" height="12" rx="3.5" fill="none" stroke="#fefdfb" stroke-width="1.6"/><circle cx="8" cy="8" r="3" fill="none" stroke="#fefdfb" stroke-width="1.6"/><circle cx="11.6" cy="4.4" r="1" fill="#fefdfb"/></svg>',youtube:'<svg viewBox="0 0 16 12" xmlns="http://www.w3.org/2000/svg"><path d="M15.4 2.8 c0 -1.2 -1 -2.2 -2.2 -2.2 H2.8 C1.6 .6 .6 1.6 .6 2.8 v6.4 c0 1.2 1 2.2 2.2 2.2 h10.4 c1.2 0 2.2 -1 2.2 -2.2 Z" fill="#fefdfb"/><path d="M6.4 4 v4 l4 -2 Z" fill="#0a260d"/></svg>',linkedin:'<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg"><rect x=".5" y=".5" width="13" height="13" rx="2" fill="none" stroke="#fefdfb" stroke-width="1.4"/><path d="M3.4 5.4 v5.6 M3.4 3.2 v.1 M6.2 11 V7.2 c0 -1.2 .8 -1.9 1.7 -1.9 S9.6 6 9.6 7.2 V11" fill="none" stroke="#fefdfb" stroke-width="1.4" stroke-linecap="round"/></svg>',facebook:'<svg viewBox="0 0 12 23" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 13 H8 v9.5 H4.6 V13 H1.6 V8.8 h3 V6.4 c0 -2.6 1.5 -4.8 4.9 -4.8 h1.4 v4.1 H9.5 c-.7 0 -1.5 .3 -1.5 1.4 v2.4 h3 Z" fill="#fefdfb"/></svg>',x:'<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg"><path d="M11 1 h2.4 L8.8 6.2 14 13 H9.9 L6.8 8.9 3.2 13 H.8 L5.6 7.4 .6 1 h4.2 l2.8 3.7 Z" fill="#fefdfb"/></svg>',tiktok:'<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M11.5 1 h-2.1 v9.7 a2.2 2.2 0 1 1 -2.2 -2.2 c.2 0 .5 0 .7 .1 V6.4 a4.4 4.4 0 0 0 -.7 -.05 a4.4 4.4 0 1 0 4.4 4.4 V6.3 a6 6 0 0 0 3.4 1 V5.2 a4.1 4.1 0 0 1 -3.5 -4.2 Z" fill="#fefdfb"/></svg>'};return t[e]||t.instagram}function ve(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <g transform="translate(250,120) scale(1.6)">${L()}</g>
  <g transform="translate(560,180) scale(1.1)">${L()}</g>
  <g transform="translate(810,140) scale(1.4)">${L()}</g>
  <path d="M120 640 q120 -60 240 0 t240 0 t240 0 t240 0" fill="none" stroke="rgba(91,214,64,0.4)" stroke-width="4" stroke-linecap="round"/>
  <path d="M200 680 q100 -50 200 0 t200 0 t200 0 t200 0" fill="none" stroke="rgba(91,214,64,0.25)" stroke-width="4" stroke-linecap="round"/>
</svg>`}function ke(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect y="520" width="1200" height="30" fill="#081d0c"/>
  <g transform="translate(420,140) scale(1.9)">${R()}</g>
  <ellipse cx="600" cy="560" rx="340" ry="14" fill="rgba(6,22,2,0.4)"/>
  <rect x="150" y="330" width="120" height="60" rx="10" fill="rgba(254,253,251,0.08)" stroke="rgba(254,253,251,0.18)"/>
  <rect x="930" y="330" width="120" height="60" rx="10" fill="rgba(254,253,251,0.08)" stroke="rgba(254,253,251,0.18)"/>
</svg>`}function me(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <g transform="translate(430,150) scale(1.8)">${b()}</g>
  <g transform="translate(120,220) scale(1.1)">${y()}</g>
  <g transform="translate(920,220) scale(1.1)">${y()}</g>
  <path d="M150 640 q120 -60 240 0 t240 0 t240 0 t240 0" fill="none" stroke="rgba(91,214,64,0.35)" stroke-width="4" stroke-linecap="round"/>
</svg>`}function $e(){return`<svg viewBox="0 0 1000 700" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect y="580" width="1000" height="120" fill="rgba(8,29,12,0.6)"/>
  <g transform="translate(330,60) scale(1.9)">${x()}</g>
  <g transform="translate(90,240) scale(1.1)">${b()}</g>
  <g transform="translate(760,260) scale(1.0)">${y()}</g>
  <rect x="620" y="120" width="230" height="150" rx="12" fill="rgba(254,253,251,0.07)" stroke="rgba(254,253,251,0.2)"/>
  <text x="735" y="185" font-family="Inter, Arial" font-size="26" font-weight="700" fill="#5bd640" text-anchor="middle">กข 1234</text>
  <rect x="700" y="205" width="70" height="26" rx="6" fill="rgba(254,253,251,0.16)"/>
</svg>`}function S(e){const r=[F,j,Z,G,I,j,Z][(e-1+5)%5];return`<svg viewBox="0 0 713 524" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${r()}</svg>`}function be(){return`<svg viewBox="0 0 633 384" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="633" height="384" fill="url(#gCard)"/>
  <rect x="60" y="70" width="220" height="260" rx="12" fill="#f7f5ee"/>
  <rect x="90" y="100" width="160" height="14" rx="7" fill="#8ca97f"/>
  <rect x="90" y="130" width="120" height="14" rx="7" fill="#b6c7a4"/>
  <rect x="90" y="160" width="140" height="14" rx="7" fill="#b6c7a4"/>
  <circle cx="170" cy="240" r="36" fill="#5bd640" opacity="0.85"/>
  <text x="380" y="160" font-family="Fraunces, Georgia, serif" font-size="42" fill="#1a3e2b">Your Plan for</text>
  <text x="380" y="215" font-family="Fraunces, Georgia, serif" font-size="42" fill="#1a3e2b">Tech-Enhanced</text>
  <text x="380" y="270" font-family="Fraunces, Georgia, serif" font-size="42" fill="#1a3e2b">Public Safety</text>
</svg>`}function K(e){return`<svg viewBox="0 0 523 468" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <g transform="translate(${e===1?130:160},120) scale(1.2)">${e===1?R():y()}</g>
  <ellipse cx="260" cy="420" rx="150" ry="12" fill="rgba(6,22,2,0.45)"/>
</svg>`}function E(e){return`<svg viewBox="0 0 237 284" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="237" height="284" fill="url(#gSand)"/>
  <g transform="translate(-2,10)">${([x,x,b,b,y,R][(e-1)%6]||x)()}</g>
</svg>`}function Me(){return`<svg viewBox="0 0 598 578" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="598" height="578" fill="url(#gCard)"/>
  <g transform="translate(170,140) scale(1.1)">${x()}</g>
  <rect x="60" y="60" width="200" height="140" rx="10" fill="rgba(255,255,255,0.5)"/>
  <circle cx="160" cy="110" r="26" fill="#304833" opacity="0.35"/>
  <rect x="80" y="150" width="160" height="12" rx="6" fill="#304833" opacity="0.35"/>
  <rect x="80" y="172" width="110" height="12" rx="6" fill="#304833" opacity="0.25"/>
  <path d="M300 420 q30 -60 80 -80" fill="none" stroke="#5bd640" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/>
</svg>`}function O(e){return`<svg viewBox="0 0 413 232" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="413" height="232" fill="${["url(#gCard)","url(#gCard2)","url(#gCard3)"][(e-1)%3]}"/>
  ${e===1?'<path d="M60 180 q80 -110 160 -70 t120 -50" fill="none" stroke="#1a3e2b" stroke-width="10" stroke-linecap="round" opacity="0.5"/>':e===2?'<rect x="90" y="60" width="120" height="100" rx="10" fill="#f7f5ee"/><path d="M90 130 l34 -40 26 26 22 -22 38 40 v20 h-120 Z" fill="#304833" opacity="0.45"/>':'<circle cx="200" cy="110" r="50" fill="#f7f5ee" opacity="0.7"/><path d="M200 120 a50 50 0 0 1 0 -100 Z" fill="#304833" opacity="0.4"/>'}
</svg>`}function Se(){return`<svg viewBox="0 0 1344 555" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1344" height="555" fill="url(#gDeep)"/>
  ${m([0,1,2],260,110,["#17301a","#122a15","#0d2411"])}
  ${V(400,1344,"rgba(254,253,251,0.08)")}
  <rect width="1344" height="555" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function J(e){return`<svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="600" height="340" fill="url(#gCard)"/>
  <g transform="translate(160,30) scale(0.95)">${e==="ptz"?b():y()}</g>
</svg>`}function Le(){return`<svg viewBox="0 0 1329 347" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1329" height="347" fill="url(#gCream)"/>
  <circle cx="180" cy="170" r="90" fill="#a8be9d" opacity="0.5"/>
  <path d="M40 300 h1240" stroke="#d9d7ce" stroke-width="2"/>
</svg>`}const qe={"hero-bg":he,"product-hero-bg":fe,lineup:ge,lineupDark:W,sceneForest:F,sceneRoad:j,sceneCity:Z,sceneStory:G,sceneAccount:I,stat1:()=>T(1),stat2:()=>T(2),stat3:()=>T(3),story1:()=>H(1),story2:()=>H(2),story3:()=>H(3),"story-feature":G,trust:I,spotlight:j,"card-lpr":()=>C("lpr"),"card-video":()=>C("video"),"card-os":()=>A("network"),"card-trailer":()=>C("trailer"),"card-dfr":()=>C("dfr"),"card-gunshot":()=>C("audio"),"related-lpr":()=>A("lpr"),"related-trailer":()=>A("trailer"),"related-network":()=>A("network"),"related-video":()=>A("video"),"related-audio":()=>A("audio"),"audio-hero":ve,"trailer-hero":ke,"video-hero":me,"lpr-hero":$e,"lpr-hero-bg":()=>`<svg viewBox="0 0 1425 802" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${c}<rect width="1425" height="802" fill="url(#gForest)"/>${m([0,1,2],300,120,["#1b3a22","#142f1a","#0d2411"])}<rect width="1425" height="802" fill="url(#gMist)" opacity="0.4"/></svg>`,"lpr-video":W,"inc-video":()=>`<svg viewBox="0 0 577 298" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${F()}</svg>`,"row-1":()=>S(1),"row-2":()=>S(2),"row-3":()=>S(3),"row-4":()=>S(4),"row-5":()=>S(5),"row-6":()=>S(6),"row-7":()=>S(7),"resource-art":be,"cta-1":()=>K(1),"cta-2":()=>K(2),"lpr-model-1":()=>E(1),"lpr-model-2":()=>E(2),"lpr-model-3":()=>E(3),"lpr-model-4":()=>E(4),"lpr-model-5":()=>E(5),"lpr-model-6":()=>E(6),"how-art":Me,"story-a":()=>O(1),"story-b":()=>O(2),"story-c":()=>O(3),"lpr-cta-bg":Se,"model-ptz":()=>J("ptz"),"model-fixed":()=>J("fixed"),"quote-bg":Le,logo:ue,"logo-footer":xe},Ae=we,Ee=pe,Be=ye,M={lineup:["/images/gen/lineup.webp?v=2",1248,832],"card-lpr":["/images/gen/card-lpr.webp?v=3",960,1319],story1:["/images/gen/story1.webp?v=2",832,468],story2:["/images/gen/story2.webp?v=2",832,468],story3:["/images/gen/story3.webp?v=2",832,468],"story-feature":["/images/gen/story-feature.webp?v=2",832,788],"lpr-video":["/media/hero-poster.jpg"]};M["story-a"]=M.story1;M["story-b"]=M.story2;M["story-c"]=M.story3;document.querySelectorAll("[data-art]").forEach(e=>{const t=e.dataset.art;if(M[t]){const[s,o,g]=M[t],p=document.createElement("img");p.src=s,o&&(p.width=o,p.height=g),p.alt="",p.className="photo",p.loading="lazy",p.decoding="async",e.appendChild(p);return}const r=qe[t];if(!r)return;const l=r();if(t==="logo"||t==="logo-footer"){e.innerHTML=l;return}const i=document.createElement("img");i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(l),i.alt="",e.appendChild(i)});document.querySelectorAll("[data-icon]").forEach(e=>{e.innerHTML=Ae(e.dataset.icon)});document.querySelectorAll("[data-compliance]").forEach(e=>{const t=Ee(e.dataset.compliance),r=document.createElement("img");r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t),r.alt="",e.appendChild(r)});document.querySelectorAll("[data-social]").forEach(e=>{const t=Be(e.dataset.social),r=document.createElement("img");r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t),r.alt="",e.appendChild(r)});const Y=document.querySelector(".header"),ce=()=>{Y&&Y.classList.toggle("is-scrolled",window.scrollY>24)};ce();window.addEventListener("scroll",ce,{passive:!0});document.querySelectorAll(".nav__dd").forEach(e=>{const t=e.querySelector(".navlink"),r=e.querySelector(".dd-proxy");let l=null;const i=d=>{const $=d?"true":"false";t&&t.setAttribute("aria-expanded",$),r&&r.setAttribute("aria-expanded",$)},s=()=>{clearTimeout(l),e.classList.remove("is-open"),e.dataset.pinned="",i(!1)},o=()=>{clearTimeout(l),document.querySelectorAll(".nav__dd.is-open").forEach(d=>{var $,q;d!==e&&(d.classList.remove("is-open"),d.dataset.pinned="",($=d.querySelector(".navlink"))==null||$.setAttribute("aria-expanded","false"),(q=d.querySelector(".dd-proxy"))==null||q.setAttribute("aria-expanded","false"))}),e.classList.add("is-open"),i(!0)},g=()=>{e.dataset.pinned!=="1"&&(l=setTimeout(()=>{e.classList.remove("is-open"),i(!1)},150))};e.addEventListener("mouseenter",o),e.addEventListener("mouseleave",g);const p=d=>{if(d.preventDefault(),e.dataset.pinned==="1"&&e.classList.contains("is-open")){s();return}e.dataset.pinned="1",o()};t&&t.addEventListener("click",p),r&&(r.setAttribute("aria-label",(t==null?void 0:t.textContent.trim())||"เมนู"),r.addEventListener("click",p)),e.addEventListener("focusout",d=>{d.relatedTarget&&!e.contains(d.relatedTarget)&&s()}),e.querySelectorAll("a").forEach(d=>d.addEventListener("click",s))});document.addEventListener("click",e=>{document.querySelectorAll(".nav__dd.is-open").forEach(t=>{var r,l;t.contains(e.target)||(t.classList.remove("is-open"),t.dataset.pinned="",(r=t.querySelector(".navlink"))==null||r.setAttribute("aria-expanded","false"),(l=t.querySelector(".dd-proxy"))==null||l.setAttribute("aria-expanded","false"))})});document.addEventListener("keydown",e=>{e.key==="Escape"&&(document.querySelectorAll(".nav__dd.is-open").forEach(t=>{var r,l,i;t.contains(document.activeElement)&&((r=t.querySelector(".navlink"))==null||r.focus()),t.classList.remove("is-open"),t.dataset.pinned="",(l=t.querySelector(".navlink"))==null||l.setAttribute("aria-expanded","false"),(i=t.querySelector(".dd-proxy"))==null||i.setAttribute("aria-expanded","false")}),a!=null&&a.classList.contains("is-open")&&D(),f!=null&&f.classList.contains("is-open")&&(f.classList.remove("is-open"),k==null||k.setAttribute("aria-expanded","false")))});const v=document.querySelector(".nav-toggle"),a=document.querySelector(".mobile-menu"),Ce=()=>{a==null||a.classList.add("is-open"),v==null||v.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden"},D=()=>{a==null||a.classList.remove("is-open"),v==null||v.setAttribute("aria-expanded","false"),document.body.style.overflow=""};v==null||v.addEventListener("click",Ce);var X;(X=a==null?void 0:a.querySelector(".mobile-menu__close"))==null||X.addEventListener("click",D);a==null||a.querySelectorAll("a").forEach(e=>e.addEventListener("click",D));window.matchMedia("(min-width: 992px)").addEventListener("change",e=>{e.matches&&(a!=null&&a.classList.contains("is-open"))&&D()});a==null||a.querySelectorAll(".mobile-menu__item").forEach(e=>{e.addEventListener("click",()=>{const t=e.nextElementSibling;if(t&&t.classList.contains("mobile-menu__sub")){const r=!t.classList.contains("is-open");t.classList.toggle("is-open",r),e.classList.toggle("is-open",r),e.setAttribute("aria-expanded",r?"true":"false")}})});const N=document.querySelector(".page-solution .subnav__links .is-active");N&&(N.parentElement.scrollLeft=N.offsetLeft-16);document.querySelectorAll(".faq-q").forEach(e=>e.setAttribute("aria-expanded","false"));document.querySelectorAll(".faq-item").forEach(e=>{const t=e.querySelector(".faq-q");t==null||t.addEventListener("click",()=>{const r=e.classList.contains("is-open");e.classList.toggle("is-open",!r),t.setAttribute("aria-expanded",r?"false":"true")})});const ae="nimitr-consent",w=document.querySelector(".cookie-banner"),f=document.querySelector(".pref-modal"),k=w==null?void 0:w.querySelector('[data-consent="manage"]');function _(e){try{localStorage.setItem(ae,e)}catch{}w==null||w.classList.remove("is-visible"),f==null||f.classList.remove("is-open"),k==null||k.setAttribute("aria-expanded","false")}var ee,te,re;w&&((()=>{try{return localStorage.getItem(ae)}catch{return null}})()||w.classList.add("is-visible"),(ee=w.querySelector(".cookie-banner__close"))==null||ee.addEventListener("click",()=>_("accepted")),(te=w.querySelector('[data-consent="accept"]'))==null||te.addEventListener("click",()=>_("accepted")),(re=w.querySelector('[data-consent="reject"]'))==null||re.addEventListener("click",()=>_("rejected")));function _e(){f&&(w==null||w.classList.remove("is-visible"),f.classList.add("is-open"),document.querySelectorAll('[data-consent-open="manage"], [data-consent="manage"]').forEach(e=>e.setAttribute("aria-expanded","true")))}document.addEventListener("click",e=>{const t=e.target;t instanceof Element&&t.closest('[data-consent-open="manage"], [data-consent="manage"]')&&(e.preventDefault(),_e())});var ie,oe,le;if(f){const e=()=>{f.classList.remove("is-open"),k==null||k.setAttribute("aria-expanded","false")};(ie=f.querySelector(".pref-modal__close"))==null||ie.addEventListener("click",e),f.addEventListener("click",t=>{t.target===f&&e()}),(oe=f.querySelector('[data-consent="confirm"]'))==null||oe.addEventListener("click",()=>_("custom")),(le=f.querySelector('[data-consent="allow-all"]'))==null||le.addEventListener("click",()=>_("accepted"))}document.querySelectorAll(".mute-toggle").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.muted==="1";e.dataset.muted=t?"0":"1",e.setAttribute("aria-expanded",t?"false":"true");const r=e.querySelector(".mute-label"),l=document.documentElement.lang==="en";r&&(r.textContent=t?l?"Unmute":"เปิดเสียง":l?"Mute":"ปิดเสียง")})});const Ze=()=>{Y&&Y.classList.toggle("is-menu",!!document.querySelector(".nav__dd.is-open"))};new MutationObserver(Ze).observe(document.querySelector(".nav__menu")||document.body,{subtree:!0,attributes:!0,attributeFilter:["class"]});const h=document.getElementById("demoForm");if(h){const e=h.querySelector(".demo-form__status"),t=h.querySelector("button[type=submit]"),r=h.querySelector(".demo-form__alt"),l="ส่งแล้ว ทีมงานจะติดต่อกลับโดยเร็ว",i=(s,o)=>{e&&(e.textContent=s,e.className="demo-form__status "+(o||""))};/[?&]sent=1/.test(location.search)&&i(l,"ok"),h.addEventListener("input",s=>s.target.classList.remove("is-bad")),h.addEventListener("submit",s=>{var P,z,Q;let o=null;h.querySelectorAll("input:not([type=checkbox]):not([type=hidden]), textarea").forEach(n=>{n.name!=="_honey"&&(n.value=n.value.trim())}),h.querySelectorAll("[required]").forEach(n=>{const U=n.type==="checkbox"?n.checked:!!n.value&&n.checkValidity();n.classList.toggle("is-bad",!U),!U&&!o&&(o=n)});const g=h.querySelector('input[type="email"]');if(g&&g.value&&!g.checkValidity()&&(g.classList.add("is-bad"),o||(o=g)),o){s.preventDefault();const n=o.type==="checkbox"?"กรุณาติ๊กยินยอมก่อนส่ง":o.type==="email"?"กรุณากรอกอีเมลให้ถูกต้อง":o.type==="tel"?"กรุณากรอกเบอร์โทรให้ถูกต้อง (9–15 หลัก)":"กรุณากรอกชื่อและเบอร์โทรให้ถูกต้อง";i(n,"err"),o.focus();return}if((P=h._honey)!=null&&P.value){s.preventDefault();return}const p=((z=h.querySelector('[name="องค์กร"]'))==null?void 0:z.value)||((Q=h.querySelector('[name="ชื่อ"]'))==null?void 0:Q.value)||"",d=h.querySelector('[name="_subject"]');d&&(d.value="ขอสาธิต Nimitr Safety: "+p),s.preventDefault(),t&&(t.disabled=!0),r&&(r.hidden=!0),i("กำลังส่ง…");const $=Object.fromEntries(new FormData(h));delete $._next;const q=new AbortController,ne=setTimeout(()=>i("ยังส่งอยู่ กรุณารอสักครู่ อย่าเพิ่งปิดหน้านี้"),8e3),de=setTimeout(()=>q.abort(),6e4);fetch(h.action.replace("formsubmit.co/","formsubmit.co/ajax/"),{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify($),signal:q.signal}).then(n=>n.ok?n.json():Promise.reject(new Error(String(n.status)))).then(n=>{if(String(n.success)!=="true")throw new Error(n.message||"rejected");h.reset(),i(l,"ok")}).catch(()=>{q.signal.aborted?i("ข้อมูลอาจถึงเราแล้ว แต่ระบบยังไม่ยืนยัน ไม่ต้องส่งซ้ำ ทัก LINE หรือโทรถามได้เลย"):i("ส่งไม่สำเร็จ ข้อมูลที่กรอกยังอยู่ ลองส่งอีกครั้ง หรือติดต่อเราทางนี้","err"),r&&(r.hidden=!1)}).finally(()=>{clearTimeout(ne),clearTimeout(de),t&&(t.disabled=!1)})}),window.addEventListener("pageshow",()=>{t&&(t.disabled=!1)})}
