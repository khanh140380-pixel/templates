(() => {
  const cars = [
    {id:'trailblazer-suv',name:'Trailblazer SUV',type:'SUV',description:'Room for the whole crew',price:68,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-trailblazer.png',alt:'Dark rental SUV on a scenic forest mountain road',tag:'ROAD TRIP FAVORITE',rank:1},
    {id:'coastline-convertible',name:'Coastline Convertible',type:'Convertible',description:'For the long way round',price:82,seats:2,bags:1,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-coastline.png',alt:'Blue convertible on a scenic coastal road',tag:'TOP DOWN, WORLD OFF',rank:2},
    {id:'wanderer-hybrid',name:'Wanderer Hybrid',type:'Compact',description:'Small footprint, big plans',price:54,seats:5,bags:2,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-wanderer.png',alt:'Sage-green hybrid hatchback on a forest road',tag:'GO FAR. GO LIGHT.',rank:3},
    {id:'city-sprout-economy',name:'City Sprout',type:'Economy',description:'Easy parking, easy going',price:39,seats:4,bags:1,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-city-sprout.png',alt:'Silver-blue economy hatchback on a quiet forest road',tag:'CITY SMART',rank:4},
    {id:'downtown-compact',name:'Downtown Compact',type:'Compact',description:'A nimble favorite for two',price:45,seats:4,bags:2,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-downtown-compact.png',alt:'Full silver-blue compact hatchback on a forest mountain road',tag:'EASY EXPLORER',rank:5},
    {id:'open-road-sedan',name:'Open Road Sedan',type:'Sedan',description:'A little more room to roam',price:58,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-open-road-sedan.png',alt:'Full dark-green midsize sedan on a scenic coastal road',tag:'ALL-ROUND COMFORT',rank:6},
    {id:'summit-premium-suv',name:'Summit Premium SUV',type:'SUV',description:'Comfort for the winding miles',price:96,seats:5,bags:4,transmission:'Automatic',fuel:'Diesel',image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&h=563&q=85',alt:'Premium SUV ready for a mountain road trip',tag:'EXTRA ROOM',rank:7},
    {id:'highland-wagon',name:'Highland Wagon',type:'Wagon',description:'Space for bags and side roads',price:72,seats:5,bags:4,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-highland-wagon.png',alt:'Dark forest-green station wagon on a scenic countryside road',tag:'PACK A LITTLE MORE',rank:8},
    {id:'volt-city-electric',name:'Volt City',type:'Compact',description:'Quiet miles, bright ideas',price:76,seats:5,bags:2,transmission:'Automatic',fuel:'Electric',image:'assets/images/vehicle-volt-city.png',alt:'Complete modern electric hatchback on a coastal road',tag:'ELECTRIC DRIVE',rank:9},
    {id:'grand-tourer-sedan',name:'Grand Tourer',type:'Sedan',description:'Settle in for the scenic route',price:88,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&h=563&q=85',alt:'Elegant modern sedan for a comfortable road trip',tag:'LONG-DISTANCE FAVORITE',rank:10},
    {id:'road-crew-minivan',name:'Road Crew Minivan',type:'Minivan',description:'Bring everyone and everything',price:108,seats:8,bags:5,transmission:'Automatic',fuel:'Diesel',image:'assets/images/vehicle-road-crew-minivan.png',alt:'Dark charcoal passenger minivan on a green countryside road',tag:'ROOM FOR EVERYONE',rank:11},
    {id:'pine-ridge-crossover',name:'Pine Ridge Crossover',type:'SUV',description:'Ready when the pavement ends',price:86,seats:5,bags:3,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-pine-ridge-crossover.png',alt:'Silver-green compact crossover SUV on a scenic mountain road',tag:'TAKE THE DETOUR',rank:12}
  ];
  const $ = id => document.getElementById(id);
  const typeInputs = [...document.querySelectorAll('input[name="type"]')];
  const transmissionInputs = [...document.querySelectorAll('input[name="transmission"]')];
  const fuelInputs = [...document.querySelectorAll('input[name="fuel"]')];
  const filters = [...typeInputs,...transmissionInputs,...fuelInputs,$('priceFilter'),$('passengersFilter'),$('luggageFilter')];
  const layout = $('carsListingLayout');
  const results = $('vehicleResults');
  const perPage = 6;
  let page = 1;
  const selected = inputs => inputs.filter(input=>input.checked).map(input=>input.value);
  const filteredCars = () => {
    const types=selected(typeInputs),transmissions=selected(transmissionInputs),fuels=selected(fuelInputs),max=Number($('priceFilter').value),seats=Number($('passengersFilter').value),bags=Number($('luggageFilter').value);
    const list=cars.filter(car=>(!types.length||types.includes(car.type))&&car.price<=max&&(!transmissions.length||transmissions.includes(car.transmission))&&car.seats>=seats&&car.bags>=bags&&(!fuels.length||fuels.includes(car.fuel)));
    const sort=$('sortSelect').value;
    if(sort==='price-low')list.sort((a,b)=>a.price-b.price);else if(sort==='price-high')list.sort((a,b)=>b.price-a.price);else if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));else list.sort((a,b)=>a.rank-b.rank);
    return list;
  };
  const activeCount=()=>selected(typeInputs).length+selected(transmissionInputs).length+selected(fuelInputs).length+Number(Number($('passengersFilter').value)>0)+Number(Number($('luggageFilter').value)>0)+Number(Number($('priceFilter').value)<160);
  const carCard=car=>'<article class="travel-car-card"><div class="travel-car-photo"><img src="'+car.image+'" alt="'+car.alt+'" loading="lazy"><span class="vehicle-type-badge">'+car.tag+'</span></div><div class="travel-car-body"><div class="travel-car-heading"><div><h3>'+car.name+'</h3><p>'+car.description+'</p></div><span class="travel-car-price"><strong>$'+car.price+'</strong><small>/ day</small></span></div><div class="travel-car-specs"><span><i class="fa-solid fa-user-group" aria-hidden="true"></i>'+car.seats+' seats</span><span><i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i>'+car.bags+' bags</span><span><i class="fa-solid fa-gears" aria-hidden="true"></i>'+(car.transmission==='Automatic'?'Auto':'Manual')+'</span></div><div class="travel-car-actions"><a class="travel-car-details" href="car-details.html?vehicle='+encodeURIComponent(car.id)+'">View details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a><a class="travel-car-choose" href="index.html#booking">Choose ride</a></div></div></article>';
  const renderPagination=totalPages=>{
    const nav=$('pagination');if(totalPages<2){nav.innerHTML='';return;}
    const item=(label,target,disabled,current)=>'<li class="page-item'+(disabled?' disabled':'')+(current?' active':'')+'"><button class="page-link" type="button" data-page="'+target+'"'+(disabled?' disabled':'')+(current?' aria-current="page"':'')+'>'+label+'</button></li>';
    nav.innerHTML=item('‹',page-1,page===1,false)+Array.from({length:totalPages},(_,i)=>item(String(i+1),i+1,false,page===i+1)).join('')+item('›',page+1,page===totalPages,false);
    nav.querySelectorAll('[data-page]:not(:disabled)').forEach(button=>button.addEventListener('click',()=>{page=Number(button.dataset.page);render();$('resultsToolbar').scrollIntoView({behavior:'smooth',block:'start'});}));
  };
  function render(){
    const list=filteredCars(),pages=Math.ceil(list.length/perPage);page=Math.min(page,Math.max(pages,1));
    $('resultCount').textContent=list.length+' '+(list.length===1?'vehicle':'vehicles')+' found';
    $('priceValue').textContent='$'+$('priceFilter').value+($('priceFilter').value==='160'?'+':'');
    const priceFilter=$('priceFilter');
    priceFilter.style.setProperty('--range-progress',((Number(priceFilter.value)-Number(priceFilter.min))/(Number(priceFilter.max)-Number(priceFilter.min))*100)+'%');
    $('activeFilterCount').textContent=activeCount();$('activeFilterCount').hidden=activeCount()===0;
    results.innerHTML=list.slice((page-1)*perPage,page*perPage).map(carCard).join('');
    $('emptyResults').hidden=list.length>0;results.hidden=list.length===0;$('paginationNav').hidden=list.length===0;renderPagination(pages);
  }
  filters.forEach(control=>{control.addEventListener('input',()=>{page=1;render();});control.addEventListener('change',()=>{page=1;render();});});
  $('sortSelect').addEventListener('change',()=>{page=1;render();});
  const clear=()=>{[...typeInputs,...transmissionInputs,...fuelInputs].forEach(input=>input.checked=false);$('priceFilter').value='160';$('passengersFilter').value='0';$('luggageFilter').value='0';$('sortSelect').value='recommended';page=1;render();};
  $('clearFilters').addEventListener('click',clear);$('clearEmptyFilters').addEventListener('click',clear);
  $('filterToggle').addEventListener('click',event=>{const open=layout.classList.toggle('filters-open');event.currentTarget.setAttribute('aria-expanded',String(open));});
  $('currentYear').textContent=new Date().getFullYear();render();
})();


