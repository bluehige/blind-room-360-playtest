import{e as u}from"./index-CgLru74f.js";const C=[{ep:3,title:"영정사진을 찍지 않는 사진관"},{ep:4,title:"존재하지 않는 지하 4층"},{ep:5,title:"뒤돌아보지 않는 다락방"},{ep:6,title:"룸 제로 · 360도의 사각"}],O={br01:"수칙 네 줄과 360° 카메라로 밀실 트릭을 파헤치는 첫 밤",br02:"불이 꺼지면 빈자리를 세기 시작하는 지하 거울의 방",br03:"붉은 암실 수조 아래 숨겨진 증거를 건지는 심야 추적",br04:"지상 3층과 지하 4층이 뒤집힌 폐쇄 병원 엘리베이터",br05:"등 뒤를 돌아볼 수 없는 폭풍우 속 다락방의 진실 대질",br06:"지하 28m 정육각 격리실 룸 제로에서 맞는 최종 봉인"},_={br01:"BR01_ECHO_1",br02:"BR02_ECHO_2",br03:"BR03_ECHO_3",br04:"BR04_ECHO_4",br05:"BR05_ECHO_5"};function c(){try{const s=JSON.parse(localStorage.getItem("blind-room.meta.v1")||"{}");return s&&typeof s=="object"?s:{}}catch{return{}}}function A(){return c().seasonPassUnlocked===!0}function v(s=c()){return Array.isArray(s.collectedSisterEchoes)?new Set(s.collectedSisterEchoes.filter(o=>typeof o=="string"&&/^BR0[1-5]_ECHO_[1-5]$/.test(o))):new Set}function y(s=c()){return v(s).size}function R(s,o){const l=s.toUpperCase(),d=_[s],b=d?v(o).has(d):null,r=o.unlockedEndingsByEpisode?.[l],t=e=>Array.isArray(e)&&e.some(a=>a==="CLEAR_TRUE_ECHO"||a==="CLEAR_NORMAL");let p=!1,i=!1;try{const e=localStorage.getItem(`blind-room.save.${l}.v1`);if(e){const a=JSON.parse(e);a&&typeof a=="object"&&(a.endingId==="CLEAR_TRUE_ECHO"||a.endingId==="CLEAR_NORMAL"?p=!0:a.endingId||(i=!0))}}catch{}return{status:p||t(r)||s==="br01"&&t(o.unlockedEndings)?"clear":i?"resume":"new",echoFound:b}}function w(s){const l=u.at(-1).cover,d=u.some(e=>e.paid),b=Math.max(...u.map(e=>Number(e.number))),r=C.filter(e=>e.ep>b);let t=A();const p=()=>{const e=c(),a=s.querySelector(".hub-episodes");a&&(a.innerHTML=u.map(n=>{const{status:g,echoFound:m}=R(n.id,e),E=!!(n.paid&&!t),$=g==="clear"?'<span class="hub-badge is-clear">클리어 ✓</span>':g==="resume"?'<span class="hub-badge is-resume">이어하기</span>':`<span class="hub-badge">${n.paid?"시즌패스":"무료"}</span>`,S=m===!0?'<span class="hub-badge is-echo">잔상 회수 ✓</span>':m===!1?'<span class="hub-badge">잔상 미회수</span>':'<span class="hub-badge is-finale">최종화</span>',f=`
        <img src="./${n.cover}" alt="" width="84" height="88">
        <div class="hub-ep-info">
          <div class="hub-ep-meta"><small>EP${n.number}</small>${$}${S}</div>
          <h2>${n.title}</h2>
          <p class="hub-synopsis">${O[n.id]}</p>
          <span>예상 플레이 ${n.playTime}</span>
        </div>
        <span aria-hidden="true" class="hub-arrow">${E?"🔒":"↗"}</span>`;return E?`<article class="hub-episode is-locked" aria-disabled="true">${f}</article>`:`<a href="?ep=${n.id}" class="hub-episode">${f}</a>`}).join(""))};s.innerHTML=`<main class="season-hub">
    <section class="hub-hero" aria-labelledby="season-title">
      <img class="hub-cover" src="./${l}" alt="" fetchpriority="high">
      <div class="hub-mast"><span>BLIND ROOM 360</span><span>진엔딩 파편 <b data-echo-count>${y()}</b> / 5</span></div>
      <div class="hub-title"><span>SEASON 01</span><h1 id="season-title">사각의 방</h1><p>360° 오컬트 추리 비주얼 노블</p></div>
    </section>
    ${d?`<div class="hub-pass-bar" role="region" aria-label="시즌 1 패스 체험">
      <span class="hub-pass-copy"><b>SEASON PASS</b><small>EP03~EP06 유료 회차 한 번에 해금</small></span>
      <button type="button" data-pass-toggle aria-pressed="${t}">${t?"체험 해제":"시즌패스 전 회차 체험 해금"}</button>
    </div>`:""}
    <nav class="hub-episodes" aria-label="에피소드 목록"></nav>
    ${r.length?`<details class="hub-pass"><summary>EP0${r[0].ep}–06 · 시즌패스 <span>출시 예정</span></summary>
      <ol start="${r[0].ep}">${r.map(e=>`<li><small>EP0${e.ep}</small> ${e.title}</li>`).join("")}</ol>
    </details>`:""}
  </main>`;function i(){const e=s.querySelector("[data-pass-toggle]");e&&(e.textContent=t?"체험 해제":"시즌패스 전 회차 체험 해금",e.setAttribute("aria-pressed",String(t))),p()}i(),s.addEventListener("click",e=>{if(e.target?.closest("[data-pass-toggle]")){t=!t;try{const n=JSON.parse(localStorage.getItem("blind-room.meta.v1")||"{}");localStorage.setItem("blind-room.meta.v1",JSON.stringify({...n,seasonPassUnlocked:t}))}catch{}i()}});const h=()=>{const e=c();t=e.seasonPassUnlocked===!0,i();const a=s.querySelector("[data-echo-count]");a&&(a.textContent=String(y(e)))};window.addEventListener("pageshow",h),window.addEventListener("storage",h)}export{w as mountHub};
