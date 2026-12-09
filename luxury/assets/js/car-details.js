(()=>{
  const fleet=[
    {id:'porsche-911-carrera',name:'Porsche 911 Carrera',category:'Sports Coupe',price:420,seats:4,bags:2,transmission:'Automatic',fuel:'Gasoline',image:'1503376780353-7e6692767b70',gallery:['1503376780353-7e6692767b70','1687209420672-b52e58f818ab','1626836806891-fa16e5e73c96','1601831087732-5596e319b6db'],lead:'A timeless sports car with intuitive performance and a beautifully considered cabin.',intro:'The 911 Carrera brings a distinctive silhouette and a rewarding sense of connection to every road. Its carefully arranged cabin makes longer drives feel as composed as a quick trip across town.',drive:'A poised, engaging drive with room for two passengers and thoughtful space for a weekend away.',detail:'Aurel prepares each vehicle before handover and can arrange a pickup that suits your plans.'},
    {id:'mercedes-s-class',name:'Mercedes-Benz S-Class',category:'Prestige Sedan',price:360,seats:5,bags:3,transmission:'Automatic',fuel:'Hybrid',image:'1563720223185-11003d516935',lead:'A quiet, beautifully appointed sedan made for composed arrivals.',intro:'The S-Class pairs generous passenger space with the calm, considered feel of a private lounge. It is an effortless companion for a day of meetings or a longer journey.',drive:'A serene ride, generous legroom and room for three pieces of luggage.',detail:'Your vehicle is prepared in advance, with a personal handover arranged around your itinerary.'},
    {id:'range-rover-autobiography',name:'Range Rover Autobiography',category:'Luxury SUV',price:395,seats:5,bags:4,transmission:'Automatic',fuel:'Gasoline',image:'1519641471654-76ce0107ad1b',lead:'Confident proportions and a spacious cabin for a more elevated escape.',intro:'The Range Rover Autobiography balances a commanding view of the road with a welcoming, refined interior. Its versatile space makes it an assured choice for a city stay or a change of scenery.',drive:'Comfortable seating for five and room for four bags.',detail:'We will have the vehicle ready where it is most convenient for your journey.'},
    {id:'bmw-8-series',name:'BMW 8 Series',category:'Grand Touring',price:310,seats:4,bags:2,transmission:'Automatic',fuel:'Gasoline',image:'1614200187524-dc4b892acf16',lead:'A grand tourer with sculpted lines and a naturally confident character.',intro:'The 8 Series is designed for long, uninterrupted stretches of road. A driver-focused cabin and a relaxed touring character make each transition from city to coast feel seamless.',drive:'An elegant four-seat layout with room for two overnight bags.',detail:'Aurel concierge support is available to help coordinate the details of your rental.'},
    {id:'porsche-911-carrera-t',name:'Porsche 911 Carrera T',category:'Sports Coupe',price:455,seats:4,bags:2,transmission:'Manual',fuel:'Gasoline',image:'1503376780353-7e6692767b70',gallery:['1503376780353-7e6692767b70','1687209420672-b52e58f818ab','1626836806891-fa16e5e73c96','1601831087732-5596e319b6db'],lead:'A focused 911 for drivers who enjoy being part of every shift.',intro:'The Carrera T keeps the familiar shape and balance of the 911 with a more involved, hands-on character. Its purposeful interior keeps attention on the road and the pleasure of driving.',drive:'A rewarding sports coupe with seating for four and space for two bags.',detail:'Please let our team know your preferred handover time when arranging your rental.'},
    {id:'bmw-m8-competition',name:'BMW M8 Competition',category:'Sports Coupe',price:520,seats:4,bags:2,transmission:'Automatic',fuel:'Gasoline',image:'1614200187524-dc4b892acf16',lead:'Bold grand-touring presence with a focused, athletic edge.',intro:'The M8 Competition brings a purposeful stance to a beautifully finished cabin. The balance of confident road manners and generous comfort suits a special weekend behind the wheel.',drive:'Four-place seating, automatic transmission and space for two bags.',detail:'Your Aurel handover is planned to make the first moments of your drive simple.'},
    {id:'mercedes-amg-gt',name:'Mercedes-AMG GT',category:'Sports Coupe',price:550,seats:2,bags:1,transmission:'Automatic',fuel:'Gasoline',image:'1552519507-da3b142c6e3d',lead:'A dramatic two-seat coupe with a distinctively athletic profile.',intro:'The AMG GT is a focused choice for a pair travelling light. A low-slung silhouette and driver-centred layout give the journey a sense of occasion from the first turn.',drive:'Two seats, one overnight bag and an automatic transmission.',detail:'Contact the Aurel concierge if you would like to coordinate a special pickup.'},
    {id:'bentley-continental-gt',name:'Bentley Continental GT',category:'Grand Touring',price:680,seats:4,bags:2,transmission:'Automatic',fuel:'Gasoline',image:'1492144534655-ae79c964c9d7',lead:'Hand-finished details and an effortless grand-touring spirit.',intro:'The Continental GT is a considered companion for a longer route. Its richly appointed cabin and relaxed touring character invite you to take the scenic way around.',drive:'Comfortable four-seat accommodation and space for two bags.',detail:'Our team can help plan a smooth handover at a time and place that works for you.'},
    {id:'porsche-taycan-turbo',name:'Porsche Taycan Turbo',category:'Prestige Sedan',price:470,seats:4,bags:2,transmission:'Automatic',fuel:'Electric',image:'1549317661-bd32c8ce0db2',lead:'A contemporary electric drive with a calm and purposeful interior.',intro:'The Taycan Turbo combines a clean, modern cabin with the composed feel of a performance sedan. It is a distinctive way to explore a city and the roads beyond it.',drive:'Four seats, two bags and all-electric power.',detail:'Charging details and vehicle handover information are confirmed with your rental arrangements.'},
    {id:'maserati-granturismo',name:'Maserati GranTurismo',category:'Grand Touring',price:590,seats:4,bags:2,transmission:'Automatic',fuel:'Gasoline',image:'1552519507-da3b142c6e3d',lead:'Italian grand-touring character shaped for memorable miles.',intro:'The GranTurismo brings an expressive design to a cabin made for long days on the road. It feels equally at home outside a hotel entrance or on a quiet coastal route.',drive:'Four seats, generous front-cabin comfort and room for two bags.',detail:'Aurel concierge support is available throughout your rental.'},
    {id:'mercedes-amg-sl',name:'Mercedes-AMG SL',category:'Convertible',price:510,seats:4,bags:2,transmission:'Automatic',fuel:'Gasoline',image:'1563720223185-11003d516935',lead:'Open-air touring with polished comfort and a sense of occasion.',intro:'The AMG SL is a refined convertible for taking the longer route. A considered cabin and elegant proportions make every arrival feel a little more memorable.',drive:'Four-place seating and space for two pieces of luggage.',detail:'Ask the concierge about convenient collection and return arrangements.'},
    {id:'mercedes-v-class',name:'Mercedes-Benz V-Class',category:'Executive Van',price:325,seats:7,bags:5,transmission:'Automatic',fuel:'Diesel',image:'1566933293069-b55c7f326dd4',lead:'Generous room for a group, with a calm and considered interior.',intro:'The V-Class makes travelling together feel effortless, with flexible passenger space and room for the luggage that comes with a longer stay.',drive:'Seating for up to seven passengers and room for five bags.',detail:'A practical choice for a family journey, group arrival or executive transfer.'}
  ];
  const $=id=>document.getElementById(id);
  const queryId=new URLSearchParams(location.search).get('id');
  const vehicle=fleet.find(item=>item.id===queryId)||fleet[0];
  const money=value=>'$'+value.toLocaleString('en-US');
  const imageUrl=(id,width=1800)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=88`;

  function renderVehicle(){
    document.title=`${vehicle.name} | AUREL Luxury Car Rental`;
    $('vehicleTitle').textContent=vehicle.name;
    $('breadcrumbVehicle').textContent=vehicle.name;
    $('vehicleCategory').textContent=vehicle.category.toUpperCase();
    $('vehicleLead').textContent=vehicle.lead;
    $('introPrice').textContent=money(vehicle.price);
    $('bookingPrice').textContent=money(vehicle.price);
    $('galleryMain').src=imageUrl(vehicle.image);
    $('galleryMain').alt=`${vehicle.name}, gallery image`;
    $('vehicleDescriptionShort').textContent=vehicle.intro;
    $('vehicleDescription').innerHTML=`<p>${vehicle.drive}</p><h3>A considered experience</h3><p>${vehicle.detail}</p><h3>At a glance</h3><ul><li>${vehicle.seats} passenger seats and space for ${vehicle.bags} bags.</li><li>${vehicle.transmission} transmission with ${vehicle.fuel.toLowerCase()} power.</li><li>Prepared and handed over by the Aurel concierge team.</li></ul>`;
    const specifications=[['fa-user-group','Passengers',`${vehicle.seats} passengers`],['fa-suitcase','Luggage',`${vehicle.bags} bags`],['fa-gears','Transmission',vehicle.transmission],['fa-gas-pump','Fuel type',vehicle.fuel]];
    $('specGrid').innerHTML=specifications.map(([icon,label,value])=>`<div class="spec-item"><i class="spec-icon fa-solid ${icon}" aria-hidden="true"></i><span><small>${label}</small><strong>${value}</strong></span></div>`).join('');
    renderGallery();
    renderRelated();
  }

  const cropPositions=['50% 50%','36% 50%','64% 50%','50% 66%'];
  let galleryImages=[];
  let galleryIndex=0;
  function countLabel(index){return `${String(index+1).padStart(2,'0')} / ${String(galleryImages.length).padStart(2,'0')}`}
  function renderGallery(){
    galleryImages=vehicle.gallery||[vehicle.image,vehicle.image,vehicle.image,vehicle.image];
    const thumbs=$('galleryThumbs');
    thumbs.innerHTML=galleryImages.map((image,index)=>`<button class="gallery-thumb${index===0?' active':''}" type="button" data-index="${index}" aria-label="Select ${vehicle.name} gallery image ${index+1}" aria-pressed="${index===0}"><img src="${imageUrl(image,260)}" alt="" style="object-position:${cropPositions[index%cropPositions.length]}"></button>`).join('');
    thumbs.querySelectorAll('.gallery-thumb').forEach(button=>button.addEventListener('click',()=>showImage(Number(button.dataset.index))));
    showImage(0);
  }
  function showImage(index){
    galleryIndex=(index+galleryImages.length)%galleryImages.length;
    const position=cropPositions[galleryIndex%cropPositions.length];
    $('galleryMain').src=imageUrl(galleryImages[galleryIndex]);
    $('galleryMain').style.objectPosition=position;
    $('galleryMain').alt=`${vehicle.name}, gallery image ${galleryIndex+1}`;
    $('galleryCount').textContent=countLabel(galleryIndex);
    document.querySelectorAll('.gallery-thumb').forEach((button,i)=>{const active=i===galleryIndex;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
    if($('galleryDialog').open){$('dialogImage').src=imageUrl(galleryImages[galleryIndex]);$('dialogImage').style.objectPosition=position;$('dialogImage').alt=`${vehicle.name}, gallery image ${galleryIndex+1}`;$('dialogCount').textContent=countLabel(galleryIndex)}
  }
  function openGallery(){
    $('dialogImage').src=imageUrl(galleryImages[galleryIndex]);
    $('dialogImage').style.objectPosition=cropPositions[galleryIndex%cropPositions.length];
    $('dialogImage').alt=`${vehicle.name}, gallery image ${galleryIndex+1}`;
    $('dialogCaption').textContent=vehicle.name;
    $('dialogCount').textContent=countLabel(galleryIndex);
    if(typeof $('galleryDialog').showModal==='function'){$('galleryDialog').showModal();$('closeGallery').focus()}
    else window.open(imageUrl(vehicle.image),'_blank','noopener');
  }
  const dialog=$('galleryDialog');
  $('galleryPrev').addEventListener('click',()=>showImage(galleryIndex-1));
  $('galleryNext').addEventListener('click',()=>showImage(galleryIndex+1));
  $('openGallery').addEventListener('click',openGallery);
  $('dialogPrev').addEventListener('click',()=>showImage(galleryIndex-1));
  $('dialogNext').addEventListener('click',()=>showImage(galleryIndex+1));
  $('closeGallery').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
  document.addEventListener('keydown',event=>{
    if(!(dialog.open||$('vehicleGallery').contains(document.activeElement)))return;
    if(event.key==='ArrowLeft'){event.preventDefault();showImage(galleryIndex-1)}
    if(event.key==='ArrowRight'){event.preventDefault();showImage(galleryIndex+1)}
  });
  let touchStartX=null,didSwipe=false;
  $('galleryMain').addEventListener('pointerdown',event=>{touchStartX=event.pointerType==='touch'?event.clientX:null;didSwipe=false});
  $('galleryMain').addEventListener('pointerup',event=>{if(touchStartX===null)return;const delta=event.clientX-touchStartX;touchStartX=null;if(Math.abs(delta)>45){didSwipe=true;showImage(galleryIndex+(delta<0?1:-1));window.setTimeout(()=>{didSwipe=false},350)}});
  $('galleryMain').addEventListener('click',event=>{if(didSwipe){event.preventDefault();return}openGallery()});

  function relatedCard(item){
    return `<div class="col-12 col-sm-6 col-xl-3 related-card-col"><article class="vehicle-card"><div class="vehicle-image"><img src="${imageUrl(item.image,780)}" alt="${item.name} in the Aurel fleet" loading="lazy"><span class="vehicle-number">AUREL COLLECTION</span></div><div class="vehicle-info"><p class="vehicle-category">${item.category.toUpperCase()}</p><h3>${item.name}</h3><div class="vehicle-specs"><span><i class="fa-solid fa-user-group" aria-hidden="true"></i>${item.seats} passengers</span><span><i class="fa-solid fa-suitcase" aria-hidden="true"></i>${item.bags} bags</span><span><i class="fa-solid fa-gears" aria-hidden="true"></i>${item.transmission}</span></div><div class="vehicle-bottom"><p class="price"><strong>${money(item.price)}</strong> <span>/ day</span></p><a class="detail-link" href="car-details.html?id=${encodeURIComponent(item.id)}">View details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div><a class="btn btn-outline-gold vehicle-book" href="booking.html?vehicle=${encodeURIComponent(item.id)}">Book this vehicle</a></div></article></div>`;
  }
  function renderRelated(){
    const candidates=fleet.filter(item=>item.id!==vehicle.id&&(item.category===vehicle.category||item.category==='Prestige Sedan'||item.category==='Grand Touring'));
    const chosen=[...candidates,...fleet.filter(item=>item.id!==vehicle.id&&!candidates.includes(item))].slice(0,4);
    $('relatedVehicles').innerHTML=chosen.map(relatedCard).join('');
  }

  const pickup=$('pickupDate'),returning=$('returnDate'),feedback=$('bookingFeedback');
  const pad=value=>String(value).padStart(2,'0');
  const localDateTime=date=>`${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  const now=new Date();now.setMinutes(Math.ceil(now.getMinutes()/30)*30,0,0);
  const start=new Date(now);start.setDate(start.getDate()+1);start.setMinutes(0,0,0);
  const end=new Date(start);end.setDate(end.getDate()+2);
  pickup.min=localDateTime(now);pickup.value=localDateTime(start);
  returning.min=localDateTime(start);returning.value=localDateTime(end);
  pickup.addEventListener('change',()=>{returning.min=pickup.value;if(returning.value<=pickup.value){const next=new Date(pickup.value);next.setDate(next.getDate()+1);returning.value=localDateTime(next)}});
  $('detailsBooking').addEventListener('submit',event=>{
    event.preventDefault();feedback.classList.remove('is-success');
    const location=$('pickupLocation').value.trim();
    if(!location){feedback.textContent='Please enter a pickup location.';$('pickupLocation').focus();return}
    if(!pickup.value||!returning.value){feedback.textContent='Please select pickup and return date and time.';return}
    if(new Date(pickup.value)<new Date()){feedback.textContent='Pickup time must be in the future.';return}
    if(new Date(returning.value)<=new Date(pickup.value)){feedback.textContent='Return must be after pickup.';return}
    const query=new URLSearchParams({vehicle:vehicle.id,pickup:pickup.value,return:returning.value,pickupLocation:location,returnLocation:$('dropoffLocation').value.trim()||location});
    window.location.href=`booking.html?${query.toString()}`;
  });
  $('currentYear').textContent=new Date().getFullYear();
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()}));
  renderVehicle();
})();
