/* Existing status values used by the booking flow, presented as static demo states. */
window.aurelConfirmationStates={
  reservation:{
    new:{label:'New',title:'Your booking is awaiting confirmation',note:'This sample request has not been confirmed by a rental provider.'},
    confirmed:{label:'Confirmed',title:'Your booking is confirmed',note:'This sample state represents a confirmed reservation.'},
    cancelled:{label:'Cancelled',title:'This booking is cancelled',note:'This sample state represents a cancelled reservation.'},
    not_confirmed:{label:'Not confirmed',title:'This booking is not confirmed',note:'Please contact the rental provider for assistance.'}
  },
  payment:{
    not_required:{label:'Not required',note:'No advance payment is due in this sample.'},
    unpaid:{label:'Unpaid',note:'The sample advance payment has not been recorded.'},
    notpaid:{label:'Unpaid',note:'The sample advance payment has not been recorded.'},
    paid:{label:'Paid',note:'This sample state represents a recorded payment.'},
    failed:{label:'Failed',note:'The sample payment attempt was not completed.'},
    cancelled:{label:'Cancelled',note:'The sample payment attempt was cancelled.'}
  }
};
