export const required = (value) => {
  return value ? undefined : 'This field is required';
};

export const minLength = (min) => (value) => {
  return value && value.length < min
    ? `Must be at least ${min} characters`
    : undefined;
};

export const maxLength = (max) => (value) => {
  return value && value.length > max
    ? `Must be no more than ${max} characters`
    : undefined;
};

export const email = (value) => {
  return value && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)
    ? 'Invalid email address'
    : undefined;
};

export const phone = (value) => {
  return value && !/^\+?[1-9]\d{1,14}$/.test(value)
    ? 'Invalid phone number'
    : undefined;
};

export const matches = (field, fieldName) => (value, allValues) => {
  return value !== allValues[field]
    ? `Does not match ${fieldName}`
    : undefined;
};

export const composeValidators = (...validators) => (value) => {
  return validators.reduce((error, validator) => error || validator(value), undefined);
};
