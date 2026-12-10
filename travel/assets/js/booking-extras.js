/* Standalone Travel Booking Step 3 sample extras. */
(() => {
  const $=id=>document.getElementById(id);
  const summary=window.TravelBookingSummary;
  const extras=[
    {id:1,name:'Child seat',description:'An included sample item. Confirm seat type and availability with the rental provider.',isType:'included',price:0,priceType:'amount',pricePer:'booking',icon:'fa-baby-carriage'},
    {id:2,name:'GPS Navigation',description:'A handy navigation option for finding your way between stops.',isType:'optional',price:50,priceType:'amount',pricePer:'booking',icon:'fa-map-location-dot'},
    {id:3,name:'Extra Driver',description:'Share the driving on a longer journey. Applicable driver terms vary by provider.',isType:'optional',price:20,priceType:'amount',pricePer:'booking',icon:'fa-user-plus'},
    {id:4,name:'Refuel Service',description:'A refueling service option for your return journey.',isType:'optional',price:25,priceType:'amount',pricePer:'booking',icon:'fa-gas-pump'}
  ];
  const params=new URLSearchParams(window.location.search);
  const trip=summary.readTrip(params);
  const vehicle=summary.fleet.find(item=>item.id===params.get('vehicle'))||null;
  const days=summary.durationDays(trip);
  const selections=new Map();
  const list=$('extrasList');
  const empty=$('extrasEmpty');
  const storageKey='roamTravelBookingStep3Extras';
  const contextKey=[params.get('vehicle')||'',trip.pickupLocation,trip.returnLocation,trip.pickupDate,trip.pickupTime,trip.returnDate,trip.returnTime].join('|');
  const money=summary.money;
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const fixed=extra=>extra.isType==='included'||extra.isType==='mandatory';
  function readSelection(value){
    if(!Array.isArray(value))return;
    value.forEach(item=>{
      const extra=extras.find(option=>String(option.id)===String(item?.id));
      const qty=Number(item?.qty);
      if(extra&&extra.isType==='optional'&&Number.isSafeInteger(qty)&&qty>0)selections.set(String(extra.id),qty);
    });
  }
  function restoreSelections(){
    const fixedItems=extras.filter(fixed);
    fixedItems.forEach(extra=>selections.set(String(extra.id),1));
    if(params.has('extras')){
      try{readSelection(JSON.parse(params.get('extras')));}catch(_){/* Keep the URL state empty if its extras value is malformed. */}
      return;
    }
    try{
      const saved=JSON.parse(sessionStorage.getItem(storageKey)||'null');
      if(saved&&saved.contextKey===contextKey)readSelection(saved.extras);
    }catch(_){/* URL state remains usable when session storage is unavailable. */}
  }
  function currentSerialized(){return [...selections.entries()].map(([id,qty])=>({id:Number(id),qty}));}
  function syncState(){
    const state=currentSerialized();
    if(state.length)params.set('extras',JSON.stringify(state));else params.delete('extras');
    try{sessionStorage.setItem(storageKey,JSON.stringify({contextKey,extras:state}));}catch(_){/* Query parameters still preserve the current selection. */}
    const query=params.toString();
    window.history.replaceState(null,'',`${window.location.pathname}${query?`?${query}`:''}`);
    const suffix=query?`?${query}`:'';
    $('backToVehicles').href=`booking-vehicles.html${suffix}`;
  }
  function unitText(extra){
    const unit=extra.pricePer==='day'?'per rental day':'one-time per booking';
    return extra.priceType==='percent'?`of vehicle rate · ${unit}`:unit;
  }
  function extraAmount(extra,qty){
    if(extra.isType==='included')return 0;
    const base=extra.priceType==='percent'?(vehicle?vehicle.price*Number(extra.price)/100:0):Number(extra.price);
    const multiplier=extra.pricePer==='day'?days:1;
    return base*multiplier*qty;
  }
  function cardMarkup(extra){
    const id=String(extra.id),qty=selections.get(id)||0,selected=qty>0,isFixed=fixed(extra);
    const stateBadge=extra.isType==='included'?'<span class="extra-state-badge">Included</span>':extra.isType==='mandatory'?'<span class="extra-state-badge">Required</span>':selected?'<span class="extra-state-badge is-selected"><i class="fa-solid fa-check" aria-hidden="true"></i> Selected</span>':'';
    const control=isFixed
      ?`<button class="extra-toggle" type="button" disabled aria-pressed="true">${extra.isType==='included'?'Included':'Required'} <i class="fa-solid fa-check" aria-hidden="true"></i></button>`
      :`<button class="extra-toggle${selected?' is-remove':''}" type="button" data-toggle-extra="${escapeHtml(id)}" aria-pressed="${selected}">${selected?'Remove':'Add extra'} <i class="fa-solid ${selected?'fa-xmark':'fa-plus'}" aria-hidden="true"></i></button>
       <div class="quantity-control"${selected?'':' hidden'}><button type="button" data-qty-step="-1" data-extra-id="${escapeHtml(id)}" aria-label="Decrease ${escapeHtml(extra.name)} quantity"${qty<=1?' disabled':''}><i class="fa-solid fa-minus" aria-hidden="true"></i></button><label class="visually-hidden" for="extraQty-${escapeHtml(id)}">${escapeHtml(extra.name)} quantity</label><input id="extraQty-${escapeHtml(id)}" type="number" min="1" step="1" value="${selected?qty:1}" data-extra-qty="${escapeHtml(id)}"><button type="button" data-qty-step="1" data-extra-id="${escapeHtml(id)}" aria-label="Increase ${escapeHtml(extra.name)} quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div>`;
    return `<article class="extra-card${selected?' is-selected':''}" data-extra-card="${escapeHtml(id)}"><div class="extra-card-main"><span class="extra-icon"><i class="fa-solid ${escapeHtml(extra.icon)}" aria-hidden="true"></i></span><div class="extra-copy"><div class="extra-name-row"><h3>${escapeHtml(extra.name)}</h3>${stateBadge}</div><p>${escapeHtml(extra.description)}</p><div class="extra-price"><strong>${extra.isType==='included'?'Included':extra.priceType==='percent'?`${Number(extra.price)}%`:money(extra.price)}</strong><span>${extra.isType==='included'?'with this sample booking':unitText(extra)}</span></div></div></div><div class="extra-controls">${control}</div>${selected&&extra.isType==='included'?'<p class="extra-note">Included in this sample selection at no additional charge.</p>':''}</article>`;
  }
  function selectedItems(){return [...selections.entries()].map(([id,qty])=>({extra:extras.find(item=>String(item.id)===id),qty})).filter(item=>item.extra);}
  function renderExtras(){
    const optionalCount=extras.filter(extra=>!fixed(extra)).length;
    $('extrasCount').textContent=`${optionalCount} optional ${optionalCount===1?'extra':'extras'}`;
    list.hidden=extras.length===0;empty.hidden=extras.length!==0;
    list.innerHTML=extras.map(cardMarkup).join('');
  }
  function renderSummary(){
    const selected=selectedItems().map(({extra,qty})=>({name:extra.name,qty,total:extraAmount(extra,qty)}));
    const extrasTotal=selected.reduce((sum,item)=>sum+item.total,0);
    summary.renderSummary({params,trip,vehicle,days,extras:selected,extraTotal:extrasTotal});
    let notice=$('bookingContextNotice');
    if(!notice){notice=document.createElement('p');notice.id='bookingContextNotice';notice.className='summary-missing-note';$('summaryDuration').closest('dl').insertAdjacentElement('afterend',notice);}
    const hasTrip=Boolean(trip.pickupLocation.trim()&&trip.returnLocation.trim()&&trip.pickupDate&&trip.pickupTime&&trip.returnDate&&trip.returnTime&&days>0);
    const canContinue=Boolean(vehicle&&hasTrip);
    $('continueProtection').disabled=!canContinue;
    $('continueRequirement').hidden=canContinue;
    if(!vehicle){notice.textContent='Vehicle information is missing. Return to Step 2 to select a ride.';notice.hidden=false;}
    else if(!hasTrip){notice.textContent='Complete pickup and return locations, dates, and times in Step 1 to see a rental estimate.';notice.hidden=false;}
    else{notice.hidden=true;notice.textContent='';}
  }
  function update(){renderExtras();syncState();renderSummary();}
  list.addEventListener('click',event=>{
    const toggle=event.target.closest('[data-toggle-extra]');
    if(toggle){const id=toggle.dataset.toggleExtra;if(selections.has(id))selections.delete(id);else selections.set(id,1);update();return;}
    const step=event.target.closest('[data-qty-step]');
    if(step){const id=step.dataset.extraId,current=selections.get(id)||1,delta=Number(step.dataset.qtyStep);if(delta>0&&current<Number.MAX_SAFE_INTEGER)selections.set(id,current+1);else if(delta<0&&current>1)selections.set(id,current-1);update();}
  });
  list.addEventListener('change',event=>{
    const input=event.target.closest('[data-extra-qty]');
    if(!input)return;
    const id=input.dataset.extraQty,value=Number(input.value);
    if(!Number.isSafeInteger(value)||value<1){input.value=String(selections.get(id)||1);return;}
    if(selections.has(id)){selections.set(id,value);update();}
  });
  $('continueProtection').addEventListener('click',()=>{
    if($('continueProtection').disabled)return;
    const query=params.toString();
    window.location.href=`booking-protection.html${query?`?${query}`:''}`;
  });
  $('currentYear').textContent=String(new Date().getFullYear());
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide();}));
  restoreSelections();
  update();
})();
