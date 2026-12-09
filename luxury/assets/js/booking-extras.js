(()=>{
  const $=id=>document.getElementById(id);
  const extras=window.aurelExtras||[];
  const fleet=window.aurelFleet||[];
  const params=new URLSearchParams(window.location.search);
  const list=$('extrasList'),empty=$('extrasEmpty'),selections=new Map();
  const pickup=params.get('pickup')||combine(params.get('pickupDate'),params.get('pickupTime'));
  const returning=params.get('return')||combine(params.get('returnDate'),params.get('returnTime'));
  const pickupLocation=params.get('pickupLocation')||params.get('location')||'';
  const returnLocation=params.get('returnLocation')||params.get('dropoffLocation')||pickupLocation;
  const vehicle=fleet.find(item=>item.id===params.get('vehicle'));
  const days=durationDays(pickup,returning);
  const money=value=>'$'+Number(value||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const escapeText=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function combine(date,time){return date?(time?`${date}T${time}`:date):''}
  function durationDays(start,end){if(!start||!end)return 0;const difference=new Date(end)-new Date(start);return difference>0?Math.max(1,Math.ceil(difference/86400000)):0}
  function displayDate(value){if(!value)return'—';const date=new Date(value);return Number.isNaN(date.valueOf())?'—':new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short'}).format(date)}
  function readPreviousExtras(){
    try{
      const previous=JSON.parse(params.get('extras')||'[]');
      if(!Array.isArray(previous))return;
      previous.forEach(item=>{const extra=extras.find(option=>String(option.id)===String(item.id));const quantity=Number(item.qty);if(extra&&Number.isSafeInteger(quantity)&&quantity>0)selections.set(String(extra.id),quantity)});
    }catch(error){selections.clear()}
  }
  function unitLabel(extra){
    if(extra.priceType==='percent')return`${Number(extra.price)}% of vehicle rental / ${extra.pricePer==='day'?'day':'booking'}`;
    return`${money(extra.price)} / ${extra.pricePer==='day'?'day':'booking'}`;
  }
  function extraTotal(extra,quantity,vehicleTotal){
    const base=extra.priceType==='percent'?vehicleTotal*(Number(extra.price)/100):Number(extra.price);
    return base*(extra.pricePer==='day'?days:1)*quantity;
  }
  function syncQueryAndLinks(){
    const serialized=[...selections.entries()].map(([id,qty])=>({id:Number(id),qty}));
    if(serialized.length)params.set('extras',JSON.stringify(serialized));else params.delete('extras');
    const query=params.toString();
    window.history.replaceState(null,'',`${window.location.pathname}${query?'?'+query:''}`);
    $('backToVehicles').href=`booking-vehicles.html${query?'?'+query:''}`;
  }
  function cardMarkup(extra){
    const id=String(extra.id),quantity=selections.get(id)||0,selected=quantity>0;
    return `<article class="extra-card${selected?' is-selected':''}" data-extra-card="${escapeText(id)}"><div class="extra-card-head"><span class="extra-icon"><i class="fa-solid ${escapeText(extra.icon)}" aria-hidden="true"></i></span><div class="extra-title-block"><h3>${escapeText(extra.name)}</h3><p>${escapeText(extra.description)}</p></div></div><div class="extra-price"><strong>${unitLabel(extra)}</strong></div><div class="extra-action-row"><button class="extra-toggle" type="button" data-extra-toggle="${escapeText(id)}" aria-pressed="${selected}">${selected?'Remove extra':'Add extra'} <i class="fa-solid ${selected?'fa-check':'fa-plus'}" aria-hidden="true"></i></button><div class="quantity-control"${selected?'':' hidden'}><button type="button" data-quantity-step="-1" data-extra-id="${escapeText(id)}" aria-label="Decrease ${escapeText(extra.name)} quantity"${quantity<=1?' disabled':''}><i class="fa-solid fa-minus" aria-hidden="true"></i></button><label class="visually-hidden" for="quantity-${escapeText(id)}">${escapeText(extra.name)} quantity</label><input id="quantity-${escapeText(id)}" type="number" min="1" step="1" value="${selected?quantity:1}" data-extra-quantity="${escapeText(id)}" aria-label="${escapeText(extra.name)} quantity"><button type="button" data-quantity-step="1" data-extra-id="${escapeText(id)}" aria-label="Increase ${escapeText(extra.name)} quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div></div><p class="extra-selected-note">${selected?'Added to your booking summary.':''}</p></article>`;
  }
  function renderExtras(){
    $('extrasCount').textContent=`${extras.length} optional ${extras.length===1?'extra':'extras'}`;
    list.hidden=extras.length===0;empty.hidden=extras.length!==0;
    list.innerHTML=extras.map(cardMarkup).join('');
    list.querySelectorAll('[data-extra-toggle]').forEach(button=>button.addEventListener('click',()=>{
      const id=button.dataset.extraToggle;
      if(selections.has(id))selections.delete(id);else selections.set(id,1);
      syncQueryAndLinks();renderExtras();updateSummary();
    }));
    list.querySelectorAll('[data-quantity-step]').forEach(button=>button.addEventListener('click',()=>{
      const id=button.dataset.extraId,current=selections.get(id)||1,step=Number(button.dataset.quantityStep);
      if(step>0&&current<Number.MAX_SAFE_INTEGER)selections.set(id,current+step);
      else if(step<0&&current>1)selections.set(id,current-1);
      syncQueryAndLinks();renderExtras();updateSummary();
    }));
    list.querySelectorAll('[data-extra-quantity]').forEach(input=>input.addEventListener('change',()=>{
      const id=input.dataset.extraQuantity,value=Number(input.value);
      if(!Number.isSafeInteger(value)||value<1){input.value=String(selections.get(id)||1);return}
      if(selections.has(id)){selections.set(id,value);syncQueryAndLinks();renderExtras();updateSummary()}
    }));
  }
  function updateSummary(){
    const image=$('summaryVehicleImage');
    if(vehicle){
      image.src=`https://images.unsplash.com/photo-${encodeURIComponent(vehicle.image)}?auto=format&fit=crop&w=600&q=82`;
      image.alt=vehicle.name;image.hidden=false;
      $('summaryVehicleCategory').textContent=vehicle.category.toUpperCase();
      $('summaryVehicleName').textContent=vehicle.name;
      $('summaryVehicleSpecs').textContent=`${vehicle.seats} passengers · ${vehicle.transmission}`;
    }else{image.hidden=true;$('summaryVehicleCategory').textContent='VEHICLE TYPE';$('summaryVehicleName').textContent='Vehicle not selected';$('summaryVehicleSpecs').textContent='Return to Step 2 to choose a vehicle.'}
    $('summaryPickupLocation').textContent=pickupLocation||'—';$('summaryPickupDate').textContent=displayDate(pickup);
    $('summaryReturnLocation').textContent=returnLocation||'—';$('summaryReturnDate').textContent=displayDate(returning);
    $('summaryDuration').textContent=days?`${days} ${days===1?'day':'days'}`:'—';
    const vehicleTotal=vehicle&&days?vehicle.price*days:0;
    $('vehicleRateDetail').textContent=vehicle&&days?`${days} ${days===1?'day':'days'} × ${money(vehicle.price)}/day`:'Selected dates';
    $('vehicleRentalSubtotal').textContent=vehicle&&days?money(vehicleTotal):'—';
    const selected=[...selections.entries()].map(([id,qty])=>({extra:extras.find(item=>String(item.id)===id),qty})).filter(item=>item.extra);
    const extraSum=selected.reduce((sum,item)=>sum+extraTotal(item.extra,item.qty,vehicleTotal),0);
    $('extrasSubtotal').textContent=money(extraSum);
    $('summaryExtrasList').innerHTML=selected.length?selected.map(({extra,qty})=>`<li><span>${escapeText(extra.name)} × ${qty}</span><strong>${money(extraTotal(extra,qty,vehicleTotal))}</strong></li>`).join(''):'<li>No extras selected</li>';
    $('currentSubtotal').textContent=vehicle&&days?money(vehicleTotal+extraSum):'—';
  }
  $('continueProtection').addEventListener('click',()=>{syncQueryAndLinks();window.location.href='booking-protection.html'+(params.toString()?'?'+params.toString():'')});
  $('currentYear').textContent=new Date().getFullYear();
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()}));
  readPreviousExtras();syncQueryAndLinks();renderExtras();updateSummary();
})();
