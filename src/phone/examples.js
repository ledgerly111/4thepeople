// The live cards on the phone home, one set per business. Example figures.
// day: a number with its week of bars (the last is today). levels: how full something is, 0..1.
// flow: the four stages one piece of work goes through.
export const LIVE = {
  'typing-center-erp': { day: ['Orders today', 63, [34, 48, 41, 58, 52, 66, 80]], levels: ['Fee wallets', [['Amer', 0.72, '1,240'], ['Tasheel', 0.34, '620'], ['ICP', 0.55, '910']]], flow: ['Visa stamping', ['Typed', 'Submitted', 'Approved', 'Told on WhatsApp']] },
  restaurant: { day: ['Sales today', 8420, [44, 52, 40, 61, 58, 72, 90]], levels: ['Kitchen stock', [['Chicken', 0.22, 'Low'], ['Rice', 0.8, 'Good'], ['Lemon', 0.36, 'Order']]], flow: ['Table 4', ['Ordered', 'Cooking', 'Ready', 'Paid']] },
  retail: { day: ['Sales today', 12650, [50, 42, 55, 60, 72, 64, 88]], levels: ['On the shelf', [['Rice 5 kg', 0.16, '6 left'], ['Water', 0.7, '48 left'], ['Dates', 0.42, '19 left']]], flow: ['Till 1', ['Scanned', 'Paid', 'Receipt', 'Stock moved']] },
  'van-sales': { day: ['Collected today', 9310, [38, 56, 48, 62, 70, 58, 84]], levels: ['Left on Van 3', [['Water', 0.58, '41 boxes'], ['Juice', 0.2, '9 boxes'], ['Biscuits', 0.44, '26 boxes']]], flow: ['Van 3 route', ['Loaded', 'Stop 1', 'Stop 2', 'Unloaded']] },
  'mobile-shops': { day: ['Phones sold', 18, [30, 24, 42, 36, 52, 60, 78]], levels: ['In the cabinet', [['Black 256', 0.68, '11'], ['Blue 128', 0.3, '4'], ['Gold 256', 0.14, '2']]], flow: ['IMEI 35 7821', ['Received', 'On shelf', 'Sold', 'Warranty on']] },
  construction: { day: ['Billed this month', 168000, [22, 40, 34, 58, 48, 66, 86]], levels: ['Cost so far', [['Villa 12', 0.62, '62%'], ['Shop fit-out', 0.38, '38%'], ['Warehouse roof', 0.84, '84%']]], flow: ['Villa 12', ['Quoted', 'Advance', 'Stage 1', 'Retention']] },
  warehouse: { day: ['Boxes moved', 742, [46, 60, 38, 54, 70, 62, 82]], levels: ['Space used', [['Main store', 0.82, '82%'], ['Shop store', 0.41, '41%'], ['Cold room', 0.6, '60%']]], flow: ['Transfer 118', ['Asked', 'Approved', 'Sent', 'Confirmed']] },
  books: { day: ['Paid to you', 21900, [28, 44, 36, 52, 46, 64, 76]], levels: ['Matched to the bank', [['Sales', 0.92, '92%'], ['Expenses', 0.74, '74%'], ['Cheques', 0.5, '50%']]], flow: ['Invoice 204', ['Posted', 'Sent', 'Paid', 'Matched']] },
}

// BYTE's example answers on the phone.
export const TALK = [
  { ask: 'What did we sell today?', reply: 'AED 12,650 across 214 receipts. That is 8% more than last Friday.', rows: [['Cash', '4,807'], ['Card', '6,199'], ['Credit', '1,644']] },
  { ask: 'Who owes us money?', reply: 'Three customers are late. Call Gulf Star first.', rows: [['Gulf Star Contracting', '12,400'], ['Al Noor Trading', '6,150'], ['Corner Cafeteria', '385']] },
  { ask: 'What is running out?', reply: 'Three products will finish this week. I prepared a purchase order for you to approve.', rows: [['Rice 5 kg', '6 left'], ['Lemon mint syrup', '2 left'], ['Tea bags', '9 left']] },
  { ask: 'Where is Van 3?', reply: 'At stop 2 of 3, Corner Cafeteria. It has collected AED 1,025 so far.', rows: [['Stops done', '2 of 3'], ['Left on the van', '102 units']] },
]
