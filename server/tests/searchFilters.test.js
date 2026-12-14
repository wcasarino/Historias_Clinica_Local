import test from "node:test";
import assert from "node:assert/strict";

import {
  escapeRegex,
  normalizeValues,
  buildStringArrayFilter,
  arrayMatchesAny,
} from "../helpers/searchFilters.js";

test("buildStringArrayFilter: caso reportado diagnosticos=diarrea,cefalea (substring, case-insensitive, cualquiera)", () => {
  const filter = buildStringArrayFilter("diarrea,cefalea");

  assert.ok(filter);
  assert.ok(Array.isArray(filter.$in));
  assert.equal(filter.$in.length, 2);
  assert.ok(filter.$in.every((r) => r instanceof RegExp));
  assert.ok(filter.$in.every((r) => r.flags.includes("i")));

  // contiene el string (substring) y no distingue mayúsculas/minúsculas
  assert.equal(filter.$in.some((r) => r.test("Diarrea aguda")), true);
  assert.equal(filter.$in.some((r) => r.test("CEFALEA tensional")), true);
  assert.equal(filter.$in.some((r) => r.test("dolor abdominal")), false);
});

test("buildStringArrayFilter: aplica igual a practicas/tags (string CSV) y tolera acentos", () => {
  const filter = buildStringArrayFilter("curacion, control");
  assert.equal(filter.$in.some((r) => r.test("Curación simple")), true);
  assert.equal(filter.$in.some((r) => r.test("CONTROL post")), true);
});

test("buildStringArrayFilter: valor único", () => {
  const filter = buildStringArrayFilter("asma");
  assert.equal(filter.$in.length, 1);
  assert.equal(filter.$in[0].test("Asma leve"), true);
});

test("buildStringArrayFilter: trim y valores vacíos", () => {
  const filter = buildStringArrayFilter("  diarrea , , cefalea ,,  ");
  assert.equal(filter.$in.length, 2);
  assert.equal(filter.$in.some((r) => r.test("diarrea")), true);
  assert.equal(filter.$in.some((r) => r.test("cefalea")), true);
});

test("buildStringArrayFilter: vacío/null/undefined => null (sin filtro)", () => {
  assert.equal(buildStringArrayFilter(""), null);
  assert.equal(buildStringArrayFilter("   "), null);
  assert.equal(buildStringArrayFilter(","), null);
  assert.equal(buildStringArrayFilter(null), null);
  assert.equal(buildStringArrayFilter(undefined), null);
});

test("buildStringArrayFilter: escapa caracteres especiales de regex", () => {
  const filter = buildStringArrayFilter("dolor (agudo)");
  assert.equal(filter.$in.length, 1);
  assert.equal(filter.$in[0].test("dolor (agudo) severo"), true);
  assert.equal(filter.$in[0].test("dolor agudo severo"), false);
});

test("buildStringArrayFilter: acepta array (defensivo)", () => {
  const filter = buildStringArrayFilter(["diarrea", "cefalea"]);
  assert.equal(filter.$in.length, 2);
  assert.equal(filter.$in.some((r) => r.test("DIARREA")), true);
});

test("normalizeValues: normaliza CSV/array", () => {
  assert.deepEqual(normalizeValues("a, b,,c"), ["a", "b", "c"]);
  assert.deepEqual(normalizeValues(["a", "b"]), ["a", "b"]);
  assert.deepEqual(normalizeValues(""), []);
  assert.deepEqual(normalizeValues(null), []);
});

test("arrayMatchesAny: matchea por contención case-insensitive y sin acentos (para post-filtro de atenciones/calendario)", () => {
  assert.equal(arrayMatchesAny(["Diarrea aguda", "Fiebre"], "diarrea,cefalea"), true);
  assert.equal(arrayMatchesAny(["Cefalea tensional"], "diarrea,cefalea"), true);
  assert.equal(arrayMatchesAny(["Resfrío"], "diarrea,cefalea"), false);
  assert.equal(arrayMatchesAny(["Curación simple"], "curacion"), true);
  assert.equal(arrayMatchesAny([], "diarrea"), false);
  assert.equal(arrayMatchesAny(["Diarrea"], ""), false);
  assert.equal(arrayMatchesAny(undefined, "diarrea"), false);
});

test("escapeRegex: escapa metacaracteres", () => {
  assert.equal(escapeRegex("a+b*c?"), "a\\+b\\*c\\?");
});