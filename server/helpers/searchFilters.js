export const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const foldAccents = (str) =>
  String(str ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const accentInsensitivePattern = (str) => {
  const folded = foldAccents(str).toLowerCase();
  const map = {
    a: "[aáàäâAÁÀÄÂ]",
    e: "[eéèëêEÉÈËÊ]",
    i: "[iíìïîIÍÌÏÎ]",
    o: "[oóòöôOÓÒÖÔ]",
    u: "[uúùüûUÚÙÜÛ]",
    n: "[nñNÑ]",
  };
  return folded
    .split("")
    .map((ch) => (map[ch] ? map[ch] : escapeRegex(ch)))
    .join("");
};

export const normalizeValues = (valuesString) => {
  if (valuesString == null) return [];
  const raw = Array.isArray(valuesString) ? valuesString.join(",") : String(valuesString);
  if (raw.length === 0) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
};

/**
 * Builds a Mongo $in filter with case-insensitive, accent-insensitive
 * substring regexes from a comma-separated string (or array) of values.
 * Returns null when there are no usable values.
 */
export const buildStringArrayFilter = (valuesString) => {
  const values = normalizeValues(valuesString);
  if (values.length === 0) return null;
  return { $in: values.map((v) => new RegExp(accentInsensitivePattern(v), "i")) };
};

/**
 * Returns true when any string in `items` contains any searched value
 * (case-insensitive, accent-insensitive substring match).
 */
export const arrayMatchesAny = (items, valuesString) => {
  const values = normalizeValues(valuesString).map((v) => foldAccents(v).toLowerCase());
  if (values.length === 0) return false;
  const list = Array.isArray(items) ? items : [items];
  return list.some((item) => {
    const haystack = foldAccents(String(item ?? "")).toLowerCase();
    return values.some((v) => haystack.includes(v));
  });
};