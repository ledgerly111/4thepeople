// Warehouse, Books and Custom software, in the same shape as PRODUCTS. Warehouse and Books are the
// "Warehouse Operations" and "Books" presets in ledgerly-react (constants/organizationFeatures.js).
export const MORE_PRODUCTS = [
  {
    slug: 'warehouse',
    intro:
      'For stores and distributors where the stock is the business. Receive it, place it, move it, count it, and know what it is worth at any hour.',
    dayTitle: ['STOCK YOU CAN', 'FIND AGAIN'],
    dayCopy: 'Goods come in against an order, sit in a named warehouse and leave with a confirmation. Every move is written down with who did it.',
    steps: [
      { id: '01', name: 'RECEIVE THE GOODS', copy: 'Receive against the purchase order, with batches and expiry where they matter. Units on the box convert to the units you sell.', points: ['Purchase orders and receiving', 'Batches and expiry dates', 'Selling units per product'] },
      { id: '02', name: 'PUT IT SOMEWHERE NAMED', copy: 'Each warehouse, shop or van is its own stock location with its own people. Staff see the locations they are assigned to.', points: ['Stock per location', 'People assigned to warehouses', 'Low-stock flags'] },
      { id: '03', name: 'MOVE IT WITH A CONFIRMATION', copy: 'A shop or van asks for stock, the stockkeeper sends it, the other side confirms what arrived. The transfer log keeps both sides.', points: ['Request, approve, send, confirm', 'Printable transfer notes', 'Movement log per product'] },
      { id: '04', name: 'COUNT IT AND VALUE IT', copy: 'Count a shelf, post the difference and see the stock value change with it. Ageing and expiry show what is sitting too long.', points: ['Stock audits', 'Damage and adjustment records', 'Valuation by location'] },
    ],
    modules: [
      { id: '01', name: 'PRODUCT CATALOG', copy: 'Products, categories, barcodes and selling units.' },
      { id: '02', name: 'UAE PRODUCT LIBRARY', copy: 'Scan a barcode and the name, brand and size fill in for about 9,700 UAE products.' },
      { id: '03', name: 'WAREHOUSES', copy: 'Stock by location, with assigned staff.' },
      { id: '04', name: 'RECEIVING', copy: 'Goods in against a purchase order.' },
      { id: '05', name: 'STOCK TRANSFERS', copy: 'Warehouse to warehouse, shop or van.' },
      { id: '06', name: 'STOCK REQUESTS', copy: 'Ask, approve, fulfil and confirm.' },
      { id: '07', name: 'TRANSFER LOGS', copy: 'Who moved what, when, and who confirmed it.' },
      { id: '08', name: 'STOCK AUDITS', copy: 'Count, compare and post the difference.' },
      { id: '09', name: 'STOCK VALUATION', copy: 'Value, ageing and expiry in money, not just units.' },
      { id: '10', name: 'BARCODE LABELS', copy: 'Print labels for products that came without one.' },
    ],
    extras: ['Purchase orders and suppliers', 'Product cost lookup', 'Damaged stock reports', 'Printable stock transfer notes'],
    ctaTitle: 'Put the warehouse on 4TP.',
  },
  {
    slug: 'books',
    intro:
      'Double-entry books for a UAE business. Invoices, expenses and bank lines post once, and the trial balance, profit and loss and balance sheet follow.',
    dayTitle: ['FROM RECEIPT', 'TO BALANCE SHEET'],
    dayCopy: 'Record what happened. 4TP writes the journal entry, matches it to the bank and keeps the statements ready.',
    steps: [
      { id: '01', name: 'RECORD THE DAY', copy: 'Invoices with VAT, expenses against the right account, money moved between cash and bank.', points: ['Invoices and receipts', 'Expenses by account code', 'Transfers between accounts'] },
      { id: '02', name: 'THE JOURNAL WRITES ITSELF', copy: 'Each document posts a balanced entry. Accountants can open any entry, or add their own.', points: ['Debit always equals credit', 'General journal and ledger', 'Chart of accounts you can edit'] },
      { id: '03', name: 'MATCH THE BANK', copy: 'Import the statement from CSV or Excel and match each line to the books. Bank charges are booked on the way through.', points: ['CSV and Excel import', 'Line by line matching', 'Reconciled months are locked'] },
      { id: '04', name: 'READ THE RESULT', copy: 'Profit and loss, balance sheet and trial balance for any period, ready to print or export.', points: ['P&L and balance sheet', 'VAT payable', 'Flow analysis'] },
    ],
    modules: [
      { id: '01', name: 'DASHBOARD', copy: 'Money in, money out and what is due.' },
      { id: '02', name: 'CUSTOMERS', copy: 'Profiles, credit, balances and statements.' },
      { id: '03', name: 'INVOICES', copy: 'VAT invoices with payment state, PDF and print.' },
      { id: '04', name: 'EXPENSES', copy: 'Captured against account codes and cash or bank.' },
      { id: '05', name: 'ACCOUNT MASTERS', copy: 'Cash, bank and employee accounts with transfers.' },
      { id: '06', name: 'GENERAL JOURNAL', copy: 'Every entry, balanced, with its source.' },
      { id: '07', name: 'LEDGER', copy: 'Each account’s movements and running balance.' },
      { id: '08', name: 'TRIAL BALANCE', copy: 'Debits and credits, side by side.' },
      { id: '09', name: 'CHART OF ACCOUNTS', copy: 'Account codes that fit your business.' },
      { id: '10', name: 'BANK RECONCILIATION', copy: 'Import, match, book charges, lock the month.' },
      { id: '11', name: 'PROFIT & LOSS', copy: 'What you made, for any period.' },
      { id: '12', name: 'BALANCE SHEET', copy: 'What you own and what you owe.' },
      { id: '13', name: 'FLOW ANALYSIS', copy: 'Where the cash came from and where it went.' },
    ],
    extras: ['VAT payable card', 'Excel and PDF export', 'Reports hub', 'Works on the phone'],
    ctaTitle: 'Put the books on 4TP.',
  },
  {
    slug: 'custom-software',
    intro:
      'Your operation does not fit a package? Tell us how it runs. We write the screens, the roles, the documents and the way money moves, then host it and keep it running.',
    dayTitle: ['FROM BRIEF', 'TO LIVE'],
    dayCopy: 'You describe the work. We build the software for it.',
    steps: [
      { id: '01', name: 'WRITTEN FROM SCRATCH', copy: 'Screens, roles, documents and money flow are specified to your operation, then written as software. No catalog of modules you will never open.', points: ['Built for your workflow', 'Same quality as every 4TP package', 'You keep the product, we keep it running'] },
      { id: '02', name: 'HOSTED AT THE EDGE', copy: 'The app is served from Cloudflare’s global network, with a cloud database and sign-in behind it. No server in a back room.', points: ['Fast in the UAE and abroad', 'Backups in the cloud', 'Opens on phone and laptop'] },
      { id: '03', name: 'CHANGED IN HOURS', copy: 'Send the change or the problem. We patch, deploy, and you see it on the live system.', points: ['Fixes the same day where we can', 'New fields, reports and permissions', 'You talk to the people who wrote it'] },
    ],
    modules: [
      { id: '01', name: 'YOUR WORKFLOW', copy: 'Intake, stock, invoices, staff. We map it, then build it.' },
      { id: '02', name: 'YOUR DOCUMENTS', copy: 'Quotations, invoices and forms in your layout.' },
      { id: '03', name: 'YOUR ROLES', copy: 'Who sees what, down to the page.' },
      { id: '04', name: 'EDGE HOSTING', copy: 'Fast loading, with no hardware to look after.' },
      { id: '05', name: 'FAST CHANGES', copy: 'New features and fixes measured in hours.' },
      { id: '06', name: 'ONE CONTACT', copy: 'You talk to the people who wrote it.' },
    ],
    extras: [],
    ctaTitle: 'Tell us how you work.',
  },
]
