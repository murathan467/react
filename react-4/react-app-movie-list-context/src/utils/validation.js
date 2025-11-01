export function isEmail(value) {
  var re = /\S+@\S+\.\S+/;
  return re.test(value);
}

export function isEmpty(value) {
  return value.trim() != "";
}

export function hasMinLength(value, minlenght) {
  return value.length >= minlenght;
}

export function isEquals(value, valueToCompare) {
  return value === valueToCompare;
}
