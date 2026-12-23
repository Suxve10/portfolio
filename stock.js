// Public teaching example. No services, credentials or production data.
(function (root) {
  'use strict';

  function quantity(value) {
    if (!Number.isSafeInteger(value) || value < 0 || value > 9999) {
      throw new RangeError('Expected a whole number from 0 to 9999.');
    }
    return value;
  }

  // Inclusive threshold. Pending deliveries count toward the target so a
  // second review cannot recommend the same stock twice.
  function recommend({ onHand, minimum, target, incoming }) {
    [onHand, minimum, target, incoming].forEach(quantity);
    if (target < minimum) throw new RangeError('Target is below minimum.');
    const available = onHand + incoming;
    const order = onHand <= minimum ? Math.max(0, target - available) : 0;
    return { available, order };
  }

  // Keep each location independent, even for a shared product.
  function updateStore(stores, id, changes) {
    if (!Object.hasOwn(stores, id)) throw new RangeError('Unknown location.');
    const next = { ...stores[id], ...changes };
    recommend(next);
    return { ...stores, [id]: next };
  }

  const api = Object.freeze({ recommend, updateStore });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.StockDemo = api;
})(globalThis);
