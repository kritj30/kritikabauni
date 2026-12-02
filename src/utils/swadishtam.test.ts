import test from 'node:test';
import assert from 'node:assert/strict';
import { SWADISHTAM } from '../data/swadishtam';
import {
  addCartLine,
  changeCartItemQty,
  changeCartLineQty,
  filterMenuByQuery,
  formatDistance,
  formatMinutes,
  formatWhatsAppOrderMessage,
  getCartCount,
  getCartTotals,
  haversineKm,
  isShopOpen,
  mapsDirectionsUrl,
  normalizeSearch,
  removeCartLine,
  rupee,
  toMinutes,
  uniqueMenuItems,
  validateCheckoutForm,
} from './swadishtam';

const items = uniqueMenuItems(SWADISHTAM.menu);
const byId = Object.fromEntries(items.map((m) => [m.id, m]));

test('rupee formats Indian currency strings', () => {
  assert.equal(rupee(950), '₹950');
  assert.equal(rupee(195000), '₹1,95,000');
});

test('hours helpers check Mon-Sat and Sunday open/closed state accurately', () => {
  assert.equal(toMinutes('10:00'), 600);
  assert.equal(toMinutes('20:30'), 1230);
  assert.equal(formatMinutes(600), '10 AM');
  assert.equal(formatMinutes(1230), '8:30 PM');
  // Monday (day=1): 10:00 - 20:30
  assert.equal(isShopOpen(SWADISHTAM.hours, 600, 1), true);
  assert.equal(isShopOpen(SWADISHTAM.hours, 1229, 1), true);
  assert.equal(isShopOpen(SWADISHTAM.hours, 1230, 1), false);
  assert.equal(isShopOpen(SWADISHTAM.hours, 599, 1), false);
  // Sunday (day=0): 10:30 - 19:30
  assert.equal(isShopOpen(SWADISHTAM.hours, 629, 0), false);
  assert.equal(isShopOpen(SWADISHTAM.hours, 630, 0), true);
  assert.equal(isShopOpen(SWADISHTAM.hours, 1169, 0), true);
  assert.equal(isShopOpen(SWADISHTAM.hours, 1170, 0), false);
});

test('menu search normalizes diacritics and matches jewellery categories and options', () => {
  assert.equal(normalizeSearch('Café Gold'), 'cafe gold');

  const silverPayal = filterMenuByQuery(items, SWADISHTAM.categories, 'payal');
  assert.equal(silverPayal.categoryCounts.silver >= 1, true);
  assert.equal(silverPayal.matchedIds.has('silver-payal'), true);

  const gentsMatch = filterMenuByQuery(items, SWADISHTAM.categories, 'gents');
  assert.equal(gentsMatch.matchedIds.has('gold-ring'), true);
  assert.equal(gentsMatch.matchedIds.has('diamond-ring'), true);

  const bridalMatch = filterMenuByQuery(items, SWADISHTAM.categories, 'bridal');
  assert.equal(bridalMatch.categoryCounts.bridal, 4);
});

test('cart line operations handle gents/ladies options, increments, decrements, and totals', () => {
  let lines = addCartLine([], 'gold-ring', byId).lines;
  assert.equal(lines.length, 1);
  assert.equal(lines[0].opt, 'Ladies');
  assert.equal(lines[0].qty, 1);

  lines = addCartLine(lines, 'gold-ring', byId, 'Gents').lines;
  assert.equal(lines.length, 2);
  assert.equal(getCartCount(lines), 2);

  lines = changeCartItemQty(lines, 'gold-ring', 1);
  assert.equal(getCartCount(lines), 3);

  lines = changeCartLineQty(lines, 'gold-ring|Ladies', -1);
  assert.equal(lines.length, 1);
  assert.equal(lines[0].k, 'gold-ring|Gents');

  const totals = getCartTotals(lines, byId, null);
  assert.equal(totals.sub, 44000);
  assert.equal(totals.feeKnown, false);
  assert.equal(totals.total, 44000);

  lines = removeCartLine(lines, 'gold-ring|Gents');
  assert.equal(lines.length, 0);
});

test('checkout validation catches invalid inputs and passes valid Tezpur details', () => {
  const bad = validateCheckoutForm({
    name: 'A',
    phone: '12345',
    house: '',
    area: 'ab',
    pin: '78400',
  });
  assert.equal(bad.firstError?.field, 'name');
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.pin);

  const good = validateCheckoutForm({
    name: 'Ananya Sharma',
    phone: '+91 86383 05151',
    house: 'M.D. Road, Ward 4',
    area: 'Tezpur, Assam',
    pin: '784001',
  });
  assert.equal(good.firstError, null);
  assert.deepEqual(good.errors, {});
});

test('WhatsApp shortlist message includes jewellery details, Tezpur branding, and custom notes', () => {
  const lines = addCartLine([], 'bridal-peacock-choker-set', byId, 'Full Bridal Suite').lines;
  const msg = formatWhatsAppOrderMessage(
    lines,
    byId,
    {
      name: 'Rajeshwari Kalita',
      phone: '8638305151',
      house: 'Mission Chariali',
      area: 'Tezpur, Assam',
      landmark: 'Near Iddgah Field',
      pin: '784001',
      note: 'Customise choker length to 16 inches',
    },
    null
  );
  assert.match(msg, /A\.K\. Jain & Sons Jewellers/);
  assert.match(msg, /Royal Peacock Gold Bridal Set \(Full Bridal Suite\) × 1 \(est\. ₹1,95,000\)/);
  assert.match(msg, /Estimated value: ₹1,95,000/);
  assert.match(msg, /Landmark: Near Iddgah Field/);
  assert.match(msg, /Customisation \/ wish: Customise choker length to 16 inches/);
});

test('maps url and haversine distance behave accurately for Tezpur showroom', () => {
  assert.equal(
    mapsDirectionsUrl(),
    'https://maps.app.goo.gl/7UdK55mUvYoELgDt8?g_st=ai'
  );
  const zero = haversineKm(26.6338, 92.7926, 26.6338, 92.7926);
  assert.equal(zero, 0);
  assert.equal(formatDistance(0.342), '340 m');
  assert.equal(formatDistance(2.46), '2.5 km');
  assert.equal(formatDistance(14.2), '14 km');
});
