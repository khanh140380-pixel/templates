/* Shared static Travel booking summary helpers for Steps 3–5. */
(() => {
  const fleet = [
    {id:'trailblazer-suv',name:'Trailblazer SUV',category:'SUV',price:68,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-trailblazer.png',alt:'Dark rental SUV on a scenic forest mountain road'},
    {id:'coastline-convertible',name:'Coastline Convertible',category:'Convertible',price:82,seats:2,bags:1,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-coastline.png',alt:'Blue convertible on a scenic coastal road'},
    {id:'wanderer-hybrid',name:'Wanderer Hybrid',category:'Compact',price:54,seats:5,bags:2,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-wanderer.png',alt:'Sage-green hybrid hatchback on a forest road'},
    {id:'city-sprout-economy',name:'City Sprout',category:'Economy',price:39,seats:4,bags:1,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-city-sprout.png',alt:'Silver-blue economy hatchback on a quiet forest road'},
    {id:'downtown-compact',name:'Downtown Compact',category:'Compact',price:45,seats:4,bags:2,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-downtown-compact.png',alt:'Silver-blue compact hatchback on a forest mountain road'},
    {id:'open-road-sedan',name:'Open Road Sedan',category:'Sedan',price:58,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-open-road-sedan.png',alt:'Dark-green midsize sedan on a scenic coastal road'},
    {id:'summit-premium-suv',name:'Summit Premium SUV',category:'SUV',price:96,seats:5,bags:4,transmission:'Automatic',fuel:'Diesel',image:'assets/images/vehicle-trailblazer.png',alt:'Premium SUV ready for a mountain road trip'},
    {id:'highland-wagon',name:'Highland Wagon',category:'Wagon',price:72,seats:5,bags:4,transmission:'Automatic',fuel:'Hybrid',image:'assets/images/vehicle-highland-wagon.png',alt:'Dark forest-green station wagon on a countryside road'},
    {id:'volt-city-electric',name:'Volt City',category:'Compact',price:76,seats:5,bags:2,transmission:'Automatic',fuel:'Electric',image:'assets/images/vehicle-volt-city.png',alt:'Modern electric hatchback on a coastal road'},
    {id:'grand-tourer-sedan',name:'Grand Tourer',category:'Sedan',price:88,seats:5,bags:3,transmission:'Automatic',fuel:'Gas',image:'assets/images/vehicle-open-road-sedan.png',alt:'Elegant modern sedan for a comfortable road trip'},
    {id:'road-crew-minivan',name:'Road Crew Minivan',category:'Minivan',price:108,seats:8,bags:5,transmission:'Automatic',fuel:'Diesel',image:'assets/images/vehicle-road-crew-minivan.png',alt:'Dark charcoal passenger minivan on a countryside road'},
    {id:'pine-ridge-crossover',name:'Pine Ridge Crossover',category:'SUV',price:86,seats:5,bags:3,transmission:'Manual',fuel:'Gas',image:'assets/images/vehicle-pine-ridge-crossover.png',alt:'Silver-green compact crossover SUV on a scenic mountain road'}
  ];
  const pick = (params, ...keys) => { for (const key of keys) { const value=params.get(key); if(value) return value; } return ''; };
  const isDateTime = value => /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value || '');
  function readTrip(params) {
    const pickupRaw=params.get('pickup')||'',returnRaw=params.get('return')||'';
    const pickupDate=pick(params,'pickupDate','pickup_date')||(isDateTime(pickupRaw)?pickupRaw.split('T')[0]:'');
    const pickupTime=pick(params,'pickupTime','pickup_time')||(isDateTime(pickupRaw)?pickupRaw.split('T')[1]||'':'');
    const returnDate=pick(params,'returnDate','return_date')||(isDateTime(returnRaw)?returnRaw.split('T')[0]:'');
    const returnTime=pick(params,'returnTime','return_time')||(isDateTime(returnRaw)?returnRaw.split('T')[1]||'':'');
    const pickupLocation=pick(params,'pickupLocation','location')||(!isDateTime(pickupRaw)?pickupRaw:'');
    const returnLocation=pick(params,'returnLocation','dropoffLocation','return_location')||(!isDateTime(returnRaw)?returnRaw:'')||pickupLocation;
    return {pickupLocation,returnLocation,pickupDate,pickupTime,returnDate,returnTime};
  }
  function durationDays(trip) {
    if(!trip.pickupDate||!trip.pickupTime||!trip.returnDate||!trip.returnTime) return 0;
    const start=new Date(`${trip.pickupDate}T${trip.pickupTime}`),end=new Date(`${trip.returnDate}T${trip.returnTime}`);
    const elapsed=end-start;
    return Number.isFinite(elapsed)&&elapsed>0?Math.max(1,Math.ceil(elapsed/86400000)):0;
  }
  const money=value=>'$'+Number(value||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  function displayDate(date,time) {
    if(!date) return '—';
    const parsed=new Date(`${date}T${time||'00:00'}`);
    if(Number.isNaN(parsed.valueOf())) return '—';
    return new Intl.DateTimeFormat('en-US',{dateStyle:'medium',...(time?{timeStyle:'short'}:{})}).format(parsed);
  }
  function renderSummary({params,trip,vehicle,days,extras,extraTotal,protection=null,voucher=null}) {
    const $=id=>document.getElementById(id);
    const image=$('summaryVehicleImage');
    if(vehicle){image.src=vehicle.image;image.alt=vehicle.alt;image.hidden=false;$('summaryVehicleCategory').textContent=vehicle.category.toUpperCase();$('summaryVehicleName').textContent=vehicle.name;$('summaryVehicleSpecs').textContent=`${vehicle.seats} passengers · ${vehicle.bags} ${vehicle.bags===1?'bag':'bags'} · ${vehicle.transmission} · ${vehicle.fuel}`;}
    else{image.hidden=true;$('summaryVehicleCategory').textContent='SELECTED VEHICLE';$('summaryVehicleName').textContent='Vehicle not selected';$('summaryVehicleSpecs').textContent='Choose a vehicle in Step 2 to see its details.';}
    $('summaryPickupLocation').textContent=trip.pickupLocation||'—';$('summaryPickupDate').textContent=displayDate(trip.pickupDate,trip.pickupTime);
    $('summaryReturnLocation').textContent=trip.returnLocation||'—';$('summaryReturnDate').textContent=displayDate(trip.returnDate,trip.returnTime);
    $('summaryDuration').textContent=days?`${days} ${days===1?'day':'days'}`:'—';
    const vehicleTotal=vehicle&&days?vehicle.price*days:null;
    $('vehicleRateDetail').textContent=vehicle?`${money(vehicle.price)} per day · sample rate`:'Sample daily rate';
    $('vehicleRentalSubtotal').textContent=vehicleTotal===null?'—':money(vehicleTotal);
    $('extrasSubtotal').textContent=money(extraTotal);
    const list=$('summaryExtrasList');list.replaceChildren();
    if(extras.length){extras.forEach(extra=>{const li=document.createElement('li'),name=document.createElement('span'),amount=document.createElement('strong');name.textContent=`${extra.name} × ${extra.qty}`;amount.textContent=money(extra.total);li.append(name,amount);list.append(li);});}
    else{const li=document.createElement('li');li.textContent='No extras selected';list.append(li);}
    const protectionTotal=protection?(protection.total!==null&&protection.total!==undefined&&Number.isFinite(Number(protection.total))?Number(protection.total):null):0;
    const protectionSubtotal=$('protectionSubtotal'),protectionRateDetail=$('protectionRateDetail');
    if(protectionSubtotal)protectionSubtotal.textContent=protectionTotal===null?'—':money(protectionTotal);
    if(protectionRateDetail)protectionRateDetail.textContent=protection?protection.rateLabel:'No additional plan';
    const voucherRow=$('summaryVoucherRow'),voucherLabel=$('summaryVoucherLabel'),voucherValue=$('summaryVoucherValue');
    const voucherCode=voucher&&voucher.code?String(voucher.code):'';
    const voucherDiscount=voucher&&voucher.discount!==null&&voucher.discount!==undefined&&Number.isFinite(Number(voucher.discount))?Math.max(0,Number(voucher.discount)):null;
    if(voucherRow){voucherRow.hidden=!voucherCode;if(voucherLabel)voucherLabel.textContent=voucherCode?`Voucher discount · ${voucherCode}`:'Voucher discount';if(voucherValue)voucherValue.textContent=voucherDiscount===null?'Not verified':`−${money(voucherDiscount)}`;}
    const totalDiscount=voucherCode&&voucherDiscount!==null?voucherDiscount:0;
    $('currentSubtotal').textContent=vehicleTotal===null||protectionTotal===null?'—':money(Math.max(0,vehicleTotal+extraTotal+protectionTotal-totalDiscount));
    const query=params.toString(),suffix=query?`?${query}`:'';
    $('editTrip').href=`booking.html${suffix}`;$('editVehicle').href=`booking-vehicles.html${suffix}`;
  }
  window.TravelBookingSummary={fleet,readTrip,durationDays,money,renderSummary};
})();
