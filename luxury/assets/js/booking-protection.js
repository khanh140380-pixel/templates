(()=>{
  const $=id=>document.getElementById(id);
  const plans=window.aurelProtectionPlans||[];
  const fleet=window.aurelFleet||[];
  const extrasCatalog=window.aurelExtras||[];
  const params=new URLSearchParams(window.location.search);
  const options=$('protectionOptions');
  const pickup=params.get('pickup')||combine(params.get('pickupDate'),params.get('pickupTime'));
  const returning=params.get('return')||combine(params.get('returnDate'),params.get('returnTime'));
  const pickupLocation=params.get('pickupLocation')||params.get('location')||'';
  const returnLocation=params.get('returnLocation')||params.get('dropoffLocation')||pickupLocation;
  const vehicle=fleet.find(item=>item.id===params.get('vehicle'));
  const days=durationDays(pickup,returning);
  const extras=readExtras();
  const selectedExtras=extras.map(({id,qty})=>({extra:extrasCatalog.find(item=>String(item.id)===String(id)),qty})).filter(item=>item.extra);
  const savedPlan=params.get('protectionPlan');
  let selectedPlan=plans.find(plan=>String(plan.id)===savedPlan)||plans.find(plan=>plan.id==='none')||null;
  const money=value=>'$'+Number(value||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const escapeText=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function combine(date,time){return date?(time?`${date}T${time}`:date):''}
  function durationDays(start,end){if(!start||!end)return 0;const difference=new Date(end)-new Date(start);return difference>0?Math.max(1,Math.ceil(difference/86400000)):0}
  function displayDate(value){if(!value)return'—';const date=new Date(value);return Number.isNaN(date.valueOf())?'—':new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short'}).format(date)}
  function readExtras(){try{const items=JSON.parse(params.get('extras')||'[]');return Array.isArray(items)?items.filter(item=>Number.isSafeInteger(Number(item.id))&&Number.isSafeInteger(Number(item.qty))&&Number(item.qty)>0).map(item=>({id:Number(item.id),qty:Number(item.qty)})):[]}catch(error){return[]}}
  function vehicleTotal(){return vehicle&&days?Number(vehicle.price)*days:0}
  function extraCost(extra,quantity){const amount=extra.priceType==='percent'?vehicleTotal()*Number(extra.price)/100:Number(extra.price);return amount*(extra.pricePer==='day'?days:1)*quantity}
  function planCost(plan){if(!plan)return 0;const price=Number(plan.price);if(plan.priceType==='day')return price*days;if(plan.priceType==='percent')return vehicleTotal()*price/100;return price}
  function planPriceLabel(plan){if(!plan||plan.id==='none')return'$0';return`${money(plan.price)} / ${plan.priceType==='day'?'day':plan.priceType==='percent'?'of vehicle rental':'booking'}`}
  function syncQueryAndLinks(){if(selectedPlan&&selectedPlan.id!=='none')params.set('protectionPlan',String(selectedPlan.id));else params.delete('protectionPlan');const query=params.toString();window.history.replaceState(null,'',`${window.location.pathname}${query?'?'+query:''}`);$('backToExtras').href=`booking-extras.html${query?'?'+query:''}`}
  function renderPlans(){options.innerHTML=plans.map(plan=>{const selected=selectedPlan&&String(selectedPlan.id)===String(plan.id);return`<label class="protection-card${selected?' is-selected':''}" data-plan-card="${escapeText(plan.id)}"><input type="radio" name="protectionPlan" value="${escapeText(plan.id)}" aria-label="${escapeText(plan.name)}"${selected?' checked':''}><span class="protection-card-copy"><span class="protection-card-heading"><h3>${escapeText(plan.name)}</h3><span class="protection-price">${planPriceLabel(plan)}<small>${plan.priceType==='day'&&days?`${days} ${days===1?'day':'days'} · ${money(plan.price*days)} total`:plan.priceType==='percent'?'percentage of vehicle rental':'sample rate'}</small></span></span><p>${escapeText(plan.description)}</p><ul>${plan.highlights.map(item=>`<li><i class="fa-solid fa-check" aria-hidden="true"></i>${escapeText(item)}</li>`).join('')}</ul></span></label>`}).join('');options.querySelectorAll('input[name="protectionPlan"]').forEach(input=>input.addEventListener('change',()=>{selectedPlan=plans.find(plan=>String(plan.id)===input.value)||null;syncQueryAndLinks();renderPlans();updateSummary()}))}
  function updateSummary(){const image=$('summaryVehicleImage');if(vehicle){image.src=`https://images.unsplash.com/photo-${encodeURIComponent(vehicle.image)}?auto=format&fit=crop&w=600&q=82`;image.alt=vehicle.name;image.hidden=false;$('summaryVehicleCategory').textContent=vehicle.category.toUpperCase();$('summaryVehicleName').textContent=vehicle.name;$('summaryVehicleSpecs').textContent=`${vehicle.seats} passengers · ${vehicle.transmission}`}else{image.hidden=true;$('summaryVehicleCategory').textContent='VEHICLE TYPE';$('summaryVehicleName').textContent='Vehicle not selected';$('summaryVehicleSpecs').textContent='Return to Step 2 to choose a vehicle.'}
    $('summaryPickupLocation').textContent=pickupLocation||'—';$('summaryPickupDate').textContent=displayDate(pickup);$('summaryReturnLocation').textContent=returnLocation||'—';$('summaryReturnDate').textContent=displayDate(returning);$('summaryDuration').textContent=days?`${days} ${days===1?'day':'days'}`:'—';
    const carTotal=vehicleTotal();$('vehicleRateDetail').textContent=vehicle&&days?`${days} ${days===1?'day':'days'} × ${money(vehicle.price)}/day`:'Selected dates';$('vehicleRentalSubtotal').textContent=vehicle&&days?money(carTotal):'—';const extraSum=selectedExtras.reduce((sum,item)=>sum+extraCost(item.extra,item.qty),0);$('extrasSubtotal').textContent=money(extraSum);$('summaryExtrasList').innerHTML=selectedExtras.length?selectedExtras.map(({extra,qty})=>`<li><span>${escapeText(extra.name)} × ${qty}</span><strong>${money(extraCost(extra,qty))}</strong></li>`).join(''):'<li>No extras selected</li>';const protection=planCost(selectedPlan);$('protectionRateDetail').textContent=selectedPlan?`${selectedPlan.name} · ${planPriceLabel(selectedPlan)}`:'No additional protection';$('protectionSubtotal').textContent=money(protection);$('currentSubtotal').textContent=vehicle&&days?money(carTotal+extraSum+protection):'—';
  }
  $('continueCheckout').addEventListener('click',()=>{syncQueryAndLinks();window.location.href='booking-checkout.html'+(params.toString()?'?'+params.toString():'')});
  $('currentYear').textContent=new Date().getFullYear();document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()}));
  syncQueryAndLinks();renderPlans();updateSummary();
})();
