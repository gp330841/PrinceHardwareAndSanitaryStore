import { test } from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS, PRODUCT_GROUPS, searchProducts, quoteMessage } from "../src/lib/catalogue.ts";

test("catalogue IDs are unique and categories valid", () => {
  assert.equal(new Set(PRODUCTS.map(p => p.id)).size, PRODUCTS.length);
  for (const p of PRODUCTS) assert.ok(PRODUCT_GROUPS.some(([id]) => id === p.group));
});
test("search works in English, Hindi and transliteration", () => {
  assert.ok(searchProducts("  FEVICOL ").some(p => p.id === "fevicol-sh"));
  assert.ok(searchProducts("पाइप").some(p => p.id === "finolex-pipe"));
  assert.ok(searchProducts("tala").some(p => p.id === "lock"));
  assert.ok(searchProducts("fevicol", "tools").length === 0);
  assert.equal(searchProducts("nonsense-no-result").length, 0);
});
test("quote contains selected items, units and note", () => {
  const message = quoteMessage([{id:"lock", quantity:2}], "40 mm");
  assert.match(message, /Padlock — 2 pcs/);
  assert.match(message, /40 mm/);
});
test("invalid quote lines are excluded", () => {
  const message = quoteMessage([{id:"lock",quantity:0},{id:"lock",quantity:1000},{id:"unknown",quantity:1}], "");
  assert.ok(!message.includes("Padlock"));
  assert.ok(!message.includes("unknown"));
});

test("catalogue hides private prices and supports brand/size search", () => {
  assert.ok(PRODUCTS.length >= 55);
  assert.ok(searchProducts("पारस", "pipes", "Paras").length >= 5);
  assert.ok(searchProducts("250 g", "adhesives", "Fevicol").some(p => p.id === "fevicol-sh"));
  for (const p of PRODUCTS) {
    for (const key of ["selling", "price", "purchasePrice", "stock", "cost"]) assert.ok(!(key in p));
  }
});

test('quote search accepts the live published catalogue instead of the seed', () => {
  const live = [{id:'custom-widget',name:'Custom widget',hindi:'',group:'hardware',details:'Custom item',unit:'pcs',brand:'Custom'}];
  assert.equal(searchProducts('custom','hardware','Custom',live).length,1);
  assert.match(quoteMessage([{id:'custom-widget',quantity:2}],'',live),/Custom widget — 2 pcs/);
  assert.doesNotMatch(quoteMessage([{id:'lock',quantity:2}],'',live),/Padlock/);
});
