(()=>{
  const vehicles=window.aurelFleet||[];
  const $=id=>document.getElementById(id);
  const perPage=6;
  let page=1;
  const formControls=['nameFilter','typeFilter','transFilter','seatsFilter','fuelFilter','priceFilter','sortSelect'].map($);
  const resultGrid=$('vehicleResults');
  const resultCount=$('resultCount');
  const emptyState=$('emptyResults');
  const paginationNav=$('paginationNav');
  const pagination=$('pagination');
  const maxPrice=$('priceFilter');
  const money=n=>'$'+n.toLocaleString('en-US');
  const escapeText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function filteredVehicles(){
    const query=$('nameFilter').value.trim().toLocaleLowerCase();
    const category=$('typeFilter').value;
    const transmission=$('transFilter').value;
    const capacity=Number($('seatsFilter').value||0);
    const fuel=$('fuelFilter').value;
    const ceiling=Number(maxPrice.value);
    const matches=vehicles.filter(vehicle=>(!query||vehicle.name.toLocaleLowerCase().includes(query))&&(!category||vehicle.category===category)&&(!transmission||vehicle.transmission===transmission)&&(!capacity||vehicle.seats>=capacity)&&(!fuel||vehicle.fuel===fuel)&&vehicle.price<=ceiling);
    switch($('sortSelect').value){
      case 'low':matches.sort((a,b)=>a.price-b.price);break;
      case 'high':matches.sort((a,b)=>b.price-a.price);break;
      case 'name':matches.sort((a,b)=>a.name.localeCompare(b.name));break;
    }
    return matches;
  }

  function cardMarkup(vehicle,index){
    const specs=[['fa-user-group',`${vehicle.seats} passengers`],['fa-suitcase',`${vehicle.bags} bags`],['fa-gears',vehicle.transmission]];
    return `<div class="col-12 col-sm-6 col-xl-3 vehicle-result"><article class="vehicle-card" aria-label="${escapeText(vehicle.name)} rental vehicle"><div class="vehicle-image"><img src="https://images.unsplash.com/photo-${vehicle.image}?auto=format&amp;fit=crop&amp;w=900&amp;q=82" alt="${escapeText(vehicle.name)} in the Aurel fleet" loading="lazy"><span class="vehicle-number">${String((page-1)*perPage+index+1).padStart(2,'0')} / ${vehicles.length}</span>${vehicle.badge?`<span class="vehicle-badge">${escapeText(vehicle.badge)}</span>`:''}</div><div class="vehicle-info"><p class="vehicle-category">${escapeText(vehicle.category.toUpperCase())}</p><h3>${escapeText(vehicle.name)}</h3><div class="vehicle-specs">${specs.map(([icon,label])=>`<span><i class="fa-solid ${icon}" aria-hidden="true"></i>${label}</span>`).join('')}<span><i class="fa-solid fa-gas-pump" aria-hidden="true"></i>${escapeText(vehicle.fuel)}</span></div><div class="vehicle-bottom"><p class="price"><strong>${money(vehicle.price)}</strong> <span>/ day</span></p><a class="detail-link" href="car-details.html?id=${encodeURIComponent(vehicle.id)}">View details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div><a class="btn btn-outline-gold vehicle-book" href="booking.html?vehicle=${encodeURIComponent(vehicle.id)}">Book this vehicle</a></div></article></div>`;
  }

  function pageButton(label,target,{disabled=false,active=false,icon=''}={}){
    const klass=['page-item',disabled?'disabled':'',active?'active':''].filter(Boolean).join(' ');
    return `<li class="${klass}"><button class="page-link" type="button" data-page="${target}"${disabled?' disabled':''}${active?' aria-current="page"':''}>${icon?`<i class="fa-solid ${icon}" aria-hidden="true"></i><span class="visually-hidden">${label}</span>`:label}</button></li>`;
  }

  function renderPagination(totalPages){
    if(totalPages<=1){paginationNav.hidden=true;pagination.innerHTML='';return}
    paginationNav.hidden=false;
    const buttons=[pageButton('Previous',page-1,{disabled:page===1,icon:'fa-arrow-left'})];
    for(let i=1;i<=totalPages;i++)buttons.push(pageButton(String(i),i,{active:i===page}));
    buttons.push(pageButton('Next',page+1,{disabled:page===totalPages,icon:'fa-arrow-right'}));
    pagination.innerHTML=buttons.join('');
    pagination.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>{
      if(button.disabled)return;
      page=Number(button.dataset.page);render();
      $('resultsToolbar').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    }));
  }

  function render(){
    const matches=filteredVehicles();
    const totalPages=Math.ceil(matches.length/perPage);
    page=Math.min(page,Math.max(totalPages,1));
    resultCount.textContent=`${matches.length} ${matches.length===1?'vehicle':'vehicles'} found`;
    $('priceValue').textContent=`${money(Number(maxPrice.value))}${Number(maxPrice.value)===Number(maxPrice.max)?'+':''}`;
    const visible=matches.slice((page-1)*perPage,page*perPage);
    resultGrid.innerHTML=visible.map(cardMarkup).join('');
    resultGrid.hidden=matches.length===0;
    emptyState.hidden=matches.length!==0;
    renderPagination(totalPages);
  }

  function clearFilters(){
    $('nameFilter').value='';$('typeFilter').value='';$('transFilter').value='';$('seatsFilter').value='';$('fuelFilter').value='';maxPrice.value=maxPrice.max;$('sortSelect').value='recommended';page=1;render();
  }

  formControls.forEach(control=>control.addEventListener(control===maxPrice?'input':control.tagName==='INPUT'?'input':'change',()=>{page=1;render()}));
  $('clearFilters').addEventListener('click',clearFilters);
  $('clearEmptyFilters').addEventListener('click',clearFilters);
  $('currentYear').textContent=new Date().getFullYear();

  const filterToggle=$('filterToggle');
  const filterControls=$('filterControls');
  const mobileFilters=matchMedia('(max-width:767.98px)');
  function syncFilterDisclosure(){
    if(mobileFilters.matches){filterControls.hidden=true;filterToggle.setAttribute('aria-expanded','false');filterToggle.classList.add('is-collapsed')}
    else{filterControls.hidden=false;filterToggle.setAttribute('aria-expanded','true');filterToggle.classList.remove('is-collapsed')}
  }
  filterToggle.addEventListener('click',()=>{filterControls.hidden=!filterControls.hidden;filterToggle.setAttribute('aria-expanded',String(!filterControls.hidden));filterToggle.classList.toggle('is-collapsed',filterControls.hidden)});
  mobileFilters.addEventListener('change',syncFilterDisclosure);
  syncFilterDisclosure();

  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()}));
  render();
})();
