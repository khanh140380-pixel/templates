(() => {
  const cars = [
    {id:'trailblazer-suv',name:'Trailblazer SUV',type:'SUV',description:'Room for the whole crew',about:'Take the scenic route with room for everyone and everything. The Trailblazer SUV brings a relaxed, confident drive to weekend escapes, winding mountain roads, and all the stops along the way.',price:68,seats:5,bags:3,doors:5,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-trailblazer.png',alt:'Dark rental SUV on a scenic forest mountain road',tag:'ROAD TRIP FAVORITE'},
    {id:'coastline-convertible',name:'Coastline Convertible',type:'Convertible',description:'For the long way round',price:82,seats:2,bags:1,doors:2,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-coastline.png',alt:'Blue convertible on a scenic coastal road',tag:'TOP DOWN, WORLD OFF'},
    {id:'wanderer-hybrid',name:'Wanderer Hybrid',type:'Compact',description:'Small footprint, big plans',price:54,seats:5,bags:2,doors:4,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-wanderer.png',alt:'Sage-green hybrid hatchback on a forest road',tag:'GO FAR. GO LIGHT.'},
    {id:'city-sprout-economy',name:'City Sprout',type:'Economy',description:'Easy parking, easy going',price:39,seats:4,bags:1,doors:4,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-city-sprout.png',alt:'Silver-blue economy hatchback on a quiet forest road',tag:'CITY SMART'},
    {id:'downtown-compact',name:'Downtown Compact',type:'Compact',description:'A nimble favorite for two',price:45,seats:4,bags:2,doors:4,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-downtown-compact.png',alt:'Silver-blue compact hatchback on a forest mountain road',tag:'EASY EXPLORER'},
    {id:'open-road-sedan',name:'Open Road Sedan',type:'Sedan',description:'A little more room to roam',price:58,seats:5,bags:3,doors:4,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-open-road-sedan.png',alt:'Dark-green midsize sedan on a scenic coastal road',tag:'ALL-ROUND COMFORT'},
    {id:'summit-premium-suv',name:'Summit Premium SUV',type:'SUV',description:'Comfort for the winding miles',price:96,seats:5,bags:4,doors:5,transmission:'Automatic',fuel:'Diesel',image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85',alt:'Premium SUV ready for a mountain road trip',tag:'EXTRA ROOM'},
    {id:'highland-wagon',name:'Highland Wagon',type:'Wagon',description:'Space for bags and side roads',price:72,seats:5,bags:4,doors:5,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-highland-wagon.png',alt:'Dark forest-green station wagon on a scenic countryside road',tag:'PACK A LITTLE MORE'},
    {id:'volt-city-electric',name:'Volt City',type:'Compact',description:'Quiet miles, bright ideas',price:76,seats:5,bags:2,doors:4,transmission:'Automatic',fuel:'Electric',image:'assets/images/vehicle-volt-city.png',alt:'Complete modern electric hatchback on a coastal road',tag:'ELECTRIC DRIVE'},
    {id:'grand-tourer-sedan',name:'Grand Tourer',type:'Sedan',description:'Settle in for the scenic route',price:88,seats:5,bags:3,doors:4,transmission:'Automatic',fuel:'Gas',image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85',alt:'Modern sedan for a comfortable road trip',tag:'LONG-DISTANCE FAVORITE'},
    {id:'road-crew-minivan',name:'Road Crew Minivan',type:'Minivan',description:'Bring everyone and everything',price:108,seats:8,bags:5,doors:5,transmission:'Automatic',fuel:'Diesel',image:'assets/images/vehicle-road-crew-minivan.png',alt:'Dark charcoal passenger minivan on a green countryside road',tag:'ROOM FOR EVERYONE'},
    {id:'pine-ridge-crossover',name:'Pine Ridge Crossover',type:'SUV',description:'Ready when the pavement ends',price:86,seats:5,bags:3,doors:5,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-pine-ridge-crossover.png',alt:'Silver-green compact crossover SUV on a scenic mountain road',tag:'TAKE THE DETOUR'}
  ];
  const gallery = [
    {src:'assets/images/vehicle-trailblazer.png',alt:'Dark Trailblazer SUV on a scenic forest mountain road',label:'Front exterior'},
    {src:'assets/images/vehicle-trailblazer-rear.png',alt:'Rear three-quarter view of the Trailblazer SUV on a mountain road',label:'Rear exterior'},
    {src:'assets/images/vehicle-trailblazer-interior.png',alt:'Trailblazer SUV cabin, dashboard, and front seats',label:'Interior and dashboard'},
    {src:'assets/images/vehicle-trailblazer-cargo.png',alt:'Open cargo area of the Trailblazer SUV with luggage',label:'Cargo area'}
  ];
  const byId = new Map(cars.map(car => [car.id, car]));
  const params = new URLSearchParams(window.location.search);
  const car = byId.get(params.get('vehicle')) || byId.get('trailblazer-suv');
  const setText = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
  const mainImage = document.getElementById('mainVehicleImage');
  const thumbs = document.getElementById('galleryThumbnails');
  const isTrailblazer = car.id === 'trailblazer-suv';
  const views = isTrailblazer ? gallery : [{src:car.image, alt:car.alt, label:'Vehicle exterior'}];
  document.title = `${car.name} — Roam Rentals`;
  setText('breadcrumbVehicle', car.name); setText('vehicleTitle', car.name); setText('vehicleDescription', car.description + '.');
  setText('vehicleTypeLabel', `${car.type.toUpperCase()} · READY FOR THE LONG WAY ROUND`); setText('vehicleCategory', car.type);
  setText('bookingPrice', `$${car.price}`); setText('specPassengers', `${car.seats} people`);
  setText('specLuggage', `${car.bags} ${car.bags === 1 ? 'bag' : 'bags'}`); setText('specDoors', `${car.doors} doors`);
  setText('specTransmission', car.transmission); setText('specFuel', car.fuel);
  setText('aboutDescription', car.about || `${car.description}. Find an easygoing fit for your next city break, coastal drive, or countryside escape with the ${car.name}.`);
  mainImage.src = views[0].src; mainImage.alt = views[0].alt;
  thumbs.innerHTML = views.map((view, index) => `<button class="gallery-thumb${index === 0 ? ' is-active' : ''}" type="button" data-index="${index}" aria-label="View ${view.label.toLowerCase()}" aria-pressed="${index === 0}"><img src="${view.src}" alt=""></button>`).join('');
  let activeIndex = 0;
  const showPhoto = index => {
    activeIndex = (index + views.length) % views.length;
    mainImage.src = views[activeIndex].src; mainImage.alt = views[activeIndex].alt;
    thumbs.querySelectorAll('.gallery-thumb').forEach((button, i) => { const active = i === activeIndex; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
    document.getElementById('previewImage').src = views[activeIndex].src;
    document.getElementById('previewImage').alt = views[activeIndex].alt;
    setText('previewCaption', views[activeIndex].label);
  };
  thumbs.addEventListener('click', event => { const button = event.target.closest('[data-index]'); if (button) showPhoto(Number(button.dataset.index)); });
  const dialog = document.getElementById('photoPreview');
  document.getElementById('openPreview').addEventListener('click', () => { showPhoto(activeIndex); dialog.showModal(); });
  document.getElementById('closePreview').addEventListener('click', () => dialog.close());
  document.getElementById('previewPrev').addEventListener('click', () => showPhoto(activeIndex - 1));
  document.getElementById('previewNext').addEventListener('click', () => showPhoto(activeIndex + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  const related = cars.filter(item => item.id !== car.id).slice(0, 3);
  document.getElementById('relatedVehicles').innerHTML = related.map(item => `<article class="travel-car-card"><div class="travel-car-photo"><img src="${item.image}" alt="${item.alt}" loading="lazy"><span class="vehicle-type-badge">${item.tag}</span></div><div class="travel-car-body"><div class="travel-car-heading"><div><h3>${item.name}</h3><p>${item.description}</p></div><span class="travel-car-price"><strong>$${item.price}</strong><small>/ day</small></span></div><div class="travel-car-specs"><span><i class="fa-solid fa-user-group" aria-hidden="true"></i>${item.seats} seats</span><span><i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i>${item.bags} bags</span><span><i class="fa-solid fa-gears" aria-hidden="true"></i>${item.transmission === 'Automatic' ? 'Auto' : 'Manual'}</span></div><div class="travel-car-actions"><a class="travel-car-details" href="car-details.html?vehicle=${encodeURIComponent(item.id)}">View details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a><a class="travel-car-choose" href="index.html#booking">Choose ride</a></div></div></article>`).join('');

  const form = document.getElementById('vehicleBookingForm');
  const pickupLocation = document.getElementById('pickupLocation');
  const returnLocation = document.getElementById('returnLocation');
  const pickupDate = document.getElementById('pickupDate');
  const pickupTime = document.getElementById('pickupTime');
  const returnDate = document.getElementById('returnDate');
  const returnTime = document.getElementById('returnTime');
  const feedback = document.getElementById('bookingFeedback');
  const pad = value => String(value).padStart(2, '0');
  const dateString = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const now = new Date(); const pickupDefault = new Date(now); pickupDefault.setDate(pickupDefault.getDate() + 1); pickupDefault.setHours(10, 0, 0, 0);
  const returnDefault = new Date(pickupDefault); returnDefault.setDate(returnDefault.getDate() + 2);
  pickupDate.min = dateString(now); pickupDate.value = dateString(pickupDefault); pickupTime.value = '10:00';
  returnDate.min = pickupDate.value; returnDate.value = dateString(returnDefault); returnTime.value = '10:00';
  pickupDate.addEventListener('change', () => { returnDate.min = pickupDate.value; if (returnDate.value < pickupDate.value) returnDate.value = pickupDate.value; });
  form.addEventListener('submit', event => {
    event.preventDefault(); feedback.textContent = '';
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const pickupAt = new Date(`${pickupDate.value}T${pickupTime.value}`); const returnAt = new Date(`${returnDate.value}T${returnTime.value}`);
    if (pickupAt <= new Date()) { pickupDate.setCustomValidity('Choose a pickup time in the future.'); pickupDate.reportValidity(); pickupDate.setCustomValidity(''); return; }
    if (returnAt <= pickupAt) { returnTime.setCustomValidity('Return must be after pickup.'); returnTime.reportValidity(); returnTime.setCustomValidity(''); return; }
    const effectiveReturn = returnLocation.value.trim() || pickupLocation.value.trim();
    const bookingParams = new URLSearchParams({vehicle:car.id,pickupLocation:pickupLocation.value.trim(),returnLocation:effectiveReturn,pickupDate:pickupDate.value,pickupTime:pickupTime.value,returnDate:returnDate.value,returnTime:returnTime.value});
    feedback.innerHTML = `Your ${car.name} trip details are ready. <a href="booking.html?${bookingParams.toString()}">Continue to booking <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
  });
  setText('currentYear', new Date().getFullYear());
})();



