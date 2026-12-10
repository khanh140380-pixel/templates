(() => {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  const pickupLocation = document.getElementById('pickupLocation');
  const returnLocation = document.getElementById('returnLocation');
  const pickupDate = document.getElementById('pickupDate');
  const pickupTime = document.getElementById('pickupTime');
  const returnDate = document.getElementById('returnDate');
  const returnTime = document.getElementById('returnTime');
  const pad = value => String(value).padStart(2, '0');
  const localDate = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const now = new Date();
  const pickupDefault = new Date(now);
  pickupDefault.setDate(pickupDefault.getDate() + 1);
  pickupDefault.setHours(10, 0, 0, 0);
  const returnDefault = new Date(pickupDefault);
  returnDefault.setDate(returnDefault.getDate() + 2);
  pickupDate.min = localDate(now);
  pickupDate.value = localDate(pickupDefault);
  pickupTime.value = '10:00';
  returnDate.min = pickupDate.value;
  returnDate.value = localDate(returnDefault);
  returnTime.value = '10:00';

  pickupDate.addEventListener('change', () => {
    returnDate.min = pickupDate.value;
    if (returnDate.value < pickupDate.value) returnDate.value = pickupDate.value;
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const pickupAt = new Date(`${pickupDate.value}T${pickupTime.value}`);
    const returnAt = new Date(`${returnDate.value}T${returnTime.value}`);
    if (pickupAt <= new Date()) {
      pickupDate.setCustomValidity('Choose a pickup time in the future.');
      pickupDate.reportValidity();
      pickupDate.setCustomValidity('');
      return;
    }
    if (returnAt <= pickupAt) {
      returnDate.setCustomValidity('Return must be after pickup.');
      returnDate.reportValidity();
      returnDate.setCustomValidity('');
      return;
    }
    const effectiveReturnLocation = returnLocation.value.trim() || pickupLocation.value.trim();
    const bookingParams = new URLSearchParams({
      pickupLocation: pickupLocation.value.trim(),
      returnLocation: effectiveReturnLocation,
      pickupDate: pickupDate.value,
      pickupTime: pickupTime.value,
      returnDate: returnDate.value,
      returnTime: returnTime.value
    });
    const selectedVehicle = new URLSearchParams(window.location.search).get('vehicle');
    if (selectedVehicle) bookingParams.set('vehicle', selectedVehicle);
    window.location.href = `booking.html?${bookingParams.toString()}`;
  });
})();
