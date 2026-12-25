// What 4TP is and does besides the packages. Used by the home page, the products page and the PDF.
export const WEBSITE_GETS = ['A page people can find, read and call you from', 'WhatsApp button and enquiry form', 'Made for phones first', 'Domain, hosting and 3 email addresses for the first year']
export const MARKETING_GETS = [
  '8 posts and 2 short videos for Instagram and Facebook',
  'Google Business Profile kept fresh, with replies to reviews',
  'Local search work, so people nearby find you on Google',
  'One Google or Instagram ad campaign, set up and managed',
  'A one-page report and a call',
]
export const MARKETING_ADS = 'You pay the ad money straight to Google or Meta. It is never part of our price.'

export const BUNDLES = [
  { id: 'Software', tone: 'sky', art: 'byte-reading', icon: 'store', line: 'You already have a website', gets: ['The package for your business', 'The e-invoicing plan you choose', 'BYTE AI Starter and staff access control'], set: { site: null, marketing: false } },
  { id: 'Startup', tone: 'lilac', art: 'enterprise', icon: 'rocket', line: 'You are opening, or starting fresh', gets: ['Everything in Software', 'Your website, paid once', 'Your place on Google Maps', 'Setup, staff training, and moving your customers and products in'], set: { site: 'Small', marketing: false } },
  { id: 'Startup Premium', tone: 'yellow', art: 'crm', icon: 'bullhorn', line: 'You want new customers from day one', gets: ['Everything in Startup', '8 posts and 2 short videos a month', 'Local search and Google reviews', 'One ad campaign, set up and managed', 'A report and a call every month'], set: { site: 'Small', marketing: true } },
]

export const STEPS = [
  { icon: 'comments', name: 'Tell us what you run', copy: 'A shop, a kitchen, five vans. A message or a short call is enough.' },
  { icon: 'dirham', name: 'See your price', copy: 'Choose what you need and the meter shows the cost before you talk to anyone.' },
  { icon: 'list-check', name: 'We set it up', copy: 'We put in your products, customers and staff, and show everyone their screen.' },
  { icon: 'user-tie', name: 'We stay with you', copy: 'You send a problem or a change to the people who wrote the software.' },
]
