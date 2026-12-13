/**
 * Normalize and validate a 10-digit Indian mobile number, matching website `Ls()`.
 * Returns the 10-digit string if valid, or null otherwise.
 */
export function normalizeIndianMobile(value) {
  let digits = String(value ?? '').replace(/[\s\-()+.]/g, '');
  if (!/^\d+$/.test(digits)) {
    return null;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function isValidEmail(value) {
  if (!value || typeof value !== 'string') {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidPincode(value) {
  const trimmed = String(value ?? '').trim();
  return /^\d{6}$/.test(trimmed);
}

/**
 * Validate checkout booking customer details, matching website `dy()`.
 */
export function validateBookingForm(form = {}) {
  const errors = {};
  const name = String(form.name ?? '').trim();
  const pincode = String(form.pincode ?? '').trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!normalizeIndianMobile(form.mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (pincode && !isValidPincode(pincode)) {
    errors.pincode = 'Enter a valid 6-digit PIN code.';
  }
  return errors;
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export function validateRegisterForm({ name, email, mobile, password, confirmPassword }) {
  const errors = {};
  if (String(name ?? '').trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!normalizeIndianMobile(mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateAddressForm(address = {}) {
  const errors = {};
  if (String(address.fullName ?? '').trim().length < 2) {
    errors.fullName = 'Please enter recipient name.';
  }
  if (!normalizeIndianMobile(address.mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (String(address.street ?? '').trim().length < 5) {
    errors.street = 'Please enter flat, building, and street details.';
  }
  if (String(address.city ?? '').trim().length < 2) {
    errors.city = 'Please enter city.';
  }
  if (String(address.state ?? '').trim().length < 2) {
    errors.state = 'Please enter state.';
  }
  if (!isValidPincode(address.pincode)) {
    errors.pincode = 'Enter a valid 6-digit PIN code.';
  }
  return errors;
}
