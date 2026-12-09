(()=>{
  const $=id=>document.getElementById(id);
  const form=$('checkoutForm'),submit=$('confirmBooking'),feedback=$('checkoutFeedback');
  const config=window.aurelCheckoutConfig||{},fleet=window.aurelFleet||[],extrasCatalog=window.aurelExtras||[],plans=window.aurelProtectionPlans||[];
  const params=new URLSearchParams(window.location.search);
  const pickup=params.get('pickup')||combine(params.get('pickupDate'),params.get('pickupTime'));
  const returning=params.get('return')||combine(params.get('returnDate'),params.get('returnTime'));
  const pickupLocation=params.get('pickupLocation')||params.get('location')||'';
  const returnLocation=params.get('returnLocation')||params.get('dropoffLocation')||pickupLocation;
  const vehicle=fleet.find(item=>item.id===params.get('vehicle'));
  const days=durationDays(pickup,returning),selections=readSelections();
  const selectedExtras=selections.map(({id,qty})=>({extra:extrasCatalog.find(item=>String(item.id)===String(id)),qty})).filter(item=>item.extra);
  const planId=params.get('protectionPlan'),selectedPlan=planId&&planId!=='none'?plans.find(item=>String(item.id)===planId):null;
  const money=value=>'$'+Number(value||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const escapeText=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const sessionKey='aurelLuxuryCheckoutForm';
  let isProcessing=false;

  function combine(date,time){return date?(time?date+'T'+time:date):''}
  function durationDays(start,end){if(!start||!end)return 0;const difference=new Date(end)-new Date(start);return difference>0?Math.max(1,Math.ceil(difference/86400000)):0}
  function displayDate(value){if(!value)return'—';const date=new Date(value);return Number.isNaN(date.valueOf())?'—':new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short'}).format(date)}
  function readSelections(){try{const items=JSON.parse(params.get('extras')||'[]');return Array.isArray(items)?items.filter(item=>Number.isSafeInteger(Number(item.id))&&Number.isSafeInteger(Number(item.qty))&&Number(item.qty)>0).map(item=>({id:Number(item.id),qty:Number(item.qty)})):[]}catch(error){return[]}}
  function vehicleSubtotal(){return vehicle&&days?Number(vehicle.price)*days:0}
  function extraCost(extra,quantity){const amount=extra.priceType==='percent'?vehicleSubtotal()*Number(extra.price)/100:Number(extra.price);return amount*(extra.pricePer==='day'?days:1)*quantity}
  function protectionCost(){if(!selectedPlan)return 0;const price=Number(selectedPlan.price);if(selectedPlan.priceType==='day')return price*days;if(selectedPlan.priceType==='percent')return vehicleSubtotal()*price/100;return price}
  function amountDue(total){const amount=Number(config.advancePaymentAmount)||0;switch(config.advancePayment){case'full':return total;case'amount':return Math.min(total,Math.max(0,amount));case'percent':return total*Math.min(100,Math.max(0,amount))/100;default:return 0}}
  function saveForm(){try{const values={};form.querySelectorAll('[name]').forEach(field=>{if(field.type==='radio'){if(field.checked)values[field.name]=field.value}else if(field.type==='checkbox')values[field.name]=field.checked;else values[field.name]=field.value});sessionStorage.setItem(sessionKey,JSON.stringify(values))}catch(error){}}
  function restoreForm(){try{const values=JSON.parse(sessionStorage.getItem(sessionKey)||'{}');form.querySelectorAll('[name]').forEach(field=>{if(!(field.name in values))return;if(field.type==='radio')field.checked=values[field.name]===field.value;else if(field.type==='checkbox')field.checked=Boolean(values[field.name]);else field.value=values[field.name]})}catch(error){}}
  function updateSummary(){
    const image=$('summaryVehicleImage');
    if(vehicle){image.src='https://images.unsplash.com/photo-'+encodeURIComponent(vehicle.image)+'?auto=format&fit=crop&w=600&q=82';image.alt=vehicle.name;image.hidden=false;$('summaryVehicleCategory').textContent=vehicle.category.toUpperCase();$('summaryVehicleName').textContent=vehicle.name;$('summaryVehicleSpecs').textContent=vehicle.seats+' passengers · '+vehicle.transmission}
    else{image.hidden=true;$('summaryVehicleCategory').textContent='VEHICLE TYPE';$('summaryVehicleName').textContent='Vehicle not selected';$('summaryVehicleSpecs').textContent='Return to Step 2 to choose a vehicle.'}
    $('summaryPickupLocation').textContent=pickupLocation||'—';$('summaryPickupDate').textContent=displayDate(pickup);$('summaryReturnLocation').textContent=returnLocation||'—';$('summaryReturnDate').textContent=displayDate(returning);$('summaryDuration').textContent=days?days+' '+(days===1?'day':'days'):'—';
    const carTotal=vehicleSubtotal();$('vehicleRateDetail').textContent=vehicle&&days?days+' '+(days===1?'day':'days')+' × '+money(vehicle.price)+'/day':'Selected dates';$('vehicleRentalSubtotal').textContent=vehicle&&days?money(carTotal):'—';
    const extrasTotal=selectedExtras.reduce((sum,item)=>sum+extraCost(item.extra,item.qty),0);$('extrasSubtotal').textContent=money(extrasTotal);$('summaryExtrasList').innerHTML=selectedExtras.length?selectedExtras.map(({extra,qty})=>'<li><span>'+escapeText(extra.name)+' × '+qty+'</span><strong>'+money(extraCost(extra,qty))+'</strong></li>').join(''):'<li>No extras selected</li>';
    const planTotal=protectionCost();$('protectionRateDetail').textContent=selectedPlan?selectedPlan.name+' · '+money(selectedPlan.price)+' / '+(selectedPlan.priceType==='day'?'day':selectedPlan.priceType==='percent'?'of vehicle rental':'booking'):'No additional protection';$('protectionSubtotal').textContent=money(planTotal);
    const voucher=config.voucher&&Number(config.voucher.discount)>0?config.voucher:null;const voucherAmount=voucher?Math.min(carTotal+extrasTotal+planTotal,Number(voucher.discount)):0;$('voucherRow').hidden=!voucherAmount;if(voucherAmount){$('voucherCodeLabel').textContent=voucher.code?'Code '+voucher.code:'Applied';$('voucherDiscount').textContent='−'+money(voucherAmount)}
    const delivery=Number(config.deliveryFee)||0,collection=Number(config.collectionFee)||0,outOfHours=Number(config.outOfHoursFee)||0,deliveryTotal=delivery+collection;$('deliveryRow').hidden=deliveryTotal<=0;if(deliveryTotal>0){$('deliveryRow').querySelector('span').innerHTML='Delivery and collection <small>'+(delivery>0&&collection>0?'Both services':delivery>0?'Delivery':'Collection')+'</small>';$('deliverySubtotal').textContent=money(deliveryTotal)}$('outOfHoursRow').hidden=outOfHours<=0;if(outOfHours>0)$('outOfHoursSubtotal').textContent=money(outOfHours);
    const subtotal=Math.max(0,carTotal+extrasTotal+planTotal-voucherAmount+deliveryTotal+outOfHours);const taxPercent=Math.max(0,Number(config.taxPercent)||0),tax=Math.round(subtotal*taxPercent)/100,total=subtotal+tax,due=amountDue(total),remaining=Math.max(0,total-due);
    $('bookingSubtotal').textContent=money(subtotal);$('taxRateLabel').textContent=taxPercent?'Sample estimate · '+taxPercent+'%':'No sample tax';$('taxSubtotal').textContent=money(tax);$('finalBookingTotal').textContent=money(total);$('amountPayableNow').textContent=money(due);$('remainingBalance').textContent=money(remaining);
    const mode=config.advancePayment,note=mode==='none'?'No advance payment is configured. Amount payable now is $0.00 in this sample.':mode==='full'?'Full payment is configured as payable now in this sample.':mode==='amount'?money(config.advancePaymentAmount)+' fixed advance payment is configured in this sample.':(Number(config.advancePaymentAmount)||0)+'% advance payment is configured in this sample.';$('advancePaymentNote').textContent=note+' Any online payment would continue through an external payment provider; this prototype does not process payments.';
  }
  function setFieldErrors(show){
    form.querySelectorAll('.checkout-field').forEach(field=>{const input=field.querySelector('input,select,textarea');if(!input)return;const invalid=show&&!input.checkValidity();field.classList.toggle('has-error',invalid);if(input.type!=='radio'&&input.type!=='checkbox')input.setAttribute('aria-invalid',String(invalid))});
    const termsInvalid=show&&!$('agreeTerms').checked;$('termsTitle').closest('.checkout-block').classList.toggle('has-error',termsInvalid);
  }
  function clearFeedback(){feedback.textContent='';feedback.className='checkout-feedback'}
  form.addEventListener('input',()=>{setFieldErrors(false);clearFeedback();saveForm()});form.addEventListener('change',()=>{setFieldErrors(false);saveForm()});
  form.addEventListener('submit',event=>{
    event.preventDefault();if(isProcessing)return;clearFeedback();
    if(!form.checkValidity()){setFieldErrors(true);feedback.textContent='Please review the highlighted fields and complete the required information.';feedback.classList.add('is-error');form.reportValidity();return}
    setFieldErrors(false);saveForm();isProcessing=true;submit.disabled=true;submit.classList.add('is-processing');submit.querySelector('.button-label').textContent='Preparing confirmation…';submit.querySelector('i').className='fa-solid fa-spinner fa-spin';feedback.textContent='Preparing a static confirmation preview. No reservation or payment will be created.';
    setTimeout(()=>{const demoOutcome=params.get('demo_outcome');isProcessing=false;submit.disabled=false;submit.classList.remove('is-processing');submit.querySelector('.button-label').textContent='Confirm Booking';submit.querySelector('i').className='fa-solid fa-arrow-right';if(demoOutcome==='error'){feedback.textContent='Demo submission stopped: no reservation was created and no payment was processed. Your entered details remain saved for this browser session.';feedback.classList.add('is-error');return}const method=form.querySelector('input[name=\"paymentMethod\"]:checked')?.value||'card-at-pickup';const total=Number(($('finalBookingTotal').textContent||'').replace(/[^\d.-]/g,''))||0;const advance=Number(($('amountPayableNow').textContent||'').replace(/[^\d.-]/g,''))||0;try{sessionStorage.setItem('aurelLuxuryConfirmationData',JSON.stringify({config,paymentMethod:method,total,advance}))}catch(error){}const next=new URLSearchParams(params);next.delete('demo_outcome');next.set('status','new');next.set('payment_status',advance>0?'unpaid':'not_required');next.set('payment_method',method);window.location.href='booking-confirmation.html?'+next.toString()},Math.max(250,Number(config.simulatedProcessingDelay)||700))
  });
  $('backToProtection').href='booking-protection.html'+(params.size?'?'+params.toString():'');
  $('currentYear').textContent=new Date().getFullYear();document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()}));
  restoreForm();updateSummary();
})();
