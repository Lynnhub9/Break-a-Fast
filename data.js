// ===== Edit these before launch =====
export const WA = '233201745770';
export const PHONE = '0201745770';
export const MOMO_NUMBER = '0201745770';
export const MOMO_NAME = 'Break-a-Fast Bistro and Bar';
export const BANK = { bank: '', name: '', number: '' };
// Product photos: put files in /public/images and list them here, e.g. spec: '/images/specialty.jpg'
export const PHOTOS = {};
// ====================================

export const FLAV = { Strawberry: '#e8587a', Oreo: '#5a4a52', Biscoff: '#b9783a', Blueberry: '#6b5bb5', Classic: '#f1dcc4' };
export const P = [
  { id: 'spec', cat: 'Signature cinnamon rolls', name: 'Specialty cinnamon rolls', desc: 'Soft, swirled rolls finished with your choice of flavour.', variants: ['Strawberry', 'Oreo', 'Biscoff', 'Blueberry'], opts: [['6 pieces', 200], ['12 pieces', 400]] },
  { id: 'classic', cat: 'Signature cinnamon rolls', name: 'Classic cinnamon rolls', desc: 'The traditional roll with smooth icing.', variants: ['Classic'], opts: [['6 pieces', 150], ['12 pieces', 250]] },
  { id: 'vsr', cat: 'Frozen spring rolls', name: 'Vegetable spring rolls', desc: 'Frozen and ready to fry. Good for home, office and gatherings.', variants: ['Vegetable'], opts: [['10 pieces', 40]] },
  { id: 'msr', cat: 'Frozen spring rolls', name: 'Vegetable and meat spring rolls', desc: 'Filled with vegetables and your choice of meat.', variants: ['Minced meat', 'Chicken'], opts: [['10 pieces', 50]] },
];
export const USP = ['Freshly handcrafted products', 'Premium ingredients', 'Attractive presentation', 'Frozen and fresh options', 'Custom orders accepted', 'Reliable delivery arrangements', 'Suitable for individuals and large events'];
export const money = (n) => 'GH₵' + n.toLocaleString('en-GH');
export const waLink = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
