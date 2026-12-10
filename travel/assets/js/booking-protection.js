/* Standalone Travel Booking Step 4 protection and voucher preview. */
(() => {
  const $=id=>document.getElementById(id);
  const summary=window.TravelBookingSummary;
  const plans=[
    {id:'1',name:'Collision Damage Waiver',description:'The sample plan describes protection if the vehicle bodywork is damaged, subject to rental terms and exclusions.',price:50,priceType:'booking',icon:'fa-car-burst',details:['Vandalism is listed in the sample plan description','Third-party damage is listed in the sample plan description','Sample coverage limit shown: up to $5,000']},
    {id:'2',name:'Theft Protection',description:'The sample plan describes additional protection relating to theft, subject to rental terms and exclusions.',price:8,priceType:'day',icon:'fa-shield-halved',details:['Responsibility for covered stolen vehicle parts is described','Interior damage is listed in the sample plan description','Sample coverage limit shown: up to $3,000']},
    {id:'none',name:'No additional protection',description:'Continue with the vehicle and extras already selected, without adding a protection plan.',price:0,priceType:'booking',icon:'fa-circle-minus',details:['No protection plan charge is added to this sample estimate','Rental terms still apply']}
  ];
  // The Step 3 catalog is private to that page script; this small lookup keeps Step 4 estimates aligned without changing Step 3.
  const extrasCatalog=[
    {id:1,name:'Child seat',isType:'included',price:0,priceType:'amount',pricePer:'booking'},
    {id:2,name:'GPS Navigation',isType:'optional',price:50,priceType:'amount',pricePer:'booking'},
    {id:3,name:'Extra Driver',isType:'optional',price:20,priceType:'amount',pricePer:'booking'},
    {id:4,name:'Refuel Service',isType:'optional',price:25,priceType:'amount',pricePer:'booking'}
  ];
  const params=new URLSearchParams(window.location.search);
  const trip=summary.readTrip(params);
  const vehicle=summary.fleet.find(item=>item.id===params.get('vehicle'))||null;
  const days=summary.durationDays(trip);
  const choices=$('protectionOptions');
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const money=summary.money;
  let selectedPlan=plans.find(plan=>plan.id===params.get('protectionPlan'))||plans.find(plan=>plan.id==='none')||null;
  let appliedVoucherCode=(params.get('voucherCode')||'').trim();

  function readExtras(){
    try{
      const parsed=JSON.parse(params.get('extras')||'[]');
      if(!Array.isArray(parsed))return [];
      return parsed.map(item=>({id:Number(item?.id),qty:Number(item?.qty)})).filter(item=>Number.isSafeInteger(item.id)&&Number.isSafeInteger(item.qty)&&item.qty>0&&extrasCatalog.some(extra=>extra.id===item.id));
    }catch(_){return [];}
  }
  function extraAmount(extra,qty){
    if(extra.isType==='included')return 0;
    const base=extra.priceType==='percent'?(vehicle?vehicle.price*Number(extra.price)/100:0):Number(extra.price);
    return base*(extra.pricePer==='day'?days:1)*qty;
  }
  function selectedExtras(){
    return readExtras().map(item=>({extra:extrasCatalog.find(extra=>extra.id===item.id),qty:item.qty})).filter(item=>item.extra);
  }
  function vehicleTotal(){return vehicle&&days?vehicle.price*days:0;}
  function planTotal(plan){
    if(!plan||plan.id==='none')return 0;
    if(plan.priceType==='day')return days?Number(plan.price)*days:null;
    if(plan.priceType==='percent')return vehicle&&days?vehicleTotal()*Number(plan.price)/100:null;
    return Number(plan.price);
  }
  function planRateLabel(plan){
    if(!plan||plan.id==='none')return 'No additional plan';
    if(plan.priceType==='day')return `${money(plan.price)} per day · ${days?`${days} ${days===1?'day':'days'}`:'trip dates needed'}`;
    if(plan.priceType==='percent')return `${Number(plan.price)}% of vehicle rental`;
    return `${money(plan.price)} one-time per booking`;
  }
  function planUnit(plan){
    if(plan.id==='none')return 'No additional charge';
    if(plan.priceType==='day')return `per rental day${days?` · ${days} days: ${money(planTotal(plan))} estimate`:''}`;
    if(plan.priceType==='percent')return 'of vehicle rental';
    return 'one-time per booking';
  }
  function syncState(){
    if(selectedPlan&&selectedPlan.id!=='none')params.set('protectionPlan',selectedPlan.id);else params.delete('protectionPlan');
    if(appliedVoucherCode)params.set('voucherCode',appliedVoucherCode);else params.delete('voucherCode');
    const query=params.toString(),suffix=query?`?${query}`:'';
    window.history.replaceState(null,'',`${window.location.pathname}${suffix}`);
    $('backToExtras').href=`booking-extras.html${suffix}`;
  }
  function renderPlans(){
    const selectable=plans.filter(plan=>plan.id!=='none');
    $('planCount').textContent=`${selectable.length} optional ${selectable.length===1?'plan':'plans'}`;
    choices.hidden=plans.length===0;
    $('protectionEmpty').hidden=plans.length!==0;
    choices.innerHTML=plans.map(plan=>{
      const selected=selectedPlan&&selectedPlan.id===plan.id;
      const price=plan.id==='none'?'$0.00':plan.priceType==='percent'?`${Number(plan.price)}%`:money(plan.price);
      return `<label class="protection-card${selected?' is-selected':''}" data-plan-card="${escapeHtml(plan.id)}" for="plan-${escapeHtml(plan.id)}"><input id="plan-${escapeHtml(plan.id)}" type="radio" name="protectionPlan" value="${escapeHtml(plan.id)}" aria-label="${escapeHtml(plan.name)}"${selected?' checked':''}><span class="protection-card-icon"><i class="fa-solid ${escapeHtml(plan.icon)}" aria-hidden="true"></i></span><span class="protection-card-copy"><span class="protection-card-top"><span class="protection-card-heading"><h3>${escapeHtml(plan.name)}</h3>${selected?'<span class="protection-selected-badge"><i class="fa-solid fa-check" aria-hidden="true"></i> Selected</span>':''}</span><span class="protection-price"><strong>${price}</strong><small>${escapeHtml(planUnit(plan))}</small></span></span><p>${escapeHtml(plan.description)}</p><ul>${plan.details.map(item=>`<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${escapeHtml(item)}</span></li>`).join('')}</ul></span></label>`;
    }).join('');
  }
  function renderVoucher(){
    const applied=Boolean(appliedVoucherCode);
    $('voucherEntry').hidden=applied;
    $('voucherApplied').hidden=!applied;
    $('appliedVoucherCode').textContent=applied?appliedVoucherCode:'';
    if(applied){$('voucherCodeInput').value=appliedVoucherCode;clearVoucherFeedback();}
    else{ $('voucherCodeInput').value='';clearVoucherFeedback(); }
  }
  function showVoucherFeedback(message,isError){
    const feedback=$('voucherFeedback');feedback.textContent=message;feedback.hidden=!message;feedback.classList.toggle('is-error',Boolean(isError));
    $('voucherCodeInput').setAttribute('aria-invalid',isError?'true':'false');
  }
  function clearVoucherFeedback(){showVoucherFeedback('',false);}
  function renderSummary(){
    const chosen=selectedExtras().map(({extra,qty})=>({name:extra.name,qty,total:extraAmount(extra,qty)}));
    const extrasTotal=chosen.reduce((total,item)=>total+item.total,0);
    const selectedPlanSummary=selectedPlan?{name:selectedPlan.name,total:planTotal(selectedPlan),rateLabel:planRateLabel(selectedPlan)}:null;
    summary.renderSummary({params,trip,vehicle,days,extras:chosen,extraTotal:extrasTotal,protection:selectedPlanSummary,voucher:appliedVoucherCode?{code:appliedVoucherCode,discount:null}:null});
    let notice=$('bookingContextNotice');
    if(!notice){notice=document.createElement('p');notice.id='bookingContextNotice';notice.className='summary-missing-note';$('summaryDuration').closest('dl').insertAdjacentElement('afterend',notice);}
    const hasTrip=Boolean(trip.pickupLocation.trim()&&trip.returnLocation.trim()&&trip.pickupDate&&trip.pickupTime&&trip.returnDate&&trip.returnTime&&days>0);
    const canContinue=Boolean(vehicle&&hasTrip&&selectedPlan);
    $('continueCheckout').disabled=!canContinue;
    $('continueRequirement').hidden=canContinue;
    if(!vehicle){notice.textContent='Vehicle information is missing. Return to Step 2 to choose a ride.';notice.hidden=false;}
    else if(!hasTrip){notice.textContent='Complete pickup and return locations, dates, and times in Step 1 to see a rental estimate.';notice.hidden=false;}
    else{notice.hidden=true;notice.textContent='';}
  }
  function update(){syncState();renderPlans();renderVoucher();renderSummary();}

  choices.addEventListener('change',event=>{
    const input=event.target.closest('input[name="protectionPlan"]');
    if(!input)return;
    selectedPlan=plans.find(plan=>plan.id===input.value)||plans.find(plan=>plan.id==='none')||null;
    update();
  });
  $('applyVoucher').addEventListener('click',()=>{
    const code=$('voucherCodeInput').value.trim();
    if(!code){showVoucherFeedback('Enter a voucher code.',true);$('voucherCodeInput').focus();return;}
    if(code.length>100){showVoucherFeedback('Voucher codes can contain up to 100 characters.',true);$('voucherCodeInput').focus();return;}
    appliedVoucherCode=code;
    update();
  });
  $('voucherCodeInput').addEventListener('input',clearVoucherFeedback);
  $('voucherCodeInput').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('applyVoucher').click();}});
  $('removeVoucher').addEventListener('click',()=>{appliedVoucherCode='';update();$('voucherCodeInput').focus();});
  $('continueCheckout').addEventListener('click',()=>{
    if($('continueCheckout').disabled)return;
    syncState();const query=params.toString();window.location.href=`booking-checkout.html${query?`?${query}`:''}`;
  });
  $('currentYear').textContent=String(new Date().getFullYear());
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide();}));
  update();
})();
