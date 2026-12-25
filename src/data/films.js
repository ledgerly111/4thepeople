// What the 3D films show, for the words beside them and for the studio in films/.
// Each film is shot by films/scenes/<name>.js. `steps` are the parts of the story: when each starts
// (in seconds) and what happens. `still` is the moment the cover shows; the
// video file starts there too, so nothing jumps when it begins to play.
export const FILMS = {
  'typing-center-erp': { seconds: 8.5, still: 7.2, steps: [[0, 'Scan the ID card'], [2.6, 'The form is typed for you'], [5, 'Stamped, ready for pickup']] },
  restaurant: { seconds: 8, still: 5.6, steps: [[0, 'The order reaches the kitchen'], [2.7, 'Everyone sees what is cooking'], [5, 'Ready, and out to the table']] },
  retail: { seconds: 8, still: 6.75, steps: [[0, 'Scan the goods'], [5.3, 'Take the payment'], [6.4, 'Receipt prints, stock moves']] },
  'van-sales': { seconds: 9, still: 6.35, steps: [[0, 'Leave with a loaded van'], [1.6, 'Sell and collect at each shop'], [6.6, 'Come back, all settled']] },
  'mobile-shops': { seconds: 8, still: 5.9, steps: [[0, 'Scan the IMEI on the box'], [2, 'Know the exact phone you sell'], [5.1, 'Warranty starts with the receipt']] },
  construction: { seconds: 9, still: 6.55, steps: [[0, 'Agree the stages'], [2.9, 'Bill each stage as it is built'], [6.2, 'Close the job, fully billed']] },
  warehouse: { seconds: 8.5, still: 5.2, steps: [[0, 'The shop runs low and asks'], [1.6, 'The warehouse sends it'], [4.6, 'Confirmed, both counts change']] },
  books: { seconds: 8, still: 5.6, steps: [[0, 'A sale posts its own entry'], [3.9, 'Debit and credit agree'], [5, 'The money adds up by itself']] },
  crm: { seconds: 8, still: 6.5, steps: [[0, 'A new lead gets an owner'], [2.4, 'Follow up on the day you chose'], [5, 'Quoted, agreed, won']] },
  'byte-ai': { seconds: 8, still: 6.4, steps: [[0, 'Ask in English or Arabic'], [2.2, 'It reads your live figures'], [5, 'Nothing changes until you approve']] },
  'mcp-server': { seconds: 8, still: 6.1, steps: [[0, 'Connect the assistant you use'], [2.8, 'It reads what you allow'], [5.2, 'You approve what it prepares']] },
  'custom-software': { seconds: 8, still: 6.0, steps: [[0, 'Tell us how you work'], [2, 'We build it piece by piece'], [5.8, 'It runs, and we look after it']] },
}

// The dashboard film goes through every business, so many seconds for each, in this order.
export const MORNING = {
  each: 2.6,
  still: 1.7,
  shows: [
    { slug: 'retail', name: 'Retail', tone: '#b5ecb8', kpis: [['Sales today', 12650], ['Receipts', 214], ['Low stock', 7]], split: [['Cash', 38], ['Card', 49], ['Credit', 13]], bars: [40, 46, 42, 55, 72, 90, 76] },
    { slug: 'restaurant', name: 'Restaurant', tone: '#ffc56b', kpis: [['Sales today', 8420], ['Open orders', 14], ['Minutes to serve', 9]], split: [['Dine in', 46], ['Takeaway', 22], ['Delivery', 32]], bars: [18, 30, 62, 34, 46, 84, 78] },
    { slug: 'van-sales', name: 'Van Sales', tone: '#a9cfff', kpis: [['Collected', 9310], ['Stops done', 47], ['Vans out', 6]], split: [['Cash', 57], ['Credit', 31], ['Returns', 12]], bars: [34, 52, 48, 66, 74, 82, 58] },
    { slug: 'construction', name: 'Construction', tone: '#f9d066', kpis: [['Billed', 684000], ['Live projects', 9], ['Cheques due', 3]], split: [['Advance', 18], ['Progress', 64], ['Retention', 18]], bars: [28, 44, 40, 58, 70, 76, 92] },
    { slug: 'typing-center-erp', name: 'Typing Centre', tone: '#cdbff2', kpis: [['Orders today', 63], ['Your fees', 4185], ['For pickup', 12]], split: [['Walk-in', 45], ['Company', 40], ['Online', 15]], bars: [48, 66, 58, 40, 54, 80, 62] },
    { slug: 'mobile-shops', name: 'Mobile Shop', tone: '#fdbef4', kpis: [['Sales today', 18740], ['Phones sold', 18], ['In warranty', 342]], split: [['Phones', 62], ['Parts', 14], ['Extras', 24]], bars: [30, 42, 36, 52, 60, 78, 66] },
    { slug: 'warehouse', name: 'Warehouse', tone: '#b9f0f7', kpis: [['Boxes moved', 742], ['Transfers', 26], ['To approve', 4]], split: [['Main', 58], ['Shops', 30], ['Cold', 12]], bars: [46, 60, 38, 54, 70, 82, 64] },
    { slug: 'books', name: 'Books', tone: '#ffcbb4', kpis: [['Cash and bank', 86240], ['To collect', 21900], ['To pay', 13480]], split: [['Matched', 71], ['Checking', 20], ['Open', 9]], bars: [44, 56, 62, 54, 70, 78, 90] },
  ],
}
