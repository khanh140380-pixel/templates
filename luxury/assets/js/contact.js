(()=>{
  const form=document.getElementById('contactForm');
  const status=document.getElementById('formStatus');
  const fields=[
    {input:document.getElementById('contactName'),error:document.getElementById('nameError'),message:'Please enter your name.'},
    {input:document.getElementById('contactEmail'),error:document.getElementById('emailError'),message:'Enter a valid email address.'},
    {input:document.getElementById('contactMessage'),error:document.getElementById('messageError'),message:'Please include a message.'}
  ];
  const setError=(field,message)=>{const wrap=field.input.closest('.contact-field');wrap.classList.toggle('has-error',Boolean(message));field.input.setAttribute('aria-invalid',String(Boolean(message)));field.error.textContent=message||''};
  fields.forEach(field=>field.input.addEventListener('input',()=>{if(field.input.value.trim()&&field.input.checkValidity())setError(field,'');status.textContent='';status.className='form-status'}));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    status.textContent='';status.className='form-status';
    let firstInvalid=null;
    fields.forEach(field=>{const valid=field.input.value.trim()&&field.input.checkValidity();setError(field,valid?'':field.message);if(!valid&&!firstInvalid)firstInvalid=field.input});
    if(firstInvalid){status.textContent='Please review the highlighted fields and try again.';status.classList.add('is-error');firstInvalid.focus();return}
    const name=document.getElementById('contactName').value.trim();
    status.textContent=`Thank you, ${name}. Your message is ready. This static prototype does not send or store messages.`;
    status.classList.add('is-success');
  });
})();
