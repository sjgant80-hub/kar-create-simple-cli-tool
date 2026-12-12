import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as K from './kernel.mjs';
import { launchVM, stopVM, parseDeck, randomCard, isValidCard, listVMs } from './kernel.mjs';

// kernel.test.mjs
// No import statements – the test runner supplies `test`, `describe`, `it`,
// `assert`, and all named exports from kernel.mjs.

describe('kernel utilities', () => {
  it('launchVM validates input', () => {
    const bad = launchVM(null)
    assert.deepStrictEqual(bad, { ok: false, why: 'opts must be an object' })

    const bad2 = launchVM({ name: '' })
    assert.deepStrictEqual(bad2, { ok: false, why: 'name must be a non‑empty string' })
  })

  it('launchVM succeeds with proper options', () => {
    const res = launchVM({ name: 'test-vm' })
    assert.strictEqual(res.ok, true)
    assert.match(res.vmId, /^vm-[a-z0-9]{6}$/)
  })

  it('parseDeck handles string and Uint8Array', () => {
    const txt = 'Card A\nCard B\n\nCard C'
    const fromStr = parseDeck(txt)
    assert.deepStrictEqual(fromStr, { ok: true, deck: ['Card A', 'Card B', 'Card C'] })

    const bytes = new TextEncoder().encode(txt)
    const fromBytes = parseDeck(bytes)
    assert.deepStrictEqual(fromBytes, fromStr)
  })

  it('parseDeck rejects bad data', () => {
    const bad = parseDeck(123)
    assert.deepStrictEqual(bad, { ok: false, why: 'data must be a string or Uint8Array' })
  })

  it('randomCard returns a card from a non‑empty deck', () => {
    const deck = ['Alpha', 'Beta', 'Gamma']
    const result = randomCard(deck)
    assert.strictEqual(result.ok, true)
    assert.ok(deck.includes(result.card))
  })

  it('randomCard reports errors for bad decks', () => {
    assert.deepStrictEqual(randomCard([]), { ok: false, why: 'deck is empty' })
    assert.deepStrictEqual(randomCard('not an array'), { ok: false, why: 'deck must be an array' })
  })

  it('randomCard detects invalid card entries (boundary test)', () => {
    // Deck containing an empty string – should be rejected
    const deckEmpty = ['Good', '']
    const resEmpty = randomCard(deckEmpty)
    assert.deepStrictEqual(resEmpty, { ok: false, why: 'invalid card at chosen index' })

    // Deck containing a non‑string value – should be rejected
    const deckNonString = ['Good', 42]
    const resNonString = randomCard(deckNonString)
    assert.deepStrictEqual(resNonString, { ok: false, why: 'invalid card at chosen index' })
  })

  it('isValidCard works as a predicate', () => {
    assert.strictEqual(isValidCard('Knight'), true)
    assert.strictEqual(isValidCard('   '), false)
    assert.strictEqual(isValidCard(42), false)
  })

  it('stopVM validates its argument', () => {
    assert.deepStrictEqual(stopVM(''), { ok: false, why: 'vmId must be a non‑empty string' })
    assert.deepStrictEqual(stopVM('vm-xyz'), { ok: true })
  })

  it('listVMs returns the placeholder array', () => {
    const list = listVMs()
    assert.deepStrictEqual(list, ['vm-demo1', 'vm-demo2'])
  })
})
