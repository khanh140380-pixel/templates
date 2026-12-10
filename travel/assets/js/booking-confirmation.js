/* Static Travel Step 6 confirmation; renders only a completed Checkout session. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const summary = window.TravelBookingSummary;
  const params = new URLSearchParams(window.location.search);
  const previewMode = params.get('preview') === '1';
  const confirmationKey = 'roamTravelConfirmationData';
  if (previewMode) {
    params.set('pickupLocation','Portland Rental Center');
    params.set('returnLocation','Seattle Airport');
    params.set('pickupDate','2027-01-15');
    params.set('pickupTime','10:00');
    params.set('returnDate','2027-01-18');
    params.set('returnTime','10:00');
    params.set('vehicle','trailblazer-suv');
    params.set('extras',JSON.stringify([{id:2,qty:1}]));
    params.set('protectionPlan','1');
    params.set('voucherCode','ROADTRIP');
  }
  const extrasCatalog = [
    {id:1,name:'Child seat',isType:'included',price:0,priceType:'amount',pricePer:'booking'},
    {id:2,name:'GPS Navigation',isType:'optional',price:50,priceType:'amount',pricePer:'booking'},
    {id:3,name:'Extra Driver',isType:'optional',price:20,priceType:'amount',pricePer:'booking'},
    {id:4,name:'Refuel Service',isType:'optional',price:25,priceType:'amount',pricePer:'booking'}
  ];
  const plans = [
    {id:'1',name:'Collision Damage Waiver',price:50,priceType:'booking'},
    {id:'2',name:'Theft Protection',price:8,priceType:'day'},
    {id:'none',name:'No additional protection',price:0,priceType:'booking'}
  ];
  const statuses = {
    reservation:{
      new:{label:'New',title:'Your booking request is ready.',note:'Your request is waiting for the rental provider to confirm.'},
      confirmed:{label:'Confirmed',title:'Your booking is confirmed.',note:'This status is only displayed when it is supplied by a trusted booking state.'},
      cancelled:{label:'Cancelled',title:'This booking is cancelled.',note:'Contact the rental provider if you need help.'},
      not_confirmed:{label:'Not confirmed',title:'This booking is not confirmed.',note:'Contact the rental provider for assistance.'}
    },
    payment:{
      not_required:{label:'Not required',note:'This booking does not require an advance payment.'},
      unpaid:{label:'Unpaid',note:'An advance payment is due and remains unpaid.'},
      notpaid:{label:'Unpaid',note:'The payment remains unpaid.'},
      paid:{label:'Paid',note:'This status is only displayed when supplied by a trusted booking state.'},
      failed:{label:'Failed',note:'The payment attempt was not completed.'},
      cancelled:{label:'Cancelled',note:'The payment attempt was cancelled.'},
      not_authorized:{label:'Not authorized',note:'Payment authorization has not been recorded.'}
    }
  };
  const money = summary.money;

  function readSession(key) {
    try { return JSON.parse(sessionStorage.getItem(key) || 'null'); }
    catch (_) { return null; }
  }
  function hasCompleteTrip(trip,days,vehicle) {
    return Boolean(vehicle && days > 0 && trip.pickupLocation.trim() && trip.returnLocation.trim() && trip.pickupDate && trip.pickupTime && trip.returnDate && trip.returnTime);
  }
  function readSelections() {
    try {
      const value = JSON.parse(params.get('extras') || '[]');
      if (!Array.isArray(value)) return [];
      return value.map(item => ({id:Number(item?.id),qty:Number(item?.qty)}))
        .filter(item => Number.isSafeInteger(item.id) && Number.isSafeInteger(item.qty) && item.qty > 0 && extrasCatalog.some(extra => extra.id === item.id));
    } catch (_) { return []; }
  }
  function readCustomer() {
    return {
      first:checkout.c_fname || '',last:checkout.c_lname || '',email:checkout.c_email || '',phone:checkout.c_phone || '',
      address:[checkout.c_address,checkout.c_city,checkout.c_state,checkout.c_zip].filter(Boolean).join(', '),
      country:{US:'United States',CA:'Canada',GB:'United Kingdom',AU:'Australia',TH:'Thailand',OTHER:'Other'}[checkout.c_country] || '',
      isInvoice:Boolean(checkout.is_invoice),company:checkout.b_company || ''
    };
  }
  function showGate() {
    $('confirmationGate').hidden = false;
    $('confirmationContent').hidden = true;
    const query = params.toString();
    $('returnToCheckout').href = `booking-checkout.html${query ? `?${query}` : ''}`;
  }
  function showStatus(reservationStatus,paymentStatus) {
    const reservation = statuses.reservation[reservationStatus] || statuses.reservation.new;
    const payment = statuses.payment[paymentStatus] || statuses.payment.unpaid;
    $('confirmationStatusCard').dataset.reservationStatus = reservationStatus;
    $('confirmationStatusCard').dataset.paymentStatus = paymentStatus;
    $('confirmationStatusTitle').textContent = reservation.title;
    $('confirmationStatusMessage').textContent = previewMode
      ? 'Sample design preview with fictional trip and customer details. No reservation was created.'
      : reservation.note;
    $('bookingStatus').textContent = reservation.label;
    $('bookingStatusNote').textContent = previewMode
      ? 'Sample status only · awaiting provider confirmation.'
      : reservationStatus === 'new' ? 'Awaiting provider confirmation; no reservation was created.' : reservation.note;
    $('paymentStatus').textContent = payment.label;
    $('paymentStatusNote').textContent = payment.note;
    $('detailPaymentStatus').textContent = payment.label;
  }
  function renderCustomer(customer) {
    $('customerName').textContent = `${customer.first} ${customer.last}`.trim();
    $('customerEmail').textContent = customer.email;
    $('customerPhone').textContent = customer.phone;
    const address = [customer.address,customer.country].filter(Boolean).join(', ');
    $('customerAddressRow').hidden = !address;
    if (address) $('customerAddress').textContent = address;
    $('invoiceCompanyRow').hidden = !(customer.isInvoice && customer.company);
    if (customer.isInvoice && customer.company) $('invoiceCompany').textContent = customer.company;
  }
  function renderDetails(trip,days,confirmation,total) {
    const date = (value,time) => summary.displayDate ? summary.displayDate(value,time) : new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short'}).format(new Date(`${value}T${time}`));
    $('detailPickupLocation').textContent = trip.pickupLocation;
    $('detailPickupDate').textContent = date(trip.pickupDate,trip.pickupTime);
    $('detailReturnLocation').textContent = trip.returnLocation;
    $('detailReturnDate').textContent = date(trip.returnDate,trip.returnTime);
    $('detailDuration').textContent = `${days} ${days === 1 ? 'day' : 'days'}`;
    const paymentNames = {cash:'Pay in-store',bank:'Wire Transfer'};
    const method = paymentNames[confirmation.paymentMethod] || '—';
    const paid = Math.max(0,Number(confirmation.amountPaid) || 0);
    const balance = Math.max(0,total-paid);
    $('detailPaymentMethod').textContent = method;
    $('detailAmountPaid').textContent = money(paid);
    $('detailRemainingBalance').textContent = money(balance);
    $('summaryAmountPaid').textContent = money(paid);
    $('summaryRemainingBalance').textContent = money(balance);
    const extras = readSelections().map(item => {
      const extra = extrasCatalog.find(candidate => candidate.id === item.id);
      return extra ? {name:extra.name,qty:item.qty,total:extra.isType === 'included' ? 0 : Number(extra.price) * (extra.pricePer === 'day' ? days : 1) * item.qty} : null;
    }).filter(Boolean);
    const planId = params.get('protectionPlan') || 'none';
    const plan = plans.find(item => item.id === planId) || plans.find(item => item.id === 'none');
    const planTotal = !plan || plan.id === 'none' ? 0 : plan.priceType === 'day' ? plan.price * days : plan.price;
    const voucherCode = (params.get('voucherCode') || '').trim();
    const voucher = voucherCode ? {code:voucherCode,discount:null} : null;
    const compat = $('confirmationSummaryCompat');
    for (const id of ['summaryPickupLocation','summaryPickupDate','summaryReturnLocation','summaryReturnDate','summaryDuration','editTrip','editVehicle']) {
      if (!$(id)) {
        const element = document.createElement(id.startsWith('edit') ? 'a' : 'span');
        element.id = id;
        compat.append(element);
      }
    }
    summary.renderSummary({params,trip,vehicle,days,extras,extraTotal:extras.reduce((sum,item)=>sum+item.total,0),protection:{name:plan.name,total:planTotal,rateLabel:plan.id==='none'?'No additional plan':plan.priceType==='day'?`${money(plan.price)} per day · ${days} days`:`${money(plan.price)} one-time per booking`},voucher});
    const confirmedTotalText = $('currentSubtotal').textContent;
    const sharedTotal = confirmedTotalText === '—' ? total : Number(confirmedTotalText.replace(/[^\d.-]/g,''));
    const finalTotal = Number.isFinite(sharedTotal) ? sharedTotal : total;
    $('summaryAmountPaid').textContent = money(paid);
    $('summaryRemainingBalance').textContent = money(Math.max(0,finalTotal-paid));
    renderCustomer(readCustomer());
  }

  const previewCheckout = {
    c_fname:'Taylor',c_lname:'Sample',c_email:'taylor@example.test',c_phone:'+1 (555) 010-2048',
    c_address:'100 Sample Way',c_city:'Portland',c_state:'OR',c_zip:'97201',c_country:'US',
    is_invoice:false,b_company:'',payment_method:'cash'
  };
  const previewConfirmation = {
    completed:true,reference:'ROAM-DEMO-PREVIEW-001',bookingState:params.toString(),
    reservationStatus:'new',paymentStatus:'not_required',paymentMethod:'cash',
    estimatedTotal:304,amountPaid:0,remainingBalance:304
  };
  const checkout = previewMode ? previewCheckout : readSession('roamTravelCheckoutForm') || {};
  const confirmation = previewMode ? previewConfirmation : readSession(confirmationKey);
  const trip = summary.readTrip(params);
  const vehicle = summary.fleet.find(item => item.id === params.get('vehicle')) || null;
  const days = summary.durationDays(trip);
  const customer = readCustomer();
  const isCompleted = previewMode || Boolean(confirmation && confirmation.completed === true && confirmation.reference && confirmation.bookingState === params.toString());
  const hasCustomer = Boolean(customer.first.trim() && customer.last.trim() && customer.email.trim() && customer.phone.trim() && confirmation?.paymentMethod);

  if (!isCompleted || !hasCompleteTrip(trip,days,vehicle) || !hasCustomer) {
    showGate();
  } else {
    $('confirmationGate').hidden = true;
    $('confirmationContent').hidden = false;
    $('bookingReference').textContent = confirmation.reference;
    const reservationStatus = ['new','confirmed','cancelled','not_confirmed'].includes(confirmation.reservationStatus) ? confirmation.reservationStatus : 'new';
    const paymentStatus = ['not_required','unpaid','notpaid','paid','failed','cancelled','not_authorized'].includes(confirmation.paymentStatus) ? confirmation.paymentStatus : 'unpaid';
    const estimatedTotal = Number.isFinite(Number(confirmation.estimatedTotal)) ? Number(confirmation.estimatedTotal) : 0;
    showStatus(reservationStatus,paymentStatus);
    renderDetails(trip,days,confirmation,estimatedTotal);
  }

  $('currentYear').textContent = String(new Date().getFullYear());
  $('printConfirmation').addEventListener('click',() => { if (!$('confirmationContent').hidden) window.print(); });
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=$('mainNav');if(nav.classList.contains('show')&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(nav).hide();}));
})();
