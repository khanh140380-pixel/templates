/* Static Travel Step 5 behavior. Personal fields stay in session storage and never enter the URL. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const summary = window.TravelBookingSummary;
  const form = $('checkoutForm');
  const params = new URLSearchParams(window.location.search);
  const trip = summary.readTrip(params);
  const vehicle = summary.fleet.find(item => item.id === params.get('vehicle')) || null;
  const days = summary.durationDays(trip);
  const extrasCatalog = [
    {id:1,name:'Child seat',isType:'included',price:0,priceType:'amount',pricePer:'booking'},
    {id:2,name:'GPS Navigation',isType:'optional',price:50,priceType:'amount',pricePer:'booking'},
    {id:3,name:'Extra Driver',isType:'optional',price:20,priceType:'amount',pricePer:'booking'},
    {id:4,name:'Refuel Service',isType:'optional',price:25,priceType:'amount',pricePer:'booking'}
  ];
  const protectionPlans = [
    {id:'1',name:'Collision Damage Waiver',price:50,priceType:'booking'},
    {id:'2',name:'Theft Protection',price:8,priceType:'day'},
    {id:'none',name:'No additional protection',price:0,priceType:'booking'}
  ];
  // Mirrors the application seed defaults. Other supported modes can be previewed by changing this static config only.
  const checkoutConfig = window.TravelCheckoutConfig || {advancePayment:'none',advancePaymentAmount:0,termsAcceptance:'signature'};
  const sessionKey = 'roamTravelCheckoutForm';
  const money = summary.money;
  const extraParam = params.get('extras') || '[]';
  let isSigned = false;

  function readExtras() {
    try {
      const parsed = JSON.parse(extraParam);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(item => ({id:Number(item?.id),qty:Number(item?.qty)}))
        .filter(item => Number.isSafeInteger(item.id) && Number.isSafeInteger(item.qty) && item.qty > 0 && extrasCatalog.some(extra => extra.id === item.id));
    } catch (_) { return []; }
  }
  function calcExtra(extra, qty) {
    if (extra.isType === 'included') return 0;
    const base = extra.priceType === 'percent' ? (vehicle ? vehicle.price * Number(extra.price) / 100 : 0) : Number(extra.price);
    return base * (extra.pricePer === 'day' ? days : 1) * qty;
  }
  function getProtection() {
    const id = params.get('protectionPlan') || 'none';
    const plan = protectionPlans.find(item => item.id === id);
    if (!plan || plan.id === 'none') return {name:'No additional protection',total:0,rateLabel:'No additional plan'};
    const total = plan.priceType === 'day' ? (days ? plan.price * days : null) : plan.priceType === 'percent' ? (vehicle && days ? vehicle.price * days * plan.price / 100 : null) : plan.price;
    const rateLabel = plan.priceType === 'day' ? `${money(plan.price)} per day${days ? ` · ${days} days` : ''}` : `${money(plan.price)} one-time per booking`;
    return {name:plan.name,total,rateLabel};
  }
  function hasTrip() {
    return Boolean(trip.pickupLocation.trim() && trip.returnLocation.trim() && trip.pickupDate && trip.pickupTime && trip.returnDate && trip.returnTime && days > 0);
  }
  function bookingQuery() {
    const query = params.toString();
    return query ? `?${query}` : '';
  }
  function restoreForm() {
    try {
      const values = JSON.parse(sessionStorage.getItem(sessionKey) || '{}');
      form.querySelectorAll('[name]').forEach(field => {
        if (!(field.name in values)) return;
        if (field.type === 'radio') field.checked = values[field.name] === field.value;
        else if (field.type === 'checkbox') field.checked = Boolean(values[field.name]);
        else if (field.type !== 'hidden') field.value = values[field.name];
      });
    } catch (_) { /* Private browsing can disable storage; the form still works for the current visit. */ }
    syncConditionalFields();
    if ($('signature').value) { isSigned = true; drawSavedSignature($('signature').value); }
  }
  function saveForm() {
    try {
      const values = {};
      form.querySelectorAll('[name]').forEach(field => {
        if (field.type === 'radio') { if (field.checked) values[field.name] = field.value; }
        else if (field.type === 'checkbox') values[field.name] = field.checked;
        else if (field.id !== 'signature') values[field.name] = field.value;
      });
      values.signature = $('signature').value;
      sessionStorage.setItem(sessionKey, JSON.stringify(values));
    } catch (_) { /* Keep interaction available when storage is unavailable. */ }
  }
  function syncConditionalFields() {
    const invoice = $('invoiceToggle').checked;
    $('invoiceFields').hidden = !invoice;
    $('companyName').required = invoice;
    if (!invoice) $('companyName').value = '';
    const signatureMode = checkoutConfig.termsAcceptance === 'signature';
    $('signatureWrap').hidden = !signatureMode;
    $('termsCheckboxRow').hidden = signatureMode;
    $('agreeTerms').required = !signatureMode;
    if (!signatureMode) isSigned = false;
  }
  function updatePaymentAppearance() {
    document.querySelectorAll('[data-payment-choice]').forEach(label => {
      label.classList.toggle('is-selected', Boolean(label.querySelector('input')?.checked));
    });
  }
  function amountDue(total) {
    const amount = Number(checkoutConfig.advancePaymentAmount) || 0;
    switch (checkoutConfig.advancePayment) {
      case 'full': return total;
      case 'amount': return Math.min(total, Math.max(0, amount));
      case 'percent': return total * Math.min(100, Math.max(0, amount)) / 100;
      default: return 0;
    }
  }
  function renderSummary() {
    const selectedExtras = readExtras().map(item => {
      const extra = extrasCatalog.find(candidate => candidate.id === item.id);
      return extra ? {name:extra.name,qty:item.qty,total:calcExtra(extra,item.qty)} : null;
    }).filter(Boolean);
    const extrasTotal = selectedExtras.reduce((total,item) => total + item.total, 0);
    const voucherCode = (params.get('voucherCode') || '').trim();
    const protection = getProtection();
    summary.renderSummary({params,trip,vehicle,days,extras:selectedExtras,extraTotal:extrasTotal,protection,voucher:voucherCode ? {code:voucherCode,discount:null} : null});
    const totalText = $('currentSubtotal').textContent;
    const total = totalText === '—' ? null : Number(totalText.replace(/[^\d.-]/g,''));
    const due = Number.isFinite(total) ? amountDue(total) : null;
    $('amountPayableNow').textContent = due === null ? '—' : money(due);
    $('remainingBalance').textContent = due === null ? '—' : money(Math.max(0,total-due));
    const mode = checkoutConfig.advancePayment;
    const settingDescription = mode === 'none' ? 'No advance payment is configured in the seeded sample; the full estimate remains payable later.'
      : mode === 'full' ? 'The sample configuration requests the full estimated total in advance.'
      : mode === 'amount' ? `${money(checkoutConfig.advancePaymentAmount)} fixed advance amount is configured in the sample.`
      : `${Number(checkoutConfig.advancePaymentAmount)||0}% advance payment is configured in the sample.`;
    $('advancePaymentNote').textContent = `${settingDescription} No payment is collected in this prototype.`;
    $('advancePaymentNoteSummary').textContent = `${settingDescription} Actual taxes, voucher validity, and location/service charges are not calculated here.`;
    const notice = $('bookingContextNotice');
    if (!vehicle) { notice.textContent = 'Vehicle information is missing. Return to Step 2 to choose a ride.'; notice.hidden = false; }
    else if (!hasTrip()) { notice.textContent = 'Trip details are incomplete. Return to Step 1 to restore pickup and return locations, dates, and times.'; notice.hidden = false; }
    else { notice.textContent = ''; notice.hidden = true; }
  }
  function formReady() {
    const termsReady = checkoutConfig.termsAcceptance === 'signature' ? isSigned : $('agreeTerms').checked;
    return Boolean(vehicle && hasTrip() && form.checkValidity() && termsReady);
  }
  function updateCompletion() {
    const ready = formReady();
    $('completeBooking').disabled = !ready;
    $('checkoutRequirement').hidden = ready;
    if (!ready && (!vehicle || !hasTrip())) return;
    if (!ready) $('checkoutRequirement').textContent = 'Complete the required customer fields, select a payment method, and accept the rental terms to continue.';
  }
  function updateFieldErrors(show) {
    form.querySelectorAll('.checkout-field').forEach(field => {
      const input = field.querySelector('input,select,textarea');
      if (!input) return;
      const invalid = show && !input.checkValidity();
      field.classList.toggle('has-error',invalid);
      if (input.type !== 'radio' && input.type !== 'checkbox') input.setAttribute('aria-invalid',String(invalid));
    });
    const signatureInvalid = show && checkoutConfig.termsAcceptance === 'signature' && !isSigned;
    $('signatureWrap').classList.toggle('has-error',signatureInvalid);
    $('signatureError').hidden = !signatureInvalid;
  }
  function showFeedback(message,isError=false) {
    const feedback = $('checkoutFeedback');
    feedback.textContent = message;
    feedback.hidden = !message;
    feedback.classList.toggle('is-error',isError);
  }
  function saveSignature() {
    $('signature').value = isSigned ? $('signaturePad').toDataURL('image/png') : '';
    $('signatureError').hidden = true;
    $('signatureWrap').classList.remove('has-error');
    saveForm(); updateCompletion();
  }
  function drawSavedSignature(dataUrl) {
    const image = new Image();
    image.onload = () => { const canvas=$('signaturePad'),ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height); };
    image.src = dataUrl;
  }

  $('backToProtection').href = `booking-protection.html${bookingQuery()}`;
  $('currentYear').textContent = String(new Date().getFullYear());
  restoreForm();
  renderSummary();
  updatePaymentAppearance();

  form.addEventListener('input',() => { updateFieldErrors(false); showFeedback(''); saveForm(); updateCompletion(); });
  form.addEventListener('change',() => { syncConditionalFields(); updatePaymentAppearance(); updateFieldErrors(false); showFeedback(''); saveForm(); updateCompletion(); });
  $('clearSignature').addEventListener('click',() => {
    const canvas=$('signaturePad');canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);isSigned=false;saveSignature();
  });
  const canvas=$('signaturePad'),ctx=canvas.getContext('2d');
  let drawing=false;
  function point(event){const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height};}
  canvas.addEventListener('pointerdown',event=>{drawing=true;canvas.setPointerCapture(event.pointerId);const p=point(event);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#26332d';event.preventDefault();});
  canvas.addEventListener('pointermove',event=>{if(!drawing)return;const p=point(event);ctx.lineTo(p.x,p.y);ctx.stroke();isSigned=true;event.preventDefault();});
  const endDrawing=()=>{if(!drawing)return;drawing=false;ctx.closePath();saveSignature();};
  canvas.addEventListener('pointerup',endDrawing);canvas.addEventListener('pointercancel',endDrawing);canvas.addEventListener('lostpointercapture',endDrawing);

  $('completeBooking').addEventListener('click',() => {
    if ($('completeBooking').disabled) return;
    updateFieldErrors(true);
    if (!form.checkValidity() || !formReady()) {
      showFeedback('Please review the highlighted fields and complete the rental terms before continuing.',true);
      form.reportValidity(); updateCompletion(); return;
    }
    saveForm();
    const estimatedTotal = Number(($('currentSubtotal').textContent || '').replace(/[^\d.-]/g,'')) || 0;
    const dueNow = Number(($('amountPayableNow').textContent || '').replace(/[^\d.-]/g,'')) || 0;
    const paymentMethod = form.querySelector('input[name="payment_method"]:checked')?.value || '';
    const reference = `ROAM-DEMO-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
    const confirmation = {
      completed:true,
      reference,
      bookingState:params.toString(),
      reservationStatus:'new',
      paymentStatus:dueNow > 0 ? 'unpaid' : 'not_required',
      paymentMethod,
      estimatedTotal,
      amountPaid:0,
      remainingBalance:estimatedTotal,
      completedAt:new Date().toISOString()
    };
    try {
      sessionStorage.setItem('roamTravelConfirmationData',JSON.stringify(confirmation));
    } catch (_) {
      showFeedback('This browser session cannot save the checkout preview, so the confirmation page cannot be opened safely.',true);
      return;
    }
    const query = params.toString();
    window.location.href = `booking-confirmation.html${query ? `?${query}` : ''}`;
  });
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show')&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(nav).hide();}));
  updateCompletion();
})();
