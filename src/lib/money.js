import { useEffect, useState } from "react";

import { LOCAL_KEYS, readLocal, writeLocal } from "./storage";

/**
 * All money in the database is stored in INR. The navbar currency switch only
 * changes how a number is *displayed* — `place_order()` always charges INR.
 */
export const CURRENCIES = {
  INR: { code: "INR", symbol: "₹", rate: 1, locale: "en-IN", label: "Indian Rupee" },
  USD: { code: "USD", symbol: "$", rate: 0.012, locale: "en-US", label: "US Dollar" },
  EUR: { code: "EUR", symbol: "€", rate: 0.011, locale: "de-DE", label: "Euro" },
};

const DEFAULT_CURRENCY = "INR";
const SYMBOLS = /[₹$€\s,]/g;

/** 1234.5 | "1234.50" | "₹1,234.50" -> 1234.5 */
export function toNumber(value) {
  if (value === null || value === undefined) return 0;
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  const n = parseFloat(String(value).replace(SYMBOLS, ""));
  return Number.isFinite(n) ? n : 0;
}

const isKnown = (code) => Object.hasOwn(CURRENCIES, code);

function readStored() {
  const saved = readLocal(LOCAL_KEYS.currency, DEFAULT_CURRENCY);
  return isKnown(saved) ? saved : DEFAULT_CURRENCY;
}

// A tiny module-level store instead of a React context: formatPrice() is called
// from ~25 components, and threading a hook through all of them just to change
// a symbol would be a lot of churn for no benefit.
let active = readStored();
const listeners = new Set();

export function getCurrency() {
  return active;
}

export function setCurrency(code) {
  if (!isKnown(code) || code === active) return;
  active = code;
  writeLocal(LOCAL_KEYS.currency, code);
  listeners.forEach((fn) => fn(code));
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Convert an INR amount into the active currency. */
export function convert(amountInInr, code = active) {
  const currency = CURRENCIES[code] ?? CURRENCIES[DEFAULT_CURRENCY];
  return toNumber(amountInInr) * currency.rate;
}

function group(value) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** 1234.5 -> "₹1,234.50" in the active currency */
export function formatPrice(value, code = active) {
  const currency = CURRENCIES[code] ?? CURRENCIES[DEFAULT_CURRENCY];
  return `${currency.symbol}${group(convert(value, code))}`;
}

/** 1234.5 -> "₹1,235" — for the big prices on cards, no cents when possible */
export function formatPriceShort(value, code = active) {
  const currency = CURRENCIES[code] ?? CURRENCIES[DEFAULT_CURRENCY];
  const amount = convert(value, code);
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  const body = amount.toLocaleString("en-US", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return `${currency.symbol}${body}`;
}

/** "12%" style discount, or null when the product is not discounted. */
export function discountPercent(price, oldPrice) {
  const now = toNumber(price);
  const was = toNumber(oldPrice);
  if (!was || was <= now) return null;
  return Math.round(((was - now) / was) * 100);
}

/** React binding for the navbar currency <select>. */
export function useCurrency() {
  const [code, setCode] = useState(active);
  useEffect(() => subscribe(setCode), []);
  return [code, setCurrency];
}
