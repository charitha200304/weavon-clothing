export const site = {
  name: 'Weavon',
  tagline: 'Elegance in every stitch',
  location: 'Colombo, Sri Lanka',
  email: 'styleweavon@gmail.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '94771234567',
  instagram: 'https://www.instagram.com/weavonstyle',
  tiktok: 'https://www.tiktok.com/@styleweavon',
  facebook: 'https://www.facebook.com/p/Weavon-61578869189793/',
};

export const waLink = (text = 'Hi Weavon, I would like to ask about a custom outfit.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const services = [
  { title: 'Made to Measure', text: 'Precise tailoring for a flawless, confident fit, cut to your measurements.' },
  { title: 'Bespoke Designs', text: 'Personalised outfits created from your own vision, fabric and colour.' },
  { title: 'Custom Couture', text: 'Exclusive made-to-measure designs tailored to your perfect fit.' },
  { title: 'Party & Evening Wear', text: 'Elegant custom dresses for special events and celebrations.' },
  { title: 'Virtual Consultations', text: 'Design consultations and custom orders online, available islandwide.' },
];

export const categories = ['All', 'Frocks', 'Evening', 'Party', 'Couture'] as const;
export type Category = (typeof categories)[number];

// Replace the files in /public/images with real Weavon photos (same names, or edit src here).
export const looks: { src: string; title: string; category: Exclude<Category, 'All'>; ratio: string }[] = [
  { src: '/images/Pastel peach resortwear in a Colombo courtyard.png', title: 'Peach tie neck frock', category: 'Frocks', ratio: 'aspect-[4/5]' },
  { src: '/images/Emerald Satin in Golden Light.png', title: 'Emerald evening gown', category: 'Evening', ratio: 'aspect-[3/4]' },
  { src: '/images/Golden hour champagne satin portrait.png', title: 'Golden hour party dress', category: 'Party', ratio: 'aspect-[4/5]' },
  { src: '/images/Draped Rosewood Silk Couture.png', title: 'Draped couture piece', category: 'Couture', ratio: 'aspect-[3/4]' },
  { src: '/images/Sage Green Summer Garden Elegance.png', title: 'Sage summer frock', category: 'Frocks', ratio: 'aspect-[3/4]' },
  { src: '/images/Terracotta elegance on the terrace.png', title: 'Terracotta cocktail dress', category: 'Party', ratio: 'aspect-[4/5]' },
  { src: '/images/Midnight plum velvet couture.png', title: 'Midnight evening wear', category: 'Evening', ratio: 'aspect-[4/5]' },
  { src: '/images/Ivory blush couture beadwork close-up.png', title: 'Hand-finished couture', category: 'Couture', ratio: 'aspect-[3/4]' },
];

export const steps = [
  { title: 'Tell us your idea', text: 'Message us on WhatsApp or book an online consultation with photos, colours and the occasion.' },
  { title: 'Measure and design', text: 'We confirm measurements, fabric and the final design with you before cutting.' },
  { title: 'Stitched by hand', text: 'Your outfit is cut and finished in our Colombo studio, with fittings if you need them.' },
  { title: 'Delivered islandwide', text: 'Your finished piece is packed and sent anywhere in Sri Lanka.' },
];
