(() => {
  const form = document.getElementById('travelBookingForm');
  if (!form) return;

  const fields = Object.fromEntries(['pickupLocation', 'returnLocation', 'pickupDate', 'pickupTime', 'returnDate', 'returnTime']
    .map(name => [name, document.getElementById(name)]));
  const feedback = document.getElementById('bookingFeedback');
  const params = new URLSearchParams(window.location.search);
  const storageKey = 'roamTravelBookingStep1';
  const aliases = {
    pickupLocation: ['pickupLocation', 'pickup_location', 'pickup', 'location'],
    returnLocation: ['returnLocation', 'return_location', 'dropoffLocation', 'dropoff_location', 'return'],
    pickupDate: ['pickupDate', 'pickup_date'],
    pickupTime: ['pickupTime', 'pickup_time'],
    returnDate: ['returnDate', 'return_date'],
    returnTime: ['returnTime', 'return_time']
  };
  const firstParam = names => {
    for (const name of names) if (params.has(name)) return params.get(name) || '';
    return null;
  };
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}') || {}; } catch (_) { saved = {}; }
  const state = { ...saved };
  for (const [name, names] of Object.entries(aliases)) {
    const value = firstParam(names);
    if (value !== null) state[name] = value;
  }
  const vehicleId = params.get('vehicle') || saved.vehicle || '';
  const typeId = params.get('type_id') || saved.type_id || '';
  const pad = value => String(value).padStart(2, '0');
  const dateString = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);
  const returnDefault = new Date(tomorrow);
  returnDefault.setDate(returnDefault.getDate() + 2);

  fields.pickupLocation.value = state.pickupLocation || '';
  fields.returnLocation.value = state.returnLocation || '';
  fields.pickupDate.value = state.pickupDate || dateString(tomorrow);
  fields.pickupTime.value = state.pickupTime || '10:00';
  fields.returnDate.value = state.returnDate || dateString(returnDefault);
  fields.returnTime.value = state.returnTime || '10:00';
  fields.pickupDate.min = dateString(now);
  fields.returnDate.min = fields.pickupDate.value;
  if (vehicleId) state.vehicle = vehicleId;
  if (typeId) state.type_id = typeId;

  const clearError = field => {
    field.removeAttribute('aria-invalid');
    const error = document.querySelector(`[data-error-for="${field.id}"]`);
    if (error) error.textContent = '';
  };
  const showError = (field, message) => {
    field.setAttribute('aria-invalid', 'true');
    const error = document.querySelector(`[data-error-for="${field.id}"]`);
    if (error) error.textContent = message;
  };
  Object.values(fields).forEach(field => field.addEventListener('input', () => {
    clearError(field);
    if (feedback) feedback.textContent = '';
  }));
  fields.pickupDate.addEventListener('change', () => {
    fields.returnDate.min = fields.pickupDate.value;
    if (fields.returnDate.value && fields.returnDate.value < fields.pickupDate.value) {
      fields.returnDate.value = fields.pickupDate.value;
    }
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    Object.values(fields).forEach(clearError);
    if (feedback) feedback.textContent = '';

    let firstInvalid = null;
    for (const name of ['pickupLocation', 'pickupDate', 'pickupTime', 'returnDate', 'returnTime']) {
      if (!fields[name].value.trim()) {
        showError(fields[name], 'Please complete this field.');
        if (!firstInvalid) firstInvalid = fields[name];
      }
    }
    if (firstInvalid) {
      if (feedback) feedback.textContent = 'Please complete the required trip details.';
      firstInvalid.focus();
      return;
    }

    const pickupAt = new Date(`${fields.pickupDate.value}T${fields.pickupTime.value}`);
    const returnAt = new Date(`${fields.returnDate.value}T${fields.returnTime.value}`);
    const nowAt = new Date();
    if (Number.isNaN(pickupAt.getTime()) || pickupAt <= nowAt) {
      showError(fields.pickupDate, 'Choose a pickup time in the future.');
      fields.pickupDate.focus();
      if (feedback) feedback.textContent = 'The pickup date and time must be in the future.';
      return;
    }
    if (Number.isNaN(returnAt.getTime()) || returnAt <= pickupAt) {
      showError(fields.returnDate, 'Return must be after pickup.');
      fields.returnDate.focus();
      if (feedback) feedback.textContent = 'Choose a return time that is after pickup.';
      return;
    }

    const effectiveReturn = fields.returnLocation.value.trim() || fields.pickupLocation.value.trim();
    const booking = {
      pickupLocation: fields.pickupLocation.value.trim(),
      returnLocation: effectiveReturn,
      pickupDate: fields.pickupDate.value,
      pickupTime: fields.pickupTime.value,
      returnDate: fields.returnDate.value,
      returnTime: fields.returnTime.value
    };
    if (vehicleId) booking.vehicle = vehicleId;
    if (typeId) booking.type_id = typeId;
    try { sessionStorage.setItem(storageKey, JSON.stringify(booking)); } catch (_) { /* Query string still carries the trip. */ }
    const next = new URLSearchParams(booking);
    window.location.href = `booking-vehicles.html?${next.toString()}`;
  });
})();
