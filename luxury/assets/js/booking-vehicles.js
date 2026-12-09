(()=>{
  const $=id=>document.getElementById(id);
  const vehicles=window.aurelFleet||[];
  const params=new URLSearchParams(window.location.search);
  const grid=$('vehicleResults'),empty=$('emptyResults'),count=$('resultCount');
  const pickup=params.get('pickup')||combine(params.get('pickupDate'),params.get('pickupTime'));
  const returning=params.get('return')||combine(params.get('returnDate'),params.get('returnTime'));
  const pickupLocation=params.get('pickupLocation')||params.get('location')||'';
  const returnLocation=params.get('returnLocation')||params.get('dropoffLocation')||pickupLocation;
  const days=durationDays(pickup,returning);
  let selectedId=vehicles.some(vehicle=>vehicle.id===params.get('vehicle'))?params.get('vehicle'):'';
  const controls=['typeFilter','transFilter','fuelFilter','seatsFilter','priceFilter','sortSelect'].map($);
  const money=amount=>'$'+Number(amount).toLocaleString('en-US');
  const escapeText=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function combine(date,time){return date?(time?`${date}T${time}`:date):''}
  function durationDays(start,end){if(!start||!end)return 0;const difference=new Date(end)-new Date(start);return difference>0?Math.max(1,Math.ceil(difference/86400000)):0}
  function displayDate(value){if(!value)return'—';const date=new Date(value);return Number.isNaN(date.valueOf())?'—':new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short'}).format(date)}
  function setText(id,value){$(id).textContent=value||'—'}
  function tripParams(){
    const next=new URLSearchParams(params);
    if(pickupLocation){next.set('location',pickupLocation);next.set('pickupLocation',pickupLocation)}
    if(returnLocation){next.set('returnLocation',returnLocation)}
    if(pickup){next.set('pickup',pickup)}
    if(returning){next.set('return',returning)}
    return next;
  }
  function updateSummary(){
    setText('summaryPickupLocation',pickupLocation);
    setText('summaryPickupDate',displayDate(pickup));
    setText('summaryReturnLocation',returnLocation);
    setText('summaryReturnDate',displayDate(returning));
    setText('summaryDuration',days?`${days} ${days===1?'day':'days'}`:'—');
    const edit=new URLSearchParams(tripParams());
    const editHref=`booking.html${edit.size?'?'+edit.toString():''}`;
    $('editSearch').href=editHref;$('emptyEditSearch').href=editHref;
  }
  function matches(){
    const category=$('typeFilter').value,transmission=$('transFilter').value,fuel=$('fuelFilter').value;
    const seats=Number($('seatsFilter').value||0),maxPrice=Number($('priceFilter').value);
    const filtered=vehicles.filter(vehicle=>(!category||vehicle.category===category)&&(!transmission||vehicle.transmission===transmission)&&(!fuel||vehicle.fuel===fuel)&&(!seats||vehicle.seats>=seats)&&vehicle.price<=maxPrice);
    if($('sortSelect').value==='low')filtered.sort((a,b)=>a.price-b.price);
    else if($('sortSelect').value==='high')filtered.sort((a,b)=>b.price-a.price);
    return filtered;
  }
  function cardMarkup(vehicle,index){
    const selected=vehicle.id===selectedId;
    const total=days?`<div class="selection-total"><span>Estimated vehicle rental · ${days} ${days===1?'day':'days'}</span><strong>${money(vehicle.price*days)}</strong></div>`:'<div class="selection-total"><span>Enter trip dates to see an estimate</span></div>';
    return `<div class="col-12 col-md-6 col-xl-4 vehicle-result"><article class="selection-card${selected?' is-selected':''}" aria-label="${escapeText(vehicle.name)} vehicle type${selected?', selected':''}"><div class="vehicle-image"><img src="https://images.unsplash.com/photo-${encodeURIComponent(vehicle.image)}?auto=format&amp;fit=crop&amp;w=1000&amp;q=84" alt="${escapeText(vehicle.name)}" loading="lazy"><span class="vehicle-number">AUREL TYPE ${String(index+1).padStart(2,'0')}</span>${vehicle.badge?`<span class="vehicle-badge">${escapeText(vehicle.badge)}</span>`:''}</div><div class="vehicle-info"><p class="vehicle-category">${escapeText(vehicle.category.toUpperCase())}</p><h3>${escapeText(vehicle.name)}</h3><div class="selection-specs"><span><i class="fa-solid fa-user-group" aria-hidden="true"></i>${vehicle.seats} passengers</span><span><i class="fa-solid fa-suitcase" aria-hidden="true"></i>${vehicle.bags} bags</span><span><i class="fa-solid fa-gears" aria-hidden="true"></i>${escapeText(vehicle.transmission)}</span><span><i class="fa-solid fa-gas-pump" aria-hidden="true"></i>${escapeText(vehicle.fuel)}</span></div><div class="selection-pricing"><div class="selection-daily"><strong>${money(vehicle.price)}</strong><span>/ day</span></div>${total}</div><button class="btn btn-outline-gold select-vehicle" type="button" data-vehicle-id="${escapeText(vehicle.id)}" aria-pressed="${selected}">${selected?'Selected':'Select vehicle'} <i class="fa-solid ${selected?'fa-check':'fa-arrow-right'}" aria-hidden="true"></i></button></div></article></div>`;
  }
  function updateSelection(){
    const selected=vehicles.find(vehicle=>vehicle.id===selectedId);
    $('continueExtras').disabled=!selected;
    $('selectedVehicleLabel').textContent=selected?selected.name:'Choose a vehicle type to continue';
    $('selectionFeedback').textContent=selected&&days?`Sample vehicle total: ${money(selected.price*days)} for ${days} ${days===1?'day':'days'} at ${money(selected.price)} per day.`:'';
  }
  function render(){
    const found=matches();
    count.textContent=`${found.length} ${found.length===1?'vehicle type':'vehicle types'} found`;
    $('priceValue').textContent=`${money(Number($('priceFilter').value))}${Number($('priceFilter').value)===Number($('priceFilter').max)?'+':''}`;
    grid.hidden=found.length===0;empty.hidden=found.length!==0;
    grid.innerHTML=found.map(cardMarkup).join('');
    grid.querySelectorAll('[data-vehicle-id]').forEach(button=>button.addEventListener('click',()=>{
      selectedId=button.dataset.vehicleId;
      params.set('vehicle',selectedId);
      const next=tripParams();next.set('vehicle',selectedId);
      window.history.replaceState(null,'',`${window.location.pathname}?${next.toString()}`);
      updateSummary();
      render();
    }));
    updateSelection();
  }
  function clearFilters(){
    $('typeFilter').value='';$('transFilter').value='';$('fuelFilter').value='';$('seatsFilter').value='';$('priceFilter').value=$('priceFilter').max;$('sortSelect').value='recommended';render();
  }
  controls.forEach(control=>control.addEventListener(control===$('priceFilter')?'input':'change',render));
  $('clearFilters').addEventListener('click',clearFilters);$('clearEmptyFilters').addEventListener('click',clearFilters);
  const filterControls=$('filterControls'),filterToggle=$('filterToggle'),mobileFilters=window.matchMedia('(max-width:767.98px)');
  function syncFilterDisclosure(){if(mobileFilters.matches){filterControls.hidden=true;filterToggle.setAttribute('aria-expanded','false');filterToggle.classList.add('is-collapsed')}else{filterControls.hidden=false;filterToggle.setAttribute('aria-expanded','true');filterToggle.classList.remove('is-collapsed')}}
  filterToggle.addEventListener('click',()=>{filterControls.hidden=!filterControls.hidden;filterToggle.setAttribute('aria-expanded',String(!filterControls.hidden));filterToggle.classList.toggle('is-collapsed',filterControls.hidden)});
  mobileFilters.addEventListener('change',syncFilterDisclosure);syncFilterDisclosure();
  $('continueExtras').addEventListener('click',()=>{if(!selectedId)return;const next=tripParams();next.set('vehicle',selectedId);window.location.href=`booking-extras.html?${next.toString()}`});
  $('currentYear').textContent=new Date().getFullYear();
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()}));
  updateSummary();render();
})();
