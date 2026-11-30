import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildInquiry,
  cartSubtotal,
  changeQuantity,
  parseCart,
  parseFavorites,
} from "../src/commerce.ts";
import { money, selectProducts } from "../src/catalog.ts";

test("stored cart rejects forged prices, unknown SKUs, invalid quantities and duplicate entries", () => {
  const stored = JSON.stringify([
    { id: "sample-serum", quantity: 2, price: 1, paid: true },
    { id: "sample-serum", quantity: 1 },
    { id: "unknown", quantity: 1 },
    { id: "sample-cream", quantity: -1 },
    { id: "sample-body", quantity: 1.5 },
    { id: "sample-toner", quantity: "2" },
    { id: "sample-gift", quantity: 11 },
    null,
  ]);
  const cart = parseCart(stored);
  assert.deepEqual(cart, [{ id: "sample-serum", quantity: 2 }]);
  assert.equal(cartSubtotal(cart), 85800);
  assert.deepEqual(parseCart("broken JSON"), []);
  assert.deepEqual(parseCart('{"id":"sample-serum"}'), []);
  assert.deepEqual(parseCart(null), []);
});

test("cart-to-inquiry flow preserves quantities and makes unconfirmed fees and sample prices explicit", () => {
  let cart = changeQuantity([], "sample-serum", 1);
  cart = changeQuantity(cart, "sample-serum", 1);
  cart = changeQuantity(cart, "sample-cleanser", 1);
  cart = parseCart(JSON.stringify(cart));
  assert.equal(cartSubtotal(cart), 114700);
  const inquiry = buildInquiry(cart, "Хан-Уул");
  assert.ok(inquiry.includes("Чийгшүүлэх серум × 2"));
  assert.ok(inquiry.includes("Зөөлөн цэвэрлэгч × 1"));
  assert.ok(inquiry.includes(money(114700)));
  assert.ok(inquiry.includes("Хан-Уул"));
  assert.ok(
    inquiry.includes(
      "Хүргэлтийн боломж, төлбөр болон эцсийн үнийг лавлан тохирно.",
    ),
  );
  assert.ok(
    inquiry.includes("Энэ нь захиалга, төлбөрийн баталгаа эсвэл eBarimt биш."),
  );
});

test("quantity cap, removal, and catalog protection survive repeated cart changes", () => {
  let cart = [];
  for (let index = 0; index < 15; index++)
    cart = changeQuantity(cart, "sample-serum", 1);
  assert.deepEqual(cart, [{ id: "sample-serum", quantity: 10 }]);
  assert.deepEqual(changeQuantity(cart, "forged-product", 1), cart);
  assert.deepEqual(changeQuantity(cart, "sample-serum", 0.5), cart);
  for (let index = 0; index < 10; index++)
    cart = changeQuantity(cart, "sample-serum", -1);
  assert.deepEqual(cart, []);
  assert.equal(cartSubtotal(cart), 0);
});

test("search, category, sorting and saved products compose consistently", () => {
  assert.equal(
    selectProducts("СЕРУМ", "Бүгд", "featured")[0].id,
    "sample-serum",
  );
  assert.equal(selectProducts("  серум  ", "Цэвэрлэгээ", "featured").length, 0);
  const ascending = selectProducts("", "Бүгд", "price-asc");
  assert.equal(ascending[0].price, 28900);
  assert.equal(ascending.at(-1).price, 72900);
  assert.equal(selectProducts("", "Бүгд", "price-desc")[0].price, 72900);
  assert.deepEqual(
    selectProducts("", "Бүгд", "featured", ["sample-serum"]).map(
      (product) => product.id,
    ),
    ["sample-serum"],
  );
  assert.deepEqual(selectProducts("no such product", "Бүгд", "featured"), []);
});

test("favorites storage handles malformed values and deduplicates known products", () => {
  assert.deepEqual(
    parseFavorites('["sample-serum","unknown","sample-serum",null]'),
    ["sample-serum"],
  );
  assert.deepEqual(parseFavorites("{}"), []);
  assert.deepEqual(parseFavorites("invalid"), []);
  assert.deepEqual(parseFavorites(null), []);
});
