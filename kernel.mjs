// kernel.mjs
// Pure utility functions for a minimal fall‑os card viewer.
// No external imports – everything is written inline.

const _randId = () => `vm-${Math.random().toString(36).slice(2, 8)}`

/**
 * Simulate launching a VM.
 * @param {object} opts – must contain a non‑empty string `name`.
 * @returns {{ok:true, vmId:string}|{ok:false, why:string}}
 */
export const launchVM = (opts) => {
  if (typeof opts !== 'object' || opts === null) {
    return { ok: false, why: 'opts must be an object' }
  }
  const { name } = opts
  if (typeof name !== 'string' || name.trim() === '') {
    return { ok: false, why: 'name must be a non‑empty string' }
  }
  return { ok: true, vmId: _randId() }
}

/**
 * Simulate stopping a VM.
 * @param {string} vmId
 * @returns {{ok:true}|{ok:false, why:string}}
 */
export const stopVM = (vmId) => {
  if (typeof vmId !== 'string' || vmId.trim() === '') {
    return { ok: false, why: 'vmId must be a non‑empty string' }
  }
  return { ok: true }
}

/**
 * Very naive “PDF” parser – expects a string where each line is a card name.
 * @param {string|Uint8Array} data
 * @returns {{ok:true, deck:Array<string>}|{ok:false, why:string}}
 */
export const parseDeck = (data) => {
  if (typeof data === 'string') {
    const deck = data.split('\n').map(l => l.trim()).filter(l => l !== '')
    return { ok: true, deck }
  }
  if (data instanceof Uint8Array) {
    const txt = new TextDecoder().decode(data)
    return parseDeck(txt)
  }
  return { ok: false, why: 'data must be a string or Uint8Array' }
}

/**
 * Return a random card from a deck.
 * Validates that the deck is a non‑empty array of non‑empty strings.
 * @param {Array<string>} deck
 * @returns {{ok:true, card:string}|{ok:false, why:string}}
 */
export const randomCard = (deck) => {
  if (!Array.isArray(deck)) {
    return { ok: false, why: 'deck must be an array' }
  }
  if (deck.length === 0) {
    return { ok: false, why: 'deck is empty' }
  }
  // Validate every entry before selecting
  for (const entry of deck) {
    if (typeof entry !== 'string' || entry.trim() === '') {
      return { ok: false, why: 'invalid card at chosen index' }
    }
  }
  const idx = Math.floor(Math.random() * deck.length)
  const card = deck[idx]
  return { ok: true, card }
}

/**
 * Simple validator for a card name.
 * @param {any} card
 * @returns {boolean}
 */
export const isValidCard = (card) => typeof card === 'string' && card.trim() !== ''

/**
 * Return a static list of “running” VMs (placeholder).
 * @returns {Array<string>}
 */
export const listVMs = () => {
  return ['vm-demo1', 'vm-demo2']
}
