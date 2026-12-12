// Offline tests for the static app-return page. No checkout, webhooks, tokens or network.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../public/app-return.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];
assert.ok(script, "return page must contain its redirect script");

function readText(id) {
  const match = html.match(new RegExp('<[^>]*\\bid="' + id + '"[^>]*>([^<]*)<', "i"));
  assert.ok(match, "missing page element " + id);
  return match[1];
}

function simulate(query) {
  const elements = Object.fromEntries(
    ["t", "fr", "en", "go"].map((id) => [id, { text: readText(id), attrs: {} }]),
  );
  const location = { search: query, href: "https://pipita.ca/app-return.html" + query };
  const scheduled = [];
  const document = {
    getElementById(id) {
      const element = elements[id];
      assert.ok(element, "unknown element " + id);
      return {
        setAttribute(name, value) {
          element.attrs[name] = value;
        },
        get textContent() {
          return element.text;
        },
        set textContent(value) {
          element.text = value;
        },
      };
    },
  };
  // Deliberately provide no fetch, storage or network capabilities.
  runInNewContext(
    script,
    {
      URLSearchParams,
      location,
      document,
      setTimeout(callback, ms) {
        scheduled.push({ callback, ms });
        return 1;
      },
    },
    { timeout: 1000 },
  );
  return { elements, location, scheduled };
}

test("default return opens orders, with no payment status assertion", () => {
  const result = simulate("");
  assert.equal(result.elements.go.attrs.href, "montrealhub://orders");
  assert.match(result.elements.fr.text, /statut du paiement.*confirmé/i);
  assert.match(result.elements.en.text, /payment status must be confirmed/i);
  assert.doesNotMatch(result.elements.t.text, /paiement reçu|payment received/i);
  assert.equal(result.scheduled.length, 1);
  assert.equal(result.scheduled[0].ms, 300);
  result.scheduled[0].callback();
  assert.equal(result.location.href, "montrealhub://orders");
});

test("forged paid flag never becomes receipt, kitchen instruction or deep-link proof", () => {
  const result = simulate("?order=ord_ABC1234&paid=1");
  assert.equal(result.elements.go.attrs.href, "montrealhub://order/ord_ABC1234");
  assert.doesNotMatch(result.elements.fr.text, /merci !|cuisine|paiement reçu/i);
  assert.doesNotMatch(result.elements.en.text, /thank you|kitchen|payment received/i);
  assert.doesNotMatch(result.elements.go.attrs.href, /paid|payment|[?]/i);
  result.scheduled[0].callback();
  assert.equal(result.location.href, "montrealhub://order/ord_ABC1234");
});

test("forged failed/cancelled flags never claim no charge or enter deep link", () => {
  for (const query of [
    "?order=ord_00000&payment=failed",
    "?order=ord_00000&payment=cancelled",
    "?order=ord_00000&paid=1&payment=success",
  ]) {
    const result = simulate(query);
    assert.equal(result.elements.go.attrs.href, "montrealhub://order/ord_00000");
    assert.match(result.elements.fr.text, /statut du paiement.*confirmé/i);
    assert.doesNotMatch(result.elements.fr.text, /aucun montant|paiement non terminé/i);
    assert.doesNotMatch(result.elements.en.text, /nothing was charged|not completed/i);
  }
});

test("unsafe order IDs never enter the app deep link", () => {
  for (const value of [
    "",
    "abc12345",
    "ord_1234",
    "ord_12345?paid=1",
    "ord_12345/../admin",
    "ord_12345#fragment",
    "ord_" + "a".repeat(81),
  ]) {
    const result = simulate("?order=" + encodeURIComponent(value) + "&paid=1");
    assert.equal(result.elements.go.attrs.href, "montrealhub://orders", value);
    result.scheduled[0].callback();
    assert.equal(result.location.href, "montrealhub://orders", value);
  }
});

test("valid order references preserve only their path component", () => {
  for (const id of ["ord_12345", "ord_Az_01-xyz", "ord_" + "Z".repeat(80)]) {
    const result = simulate("?order=" + encodeURIComponent(id));
    assert.equal(result.elements.go.attrs.href, "montrealhub://order/" + id);
  }
});

test("return page never asserts a payment decision from query params", () => {
  assert.doesNotMatch(
    html,
    /Paiement reçu|Aucun montant n.a été prélevé|commande part à la cuisine/i,
  );
  assert.doesNotMatch(html, /Nothing was charged|on its way to the kitchen|Payment received/i);
  assert.match(html, /verified server-side Clover webhook/i);
});
