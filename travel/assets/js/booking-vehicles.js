(() => {
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(window.location.search);
  const vehicles = [
    {id:'trailblazer-suv',name:'Trailblazer SUV',type:'SUV',description:'Room for the whole crew',price:68,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-trailblazer.png',fallback:'assets/images/vehicle-trailblazer.png',alt:'Dark rental SUV on a scenic forest mountain road',tag:'ROAD TRIP FAVORITE',rank:1},
    {id:'coastline-convertible',name:'Coastline Convertible',type:'Convertible',description:'For the long way round',price:82,seats:2,bags:1,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-coastline.png',fallback:'assets/images/vehicle-coastline.png',alt:'Blue convertible on a scenic coastal road',tag:'TOP DOWN, WORLD OFF',rank:2},
    {id:'wanderer-hybrid',name:'Wanderer Hybrid',type:'Compact',description:'Small footprint, big plans',price:54,seats:5,bags:2,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-wanderer.png',fallback:'assets/images/vehicle-wanderer.png',alt:'Sage-green hybrid hatchback on a forest road',tag:'GO FAR. GO LIGHT.',rank:3},
    {id:'city-sprout-economy',name:'City Sprout',type:'Economy',description:'Easy parking, easy going',price:39,seats:4,bags:1,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-city-sprout.png',fallback:'assets/images/vehicle-city-sprout.png',alt:'Silver-blue economy hatchback on a quiet forest road',tag:'CITY SMART',rank:4},
    {id:'downtown-compact',name:'Downtown Compact',type:'Compact',description:'A nimble favorite for two',price:45,seats:4,bags:2,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-downtown-compact.png',fallback:'assets/images/vehicle-downtown-compact.png',alt:'Full silver-blue compact hatchback on a forest mountain road',tag:'EASY EXPLORER',rank:5},
    {id:'open-road-sedan',name:'Open Road Sedan',type:'Sedan',description:'A little more room to roam',price:58,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-open-road-sedan.png',fallback:'assets/images/vehicle-open-road-sedan.png',alt:'Full dark-green midsize sedan on a scenic coastal road',tag:'ALL-ROUND COMFORT',rank:6},
    {id:'summit-premium-suv',name:'Summit Premium SUV',type:'SUV',description:'Comfort for the winding miles',price:96,seats:5,bags:4,transmission:'Automatic',fuel:'Diesel',image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&h=563&q=85',fallback:'assets/images/vehicle-trailblazer.png',alt:'Premium SUV ready for a mountain road trip',tag:'EXTRA ROOM',rank:7},
    {id:'highland-wagon',name:'Highland Wagon',type:'Wagon',description:'Space for bags and side roads',price:72,seats:5,bags:4,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-highland-wagon.png',fallback:'assets/images/vehicle-highland-wagon.png',alt:'Dark forest-green station wagon on a scenic countryside road',tag:'PACK A LITTLE MORE',rank:8},
    {id:'volt-city-electric',name:'Volt City',type:'Compact',description:'Quiet miles, bright ideas',price:76,seats:5,bags:2,transmission:'Automatic',fuel:'Electric',image:'assets/images/vehicle-volt-city.png',fallback:'assets/images/vehicle-volt-city.png',alt:'Complete modern electric hatchback on a coastal road',tag:'ELECTRIC DRIVE',rank:9},
    {id:'grand-tourer-sedan',name:'Grand Tourer',type:'Sedan',description:'Settle in for the scenic route',price:88,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&h=563&q=85',fallback:'assets/images/vehicle-open-road-sedan.png',alt:'Elegant modern sedan for a comfortable road trip',tag:'LONG-DISTANCE FAVORITE',rank:10},
    {id:'road-crew-minivan',name:'Road Crew Minivan',type:'Minivan',description:'Bring everyone and everything',price:108,seats:8,bags:5,transmission:'Automatic',fuel:'Diesel',image:'assets/images/vehicle-road-crew-minivan.png',fallback:'assets/images/vehicle-road-crew-minivan.png',alt:'Dark charcoal passenger minivan on a green countryside road',tag:'ROOM FOR EVERYONE',rank:11},
    {id:'pine-ridge-crossover',name:'Pine Ridge Crossover',type:'SUV',description:'Ready when the pavement ends',price:86,seats:5,bags:3,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-pine-ridge-crossover.png',fallback:'assets/images/vehicle-pine-ridge-crossover.png',alt:'Silver-green compact crossover SUV on a scenic mountain road',tag:'TAKE THE DETOUR',rank:12}
  ];
  const pickupRaw=params.get('pickup') || '';
  const returnRaw=params.get('return') || '';
  const isDateTime=value=>/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value);
  const trip = {
    pickupLocation: params.get('pickupLocation') || params.get('location') || (pickupRaw && !isDateTime(pickupRaw) ? pickupRaw : ''),
    returnLocation: params.get('returnLocation') || params.get('dropoffLocation') || params.get('return_location') || (returnRaw && !isDateTime(returnRaw) ? returnRaw : ''),
    pickupDate: params.get('pickupDate') || params.get('pickup_date') || (isDateTime(pickupRaw) ? pickupRaw.split('T')[0] : ''),
    pickupTime: params.get('pickupTime') || params.get('pickup_time') || (isDateTime(pickupRaw) ? pickupRaw.split('T')[1] || '' : ''),
    returnDate: params.get('returnDate') || params.get('return_date') || (isDateTime(returnRaw) ? returnRaw.split('T')[0] : ''),
    returnTime: params.get('returnTime') || params.get('return_time') || (isDateTime(returnRaw) ? returnRaw.split('T')[1] || '' : '')
  };
  if (!trip.returnLocation) trip.returnLocation = trip.pickupLocation;
  const tripKey = Object.values(trip).join('|');
  const storageKey = 'roamTravelBookingStep2';
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}') || {}; } catch (_) { saved = {}; }
  const knownVehicle = id => vehicles.some(vehicle => vehicle.id === id);
  let selectedId = knownVehicle(params.get('vehicle')) ? params.get('vehicle') : (saved.tripKey === tripKey && knownVehicle(saved.vehicle) ? saved.vehicle : '');
  const typeInputs = [...document.querySelectorAll('input[name="vehicleType"]')];
  const transmissionInputs = [...document.querySelectorAll('input[name="transmission"]')];
  const fuelInputs = [...document.querySelectorAll('input[name="fuelType"]')];
  const maxPrice = $('priceFilter');
  const passengerFilter = $('passengerFilter');
  const sortSelect = $('sortSelect');
  const grid = $('vehicleResults');
  const filtersPanel = document.querySelector('.vehicle-filter-panel');
  const formatMoney = value => '$' + Number(value).toLocaleString('en-US');
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const selectedValues = inputs => inputs.filter(input => input.checked).map(input => input.value);
  const combine = (date,time) => date ? (time ? `${date}T${time}` : `${date}T00:00`) : '';
  const pickupAt = isDateTime(pickupRaw) ? pickupRaw : combine(trip.pickupDate,trip.pickupTime);
  const returnAt = isDateTime(returnRaw) ? returnRaw : combine(trip.returnDate,trip.returnTime);
  const startDate = pickupAt ? new Date(pickupAt) : null;
  const endDate = returnAt ? new Date(returnAt) : null;
  const duration = startDate && endDate && !Number.isNaN(startDate.valueOf()) && !Number.isNaN(endDate.valueOf()) && endDate > startDate ? Math.max(1,Math.ceil((endDate-startDate)/86400000)) : 0;
  const displayDate = (date,time) => {
    const value = combine(date,time);
    if (!value) return '—';
    const parsed = new Date(value);
    return Number.isNaN(parsed.valueOf()) ? '—' : new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}).format(parsed);
  };
  const setText = (id,value) => { const node=$(id); if(node) node.textContent=value || '—'; };
  const tripParams = () => {
    const next = new URLSearchParams(params);
    for (const name of ['pickupLocation','pickupDate','pickupTime','returnLocation','returnDate','returnTime']) {
      const value = trip[name]; if (value) next.set(name,value); else next.delete(name);
    }
    if (trip.returnLocation) next.set('returnLocation',trip.returnLocation);
    return next;
  };
  const tripUrl = () => { const next=tripParams(); return `booking.html${next.size?'?'+next.toString():''}`; };
  $('editTrip').href=tripUrl(); $('backToStep1').href=tripUrl();
  setText('summaryPickupLocation',trip.pickupLocation);
  setText('summaryPickupDate',displayDate(trip.pickupDate,trip.pickupTime));
  setText('summaryReturnLocation',trip.returnLocation);
  setText('summaryReturnDate',displayDate(trip.returnDate,trip.returnTime));
  setText('summaryDuration',duration ? `${duration} ${duration===1?'day':'days'}` : '—');

  function activeFilterCount() {
    return selectedValues(typeInputs).length + selectedValues(transmissionInputs).length + selectedValues(fuelInputs).length +
      Number(Boolean(passengerFilter.value)) + Number(Number(maxPrice.value)<Number(maxPrice.max));
  }
  function matches() {
    const types=selectedValues(typeInputs),transmissions=selectedValues(transmissionInputs),fuels=selectedValues(fuelInputs);
    const capacity=passengerFilter.value,ceiling=Number(maxPrice.value);
    const list=vehicles.filter(vehicle=>(!types.length||types.includes(vehicle.type))&&(!transmissions.length||transmissions.includes(vehicle.transmission))&&(!fuels.length||fuels.includes(vehicle.fuel))&&(!capacity||(capacity==='2-5'&&vehicle.seats>=2&&vehicle.seats<=5)||(capacity==='6+'&&vehicle.seats>=6))&&vehicle.price<=ceiling);
    if(sortSelect.value==='price-low') list.sort((a,b)=>a.price-b.price||a.rank-b.rank);
    else if(sortSelect.value==='price-high') list.sort((a,b)=>b.price-a.price||a.rank-b.rank);
    else if(sortSelect.value==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
    else list.sort((a,b)=>a.rank-b.rank);
    return list;
  }
  function cardMarkup(vehicle) {
    const chosen=vehicle.id===selectedId;
    const estimated=duration ? `<div class="vehicle-card-total"><small>Est. rental · ${duration} ${duration===1?'day':'days'}</small><strong>${formatMoney(vehicle.price*duration)}</strong></div>` : '<div class="vehicle-card-total"><small>Trip dates needed</small><strong>—</strong></div>';
    return `<article class="vehicle-selection-card${chosen?' is-selected':''}" data-vehicle-card="${vehicle.id}">
      <div class="vehicle-card-image"><img src="${vehicle.image}" data-fallback="${vehicle.fallback}" alt="${escapeHtml(vehicle.alt)}" loading="lazy"><span class="vehicle-image-tag">${escapeHtml(vehicle.tag)}</span></div>
      <div class="vehicle-card-body"><div class="vehicle-card-heading"><p class="vehicle-card-type">${escapeHtml(vehicle.type)}</p><h3>${escapeHtml(vehicle.name)}</h3><p>${escapeHtml(vehicle.description)}</p></div>
      <div class="vehicle-card-specs"><span><i class="fa-solid fa-user-group" aria-hidden="true"></i>${vehicle.seats} passengers</span><span><i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i>${vehicle.bags} ${vehicle.bags===1?'bag':'bags'}</span><span><i class="fa-solid fa-gears" aria-hidden="true"></i>${escapeHtml(vehicle.transmission)}</span><span><i class="fa-solid fa-gas-pump" aria-hidden="true"></i>${escapeHtml(vehicle.fuel)}</span></div>
      <div class="vehicle-card-pricing"><div class="vehicle-card-daily"><strong>${formatMoney(vehicle.price)}</strong><small>per day · sample rate</small></div>${estimated}</div>
      <button type="button" class="vehicle-select-button" data-vehicle-id="${vehicle.id}" aria-pressed="${chosen}">${chosen?'Selected':'Choose This Ride'} <i class="fa-solid ${chosen?'fa-check':'fa-arrow-right'}" aria-hidden="true"></i></button></div></article>`;
  }
  function updateSelection() {
    document.body.classList.toggle('has-vehicle-selected', Boolean(vehicles.find(item=>item.id===selectedId)));
    const vehicle=vehicles.find(item=>item.id===selectedId);
    $('continueExtras').disabled=!vehicle;
    setText('selectedVehicleLabel',vehicle?vehicle.name:'Choose a ride to continue');
    setText('selectionFeedback',vehicle&&duration?`Sample estimate: ${formatMoney(vehicle.price*duration)} for ${duration} ${duration===1?'day':'days'} at ${formatMoney(vehicle.price)} per day.`:vehicle?'Sample daily rate: '+formatMoney(vehicle.price)+'.':'');
    try { if(vehicle) sessionStorage.setItem(storageKey,JSON.stringify({vehicle:vehicle.id,tripKey})); } catch (_) { /* URL still preserves the selection. */ }
  }
  function render() {
    const found=matches();
    setText('resultCount',`${found.length} ${found.length===1?'ride':'rides'} available`);
    setText('priceValue',`${formatMoney(maxPrice.value)}${Number(maxPrice.value)===Number(maxPrice.max)?'+':''}`);
    maxPrice.style.setProperty('--range-progress',`${(Number(maxPrice.value)-Number(maxPrice.min))/(Number(maxPrice.max)-Number(maxPrice.min))*100}%`);
    const badge=$('activeFilterCount'); badge.textContent=String(activeFilterCount()); badge.hidden=activeFilterCount()===0;
    $('vehicleResults').hidden=found.length===0; $('emptyResults').hidden=found.length>0;
    grid.innerHTML=found.map(cardMarkup).join('');
    grid.querySelectorAll('.vehicle-card-image img[data-fallback]').forEach(image=>image.addEventListener('error',()=>{const fallback=image.dataset.fallback;if(fallback&&image.src!==new URL(fallback,window.location.href).href){image.src=fallback;}image.removeAttribute('data-fallback');},{once:true}));
    grid.querySelectorAll('[data-vehicle-id]').forEach(button=>button.addEventListener('click',()=>{
      selectedId=button.dataset.vehicleId;
      const next=tripParams(); next.set('vehicle',selectedId);
      window.history.replaceState(null,'',`${window.location.pathname}?${next.toString()}`);
      params.set('vehicle',selectedId);
      render();
    }));
    updateSelection();
  }
  function clearFilters() {
    [...typeInputs,...transmissionInputs,...fuelInputs].forEach(input=>{input.checked=false;});
    maxPrice.value=maxPrice.max; passengerFilter.value=''; sortSelect.value='recommended'; render();
  }
  [...typeInputs,...transmissionInputs,...fuelInputs].forEach(input=>input.addEventListener('change',render));
  [maxPrice,passengerFilter].forEach(control=>{control.addEventListener('input',render);control.addEventListener('change',render);});
  sortSelect.addEventListener('change',render);
  $('clearFilters').addEventListener('click',clearFilters); $('clearEmptyFilters').addEventListener('click',clearFilters);
  $('filterToggle').addEventListener('click',event=>{
    const open=filtersPanel.classList.toggle('filters-open');
    event.currentTarget.setAttribute('aria-expanded',String(open));
  });
  $('continueExtras').addEventListener('click',()=>{
    if(!knownVehicle(selectedId)) return;
    const next=tripParams(); next.set('vehicle',selectedId);
    window.location.href=`booking-extras.html?${next.toString()}`;
  });
  $('currentYear').textContent=String(new Date().getFullYear());
  render();
})();









