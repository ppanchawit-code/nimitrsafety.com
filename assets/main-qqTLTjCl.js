(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function r(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=r(l);fetch(l.href,i)}})();const w=(e,t,r,s=0,l=0,i=1,o=1)=>`<linearGradient id="${e}" x1="${s}" y1="${l}" x2="${i}" y2="${o}"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${r}"/></linearGradient>`,c=`<defs>
${w("gDark","#1b3a22","#0b2412",0,0,0,1)}
${w("gDeep","#0d2a14","#061602",0,0,0,1)}
${w("gForest","#27462b","#102a15",0,0,0,1)}
${w("gMist","rgba(254,253,251,0.16)","rgba(254,253,251,0)")}
${w("gSand","#e8e6e1","#d9d7ce")}
${w("gCream","#f7f5ee","#e8e6e1")}
${w("gCard","#dce7d3","#b6c7a4",0,0,1,1)}
${w("gCard2","#e9e4d8","#cbc3ae",0,0,1,1)}
${w("gCard3","#d3e0ec","#a3bccb",0,0,1,1)}
${w("gSteel","#8d9790","#5c6a61")}
${w("gSteelD","#3c403b","#232820")}
${w("gSky","#31402c","#0d2411")}
</defs>`;function k(e,t,r,s){let l="";return e.forEach((i,o)=>{const p=t+o*r*.9;l+=`<path d="M0 ${p} Q 18 ${p-r} 36 ${p} T 72 ${p} T 100 ${p} L100 100 L0 100 Z" fill="${s[o%s.length]}" opacity="${.85-o*.12}"/>`}),l}function A(e,t,r,s,l=1){let i="";for(let o=0;o<l;o++)i+=`<path d="M${e+o*r} ${t} l${r*.5} ${-r*.9} l${r*.5} ${r*.9} Z" fill="${s}"/>`;return i}function N(e,t,r){return`<path d="M0 ${e+10} C 20 ${e} 45 ${e+4} 70 ${e-2} L100 ${e-16} L100 ${e-10} C 45 ${e+10} 20 ${e+6} 0 ${e+16} Z" fill="${r}"/>
  <path d="M0 ${e+13} C 20 ${e+3} 45 ${e+7} 70 ${e+1} L100 ${e-13} L100 ${e-11} C 45 ${e+12} 20 ${e+9} 0 ${e+19} Z" fill="rgba(254,253,251,0.05)"/>`}function he(){return`<svg viewBox="0 0 1440 765" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1440" height="765" fill="url(#gDark)"/>
  ${k([0,1,2,3,4],300,90,["#1d3d24","#193a20","#16331c","#122b17","#0d2411"])}
  ${k([0,1,2,3],560,110,["#122b17","#0d2411","#0a1e0e","#071a0b"])}
  <g fill="#0a1e0e">${A(2,470,30,0,5)}${A(20,520,34,0,4)}${A(60,440,26,0,5)}${A(80,510,30,0,4)}</g>
  ${N(480,1400,"rgba(254,253,251,0.10)")}
  <rect width="1440" height="765" fill="url(#gMist)" opacity="0.5"/>
  <circle cx="1220" cy="120" r="210" fill="rgba(91,214,64,0.05)"/>
  <circle cx="1240" cy="140" r="120" fill="rgba(91,214,64,0.06)"/>
</svg>`}function fe(){return`<svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1440" height="800" fill="url(#gDeep)"/>
  ${k([0,1,2,3],430,130,["#17301a","#122a15","#0d2411","#081d0c"])}
  <rect width="1440" height="800" fill="url(#gMist)" opacity="0.45"/>
</svg>`}function u(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect x="112" y="40" width="16" height="190" rx="8" fill="url(#gSteelD)"/>
  <rect x="60" y="24" width="120" height="78" rx="14" fill="url(#gSteel)"/>
  <rect x="72" y="36" width="96" height="54" rx="8" fill="#141a15"/>
  <circle cx="120" cy="63" r="20" fill="#1c241d" stroke="#3d4a40" stroke-width="3"/>
  <circle cx="120" cy="63" r="9" fill="#4a5c4d"/>
  <rect x="96" y="102" width="48" height="8" rx="4" fill="#232820"/>
  <rect x="120" y="230" width="30" height="10" rx="3" fill="#232820"/>
  <ellipse cx="120" cy="252" rx="26" ry="6" fill="rgba(6,22,2,0.25)"/>
</svg>`}function x(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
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
</svg>`}function _(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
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
</svg>`}function M(){return`<svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg">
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
  <g transform="translate(90,180) scale(1.05)">${u()}</g>
  <g transform="translate(320,150) scale(1.2)">${x()}</g>
  <g transform="translate(560,160) scale(1.05)">${b()}</g>
  <g transform="translate(760,190) scale(0.8)">${M()}</g>
  <ellipse cx="450" cy="480" rx="380" ry="14" fill="rgba(6,22,2,0.12)"/>
</svg>`}function U(){return`<svg viewBox="0 0 1361 766" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1361" height="766" fill="url(#gForest)"/>
  ${k([0,1,2],420,120,["#1b3a22","#142f1a","#0d2411"])}
  <rect y="640" width="1361" height="126" fill="#0d2411"/>
  <g transform="translate(210,250) scale(1.5)">${u()}</g>
  <g transform="translate(560,210) scale(1.7)">${x()}</g>
  <g transform="translate(900,220) scale(1.5)">${b()}</g>
  <g transform="translate(1180,280) scale(1.1)">${M()}</g>
  <rect width="1361" height="766" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function T(){return`<svg viewBox="0 0 640 512" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="640" height="512" fill="url(#gForest)"/>
  ${k([0,1,2,3],220,90,["#22422a","#1a3720","#132e18","#0d2411"])}
  <g fill="#0a1e0e">${A(6,300,36,0,4)}${A(50,330,42,0,3)}</g>
  <circle cx="480" cy="120" r="46" fill="#f4efdc" opacity="0.85"/>
  <circle cx="498" cy="108" r="38" fill="url(#gForest)"/>
  <rect width="640" height="512" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function Z(){return`<svg viewBox="0 0 1312 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1312" height="560" fill="url(#gDeep)"/>
  ${k([0,1,2],240,100,["#17301a","#122a15","#0d2411"])}
  ${N(380,1312,"rgba(254,253,251,0.08)")}
  <rect x="60" y="380" width="60" height="26" rx="4" fill="#5bd640" opacity="0.85"/>
  <rect x="60" y="350" width="34" height="22" rx="4" fill="#8a8f88"/>
  <rect width="1312" height="560" fill="url(#gMist)" opacity="0.35"/>
</svg>`}function C(){return`<svg viewBox="0 0 1312 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1312" height="640" fill="url(#gSky)"/>
  ${k([0,1,2,3],320,90,["#1d3d24","#18361f","#132e18","#0e2713"])}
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
</svg>`}function I(){return`<svg viewBox="0 0 640 512" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="640" height="512" fill="url(#gSand)"/>
  <rect y="380" width="640" height="132" fill="#cfcdc3"/>
  <rect x="120" y="180" width="400" height="200" rx="16" fill="url(#gCard)"/>
  <rect x="140" y="120" width="360" height="60" rx="10" fill="url(#gCard2)"/>
  <circle cx="320" cy="280" r="56" fill="#e9e4d8" stroke="#a8a08c" stroke-width="6"/>
  <path d="M320 250 a30 30 0 0 1 0 60 Z" fill="#a8a08c" opacity="0.5"/>
  <rect width="640" height="512" fill="url(#gMist)" opacity="0.5"/>
</svg>`}function F(){return`<svg viewBox="0 0 1312 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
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
</svg>`}function D(e){const t=[["#dce7d3","#b6c7a4","gCard","shield"],["#e9e4d8","#cbc3ae","gCard2","road"],["#d3e0ec","#a3bccb","gCard3","people"]],[r,s,l,i]=t[(e-1+3)%3];let o="";return i==="shield"?o=`<path d="M210 90 l70 26 v52 c0 44 -30 74 -70 92 c-40 -18 -70 -48 -70 -92 v-52 Z" fill="rgba(255,255,255,0.55)"/>
      <path d="M210 112 l44 16 v34 c0 28 -18 47 -44 60 c-26 -13 -44 -32 -44 -60 v-34 Z" fill="rgba(48,72,51,0.5)"/>`:i==="road"?o=`<path d="M60 250 Q 150 190 250 210 T 420 180" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="10" stroke-linecap="round"/>
      <path d="M60 250 Q 150 190 250 210 T 420 180" fill="none" stroke="rgba(48,72,51,0.35)" stroke-width="3" stroke-dasharray="12 14"/>`:o=`<circle cx="130" cy="140" r="26" fill="rgba(48,72,51,0.55)"/><circle cx="240" cy="120" r="20" fill="rgba(255,255,255,0.6)"/>
      <path d="M120 200 a26 26 0 0 1 0 -52 Z M240 180 a20 20 0 0 1 0 -40 Z" fill="rgba(48,72,51,0.4)"/>
      <rect x="150" y="230" width="140" height="14" rx="7" fill="rgba(48,72,51,0.3)"/>`,`<svg viewBox="0 0 421 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}<rect width="421" height="300" fill="url(#${l})"/>
  ${o}
  <rect width="421" height="300" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function H(e){const t=[["#dce7d3","#8ca97f"],["#e9e4d8","#c9a97f"],["#d3e0ec","#7fa8c9"]],[r,s]=t[(e-1)%3];return`<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
  ${c}<rect width="96" height="96" fill="${r}"/><rect width="96" height="96" fill="${s}" opacity="0.35"/>
  ${e===1?'<circle cx="48" cy="42" r="22" fill="rgba(255,255,255,0.6)"/><path d="M48 60 a22 22 0 0 1 0 -44 Z" fill="rgba(48,72,51,0.5)"/>':e===2?'<rect x="24" y="30" width="48" height="34" rx="8" fill="rgba(255,255,255,0.6)"/><path d="M24 50 l12 -14 10 10 8 -8 18 18 v8 H24 Z" fill="rgba(48,72,51,0.5)"/>':'<path d="M20 66 L48 30 L76 66 Z" fill="rgba(255,255,255,0.6)"/><circle cx="48" cy="58" r="8" fill="rgba(48,72,51,0.5)"/>'}</svg>`}function E(e){return`<svg viewBox="0 0 240 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}<rect width="240" height="360" fill="url(#gCard)"/>
  <g transform="translate(0,26)">${({lpr:u,video:x,trailer:_,dfr:se,audio:M,ptz:b}[e]||u)()}</g>
</svg>`}function S(e){const r=e==="network"?C():`<g transform="translate(30,0) scale(1.15)">${({lpr:u,video:x,trailer:_,dfr:se,audio:M,network:C}[e]||u)()}</g>`;return`<svg viewBox="0 0 311 311" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="311" height="311" fill="${e==="network"?"url(#gCard3)":"url(#gCard)"}"/>
  ${e==="network"?"":'<rect width="311" height="311" fill="url(#gCard)" opacity="0.55"/>'}
  ${r}</svg>`}function pe(e){const t="rgba(254,253,251,0.9)",r="#5bd640",s={target:`<circle cx="24" cy="24" r="14" fill="none" stroke="${r}" stroke-width="2.5"/><circle cx="24" cy="24" r="7" fill="none" stroke="${t}" stroke-width="2.5"/><circle cx="24" cy="24" r="2.5" fill="${r}"/>`,tire:`<circle cx="24" cy="24" r="15" fill="none" stroke="${t}" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="none" stroke="${r}" stroke-width="3"/><circle cx="24" cy="24" r="2.5" fill="${t}"/>`,crash:`<path d="M10 32 h8 l4 -9 5 13 4 -6 5 2 h12" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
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
      <path d="M17 17 l14 14 M31 17 l-14 14" stroke="#b86f52" stroke-width="3" stroke-linecap="round"/>`,star:`<path d="M24 7 l5 11 12 1.6 -8.8 8.3 2.2 11.8 L24 34 l-10.4 5.7 2.2 -11.8 L7 19.6 19 18 Z" fill="none" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>`};return`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s[e]||s.shield}</svg>`}function we(e){const t={soc2:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><path d="M29 5 l21 7 v15 c0 12 -9 21 -21 26 c-12 -5 -21 -14 -21 -26 V12 Z" fill="none" stroke="#5bd640" stroke-width="3" stroke-linejoin="round"/><path d="M20 29 l7 7 12 -14" fill="none" stroke="#5bd640" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',iso:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><circle cx="29" cy="29" r="24" fill="none" stroke="#5bd640" stroke-width="3"/><ellipse cx="29" cy="29" rx="10" ry="24" fill="none" stroke="#5bd640" stroke-width="2"/><path d="M5 29 h48 M13 17 h32 M13 41 h32" stroke="#5bd640" stroke-width="2"/></svg>',privacy:'<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><path d="M10 29 c8 -14 18 -21 29 -21 c6 14 6 28 0 42" fill="none" stroke="#5bd640" stroke-width="3" stroke-linecap="round" transform="rotate(180 29 29)"/><circle cx="29" cy="29" r="9" fill="#5bd640"/></svg>'};return t[e]||t.soc2}function ue(){return`<svg viewBox="0 0 150 24" xmlns="http://www.w3.org/2000/svg" aria-label="Nimitr Safety">
  <path d="M4 16 q5 -9 11 -9 q3 0 5 2 q-1 3 -3 5 q-2 -2 -4 -1 q-3 2 -1 6 l4 1 q2 -5 6 -7 q6 -3 11 0 q-4 1 -8 5 l7 3 q-4 4 -10 3 q-2 4 -6 4 q-3 0 -4 -2 q5 -2 5 -6 q-5 1 -9 -2 q-2 -1 -4 -2 Z" fill="#5bd640"/>
  <text x="30" y="17" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700" fill="#fefdfb">Nimitr Safety</text>
</svg>`}function xe(){return`<svg viewBox="0 0 207 48" xmlns="http://www.w3.org/2000/svg" aria-label="Nimitr Safety">
  <path d="M10 36 q10 -18 22 -18 q6 0 10 4 q-2 6 -6 10 q-4 -4 -8 -2 q-6 4 -2 12 l8 2 q4 -10 12 -14 q12 -6 22 0 q-8 2 -16 10 l14 6 q-8 8 -20 6 q-4 8 -12 8 q-6 0 -8 -4 q10 -4 10 -12 q-10 2 -18 -4 q-4 -2 -8 -4 Z" fill="#5bd640"/>
  <text x="56" y="34" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="#fefdfb">Nimitr Safety</text>
</svg>`}function ye(e){const t={instagram:'<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="12" height="12" rx="3.5" fill="none" stroke="#fefdfb" stroke-width="1.6"/><circle cx="8" cy="8" r="3" fill="none" stroke="#fefdfb" stroke-width="1.6"/><circle cx="11.6" cy="4.4" r="1" fill="#fefdfb"/></svg>',youtube:'<svg viewBox="0 0 16 12" xmlns="http://www.w3.org/2000/svg"><path d="M15.4 2.8 c0 -1.2 -1 -2.2 -2.2 -2.2 H2.8 C1.6 .6 .6 1.6 .6 2.8 v6.4 c0 1.2 1 2.2 2.2 2.2 h10.4 c1.2 0 2.2 -1 2.2 -2.2 Z" fill="#fefdfb"/><path d="M6.4 4 v4 l4 -2 Z" fill="#0a260d"/></svg>',linkedin:'<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg"><rect x=".5" y=".5" width="13" height="13" rx="2" fill="none" stroke="#fefdfb" stroke-width="1.4"/><path d="M3.4 5.4 v5.6 M3.4 3.2 v.1 M6.2 11 V7.2 c0 -1.2 .8 -1.9 1.7 -1.9 S9.6 6 9.6 7.2 V11" fill="none" stroke="#fefdfb" stroke-width="1.4" stroke-linecap="round"/></svg>',facebook:'<svg viewBox="0 0 12 23" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 13 H8 v9.5 H4.6 V13 H1.6 V8.8 h3 V6.4 c0 -2.6 1.5 -4.8 4.9 -4.8 h1.4 v4.1 H9.5 c-.7 0 -1.5 .3 -1.5 1.4 v2.4 h3 Z" fill="#fefdfb"/></svg>',x:'<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg"><path d="M11 1 h2.4 L8.8 6.2 14 13 H9.9 L6.8 8.9 3.2 13 H.8 L5.6 7.4 .6 1 h4.2 l2.8 3.7 Z" fill="#fefdfb"/></svg>',tiktok:'<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M11.5 1 h-2.1 v9.7 a2.2 2.2 0 1 1 -2.2 -2.2 c.2 0 .5 0 .7 .1 V6.4 a4.4 4.4 0 0 0 -.7 -.05 a4.4 4.4 0 1 0 4.4 4.4 V6.3 a6 6 0 0 0 3.4 1 V5.2 a4.1 4.1 0 0 1 -3.5 -4.2 Z" fill="#fefdfb"/></svg>'};return t[e]||t.instagram}function ve(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <g transform="translate(250,120) scale(1.6)">${M()}</g>
  <g transform="translate(560,180) scale(1.1)">${M()}</g>
  <g transform="translate(810,140) scale(1.4)">${M()}</g>
  <path d="M120 640 q120 -60 240 0 t240 0 t240 0 t240 0" fill="none" stroke="rgba(91,214,64,0.4)" stroke-width="4" stroke-linecap="round"/>
  <path d="M200 680 q100 -50 200 0 t200 0 t200 0 t200 0" fill="none" stroke="rgba(91,214,64,0.25)" stroke-width="4" stroke-linecap="round"/>
</svg>`}function ke(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect y="520" width="1200" height="30" fill="#081d0c"/>
  <g transform="translate(420,140) scale(1.9)">${_()}</g>
  <ellipse cx="600" cy="560" rx="340" ry="14" fill="rgba(6,22,2,0.4)"/>
  <rect x="150" y="330" width="120" height="60" rx="10" fill="rgba(254,253,251,0.08)" stroke="rgba(254,253,251,0.18)"/>
  <rect x="930" y="330" width="120" height="60" rx="10" fill="rgba(254,253,251,0.08)" stroke="rgba(254,253,251,0.18)"/>
</svg>`}function me(){return`<svg viewBox="0 0 1200 711" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <g transform="translate(430,150) scale(1.8)">${b()}</g>
  <g transform="translate(120,220) scale(1.1)">${x()}</g>
  <g transform="translate(920,220) scale(1.1)">${x()}</g>
  <path d="M150 640 q120 -60 240 0 t240 0 t240 0 t240 0" fill="none" stroke="rgba(91,214,64,0.35)" stroke-width="4" stroke-linecap="round"/>
</svg>`}function be(){return`<svg viewBox="0 0 1000 700" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect y="580" width="1000" height="120" fill="rgba(8,29,12,0.6)"/>
  <g transform="translate(330,60) scale(1.9)">${u()}</g>
  <g transform="translate(90,240) scale(1.1)">${b()}</g>
  <g transform="translate(760,260) scale(1.0)">${x()}</g>
  <rect x="620" y="120" width="230" height="150" rx="12" fill="rgba(254,253,251,0.07)" stroke="rgba(254,253,251,0.2)"/>
  <text x="735" y="185" font-family="Inter, Arial" font-size="26" font-weight="700" fill="#5bd640" text-anchor="middle">กข 1234</text>
  <rect x="700" y="205" width="70" height="26" rx="6" fill="rgba(254,253,251,0.16)"/>
</svg>`}function $(e){const r=[T,Z,C,I,F,Z,C][(e-1+5)%5];return`<svg viewBox="0 0 713 524" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${r()}</svg>`}function $e(){return`<svg viewBox="0 0 633 384" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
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
</svg>`}function W(e){return`<svg viewBox="0 0 523 468" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <g transform="translate(${e===1?130:160},120) scale(1.2)">${e===1?_():x()}</g>
  <ellipse cx="260" cy="420" rx="150" ry="12" fill="rgba(6,22,2,0.45)"/>
</svg>`}function q(e){return`<svg viewBox="0 0 237 284" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="237" height="284" fill="url(#gSand)"/>
  <g transform="translate(-2,10)">${([u,u,b,b,x,_][(e-1)%6]||u)()}</g>
</svg>`}function Me(){return`<svg viewBox="0 0 598 578" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="598" height="578" fill="url(#gCard)"/>
  <g transform="translate(170,140) scale(1.1)">${u()}</g>
  <rect x="60" y="60" width="200" height="140" rx="10" fill="rgba(255,255,255,0.5)"/>
  <circle cx="160" cy="110" r="26" fill="#304833" opacity="0.35"/>
  <rect x="80" y="150" width="160" height="12" rx="6" fill="#304833" opacity="0.35"/>
  <rect x="80" y="172" width="110" height="12" rx="6" fill="#304833" opacity="0.25"/>
  <path d="M300 420 q30 -60 80 -80" fill="none" stroke="#5bd640" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/>
</svg>`}function O(e){return`<svg viewBox="0 0 413 232" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="413" height="232" fill="${["url(#gCard)","url(#gCard2)","url(#gCard3)"][(e-1)%3]}"/>
  ${e===1?'<path d="M60 180 q80 -110 160 -70 t120 -50" fill="none" stroke="#1a3e2b" stroke-width="10" stroke-linecap="round" opacity="0.5"/>':e===2?'<rect x="90" y="60" width="120" height="100" rx="10" fill="#f7f5ee"/><path d="M90 130 l34 -40 26 26 22 -22 38 40 v20 h-120 Z" fill="#304833" opacity="0.45"/>':'<circle cx="200" cy="110" r="50" fill="#f7f5ee" opacity="0.7"/><path d="M200 120 a50 50 0 0 1 0 -100 Z" fill="#304833" opacity="0.4"/>'}
</svg>`}function Le(){return`<svg viewBox="0 0 1344 555" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1344" height="555" fill="url(#gDeep)"/>
  ${k([0,1,2],260,110,["#17301a","#122a15","#0d2411"])}
  ${N(400,1344,"rgba(254,253,251,0.08)")}
  <rect width="1344" height="555" fill="url(#gMist)" opacity="0.4"/>
</svg>`}function K(e){return`<svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="600" height="340" fill="url(#gCard)"/>
  <g transform="translate(160,30) scale(0.95)">${e==="ptz"?b():x()}</g>
</svg>`}function Se(){return`<svg viewBox="0 0 1329 347" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  ${c}
  <rect width="1329" height="347" fill="url(#gCream)"/>
  <circle cx="180" cy="170" r="90" fill="#a8be9d" opacity="0.5"/>
  <path d="M40 300 h1240" stroke="#d9d7ce" stroke-width="2"/>
</svg>`}const qe={"hero-bg":he,"product-hero-bg":fe,lineup:ge,lineupDark:U,sceneForest:T,sceneRoad:Z,sceneCity:C,sceneStory:I,sceneAccount:F,stat1:()=>D(1),stat2:()=>D(2),stat3:()=>D(3),story1:()=>H(1),story2:()=>H(2),story3:()=>H(3),"story-feature":I,trust:F,spotlight:Z,"card-lpr":()=>E("lpr"),"card-video":()=>E("video"),"card-os":()=>S("network"),"card-trailer":()=>E("trailer"),"card-dfr":()=>E("dfr"),"card-gunshot":()=>E("audio"),"related-lpr":()=>S("lpr"),"related-trailer":()=>S("trailer"),"related-network":()=>S("network"),"related-video":()=>S("video"),"related-audio":()=>S("audio"),"audio-hero":ve,"trailer-hero":ke,"video-hero":me,"lpr-hero":be,"lpr-hero-bg":()=>`<svg viewBox="0 0 1425 802" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${c}<rect width="1425" height="802" fill="url(#gForest)"/>${k([0,1,2],300,120,["#1b3a22","#142f1a","#0d2411"])}<rect width="1425" height="802" fill="url(#gMist)" opacity="0.4"/></svg>`,"lpr-video":U,"inc-video":()=>`<svg viewBox="0 0 577 298" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${T()}</svg>`,"row-1":()=>$(1),"row-2":()=>$(2),"row-3":()=>$(3),"row-4":()=>$(4),"row-5":()=>$(5),"row-6":()=>$(6),"row-7":()=>$(7),"resource-art":$e,"cta-1":()=>W(1),"cta-2":()=>W(2),"lpr-model-1":()=>q(1),"lpr-model-2":()=>q(2),"lpr-model-3":()=>q(3),"lpr-model-4":()=>q(4),"lpr-model-5":()=>q(5),"lpr-model-6":()=>q(6),"how-art":Me,"story-a":()=>O(1),"story-b":()=>O(2),"story-c":()=>O(3),"lpr-cta-bg":Le,"model-ptz":()=>K("ptz"),"model-fixed":()=>K("fixed"),"quote-bg":Se,logo:ue,"logo-footer":xe},Ae=pe,Ee=we,Be=ye,Ce=new Set(["lineup","stat1","stat2","stat3","story1","story2","story3","story-feature","card-lpr","card-os","card-video","card-trailer","card-dfr"]),J={"card-lpr":"/images/gen/card-lpr.webp?v=2","story-a":"/images/gen/story1.webp","story-b":"/images/gen/story2.webp","story-c":"/images/gen/story3.webp","lpr-video":"/media/hero-poster.jpg"};document.querySelectorAll("[data-art]").forEach(e=>{const t=e.dataset.art;if(Ce.has(t)||J[t]){const i=document.createElement("img");i.src=J[t]||"/images/gen/"+t+".webp",i.alt="",i.className="photo",i.loading="lazy",i.decoding="async",e.appendChild(i);return}const r=qe[t];if(!r)return;const s=r();if(t==="logo"||t==="logo-footer"){e.innerHTML=s;return}const l=document.createElement("img");l.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),l.alt="",e.appendChild(l)});document.querySelectorAll("[data-icon]").forEach(e=>{e.innerHTML=Ae(e.dataset.icon)});document.querySelectorAll("[data-compliance]").forEach(e=>{const t=Ee(e.dataset.compliance),r=document.createElement("img");r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t),r.alt="",e.appendChild(r)});document.querySelectorAll("[data-social]").forEach(e=>{const t=Be(e.dataset.social),r=document.createElement("img");r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t),r.alt="",e.appendChild(r)});const Y=document.querySelector(".header"),ce=()=>{Y&&Y.classList.toggle("is-scrolled",window.scrollY>24)};ce();window.addEventListener("scroll",ce,{passive:!0});document.querySelectorAll(".nav__dd").forEach(e=>{const t=e.querySelector(".navlink"),r=e.querySelector(".dd-proxy");let s=null;const l=f=>{const m=f?"true":"false";t&&t.setAttribute("aria-expanded",m),r&&r.setAttribute("aria-expanded",m)},i=()=>{clearTimeout(s),e.classList.remove("is-open"),e.dataset.pinned="",l(!1)},o=()=>{clearTimeout(s),document.querySelectorAll(".nav__dd.is-open").forEach(f=>{var m,L;f!==e&&(f.classList.remove("is-open"),f.dataset.pinned="",(m=f.querySelector(".navlink"))==null||m.setAttribute("aria-expanded","false"),(L=f.querySelector(".dd-proxy"))==null||L.setAttribute("aria-expanded","false"))}),e.classList.add("is-open"),l(!0)},p=()=>{e.dataset.pinned!=="1"&&(s=setTimeout(()=>{e.classList.remove("is-open"),l(!1)},150))};e.addEventListener("mouseenter",o),e.addEventListener("mouseleave",p);const R=f=>{if(f.preventDefault(),e.dataset.pinned==="1"&&e.classList.contains("is-open")){i();return}e.dataset.pinned="1",o()};t&&t.addEventListener("click",R),r&&r.addEventListener("click",R),e.querySelectorAll("a").forEach(f=>f.addEventListener("click",i))});document.addEventListener("click",e=>{document.querySelectorAll(".nav__dd.is-open").forEach(t=>{var r,s;t.contains(e.target)||(t.classList.remove("is-open"),t.dataset.pinned="",(r=t.querySelector(".navlink"))==null||r.setAttribute("aria-expanded","false"),(s=t.querySelector(".dd-proxy"))==null||s.setAttribute("aria-expanded","false"))})});document.addEventListener("keydown",e=>{e.key==="Escape"&&(document.querySelectorAll(".nav__dd.is-open").forEach(t=>{var r,s;t.classList.remove("is-open"),t.dataset.pinned="",(r=t.querySelector(".navlink"))==null||r.setAttribute("aria-expanded","false"),(s=t.querySelector(".dd-proxy"))==null||s.setAttribute("aria-expanded","false")}),a!=null&&a.classList.contains("is-open")&&j(),h!=null&&h.classList.contains("is-open")&&(h.classList.remove("is-open"),v==null||v.setAttribute("aria-expanded","false")))});const y=document.querySelector(".nav-toggle"),a=document.querySelector(".mobile-menu"),_e=()=>{a==null||a.classList.add("is-open"),y==null||y.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden"},j=()=>{a==null||a.classList.remove("is-open"),y==null||y.setAttribute("aria-expanded","false"),document.body.style.overflow=""};y==null||y.addEventListener("click",_e);var X;(X=a==null?void 0:a.querySelector(".mobile-menu__close"))==null||X.addEventListener("click",j);a==null||a.querySelectorAll("a").forEach(e=>e.addEventListener("click",j));window.matchMedia("(min-width: 992px)").addEventListener("change",e=>{e.matches&&(a!=null&&a.classList.contains("is-open"))&&j()});a==null||a.querySelectorAll(".mobile-menu__item").forEach(e=>{e.addEventListener("click",()=>{const t=e.nextElementSibling;if(t&&t.classList.contains("mobile-menu__sub")){const r=!t.classList.contains("is-open");t.classList.toggle("is-open",r),e.classList.toggle("is-open",r),e.setAttribute("aria-expanded",r?"true":"false")}})});document.querySelectorAll(".faq-q").forEach(e=>e.setAttribute("aria-expanded","false"));document.querySelectorAll(".faq-item").forEach(e=>{const t=e.querySelector(".faq-q");t==null||t.addEventListener("click",()=>{const r=e.classList.contains("is-open");e.classList.toggle("is-open",!r),t.setAttribute("aria-expanded",r?"false":"true")})});const ae="nimitr-consent",g=document.querySelector(".cookie-banner"),h=document.querySelector(".pref-modal"),v=g==null?void 0:g.querySelector('[data-consent="manage"]');function B(e){try{localStorage.setItem(ae,e)}catch{}g==null||g.classList.remove("is-visible"),h==null||h.classList.remove("is-open"),v==null||v.setAttribute("aria-expanded","false")}var ee,te,re;g&&((()=>{try{return localStorage.getItem(ae)}catch{return null}})()||g.classList.add("is-visible"),(ee=g.querySelector(".cookie-banner__close"))==null||ee.addEventListener("click",()=>B("accepted")),(te=g.querySelector('[data-consent="accept"]'))==null||te.addEventListener("click",()=>B("accepted")),(re=g.querySelector('[data-consent="reject"]'))==null||re.addEventListener("click",()=>B("rejected")));function Re(){h&&(g==null||g.classList.remove("is-visible"),h.classList.add("is-open"),document.querySelectorAll('[data-consent-open="manage"], [data-consent="manage"]').forEach(e=>e.setAttribute("aria-expanded","true")))}document.addEventListener("click",e=>{const t=e.target;t instanceof Element&&t.closest('[data-consent-open="manage"], [data-consent="manage"]')&&(e.preventDefault(),Re())});var ie,oe,le;if(h){const e=()=>{h.classList.remove("is-open"),v==null||v.setAttribute("aria-expanded","false")};(ie=h.querySelector(".pref-modal__close"))==null||ie.addEventListener("click",e),h.addEventListener("click",t=>{t.target===h&&e()}),(oe=h.querySelector('[data-consent="confirm"]'))==null||oe.addEventListener("click",()=>B("custom")),(le=h.querySelector('[data-consent="allow-all"]'))==null||le.addEventListener("click",()=>B("accepted"))}document.querySelectorAll(".mute-toggle").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.muted==="1";e.dataset.muted=t?"0":"1",e.setAttribute("aria-expanded",t?"false":"true");const r=e.querySelector(".mute-label"),s=document.documentElement.lang==="en";r&&(r.textContent=t?s?"Unmute":"เปิดเสียง":s?"Mute":"ปิดเสียง")})});const Ze=()=>{Y&&Y.classList.toggle("is-menu",!!document.querySelector(".nav__dd.is-open"))};new MutationObserver(Ze).observe(document.querySelector(".nav__menu")||document.body,{subtree:!0,attributes:!0,attributeFilter:["class"]});const Ye=document.querySelectorAll("main h2, main .lead, .hero-card, .yr-item, .stat-card, .news-card, .stories-grid .feature, .spotlight-card, .accountability__content, .product-card-item, .compliance-item, .info-card, .public-safety .visual, .page-sec > .container > p, .tp-features .f, .tp-row-text, .tp-row-img, .inc-item, .subhero__copy, .focus-panel, .focus-panel__foot, .hub-card, .cap-card, .principle-card, .myth-card, .split-panel__card, .quote-strip, .callout-note, .page-cta__inner");if("IntersectionObserver"in window){const e=new IntersectionObserver(i=>{i.forEach(o=>{o.isIntersecting&&(o.target.classList.add("is-in"),e.unobserve(o.target))})},{rootMargin:"0px 0px -8% 0px",threshold:.08}),t=new Set;Ye.forEach((i,o)=>{i.closest(".hero-home")||(i.classList.add("reveal"),i.style.transitionDelay=o%4*70+"ms",t.add(i),e.observe(i))});let r=0;const s=()=>{r=0;const i=window.innerHeight;t.forEach(o=>{if(o.classList.contains("is-in")){t.delete(o);return}o.getBoundingClientRect().top<i&&(o.classList.add("is-in"),t.delete(o),e.unobserve(o))}),t.size||window.removeEventListener("scroll",l)},l=()=>{r||(r=requestAnimationFrame(s))};window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("load",s),window.addEventListener("beforeprint",()=>t.forEach(i=>i.classList.add("is-in")))}const je=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=document.querySelectorAll(".page-hero, .subhero, .accountability, .product-hero, .tp-dark, .os-hero, .platform, .footer, .tp-cta");P.forEach(e=>{e.classList.add("fx-host");const t=document.createElement("div");t.className="fx-aurora",t.setAttribute("aria-hidden","true"),t.innerHTML="<i><b></b></i><i><b></b></i><i><b></b></i>",e.prepend(t)});if("IntersectionObserver"in window){const e=new IntersectionObserver(t=>t.forEach(r=>r.target.classList.toggle("fx-off",!r.isIntersecting)));P.forEach(t=>e.observe(t))}!je&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&P.forEach(e=>{let t=0;e.addEventListener("pointermove",r=>{t||(t=requestAnimationFrame(()=>{t=0;const s=e.getBoundingClientRect();e.style.setProperty("--px",((r.clientX-s.left)/s.width*2-1).toFixed(3)),e.style.setProperty("--py",((r.clientY-s.top)/s.height*2-1).toFixed(3)),e.classList.add("fx-lit")}))},{passive:!0}),e.addEventListener("pointerleave",()=>{e.classList.remove("fx-lit"),e.style.setProperty("--px","0"),e.style.setProperty("--py","0")})});const d=document.getElementById("demoForm");if(d){const e=d.querySelector(".demo-form__status"),t=d.querySelector("button[type=submit]"),r=d.querySelector(".demo-form__alt"),s="ส่งแล้ว ทีมงานจะติดต่อกลับโดยเร็ว",l=(i,o)=>{e&&(e.textContent=i,e.className="demo-form__status "+(o||""))};/[?&]sent=1/.test(location.search)&&l(s,"ok"),d.addEventListener("input",i=>i.target.classList.remove("is-bad")),d.addEventListener("submit",i=>{var G,V,z;let o=null;d.querySelectorAll("input:not([type=checkbox]):not([type=hidden]), textarea").forEach(n=>{n.name!=="_honey"&&(n.value=n.value.trim())}),d.querySelectorAll("[required]").forEach(n=>{const Q=n.type==="checkbox"?n.checked:!!n.value&&n.checkValidity();n.classList.toggle("is-bad",!Q),!Q&&!o&&(o=n)});const p=d.querySelector('input[type="email"]');if(p&&p.value&&!p.checkValidity()&&(p.classList.add("is-bad"),o||(o=p)),o){i.preventDefault();const n=o.type==="checkbox"?"กรุณาติ๊กยินยอมก่อนส่ง":o.type==="email"?"กรุณากรอกอีเมลให้ถูกต้อง":o.type==="tel"?"กรุณากรอกเบอร์โทรให้ถูกต้อง (9–15 หลัก)":"กรุณากรอกชื่อและเบอร์โทรให้ถูกต้อง";l(n,"err"),o.focus();return}if((G=d._honey)!=null&&G.value){i.preventDefault();return}const R=((V=d.querySelector('[name="องค์กร"]'))==null?void 0:V.value)||((z=d.querySelector('[name="ชื่อ"]'))==null?void 0:z.value)||"",f=d.querySelector('[name="_subject"]');f&&(f.value="ขอรับการสาธิต Nimitr Safety: "+R),i.preventDefault(),t&&(t.disabled=!0),r&&(r.hidden=!0),l("กำลังส่ง…");const m=Object.fromEntries(new FormData(d));delete m._next;const L=new AbortController,ne=setTimeout(()=>l("ยังส่งอยู่ กรุณารอสักครู่ อย่าเพิ่งปิดหน้านี้"),8e3),de=setTimeout(()=>L.abort(),6e4);fetch(d.action.replace("formsubmit.co/","formsubmit.co/ajax/"),{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(m),signal:L.signal}).then(n=>n.ok?n.json():Promise.reject(new Error(String(n.status)))).then(n=>{if(String(n.success)!=="true")throw new Error(n.message||"rejected");d.reset(),l(s,"ok")}).catch(()=>{L.signal.aborted?l("ข้อมูลอาจถึงเราแล้ว แต่ระบบยังไม่ยืนยัน ไม่ต้องส่งซ้ำ ทัก LINE หรือโทรถามได้เลย"):l("ส่งไม่สำเร็จ ข้อมูลที่กรอกยังอยู่ ลองส่งอีกครั้ง หรือติดต่อเราทางนี้","err"),r&&(r.hidden=!1)}).finally(()=>{clearTimeout(ne),clearTimeout(de),t&&(t.disabled=!1)})}),window.addEventListener("pageshow",()=>{t&&(t.disabled=!1)})}
