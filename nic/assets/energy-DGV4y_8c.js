import{a as e,o,t,u}from"./cube-uJAp85DV.js";var i=[[`Separate`,0,!1,`One installation at the quoted price.`],[`Shared setup`,1,!0,`Four households share setup. Each invoice falls by $360.`],[`With rebate`,2,!0,`The utility pays $900 after installation.`],[`Three remain`,2,!1,`One household leaves. The others keep the rebate and lose the group discount.`]],a=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0});function n(n){let s=document.createElement(`div`);s.className=`comparison`,s.innerHTML=`
    <fieldset><legend>Installation scenario</legend>
    ${i.map(([e],o)=>`<label><input type="radio" name="plan" value="${o}"/><span>${e}</span></label>`).join(``)}
    </fieldset>
    <div class="stage">
      <canvas tabindex="0" role="button" aria-label="Inspect the front of the heat pump cube" aria-describedby="energy-help"></canvas>
      <button hidden id="realign" type="button">Reset</button>
    </div>
    <div class="reading">
      <div role="status" aria-atomic="true">
        <dl>
          <div><dt>Net cost per home</dt><dd></dd></div>
          <div><dt>Simple payback</dt><dd></dd></div>
        </dl>
        <p></p>
      </div>
      <div class="orbit">
        <button type="button" aria-label="Rotate cube left">←</button>
        <button type="button" aria-label="Rotate cube right">→</button>
        <span id="energy-help">Drag to turn or select a tile</span>
      </div>
    </div>
    <div class="evidence" hidden>
      <div role="status" aria-atomic="true"><strong></strong><div></div></div>
      <button type="button" aria-label="Close tile details">
        <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 4l10 10M4 14L14 4"/></svg>
      </button>
    </div>`;let c=s.querySelector(`canvas`),l=s.querySelector(`p`),r=matchMedia(`(prefers-reduced-motion: reduce)`),[d,f]=s.querySelectorAll(`dd`),p=s.querySelectorAll(`input`),m=document.querySelectorAll(`table[aria-label="Heat pump costs and simple payback per household"] tbody tr`),h,g,_,v=s.querySelector(`.evidence`);function y(){v.hidden=!0,c.focus({preventScroll:!0})}v.querySelector(`button`).onclick=y,s.addEventListener(`keydown`,e=>{e.key===`Escape`&&!v.hidden&&y()});let b=t(c,function(e,o){let t=_[e],u=t.tiles[o],i=v.querySelector(`strong`),a=v.querySelector(`strong + div`);if(v.hidden=!1,u.type===`link`||u.type===`insight`){let e=_[u.to]||t;i.textContent=e.title,a.textContent=e.finding}else{let e=g.sources[u.id];i.textContent=e.name,a.replaceChildren(...e.rows.map(([e,o])=>{let t=document.createElement(`div`),u=document.createElement(`span`);return u.textContent=e,t.append(u,o),t}))}},()=>{},()=>{});if(!b)return;n.append(s),n.classList.add(`energy-live`);let x=!1,S;function C(e){S=null,x&&!document.hidden&&b.draw(e,r.matches,!1)&&w()}function w(){x&&!S&&(S=requestAnimationFrame(C))}new IntersectionObserver(([e])=>{(x=e.isIntersecting)&&w()}).observe(n),new ResizeObserver(w).observe(c),document.addEventListener(`visibilitychange`,w),document.fonts.ready.then(w),window.addEventListener(`blur`,w),r.addEventListener(`change`,w);for(let e of[`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`pointerleave`,`keydown`,`click`])s.addEventListener(e,w,!0);function T(t){let[,n,s,c]=i[t];g=u(0,n,0,s),_=o({story:`energy`,role:0,phase:n,grouped:s},g);let y=[0,1,2,0];b.compose({story:`energy`,reason:h==null?`init`:`topic`,role:y[t],inputs:g.inputs,deck:e(_,0,g.inputs),records:g.sources,viewFrom:h==null||r.matches?null:y[h]});let{net:x,kWh:S,cents:C}=g.rateModel;d.textContent=a.format(x),f.textContent=Number((x/(S*C/100)).toFixed(1))+` years`,v.hidden=!0,l.textContent=c,h=t,p[t].checked=!0,m.forEach((e,o)=>e.toggleAttribute(`data-current`,o===t)),w()}s.querySelectorAll(`.orbit button`).forEach((e,o)=>e.onclick=()=>b.orbit(o?`right`:`left`,!0)),p.forEach((e,o)=>e.onchange=()=>T(o)),T(1)}export{n as mount};