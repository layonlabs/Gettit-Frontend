export const NON_DIGIT_PATTERN = /[^0-9]/g;

export const MOBILE_PATTERN = /^[6-9][0-9]{9}$/;

export const PHONE_PREFIX_PATTERN = /^(?:91|0)(?=[0-9]{10}$)/;

export const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const GOOGLE_MAPS_LINK_PATTERN = /^https:\/\/(maps\.app\.goo\.gl\/|goo\.gl\/maps|(www\.)?google\.(com|co\.in)\/maps|maps\.google\.(com|co\.in))/;

export const WHITESPACE_PATTERN = /\s+/g;

export const PRICE_PATTERN = /^[0-9]{1,6}(\.[0-9]{1,2})?$/;

export const NOT_PRICE_PATTERN = /[^0-9.]/g;

export const PRICE_TYPING_PATTERN = /^[0-9]{0,6}(\.[0-9]{0,2})?$/;

export const PLAIN_WORD_START_PATTERN = /^[A-Z](?=[a-z])/;

export const WHOLE_NUMBER_PATTERN = /^[0-9]{1,6}$/;
