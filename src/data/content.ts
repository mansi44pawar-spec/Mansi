export type Language = 'hi' | 'en';

export const BUSINESS = {
  nameEn: 'Shreeji Satvik Rasoi',
  nameHi: 'श्रीजी सात्विक रसोई',
  phoneDisplay: '9935647638',
  phoneE164: '+919935647638',
  whatsappNumber: '919935647638',
  addressEn: 'Rukmini Vihar, Vrindavan, Uttar Pradesh, India',
  addressHi: 'रुक्मिणी विहार, वृंदावन, उत्तर प्रदेश, भारत',
  /**
   * Owner Placeholder: Paste your official Google Business Profile link here
   * (e.g. "https://maps.app.goo.gl/...") to activate direct navigation.
   * Left intentionally blank so no fake Google Maps link is generated.
   */
  googleBusinessProfileUrl: '',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface GalleryItem {
  id: string;
  category: 'thali' | 'curry' | 'staple' | 'comfort';
  image?: string;
  objectPosition?: string;
  featured?: boolean;
  illustration?: 'rice' | 'salad';
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  ingredients: Record<Language, string>;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'complete-satvik-thali',
    category: 'thali',
    image: '/src/assets/images/satvik_hero_thali_1798047966695.jpg',
    featured: true,
    name: {
      hi: 'संपूर्ण सात्विक थाली',
      en: 'Complete Satvik Thali',
    },
    subtitle: {
      hi: 'दैनिक भोजन व विशेष अवसर',
      en: 'Daily Meal & Special Thali',
    },
    description: {
      hi: 'ताज़ी दाल तड़का, मौसमी सब्ज़ी, मटर पनीर, गरम घी लगी रोटियाँ, सादे चावल, ताज़ा सलाद और मीठे का संतुलित सात्विक संगम।',
      en: 'A wholesome traditional brass-style spread combining Dal Tadka, seasonal vegetable sabzi, Matar Paneer, ghee-brushed chapatis, steamed rice, fresh salad, and kheer.',
    },
    ingredients: {
      hi: 'शुद्ध देसी घी · बिना प्याज-लहसुन · ताज़ा तुलसी पत्ता',
      en: 'Pure desi ghee · No onion, no garlic · Fresh tulsi leaf',
    },
  },
  {
    id: 'dal-tadka',
    category: 'curry',
    image: '/src/assets/images/satvik_dal_tadka_1798047967432.jpg',
    name: {
      hi: 'दाल तड़का',
      en: 'Dal Tadka',
    },
    subtitle: {
      hi: 'जीरा, हींग व देसी घी का तड़का',
      en: 'Tempered with Cumin & Ghee',
    },
    description: {
      hi: 'धीमी आंच पर पकी अरहर व मूंग दाल, जिसमें शुद्ध देसी घी, जीरा, हल्की हींग, सूखी लाल मिर्च और हरे धनिये का सुगंधित तड़का लगाया जाता है।',
      en: 'Slow-simmered golden lentils finished with pure desi ghee, crackling cumin seeds, a pinch of hing, whole red chili, and fresh coriander.',
    },
    ingredients: {
      hi: 'अरहर/मूंग दाल · जीरा · हींग · हरा धनिया',
      en: 'Yellow lentils · Cumin · Asafoetida (hing) · Cilantro',
    },
  },
  {
    id: 'matar-paneer',
    category: 'curry',
    image: '/src/assets/images/satvik_matar_paneer_1798047968199.jpg',
    name: {
      hi: 'मटर पनीर',
      en: 'Matar Paneer',
    },
    subtitle: {
      hi: 'टमाटर-काजू की सात्विक ग्रेवी',
      en: 'Tomato & Cashew Gravy',
    },
    description: {
      hi: 'नरम ताज़ा पनीर और मीठे हरे मटर को टमाटर, काजू, हल्दी और सात्विक मसालों की मलाईदार ग्रेवी में बिना प्याज-लहसुन के तैयार किया जाता है।',
      en: 'Soft homemade paneer cubes and sweet green peas simmered in a rich tomato-cashew gravy spiced gently with kasuri methi and coriander.',
    },
    ingredients: {
      hi: 'ताज़ा पनीर · हरी मटर · टमाटर · काजू · कसूरी मेथी',
      en: 'Fresh paneer · Green peas · Tomato · Cashew · Kasuri methi',
    },
  },
  {
    id: 'seasonal-sabzi',
    category: 'curry',
    image: '/src/assets/images/satvik_seasonal_sabzi_1798047969124.jpg',
    name: {
      hi: 'मौसमी सब्ज़ी',
      en: 'Seasonal Vegetable Sabzi',
    },
    subtitle: {
      hi: 'प्रतिदिन ताज़ी मौसमी सब्ज़ियाँ',
      en: 'Fresh Daily Market Harvest',
    },
    description: {
      hi: 'वृंदावन के ताज़े मौसम के अनुसार आलू-गोभी, गाजर, बीन्स या लौकी जैसी सब्ज़ियों को हल्के सात्विक मसालों में घर जैसा पकाया जाता है।',
      en: 'Daily homestyle dry preparation of seasonal vegetables like cauliflower, potato, carrot, and beans lightly sautéed with turmeric and cumin.',
    },
    ingredients: {
      hi: 'ताज़ी सब्ज़ियाँ · हल्दी · जीरा · हरा धनिया',
      en: 'Seasonal vegetables · Turmeric · Roasted cumin · Fresh herbs',
    },
  },
  {
    id: 'chapati-roti',
    category: 'staple',
    image: '/src/assets/images/satvik_roti_rice_1798047969274.jpg',
    objectPosition: 'object-left',
    name: {
      hi: 'ताज़ी चपाती / फुल्का रोटी',
      en: 'Chapati / Roti',
    },
    subtitle: {
      hi: 'शुद्ध गेहूं का आटा व देसी घी',
      en: 'Whole-Wheat Phulka',
    },
    description: {
      hi: 'हाथ से बेली गई और तवे पर फुलाई हुई नरम गेहूं की चपाती, जिसे हल्के शुद्ध देसी घी के साथ टिफिन में गरमा-गरम पैक किया जाता है।',
      en: 'Soft, freshly puffed whole-wheat rotis lightly brushed with pure desi ghee so they stay warm and tender until mealtime.',
    },
    ingredients: {
      hi: 'चक्की पीसा गेहूं आटा · शुद्ध देसी घी · सेंधा/सादा नमक',
      en: 'Stone-ground whole wheat · Pure desi ghee · Clean water',
    },
  },
  {
    id: 'moong-dal-khichdi',
    category: 'comfort',
    image: '/src/assets/images/satvik_khichdi_salad_1798047968209.jpg',
    objectPosition: 'object-left',
    name: {
      hi: 'सात्विक मूंग दाल खिचड़ी',
      en: 'Khichdi',
    },
    subtitle: {
      hi: 'हल्का, सुपाच्य व पौष्टिक भोजन',
      en: 'Light & Nourishing Comfort',
    },
    description: {
      hi: 'पीली मूंग दाल और बासमती चावल से बनी सुपाच्य खिचड़ी, ऊपर से शुद्ध देसी घी और जीरे के तड़के के साथ — बुजुर्गों व उपवास-अनुकूल भोजन के लिए उत्तम।',
      en: 'Gentle yellow moong dal and rice khichdi topped with melting pure desi ghee, cumin, and coriander — ideal for easy digestion and senior citizens.',
    },
    ingredients: {
      hi: 'पीली मूंग दाल · चावल · देसी घी · हल्की हल्दी',
      en: 'Split moong dal · Rice · Desi ghee · Mild turmeric',
    },
  },
  {
    id: 'steamed-rice',
    category: 'staple',
    illustration: 'rice',
    name: {
      hi: 'खिला हुआ सादा चावल',
      en: 'Steamed Rice',
    },
    subtitle: {
      hi: 'सुगंधित लंबे दाने का बासमती',
      en: 'Fluffy Long-Grain Basmati',
    },
    description: {
      hi: 'साफ-सुथरा धुला हुआ और भाप में पकाया गया खिला-खिला सफेद चावल, जो दाल तड़का और मटर पनीर के साथ घर जैसा स्वाद देता है।',
      en: 'Carefully washed and gently steamed long-grain basmati rice with delicate aroma, served fluffy alongside Dal Tadka and curries.',
    },
    ingredients: {
      hi: 'अच्छे दाने का बासमती चावल · शुद्ध पानी',
      en: 'Aged basmati rice · Purified water',
    },
  },
  {
    id: 'fresh-salad',
    category: 'comfort',
    illustration: 'salad',
    name: {
      hi: 'ताज़ा सात्विक सलाद',
      en: 'Fresh Salad',
    },
    subtitle: {
      hi: 'बिना प्याज — खीरा, टमाटर, गाजर',
      en: 'Cucumber, Tomato & Carrot',
    },
    description: {
      hi: 'अच्छी तरह धोकर काटा गया ताज़ा खीरा, लाल टमाटर, गाजर और नींबू का सलाद। इसमें कभी भी प्याज या लहसुन का उपयोग नहीं किया जाता।',
      en: 'Crisp, freshly washed seasonal cuts of cucumber, ripe tomato, carrot, and bright lemon wedges. Strictly zero onion, always fresh.',
    },
    ingredients: {
      hi: 'खीरा · टमाटर · गाजर · नींबू · बिना प्याज',
      en: 'Cucumber · Tomato · Carrot · Lemon · Strictly no onion',
    },
  },
];

export interface Testimonial {
  id: string;
  rating: number;
  name: Record<Language, string>;
  location: Record<Language, string>;
  service: Record<Language, string>;
  quote: Record<Language, string>;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sunita-sharma',
    rating: 5,
    name: {
      hi: 'श्रीमती सुनीता शर्मा',
      en: 'Smt. Sunita Sharma',
    },
    location: {
      hi: 'रुक्मिणी विहार, वृंदावन',
      en: 'Rukmini Vihar, Vrindavan',
    },
    service: {
      hi: 'दैनिक टिफिन सेवा',
      en: 'Daily Tiffin Service',
    },
    quote: {
      hi: 'वृंदावन में आने के बाद सबसे बड़ी चिंता शुद्ध भोजन की थी। श्रीजी सात्विक रसोई का खाना बिल्कुल घर की रसोई जैसा हल्का, ताज़ा और बिना प्याज-लहसुन का होता है। रोटियाँ हमेशा नरम मिलती हैं।',
      en: 'After moving to Vrindavan, finding truly pure food was our biggest worry. Shreeji Satvik Rasoi meals taste just like home — light, fresh, strictly without onion or garlic, and the rotis always arrive soft.',
    },
  },
  {
    id: 'rajeshwar-agarwal',
    rating: 5,
    name: {
      hi: 'श्री राजेश्वर अग्रवाल',
      en: 'Shri Rajeshwar Agarwal',
    },
    location: {
      hi: 'चैतन्य विहार, वृंदावन',
      en: 'Chaitanya Vihar, Vrindavan',
    },
    service: {
      hi: 'भजन एवं पूजा कैटरिंग',
      en: 'Bhajan & Pooja Catering',
    },
    quote: {
      hi: 'हमारे घर पर आयोजित भजन-कीर्तन के लिए 60 लोगों का सात्विक भोजन ऑर्डर किया था। दाल तड़का और मटर पनीर की शुद्धता व स्वाद की सभी भक्तजनों ने बहुत प्रशंसा की। समय से और स्वच्छ पैकिंग में भोजन मिला।',
      en: 'We ordered Satvik meals for 60 devotees during our home bhajan-kirtan. Every guest praised the purity and flavor of the Dal Tadka and Matar Paneer. Everything arrived neatly packed and right on time.',
    },
  },
  {
    id: 'radhika-mishra',
    rating: 5,
    name: {
      hi: 'राधिका मिश्रा',
      en: 'Radhika Mishra',
    },
    location: {
      hi: 'बांके बिहारी मार्ग, वृंदावन',
      en: 'Banke Bihari Area, Vrindavan',
    },
    service: {
      hi: 'लंच एवं डिनर टिफिन',
      en: 'Lunch & Dinner Tiffin',
    },
    quote: {
      hi: 'सफ़ाई और स्वाद दोनों में अद्वितीय। एक महीने से लगातार लंच और डिनर ले रही हूँ — न कभी अधिक तेल, न तेज़ मसाले। सच में प्रेम और श्रद्धा से बनाया गया सात्विक प्रसाद जैसा भोजन है।',
      en: 'Unmatched cleanliness and homely taste. I have been taking both lunch and dinner tiffins for over a month — never oily, never overly spiced. It truly feels like nourishing food cooked with care.',
    },
  },
  {
    id: 'devendra-chaturvedi',
    rating: 5,
    name: {
      hi: 'देवेंद्र चतुर्वेदी',
      en: 'Devendra Chaturvedi',
    },
    location: {
      hi: 'इस्कॉन रोड, वृंदावन',
      en: 'ISKCON Road, Vrindavan',
    },
    service: {
      hi: 'माता-पिता हेतु टिफिन',
      en: 'Senior Citizen Tiffin',
    },
    quote: {
      hi: 'मेरे बुजुर्ग माता-पिता वृंदावन वास करते हैं। उनके लिए मूंग दाल खिचड़ी और हल्की मौसमी सब्ज़ी बिल्कुल उपयुक्त रहती है। शुद्धता का ऐसा भरोसा मिलना बहुत संतोष देता है।',
      en: 'My elderly parents live in Vrindavan, and the light moong dal khichdi and seasonal sabzi suit them wonderfully. Knowing their daily meal is prepared cleanly gives our whole family peace of mind.',
    },
  },
  {
    id: 'meera-gupta',
    rating: 5,
    name: {
      hi: 'मीरा एवं अनिल गुप्ता',
      en: 'Meera & Anil Gupta',
    },
    location: {
      hi: 'सुनरख रोड, वृंदावन',
      en: 'Sunrakh Road, Vrindavan',
    },
    service: {
      hi: 'पारिवारिक समारोह कैटरिंग',
      en: 'Family Function Catering',
    },
    quote: {
      hi: 'छोटे पारिवारिक समारोह के लिए श्रीजी सात्विक रसोई से भोजन बनवाया था। सभी मेहमानों को बिना प्याज-लहसुन के भी इतना स्वादिष्ट खाना खाकर बहुत आनंद आया। व्यवहार भी बहुत विनम्र है।',
      en: 'We booked catering for a small family gathering. Guests were genuinely delighted at how flavorful pure vegetarian food without onion or garlic can be. The team was also warm and courteous.',
    },
  },
  {
    id: 'gopal-joshi',
    rating: 5,
    name: {
      hi: 'पंडित गोपाल कृष्ण जोशी',
      en: 'Pt. Gopal Krishna Joshi',
    },
    location: {
      hi: 'सेवा कुंज क्षेत्र, वृंदावन',
      en: 'Seva Kunj Area, Vrindavan',
    },
    service: {
      hi: 'धार्मिक अनुष्ठान भोजन',
      en: 'Pooja & Bulk Order',
    },
    quote: {
      hi: 'धार्मिक अनुष्ठान के लिए ऐसे रसोईघर की आवश्यकता थी जहाँ पवित्रता और स्वच्छता का पूरा ध्यान रखा जाए। श्रीजी सात्विक रसोई ने हमारी अपेक्षा से भी बेहतर सेवा दी।',
      en: 'For a religious ceremony, we needed a kitchen that strictly honors purity and hygiene. Shreeji Satvik Rasoi delivered beyond our expectations with wholesome, cleanly prepared food.',
    },
  },
];

export const COPY = {
  nav: {
    about: { hi: 'हमारे बारे में', en: 'About' },
    services: { hi: 'सेवाएं', en: 'Services' },
    gallery: { hi: 'भोजन गैलरी', en: 'Gallery' },
    catering: { hi: 'कैटरिंग', en: 'Catering' },
    contact: { hi: 'संपर्क', en: 'Contact' },
    orderCta: { hi: 'टिफिन ऑर्डर करें', en: 'Order Tiffin' },
  },
  hero: {
    kicker: {
      hi: 'रुक्मिणी विहार, वृंदावन · बिना प्याज-लहसुन शुद्ध शाकाहारी',
      en: 'Rukmini Vihar, Vrindavan · 100% Pure Veg, No Onion No Garlic',
    },
    heading: {
      hi: 'श्रीजी सात्विक रसोई',
      en: 'Shreeji Satvik Rasoi',
    },
    tagline: {
      hi: 'वृंदावन में शुद्ध सात्विक भोजन का विश्वसनीय नाम',
      en: 'Trusted Name for Pure Satvik Food in Vrindavan',
    },
    subtitle: {
      hi: 'घर जैसा स्वाद, शुद्धता और प्रेम के साथ तैयार सात्विक भोजन।',
      en: 'Homestyle taste, prepared daily with purity, hygiene, and devotion.',
    },
    primaryCta: {
      hi: 'टिफिन ऑर्डर करें',
      en: 'Order Your Tiffin',
    },
    secondaryCta: {
      hi: 'कैटरिंग बुक करें',
      en: 'Book Catering Service',
    },
    facts: [
      {
        label: { hi: 'शुद्धता', en: 'Purity' },
        value: { hi: '100% शुद्ध सात्विक शाकाहारी', en: '100% Pure Veg Satvik' },
      },
      {
        label: { hi: 'परंपरा', en: 'Preparation' },
        value: { hi: 'बिना प्याज व बिना लहसुन', en: 'No Onion & No Garlic' },
      },
      {
        label: { hi: 'सेवा क्षेत्र', en: 'Service Area' },
        value: { hi: 'वृंदावन व रुक्मिणी विहार', en: 'Vrindavan & Rukmini Vihar' },
      },
      {
        label: { hi: 'सीधा संपर्क', en: 'Call / WhatsApp' },
        value: { hi: '9935647638', en: '9935647638' },
      },
    ],
  },
  about: {
    eyebrow: { hi: 'हमारा परिचय', en: 'About Shreeji Satvik Rasoi' },
    heading: {
      hi: 'वृंदावन के पावन वातावरण में घर जैसा सात्विक भोजन',
      en: 'Wholesome, Home-Style Satvik Cooking in the Heart of Vrindavan',
    },
    body: {
      hi: 'श्रीजी सात्विक रसोई, रुक्मिणी विहार, वृंदावन में स्थित एक शुद्ध शाकाहारी रसोईघर है। हम श्रद्धालुओं, परिवारों, विद्यार्थियों और वरिष्ठ नागरिकों के लिए प्रतिदिन ताज़ा, स्वच्छ और बिना प्याज-लहसुन का सात्विक टिफिन तथा पूजा, भजन-कीर्तन एवं पारिवारिक आयोजनों के लिए कैटरिंग सेवा प्रदान करते हैं।',
      en: 'Located in Rukmini Vihar, Vrindavan, Shreeji Satvik Rasoi serves devotees, families, residents, and visiting pilgrims seeking pure veg tiffin in Vrindavan. Every meal is freshly cooked in a hygienic kitchen with zero onion and zero garlic — ideal for daily tiffins as well as Satvik catering in Vrindavan.',
    },
  },
  services: {
    eyebrow: { hi: 'हमारी सेवाएं', en: 'Our Services' },
    heading: {
      hi: 'दैनिक टिफिन और विशेष अवसरों के लिए सात्विक कैटरिंग',
      en: 'Daily Tiffin Meals & Event Satvik Catering',
    },
    tiffin: {
      num: '01.',
      title: { hi: 'दैनिक सात्विक टिफिन सेवा', en: 'Daily Satvik Tiffin Service' },
      summary: {
        hi: 'वृंदावन में रोज़ाना गरमा-गरम, संतुलित और शुद्ध घर जैसा शाकाहारी भोजन।',
        en: 'Reliable, freshly cooked home-style lunch and dinner tiffins delivered across Vrindavan.',
      },
      cta: { hi: 'टिफिन बुक करें', en: 'Book Daily Tiffin' },
      points: {
        hi: [
          'ताज़ा तैयार शुद्ध शाकाहारी भोजन',
          'प्रतिदिन लंच और डिनर टिफिन विकल्प',
          'बिल्कुल घर जैसा सादा और स्वादिष्ट खाना',
          'पूर्णतः बिना प्याज और बिना लहसुन',
          'स्वच्छ एवं हाइजीनिक रसोईघर में निर्माण',
          'संपूर्ण वृंदावन क्षेत्र में टिफिन सेवा उपलब्ध',
        ],
        en: [
          'Freshly prepared pure vegetarian meals',
          'Daily lunch and dinner tiffin options',
          'Authentic home-style cooking',
          'Strictly no onion and no garlic',
          'Hygienic food preparation standards',
          'Tiffin service available across Vrindavan',
        ],
      },
    },
    catering: {
      num: '02.',
      title: { hi: 'सात्विक कैटरिंग सेवाएं', en: 'Satvik Catering Services' },
      summary: {
        hi: 'धार्मिक अनुष्ठानों, भजन-कीर्तन और पारिवारिक समारोहों के लिए शुद्ध बल्क ऑर्डर।',
        en: 'Thoughtfully prepared bulk Satvik meals for poojas, kirtans, and intimate family gatherings.',
      },
      cta: { hi: 'कैटरिंग पूछताछ करें', en: 'Enquire for Catering' },
      points: {
        hi: [
          'छोटे पारिवारिक समारोह और मिलन',
          'जन्मदिन के पावन अवसर',
          'धार्मिक अनुष्ठान एवं पूजा-पाठ',
          'भजन एवं कीर्तन कार्यक्रम',
          'विशेष अवसर और अतिथि सत्कार',
          'बल्क सात्विक भोजन ऑर्डर की सुविधा',
        ],
        en: [
          'Small family functions and gatherings',
          'Birthday celebrations',
          'Religious ceremonies and pooja',
          'Bhajan and kirtan programs',
          'Special occasions and community meals',
          'Bulk Satvik food orders',
        ],
      },
    },
  },
  gallery: {
    eyebrow: { hi: 'हमारी भोजन गैलरी', en: 'Our Food Gallery' },
    heading: {
      hi: 'शुद्ध शाकाहारी, बिना प्याज-लहसुन के स्वादिष्ट व्यंजन',
      en: 'Pure Vegetarian Dishes Prepared Fresh Every Day',
    },
    note: {
      hi: 'हर व्यंजन शुद्ध शाकाहारी सात्विक परंपरा से बनता है — प्याज, लहसुन, अंडे, मांस या मछली का पूर्णतः निषेध।',
      en: 'Every dish pictured reflects pure vegetarian Satvik preparation — strictly free of onion, garlic, eggs, meat, or fish.',
    },
    filters: [
      { key: 'all', label: { hi: 'सभी व्यंजन', en: 'All Dishes' } },
      { key: 'thali', label: { hi: 'सात्विक थाली', en: 'Complete Thali' } },
      { key: 'curry', label: { hi: 'दाल व सब्ज़ी', en: 'Dal & Sabzi' } },
      { key: 'staple', label: { hi: 'रोटी व चावल', en: 'Roti & Rice' } },
      { key: 'comfort', label: { hi: 'खिचड़ी व सलाद', en: 'Khichdi & Salad' } },
    ] as const,
    orderDishBtn: {
      hi: 'इस व्यंजन के लिए टिफिन बुक करें',
      en: 'Include in Tiffin Enquiry',
    },
    closeBtn: { hi: 'बंद करें', en: 'Close' },
  },
  whyUs: {
    eyebrow: { hi: 'हमें क्यों चुनें', en: 'Why Choose Us' },
    heading: {
      hi: 'शुद्धता, स्वच्छता और घर जैसे स्वाद का अटूट विश्वास',
      en: 'Seven Promises Behind Every Meal We Serve',
    },
    reasons: [
      {
        title: { hi: 'शुद्ध सात्विक शाकाहारी भोजन', en: 'Pure Satvik Vegetarian Food' },
        desc: {
          hi: 'पूर्णतः शाकाहारी व पवित्र सामग्री से तैयार किया गया भोजन जो शरीर और मन दोनों को हल्का रखे।',
          en: '100% vegetarian ingredients chosen for purity, freshness, and calm nourishment.',
        },
      },
      {
        title: { hi: 'बिना प्याज और बिना लहसुन', en: 'No Onion and No Garlic' },
        desc: {
          hi: 'प्रत्येक दाल, सब्ज़ी और सलाद पूर्ण रूप से प्याज-लहसुन रहित बनाया जाता है।',
          en: 'Every curry, dal, and fresh salad is strictly prepared without onion or garlic.',
        },
      },
      {
        title: { hi: 'प्रतिदिन ताज़ा बना भोजन', en: 'Freshly Prepared Meals' },
        desc: {
          hi: 'पहले से रखा हुआ खाना नहीं — हर लंच और डिनर समय पर ताज़ा पकाया जाता है।',
          en: 'Nothing reheated or pre-stocked. Each lunch and dinner batch is cooked fresh daily.',
        },
      },
      {
        title: { hi: 'स्वच्छ व हाइजीनिक रसोई', en: 'Hygienic Kitchen' },
        desc: {
          hi: 'साफ़-सफाई, शुद्ध पानी और स्वच्छ बर्तनों का प्रत्येक चरण में विशेष ध्यान।',
          en: 'Clean utensils, purified water, and disciplined kitchen hygiene at every step.',
        },
      },
      {
        title: { hi: 'घर जैसा पारंपरिक स्वाद', en: 'Homemade Taste' },
        desc: {
          hi: 'हल्के मसाले, कम तेल और शुद्ध देसी घी के साथ माँ के हाथ जैसा सादा स्वाद।',
          en: 'Balanced everyday spices, light cooking, and pure ghee for comforting home-style flavor.',
        },
      },
      {
        title: { hi: 'सुविधाजनक टिफिन सेवा', en: 'Convenient Tiffin Service' },
        desc: {
          hi: 'लंच, डिनर या दोनों समय के लिए आसान व्हाट्सएप बुकिंग और समयबद्ध डिलीवरी।',
          en: 'Flexible lunch, dinner, or both-meal plans with simple WhatsApp ordering in Vrindavan.',
        },
      },
      {
        title: { hi: 'विशेष अवसरों हेतु कैटरिंग', en: 'Catering for Special Occasions' },
        desc: {
          hi: 'पूजा, भजन-कीर्तन, जन्मदिन और पारिवारिक समारोहों के लिए विश्वसनीय व्यवस्था।',
          en: 'Dependable bulk Satvik food service for family celebrations, poojas, and kirtans.',
        },
      },
    ],
  },
  testimonials: {
    eyebrow: { hi: 'ग्राहकों के अनुभव', en: 'Customer Reviews & Testimonials' },
    heading: {
      hi: 'वृंदावन के परिवारों व श्रद्धालुओं का प्रेम और विश्वास',
      en: 'Heartwarming Words From Families & Devotees',
    },
    subtitle: {
      hi: 'हमारे नियमित टिफिन सदस्यों और कैटरिंग यजमानों द्वारा साझा किए गए अनुभव।',
      en: 'Feedback shared by our daily tiffin regulars and Satvik catering hosts across Vrindavan.',
    },
    prevLabel: { hi: 'पिछली समीक्षा', en: 'Previous reviews' },
    nextLabel: { hi: 'अगली समीक्षा', en: 'Next reviews' },
  },
  booking: {
    eyebrow: { hi: 'सीधी ऑनलाइन बुकिंग', en: 'Online Booking & Enquiry' },
    heading: {
      hi: 'अपना टिफिन या कैटरिंग ऑर्डर सीधे व्हाट्सएप पर भेजें',
      en: 'Reserve Your Tiffin or Catering Directly on WhatsApp',
    },
    subnote: {
      hi: 'फॉर्म भरते ही पूरा विवरण तैयार होकर सीधे हमारे व्हाट्सएप नंबर 9935647638 पर भेजने के लिए उपलब्ध होगा।',
      en: 'Fill in your details and send the formatted booking summary directly to our WhatsApp number 9935647638.',
    },
    tiffinTitle: { hi: 'ऑनलाइन टिफिन बुकिंग फॉर्म', en: 'Online Tiffin Booking Form' },
    tiffinSubtitle: {
      hi: 'दैनिक लंच, डिनर या दोनों समय के लिए',
      en: 'For daily lunch, dinner, or both-meal service',
    },
    cateringTitle: { hi: 'सात्विक कैटरिंग पूछताछ फॉर्म', en: 'Catering Enquiry Form' },
    cateringSubtitle: {
      hi: 'पूजा, भजन-कीर्तन, जन्मदिन व पारिवारिक कार्यक्रम',
      en: 'For pooja, bhajan, birthdays & family gatherings',
    },
  },
  maps: {
    eyebrow: { hi: 'हमारा स्थान', en: 'Location & Google Maps' },
    heading: {
      hi: 'रुक्मिणी विहार, वृंदावन में श्रीजी सात्विक रसोई',
      en: 'Find Shreeji Satvik Rasoi in Rukmini Vihar, Vrindavan',
    },
    body: {
      hi: 'हमारा व्यवसाय गूगल मैप्स पर पंजीकृत है। सटीक लोकेशन व मार्गदर्शन के लिए नीचे दिए गए बटन का उपयोग करें या सीधे व्हाट्सएप पर लाइव लोकेशन प्राप्त करें।',
      en: 'Our business is registered on Google Maps. Use the button below once our official Google Business Profile link is linked, or request our live location pin directly on WhatsApp.',
    },
    buttonLabel: {
      hi: 'Google Maps पर हमें खोजें',
      en: 'Find Us on Google Maps',
    },
    whatsappLocationLabel: {
      hi: 'WhatsApp पर लोकेशन मंगाएं',
      en: 'Get Location on WhatsApp',
    },
    copyAddressLabel: {
      hi: 'पता कॉपी करें',
      en: 'Copy Address',
    },
    copiedLabel: {
      hi: 'पता कॉपी हो गया',
      en: 'Address copied',
    },
    placeholderNotice: {
      hi: 'हमारा आधिकारिक Google Business Profile लिंक जल्द ही यहाँ जोड़ा जाएगा। तब तक त्वरित मार्गदर्शन के लिए कृपया WhatsApp या कॉल (9935647638) द्वारा हमसे संपर्क करें।',
      en: 'Our official Google Business Profile URL will be attached here shortly (placeholder active so no fake Maps link is used). In the meantime, please tap below to receive our exact location on WhatsApp or call 9935647638.',
    },
    contactHeading: { hi: 'संपर्क करें', en: 'Contact Us' },
    callNow: { hi: 'अभी कॉल करें', en: 'Call Now' },
    whatsappNow: { hi: 'WhatsApp पर संदेश भेजें', en: 'Chat on WhatsApp' },
  },
  footer: {
    tagline: {
      hi: 'शुद्धता, स्वाद और सेवा – यही है श्रीजी सात्विक रसोई की पहचान।',
      en: 'Purity, Taste, and Service – the true identity of Shreeji Satvik Rasoi.',
    },
    seoLine: {
      hi: 'वृंदावन में शुद्ध शाकाहारी सात्विक टिफिन सर्विस और बिना प्याज-लहसुन कैटरिंग सेवा · रुक्मिणी विहार, वृंदावन',
      en: 'Pure veg Satvik tiffin service in Vrindavan · No onion no garlic food & catering in Rukmini Vihar, Vrindavan.',
    },
    links: {
      home: { hi: 'होम', en: 'Home' },
      about: { hi: 'हमारे बारे में', en: 'About Us' },
      tiffin: { hi: 'टिफिन सेवा', en: 'Tiffin Services' },
      catering: { hi: 'कैटरिंग सेवा', en: 'Catering Services' },
      gallery: { hi: 'भोजन गैलरी', en: 'Food Gallery' },
      contact: { hi: 'संपर्क करें', en: 'Contact Us' },
      maps: { hi: 'गूगल मैप्स', en: 'Google Maps' },
      whatsapp: { hi: 'व्हाट्सएप', en: 'WhatsApp' },
    },
  },
  winterParathas: {
    eyebrow: { hi: 'सर्दियों का विशेष मेन्यू', en: 'Winter Seasonal Menu' },
    heading: {
      hi: 'सर्दियों में स्पेशल सात्विक पराठे',
      en: 'Winter Special Parathas',
    },
    subtitle: {
      hi: 'ताज़े देसी घी में तवे पर सेंके हुए गरमा-गरम भरवाँ एवं हरे साग के पराठे — पूर्णतः बिना प्याज और बिना लहसुन, ताज़ी दही व अचार के साथ।',
      en: 'Warm whole-wheat stuffed and winter-greens parathas cooked in pure desi ghee — strictly no onion and no garlic, served with fresh curd and pickle.',
    },
    orderWhatsApp: {
      hi: 'WhatsApp पर ऑर्डर करें',
      en: 'Order on WhatsApp',
    },
    addToForm: {
      hi: 'बुकिंग फॉर्म में जोड़ें',
      en: 'Add to Booking',
    },
    comboTitle: {
      hi: 'मिक्स पराठा या परिवार के लिए विशेष ऑर्डर?',
      en: 'Looking for a Mix Paratha or Family Breakfast Order?',
    },
    comboSubtitle: {
      hi: 'आलू, मूली, पनीर, गोभी, मेथी व बथुआ पराठों का ताज़ा कॉम्बो सीधे व्हाट्सएप पर मंगाएं।',
      en: 'Order any combination of Aloo, Mooli, Paneer, Gobhi, Methi & Bathua parathas directly on WhatsApp.',
    },
    comboCta: {
      hi: 'कॉम्बो ऑर्डर पूछें',
      en: 'Enquire for Combo',
    },
  },
};

export interface ParathaItem {
  id: string;
  image: string;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  ingredients: Record<Language, string>;
}

export const WINTER_PARATHAS: ParathaItem[] = [
  {
    id: 'aloo-paratha',
    image: '/src/assets/images/satvik_aloo_paratha_1798051302860.jpg',
    name: { hi: 'आलू पराठा', en: 'Aloo Paratha' },
    subtitle: { hi: 'देसी घी · दही व अचार के साथ', en: 'Desi Ghee · With Curd & Pickle' },
    description: {
      hi: 'भुना जीरा, हरा धनिया और हल्के सात्विक मसालों से भरे हुए उबले आलू का नरम और कुरकुरा घर जैसा पराठा।',
      en: 'Crisp golden whole-wheat paratha stuffed with warmly spiced mashed potato, roasted cumin, and fresh coriander.',
    },
    ingredients: {
      hi: 'उबले आलू · जीरा · हरा धनिया · बिना प्याज-लहसुन',
      en: 'Potato · Cumin · Cilantro · No onion, no garlic',
    },
  },
  {
    id: 'mooli-paratha',
    image: '/src/assets/images/satvik_mooli_paratha_1798051305038.jpg',
    name: { hi: 'मूली पराठा', en: 'Mooli Paratha' },
    subtitle: { hi: 'सर्दियों की ताज़ी मूली · अजवाइन', en: 'Fresh Winter Radish · Ajwain' },
    description: {
      hi: 'सर्दियों की ताज़ी कद्दूकस की हुई मूली, अजवाइन, हरी मिर्च और हरे धनिये के साथ देसी घी में सेंका सुपाच्य पराठा।',
      en: 'Freshly grated winter radish seasoned with carom seeds (ajwain), mild green chili, and cilantro cooked golden in ghee.',
    },
    ingredients: {
      hi: 'ताज़ी मूली · अजवाइन · हरा धनिया · बिना प्याज-लहसुन',
      en: 'Grated radish · Ajwain · Cilantro · No onion, no garlic',
    },
  },
  {
    id: 'paneer-paratha',
    image: '/src/assets/images/satvik_paneer_paratha_1798051304305.jpg',
    name: { hi: 'पनीर पराठा', en: 'Paneer Paratha' },
    subtitle: { hi: 'ताज़ा मलाईदार पनीर · प्रोटीन भरपूर', en: 'Fresh Homemade Paneer' },
    description: {
      hi: 'घर जैसे ताज़े कद्दूकस किए गए पनीर, भुने जीरे और हरे धनिये की भरपूर भरावन वाला स्वादिष्ट व पौष्टिक पराठा।',
      en: 'Flaky whole-wheat flatbread generously stuffed with soft crumbled paneer, fresh coriander, and mild cumin spices.',
    },
    ingredients: {
      hi: 'ताज़ा पनीर · जीरा · कसूरी मेथी · बिना प्याज-लहसुन',
      en: 'Fresh paneer · Cumin · Coriander · No onion, no garlic',
    },
  },
  {
    id: 'gobhi-paratha',
    image: '/src/assets/images/satvik_gobhi_paratha_1798051305714.jpg',
    name: { hi: 'गोभी पराठा', en: 'Gobhi Paratha' },
    subtitle: { hi: 'ताज़ी फूलगोभी · हल्के सात्विक मसाले', en: 'Spiced Grated Cauliflower' },
    description: {
      hi: 'महीन कद्दूकस की हुई ताज़ी फूलगोभी, अजवाइन और हल्दी के स्वाद से भरपूर कुरकुरा व गरमा-गरम सर्दियों का पराठा।',
      en: 'Crisp tawa-roasted paratha packed with finely grated winter cauliflower, turmeric, ajwain, and fresh cilantro.',
    },
    ingredients: {
      hi: 'ताज़ी फूलगोभी · अजवाइन · हल्दी · बिना प्याज-लहसुन',
      en: 'Cauliflower · Ajwain · Turmeric · No onion, no garlic',
    },
  },
  {
    id: 'methi-paratha',
    image: '/src/assets/images/satvik_methi_paratha_1798051304674.jpg',
    name: { hi: 'मेथी पराठा', en: 'Methi Paratha' },
    subtitle: { hi: 'ताज़ी हरी मेथी · देसी घी/मक्खन', en: 'Fresh Fenugreek Leaves' },
    description: {
      hi: 'ताज़ी धुली हुई हरी मेथी की पत्तियों को गेहूं के आटे, हल्की हल्दी और अजवाइन में गूँथकर बनाया गया सुगंधित पराठा।',
      en: 'Aromatic whole-wheat paratha kneaded with fresh winter fenugreek leaves, ajwain, and mild turmeric, glazed with pure ghee.',
    },
    ingredients: {
      hi: 'हरी मेथी · अजवाइन · गेहूं आटा · शुद्ध देसी घी',
      en: 'Fenugreek leaves · Ajwain · Whole wheat · Desi ghee',
    },
  },
  {
    id: 'bathua-paratha',
    image: '/src/assets/images/satvik_bathua_paratha_1798051305421.jpg',
    name: { hi: 'बथुआ पराठा', en: 'Bathua Paratha' },
    subtitle: { hi: 'पौष्टिक हरा बथुआ · ब्रज की सर्दी विशेष', en: 'Nutritious Winter Greens' },
    description: {
      hi: 'ब्रज की सर्दियों में विशेष रूप से पसंद किया जाने वाला पौष्टिक हरे बथुए का नरम पराठा, देसी घी और दही के साथ।',
      en: 'Traditional Braj winter favorite made with nutritious fresh bathua greens kneaded into soft wheat dough and finished with ghee.',
    },
    ingredients: {
      hi: 'ताज़ा बथुआ · जीरा/अजवाइन · गेहूं आटा · देसी घी',
      en: 'Fresh bathua · Cumin/Ajwain · Whole wheat · Desi ghee',
    },
  },
];

