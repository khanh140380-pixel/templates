(()=>{
  const form=document.getElementById('bookingForm');
  const pickup=document.getElementById('pickupDate');
  const pickupTime=document.getElementById('pickupTime');
  const returning=document.getElementById('returnDate');
  const returnTime=document.getElementById('returnTime');
  const message=document.getElementById('formMessage');
  const today=new Date();
  const localDate=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  if(pickup&&returning){
    const tomorrow=new Date(today);tomorrow.setDate(tomorrow.getDate()+1);
    const afterTomorrow=new Date(tomorrow);afterTomorrow.setDate(afterTomorrow.getDate()+1);
    pickup.min=localDate(today);pickup.value=localDate(tomorrow);
    returning.min=localDate(tomorrow);returning.value=localDate(afterTomorrow);
    if(pickupTime)pickupTime.value='10:00';if(returnTime)returnTime.value='10:00';
    pickup.addEventListener('change',()=>{returning.min=pickup.value;if(returning.value<=pickup.value){const next=new Date(`${pickup.value}T12:00:00`);next.setDate(next.getDate()+1);returning.value=localDate(next)}});
  }
  const year=document.getElementById('currentYear');if(year)year.textContent=new Date().getFullYear();
  form?.addEventListener('submit',event=>{
    event.preventDefault();message.classList.remove('is-success');
    const pickupLocation=document.getElementById('pickupLocation').value.trim();
    if(!pickupLocation){message.textContent='Please enter a pickup location.';document.getElementById('pickupLocation').focus();return}
    if(!pickup.value||!pickupTime.value||!returning.value||!returnTime.value){message.textContent='Please choose pickup and return dates and times.';return}
    const start=new Date(`${pickup.value}T${pickupTime.value}`);const end=new Date(`${returning.value}T${returnTime.value}`);
    if(start<new Date()){message.textContent='Pickup time must be in the future.';return}
    if(end<=start){message.textContent='Return must be after pickup.';return}
    message.classList.add('is-success');message.textContent='Your search details are ready. Connect this form to your booking service for live availability.';
  });
  document.querySelectorAll('#mainNav .nav-link').forEach(link=>link.addEventListener('click',()=>{const nav=document.getElementById('mainNav');if(nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()}));
})();
