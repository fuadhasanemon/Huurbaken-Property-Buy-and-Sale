/** Dutch postcode: 4 digits (no leading 0), optional space, 2 letters. */
export const POSTCODE_RE = /^[1-9][0-9]{3}\s?[A-Za-z]{2}$/;
export const isPostcode = (v: string) => POSTCODE_RE.test(v.trim());
