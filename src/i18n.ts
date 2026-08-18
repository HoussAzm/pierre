export type Lang = 'fr' | 'en' | 'ar' | 'es'

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'ع' },
  { code: 'es', label: 'ES' },
]

type StoneItem = { name: string; desc: string }
type ServiceItem = { title: string; desc: string }
type WhyItem = { title: string; desc: string }
type TestimonialItem = { quote: string; name: string; role: string }
type GalleryItem = { title: string; place: string }
type ProcessStep = { title: string; desc: string }

export interface Dict {
  meta: { title: string; description: string }
  nav: { home: string; stones: string; services: string; gallery: string; about: string; contact: string; cta: string }
  hero: { eyebrow: string; title: string; subtitle: string; cta_primary: string; cta_secondary: string }
  stats: { years: string; projects: string; types: string; clients: string }
  stones: { eyebrow: string; title: string; subtitle: string; items: StoneItem[] }
  services: { eyebrow: string; title: string; subtitle: string; items: ServiceItem[] }
  why: { eyebrow: string; title: string; subtitle: string; items: WhyItem[] }
  gallery: { eyebrow: string; title: string; subtitle: string; items: GalleryItem[] }
  trust: { items: string[] }
  process: { eyebrow: string; title: string; subtitle: string; steps: ProcessStep[] }
  testimonials: { eyebrow: string; title: string; items: TestimonialItem[] }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    form_name: string
    form_email: string
    form_phone: string
    form_message: string
    form_submit: string
    form_success: string
    info_address_label: string
    info_address: string
    info_phone_label: string
    info_email_label: string
    info_hours_label: string
    info_hours: string
  }
  footer: { tagline: string; rights: string }
  theme: { light: string; dark: string }
  lang_label: string
  menu_toggle: string
  whatsapp: { aria: string; message: string }
}

export const dictionaries: Record<Lang, Dict> = {
  fr: {
    meta: {
      title: "Pierre d'Ayoub — L'art de la pierre naturelle",
      description: 'Taille, pose et fourniture de pierres naturelles : marbre, granit, travertin, onyx et plus.',
    },
    nav: { home: 'Accueil', stones: 'Nos pierres', services: 'Services', gallery: 'Réalisations', about: 'À propos', contact: 'Contact', cta: 'Demander un devis' },
    hero: {
      eyebrow: 'Artisans tailleurs de pierre depuis 2003',
      title: "L'art de la pierre naturelle",
      subtitle: 'Marbre, granit, travertin et onyx : nous sélectionnons, taillons et posons des pierres d’exception pour vos sols, façades et créations sur mesure.',
      cta_primary: 'Demander un devis',
      cta_secondary: 'Découvrir nos pierres',
    },
    stats: { years: "ans d'expérience", projects: 'projets réalisés', types: 'variétés de pierre', clients: 'clients satisfaits' },
    stones: {
      eyebrow: 'Notre sélection',
      title: 'Nos pierres',
      subtitle: 'Chaque pierre est choisie pour sa qualité, son caractère et sa provenance.',
      items: [
        { name: 'Marbre Blanc Carrare', desc: "Un blanc pur veiné de gris, symbole d'élégance intemporelle pour sols et plans de travail." },
        { name: 'Marbre Noir Marquina', desc: 'Noir profond traversé de fines veines blanches, pour une touche dramatique et raffinée.' },
        { name: 'Granit Gris Perle', desc: 'Résistant et moucheté, idéal pour les cuisines et espaces à fort passage.' },
        { name: 'Travertin Beige', desc: 'Texture alvéolée et tons chauds, parfait pour terrasses et façades méditerranéennes.' },
        { name: 'Onyx Doré', desc: "Translucide et lumineux, une pierre d'exception pour des créations sur mesure." },
        { name: 'Ardoise Anthracite', desc: 'Naturellement antidérapante et robuste, prisée pour toitures et sols extérieurs.' },
        { name: 'Quartzite Blanc', desc: "Plus dur que le granit, il allie la beauté du marbre à une résistance exceptionnelle." },
        { name: 'Pierre Calcaire', desc: 'Douce et authentique, elle apporte chaleur et caractère à toute construction traditionnelle.' },
      ],
    },
    services: {
      eyebrow: 'Ce que nous faisons',
      title: 'Nos services',
      subtitle: "De la carrière à la pose finale, nous maîtrisons chaque étape.",
      items: [
        { title: 'Taille sur mesure', desc: 'Découpe et façonnage précis selon vos plans et dimensions.' },
        { title: 'Pose & Installation', desc: 'Une équipe qualifiée pour une pose impeccable, du sol au plan de travail.' },
        { title: 'Restauration', desc: 'Redonnez vie à vos pierres anciennes grâce à nos techniques de polissage et de réparation.' },
        { title: 'Fourniture en gros', desc: 'Approvisionnement fiable pour architectes, artisans et professionnels du bâtiment.' },
        { title: 'Conseil & Design', desc: 'Un accompagnement personnalisé pour choisir la pierre idéale selon votre projet.' },
        { title: 'Livraison & Logistique', desc: 'Transport sécurisé de vos commandes, partout au Maroc et à l’international.' },
      ],
    },
    why: {
      eyebrow: 'Pourquoi nous choisir',
      title: 'Un savoir-faire éprouvé',
      subtitle: 'La qualité et la précision guident chacune de nos réalisations.',
      items: [
        { title: 'Savoir-faire artisanal', desc: 'Plus de 20 ans d’expérience dans la taille et la pose de pierres naturelles.' },
        { title: 'Matériaux sélectionnés', desc: 'Une sélection rigoureuse des meilleures carrières locales et internationales.' },
        { title: 'Sur mesure', desc: 'Chaque projet est unique : nous adaptons taille, finition et pose à vos besoins.' },
        { title: 'Garantie qualité', desc: 'Un accompagnement et une garantie sur l’ensemble de nos réalisations.' },
      ],
    },
    gallery: {
      eyebrow: 'Portfolio',
      title: 'Nos réalisations',
      subtitle: 'Un aperçu de nos projets récents à travers le Maroc.',
      items: [
        { title: 'Cuisine Marbre Blanc', place: 'Casablanca, 2024' },
        { title: 'Terrasse Travertin', place: 'Tanger, 2023' },
        { title: 'Escalier Granit', place: 'Rabat, 2024' },
        { title: 'Salle de bain Onyx', place: 'Marrakech, 2023' },
        { title: 'Façade Pierre Calcaire', place: 'Fès, 2022' },
        { title: 'Toiture Ardoise', place: 'Chefchaouen, 2023' },
      ],
    },
    trust: {
      items: ['Devis gratuit sous 24h', 'Garantie 10 ans', 'Livraison partout au Maroc', 'Fabrication artisanale sur mesure'],
    },
    process: {
      eyebrow: 'Notre méthode',
      title: 'Comment ça marche',
      subtitle: 'Un accompagnement clair, de la première visite à la pose finale.',
      steps: [
        { title: 'Prise de contact', desc: 'Vous nous contactez, nous échangeons sur votre projet et vos besoins.' },
        { title: 'Devis gratuit', desc: 'Nous établissons un devis détaillé et gratuit sous 24h, sans engagement.' },
        { title: 'Taille & Pose', desc: 'Nos artisans taillent et posent votre pierre avec précision et soin.' },
        { title: 'Livraison & Suivi', desc: 'Livraison sécurisée et suivi après-vente pour votre entière satisfaction.' },
      ],
    },
    testimonials: {
      eyebrow: 'Témoignages',
      title: 'Ils nous font confiance',
      items: [
        { quote: "Un travail d'une précision remarquable, notre cuisine en marbre est sublime.", name: 'Nadia B.', role: 'Architecte' },
        { quote: 'Équipe sérieuse, délais respectés et un résultat qui dépasse nos attentes.', name: 'Karim T.', role: 'Promoteur' },
        { quote: 'La restauration de notre façade en pierre calcaire a redonné vie à notre maison.', name: 'Laura M.', role: 'Propriétaire' },
      ],
    },
    contact: {
      eyebrow: 'Contactez-nous',
      title: 'Parlons de votre projet',
      subtitle: 'Notre équipe vous répond sous 24h pour établir un devis gratuit.',
      form_name: 'Nom complet',
      form_email: 'Adresse e-mail',
      form_phone: 'Téléphone',
      form_message: 'Votre message',
      form_submit: 'Envoyer la demande',
      form_success: 'Merci ! Votre message a bien été envoyé, nous vous recontacterons rapidement.',
      info_address_label: 'Adresse',
      info_address: 'Zone Industrielle, Route de Rabat, Tanger, Maroc',
      info_phone_label: 'Téléphone',
      info_email_label: 'E-mail',
      info_hours_label: 'Horaires',
      info_hours: 'Lun – Sam : 8h30 – 18h30',
    },
    footer: { tagline: "L'art de la pierre naturelle, façonné avec passion.", rights: 'Tous droits réservés.' },
    theme: { light: 'Activer le mode clair', dark: 'Activer le mode sombre' },
    lang_label: 'Langue',
    menu_toggle: 'Ouvrir le menu',
    whatsapp: { aria: 'Discuter sur WhatsApp', message: "Bonjour, je souhaite avoir plus d'informations sur vos pierres et services." },
  },
  en: {
    meta: {
      title: "Pierre d'Ayoub — The art of natural stone",
      description: 'Cutting, installation and supply of natural stone: marble, granite, travertine, onyx and more.',
    },
    nav: { home: 'Home', stones: 'Our stones', services: 'Services', gallery: 'Projects', about: 'About', contact: 'Contact', cta: 'Get a quote' },
    hero: {
      eyebrow: 'Stone-cutting artisans since 2003',
      title: 'The art of natural stone',
      subtitle: 'Marble, granite, travertine and onyx: we select, cut and install exceptional stone for your floors, façades and bespoke creations.',
      cta_primary: 'Get a quote',
      cta_secondary: 'Discover our stones',
    },
    stats: { years: 'years of experience', projects: 'projects completed', types: 'stone varieties', clients: 'satisfied clients' },
    stones: {
      eyebrow: 'Our selection',
      title: 'Our stones',
      subtitle: 'Each stone is chosen for its quality, character and origin.',
      items: [
        { name: 'White Carrara Marble', desc: 'A pure white veined with grey, a symbol of timeless elegance for floors and countertops.' },
        { name: 'Black Marquina Marble', desc: 'Deep black crossed with fine white veins, for a dramatic and refined touch.' },
        { name: 'Pearl Grey Granite', desc: 'Durable and speckled, ideal for kitchens and high-traffic spaces.' },
        { name: 'Beige Travertine', desc: 'Honeycomb texture and warm tones, perfect for terraces and Mediterranean façades.' },
        { name: 'Golden Onyx', desc: 'Translucent and luminous, an exceptional stone for bespoke creations.' },
        { name: 'Anthracite Slate', desc: 'Naturally non-slip and robust, prized for roofing and outdoor flooring.' },
        { name: 'White Quartzite', desc: 'Harder than granite, it combines the beauty of marble with exceptional resistance.' },
        { name: 'Limestone', desc: 'Soft and authentic, it brings warmth and character to any traditional construction.' },
      ],
    },
    services: {
      eyebrow: 'What we do',
      title: 'Our services',
      subtitle: 'From the quarry to the final installation, we master every step.',
      items: [
        { title: 'Custom cutting', desc: 'Precise cutting and shaping according to your plans and dimensions.' },
        { title: 'Installation', desc: 'A qualified team for flawless installation, from flooring to countertops.' },
        { title: 'Restoration', desc: 'Bring your old stone back to life with our polishing and repair techniques.' },
        { title: 'Wholesale supply', desc: 'Reliable sourcing for architects, craftsmen and construction professionals.' },
        { title: 'Consulting & Design', desc: 'Personalised guidance to choose the ideal stone for your project.' },
        { title: 'Delivery & Logistics', desc: 'Secure transport of your orders, throughout Morocco and internationally.' },
      ],
    },
    why: {
      eyebrow: 'Why choose us',
      title: 'Proven expertise',
      subtitle: 'Quality and precision guide each of our achievements.',
      items: [
        { title: 'Artisanal know-how', desc: 'Over 20 years of experience in cutting and installing natural stone.' },
        { title: 'Selected materials', desc: 'A rigorous selection of the best local and international quarries.' },
        { title: 'Made to measure', desc: 'Every project is unique: we adapt cutting, finish and installation to your needs.' },
        { title: 'Quality guarantee', desc: 'Support and a guarantee across all of our work.' },
      ],
    },
    gallery: {
      eyebrow: 'Portfolio',
      title: 'Our projects',
      subtitle: 'A look at our recent projects across Morocco.',
      items: [
        { title: 'White Marble Kitchen', place: 'Casablanca, 2024' },
        { title: 'Travertine Terrace', place: 'Tangier, 2023' },
        { title: 'Granite Staircase', place: 'Rabat, 2024' },
        { title: 'Onyx Bathroom', place: 'Marrakech, 2023' },
        { title: 'Limestone Façade', place: 'Fez, 2022' },
        { title: 'Slate Roof', place: 'Chefchaouen, 2023' },
      ],
    },
    trust: {
      items: ['Free quote within 24h', '10-year guarantee', 'Delivery across Morocco', 'Handcrafted, made to measure'],
    },
    process: {
      eyebrow: 'Our process',
      title: 'How it works',
      subtitle: 'Clear guidance, from the first visit to the final installation.',
      steps: [
        { title: 'Get in touch', desc: 'You contact us, we discuss your project and your needs.' },
        { title: 'Free quote', desc: 'We prepare a detailed, free quote within 24h, no obligation.' },
        { title: 'Cutting & Installation', desc: 'Our craftsmen cut and install your stone with precision and care.' },
        { title: 'Delivery & Follow-up', desc: 'Secure delivery and after-sales follow-up for your complete satisfaction.' },
      ],
    },
    testimonials: {
      eyebrow: 'Testimonials',
      title: 'They trust us',
      items: [
        { quote: 'Remarkably precise work, our marble kitchen is sublime.', name: 'Nadia B.', role: 'Architect' },
        { quote: 'Serious team, deadlines respected and a result that exceeds our expectations.', name: 'Karim T.', role: 'Property developer' },
        { quote: 'The restoration of our limestone façade brought our house back to life.', name: 'Laura M.', role: 'Homeowner' },
      ],
    },
    contact: {
      eyebrow: 'Contact us',
      title: "Let's talk about your project",
      subtitle: 'Our team responds within 24h to put together a free quote.',
      form_name: 'Full name',
      form_email: 'Email address',
      form_phone: 'Phone',
      form_message: 'Your message',
      form_submit: 'Send request',
      form_success: "Thank you! Your message has been sent, we'll get back to you shortly.",
      info_address_label: 'Address',
      info_address: 'Industrial Zone, Route de Rabat, Tangier, Morocco',
      info_phone_label: 'Phone',
      info_email_label: 'Email',
      info_hours_label: 'Hours',
      info_hours: 'Mon – Sat: 8:30am – 6:30pm',
    },
    footer: { tagline: 'The art of natural stone, crafted with passion.', rights: 'All rights reserved.' },
    theme: { light: 'Switch to light mode', dark: 'Switch to dark mode' },
    lang_label: 'Language',
    menu_toggle: 'Open menu',
    whatsapp: { aria: 'Chat on WhatsApp', message: 'Hello, I would like more information about your stones and services.' },
  },
  ar: {
    meta: {
      title: 'حجر أيوب — فن الحجر الطبيعي',
      description: 'قص وتركيب وتوريد الحجارة الطبيعية: رخام، جرانيت، ترافرتين، أونيكس والمزيد.',
    },
    nav: { home: 'الرئيسية', stones: 'حجارتنا', services: 'خدماتنا', gallery: 'إنجازاتنا', about: 'من نحن', contact: 'اتصل بنا', cta: 'اطلب عرض سعر' },
    hero: {
      eyebrow: 'حرفيون في قص الحجر منذ 2003',
      title: 'فن الحجر الطبيعي',
      subtitle: 'رخام، جرانيت، ترافرتين وأونيكس: نختار ونقص ونركب حجارة استثنائية لأرضياتكم وواجهاتكم وإبداعاتكم المصممة خصيصًا.',
      cta_primary: 'اطلب عرض سعر',
      cta_secondary: 'اكتشف حجارتنا',
    },
    stats: { years: 'سنة خبرة', projects: 'مشروع منجز', types: 'نوع من الحجر', clients: 'عميل راضٍ' },
    stones: {
      eyebrow: 'مجموعتنا',
      title: 'حجارتنا',
      subtitle: 'كل حجر يتم اختياره بعناية لجودته وطابعه ومنشئه.',
      items: [
        { name: 'رخام كرارا الأبيض', desc: 'أبيض نقي بعروق رمادية، رمز الأناقة الخالدة للأرضيات وأسطح العمل.' },
        { name: 'رخام ماركينا الأسود', desc: 'أسود عميق تتخلله عروق بيضاء دقيقة، للمسة درامية وأنيقة.' },
        { name: 'جرانيت رمادي لؤلؤي', desc: 'متين ومرقط، مثالي للمطابخ والأماكن ذات الحركة الكثيفة.' },
        { name: 'ترافرتين بيج', desc: 'نسيج مسامي وألوان دافئة، مثالي للتراسات والواجهات المتوسطية.' },
        { name: 'أونيكس ذهبي', desc: 'شفاف ومضيء، حجر استثنائي لإبداعات مصممة خصيصًا.' },
        { name: 'إردواز أنثراسيتي', desc: 'مقاوم للانزلاق بشكل طبيعي ومتين، يُفضل للأسقف والأرضيات الخارجية.' },
        { name: 'كوارتزيت أبيض', desc: 'أصلب من الجرانيت، يجمع بين جمال الرخام ومتانة استثنائية.' },
        { name: 'الحجر الجيري', desc: 'ناعم وأصيل، يمنح الدفء والطابع المميز لكل بناء تقليدي.' },
      ],
    },
    services: {
      eyebrow: 'ماذا نقدم',
      title: 'خدماتنا',
      subtitle: 'من المحجر إلى التركيب النهائي، نتقن كل مرحلة.',
      items: [
        { title: 'قص حسب الطلب', desc: 'قص وتشكيل دقيق وفق مخططاتكم وأبعادكم.' },
        { title: 'التركيب والتنصيب', desc: 'فريق مؤهل لتركيب متقن، من الأرضيات إلى أسطح العمل.' },
        { title: 'الترميم', desc: 'أعيدوا الحياة لحجارتكم القديمة بفضل تقنياتنا في التلميع والإصلاح.' },
        { title: 'التوريد بالجملة', desc: 'توريد موثوق للمهندسين المعماريين والحرفيين ومهنيي البناء.' },
        { title: 'الاستشارة والتصميم', desc: 'مرافقة شخصية لاختيار الحجر المثالي وفق مشروعكم.' },
        { title: 'التوصيل واللوجستيك', desc: 'نقل آمن لطلباتكم، في جميع أنحاء المغرب ودوليًا.' },
      ],
    },
    why: {
      eyebrow: 'لماذا تختارنا',
      title: 'خبرة مثبتة',
      subtitle: 'الجودة والدقة توجهان كل إنجازاتنا.',
      items: [
        { title: 'خبرة حرفية', desc: 'أكثر من 20 عامًا من الخبرة في قص وتركيب الحجارة الطبيعية.' },
        { title: 'مواد مختارة بعناية', desc: 'اختيار دقيق من أفضل المحاجر المحلية والدولية.' },
        { title: 'حسب الطلب', desc: 'كل مشروع فريد: نُكيّف القص والتشطيب والتركيب حسب احتياجاتكم.' },
        { title: 'ضمان الجودة', desc: 'مرافقة وضمان على جميع إنجازاتنا.' },
      ],
    },
    gallery: {
      eyebrow: 'أعمالنا',
      title: 'إنجازاتنا',
      subtitle: 'لمحة عن مشاريعنا الأخيرة عبر المغرب.',
      items: [
        { title: 'مطبخ رخام أبيض', place: 'الدار البيضاء، 2024' },
        { title: 'تراس ترافرتين', place: 'طنجة، 2023' },
        { title: 'درج جرانيت', place: 'الرباط، 2024' },
        { title: 'حمام أونيكس', place: 'مراكش، 2023' },
        { title: 'واجهة حجر جيري', place: 'فاس، 2022' },
        { title: 'سقف إردواز', place: 'شفشاون، 2023' },
      ],
    },
    trust: {
      items: ['عرض سعر مجاني خلال 24 ساعة', 'ضمان 10 سنوات', 'التوصيل في جميع أنحاء المغرب', 'صناعة حرفية حسب الطلب'],
    },
    process: {
      eyebrow: 'منهجيتنا',
      title: 'كيف نعمل',
      subtitle: 'مرافقة واضحة، من الزيارة الأولى إلى التركيب النهائي.',
      steps: [
        { title: 'التواصل معنا', desc: 'تتواصلون معنا، ونتناقش حول مشروعكم واحتياجاتكم.' },
        { title: 'عرض سعر مجاني', desc: 'نُعد عرض سعر مفصلاً ومجانياً خلال 24 ساعة، دون التزام.' },
        { title: 'القص والتركيب', desc: 'يقوم حرفيونا بقص وتركيب حجركم بدقة وعناية.' },
        { title: 'التوصيل والمتابعة', desc: 'توصيل آمن ومتابعة بعد البيع لضمان رضاكم التام.' },
      ],
    },
    testimonials: {
      eyebrow: 'شهادات',
      title: 'يثقون بنا',
      items: [
        { quote: 'عمل بدقة استثنائية، مطبخنا الرخامي رائع.', name: 'نادية ب.', role: 'مهندسة معمارية' },
        { quote: 'فريق جاد، احترام للآجال ونتيجة فاقت توقعاتنا.', name: 'كريم ت.', role: 'مطور عقاري' },
        { quote: 'ترميم واجهة منزلنا الحجرية أعاد له الحياة.', name: 'لورا م.', role: 'مالكة منزل' },
      ],
    },
    contact: {
      eyebrow: 'اتصل بنا',
      title: 'لنتحدث عن مشروعكم',
      subtitle: 'يرد عليكم فريقنا خلال 24 ساعة لتقديم عرض سعر مجاني.',
      form_name: 'الاسم الكامل',
      form_email: 'البريد الإلكتروني',
      form_phone: 'الهاتف',
      form_message: 'رسالتكم',
      form_submit: 'إرسال الطلب',
      form_success: 'شكرًا! تم إرسال رسالتكم بنجاح، سنتواصل معكم قريبًا.',
      info_address_label: 'العنوان',
      info_address: 'المنطقة الصناعية، طريق الرباط، طنجة، المغرب',
      info_phone_label: 'الهاتف',
      info_email_label: 'البريد الإلكتروني',
      info_hours_label: 'ساعات العمل',
      info_hours: 'الإثنين – السبت: 8:30 – 18:30',
    },
    footer: { tagline: 'فن الحجر الطبيعي، مصنوع بشغف.', rights: 'جميع الحقوق محفوظة.' },
    theme: { light: 'تفعيل الوضع الفاتح', dark: 'تفعيل الوضع الداكن' },
    lang_label: 'اللغة',
    menu_toggle: 'فتح القائمة',
    whatsapp: { aria: 'الدردشة عبر واتساب', message: 'مرحباً، أرغب في الحصول على مزيد من المعلومات حول حجارتكم وخدماتكم.' },
  },
  es: {
    meta: {
      title: "Pierre d'Ayoub — El arte de la piedra natural",
      description: 'Corte, colocación y suministro de piedras naturales: mármol, granito, travertino, ónix y más.',
    },
    nav: { home: 'Inicio', stones: 'Nuestras piedras', services: 'Servicios', gallery: 'Proyectos', about: 'Nosotros', contact: 'Contacto', cta: 'Solicitar presupuesto' },
    hero: {
      eyebrow: 'Artesanos canteros desde 2003',
      title: 'El arte de la piedra natural',
      subtitle: 'Mármol, granito, travertino y ónix: seleccionamos, cortamos y colocamos piedras excepcionales para sus suelos, fachadas y creaciones a medida.',
      cta_primary: 'Solicitar presupuesto',
      cta_secondary: 'Descubrir nuestras piedras',
    },
    stats: { years: 'años de experiencia', projects: 'proyectos realizados', types: 'variedades de piedra', clients: 'clientes satisfechos' },
    stones: {
      eyebrow: 'Nuestra selección',
      title: 'Nuestras piedras',
      subtitle: 'Cada piedra se elige por su calidad, carácter y procedencia.',
      items: [
        { name: 'Mármol Blanco Carrara', desc: 'Un blanco puro veteado de gris, símbolo de elegancia atemporal para suelos y encimeras.' },
        { name: 'Mármol Negro Marquina', desc: 'Negro profundo surcado de finas vetas blancas, para un toque dramático y refinado.' },
        { name: 'Granito Gris Perla', desc: 'Resistente y moteado, ideal para cocinas y espacios de mucho tránsito.' },
        { name: 'Travertino Beige', desc: 'Textura alveolada y tonos cálidos, perfecto para terrazas y fachadas mediterráneas.' },
        { name: 'Ónix Dorado', desc: 'Translúcido y luminoso, una piedra de excepción para creaciones a medida.' },
        { name: 'Pizarra Antracita', desc: 'Naturalmente antideslizante y robusta, apreciada para tejados y suelos exteriores.' },
        { name: 'Cuarcita Blanca', desc: 'Más dura que el granito, combina la belleza del mármol con una resistencia excepcional.' },
        { name: 'Piedra Caliza', desc: 'Suave y auténtica, aporta calidez y carácter a toda construcción tradicional.' },
      ],
    },
    services: {
      eyebrow: 'Qué hacemos',
      title: 'Nuestros servicios',
      subtitle: 'Desde la cantera hasta la colocación final, dominamos cada etapa.',
      items: [
        { title: 'Corte a medida', desc: 'Corte y modelado preciso según sus planos y dimensiones.' },
        { title: 'Colocación e instalación', desc: 'Un equipo cualificado para una instalación impecable, del suelo a la encimera.' },
        { title: 'Restauración', desc: 'Devuelva la vida a sus piedras antiguas con nuestras técnicas de pulido y reparación.' },
        { title: 'Suministro al por mayor', desc: 'Abastecimiento fiable para arquitectos, artesanos y profesionales de la construcción.' },
        { title: 'Asesoría y diseño', desc: 'Un acompañamiento personalizado para elegir la piedra ideal según su proyecto.' },
        { title: 'Entrega y logística', desc: 'Transporte seguro de sus pedidos, en todo Marruecos y a nivel internacional.' },
      ],
    },
    why: {
      eyebrow: 'Por qué elegirnos',
      title: 'Un saber hacer probado',
      subtitle: 'La calidad y la precisión guían cada una de nuestras realizaciones.',
      items: [
        { title: 'Saber hacer artesanal', desc: 'Más de 20 años de experiencia en el corte y la colocación de piedras naturales.' },
        { title: 'Materiales seleccionados', desc: 'Una selección rigurosa de las mejores canteras locales e internacionales.' },
        { title: 'A medida', desc: 'Cada proyecto es único: adaptamos el corte, el acabado y la colocación a sus necesidades.' },
        { title: 'Garantía de calidad', desc: 'Un acompañamiento y una garantía en todas nuestras realizaciones.' },
      ],
    },
    gallery: {
      eyebrow: 'Portafolio',
      title: 'Nuestros proyectos',
      subtitle: 'Un vistazo a nuestros proyectos recientes en Marruecos.',
      items: [
        { title: 'Cocina de Mármol Blanco', place: 'Casablanca, 2024' },
        { title: 'Terraza de Travertino', place: 'Tánger, 2023' },
        { title: 'Escalera de Granito', place: 'Rabat, 2024' },
        { title: 'Baño de Ónix', place: 'Marrakech, 2023' },
        { title: 'Fachada de Piedra Caliza', place: 'Fez, 2022' },
        { title: 'Tejado de Pizarra', place: 'Chaouen, 2023' },
      ],
    },
    trust: {
      items: ['Presupuesto gratuito en 24h', 'Garantía de 10 años', 'Entrega en todo Marruecos', 'Fabricación artesanal a medida'],
    },
    process: {
      eyebrow: 'Nuestro método',
      title: 'Cómo funciona',
      subtitle: 'Un acompañamiento claro, desde la primera visita hasta la instalación final.',
      steps: [
        { title: 'Contacto', desc: 'Nos contacta y conversamos sobre su proyecto y sus necesidades.' },
        { title: 'Presupuesto gratuito', desc: 'Preparamos un presupuesto detallado y gratuito en 24h, sin compromiso.' },
        { title: 'Corte e instalación', desc: 'Nuestros artesanos cortan e instalan su piedra con precisión y cuidado.' },
        { title: 'Entrega y seguimiento', desc: 'Entrega segura y seguimiento posventa para su completa satisfacción.' },
      ],
    },
    testimonials: {
      eyebrow: 'Testimonios',
      title: 'Confían en nosotros',
      items: [
        { quote: 'Un trabajo de una precisión extraordinaria, nuestra cocina de mármol es sublime.', name: 'Nadia B.', role: 'Arquitecta' },
        { quote: 'Equipo serio, plazos respetados y un resultado que supera nuestras expectativas.', name: 'Karim T.', role: 'Promotor' },
        { quote: 'La restauración de la fachada de piedra caliza de nuestra casa le devolvió la vida.', name: 'Laura M.', role: 'Propietaria' },
      ],
    },
    contact: {
      eyebrow: 'Contáctenos',
      title: 'Hablemos de su proyecto',
      subtitle: 'Nuestro equipo le responde en 24h para elaborar un presupuesto gratuito.',
      form_name: 'Nombre completo',
      form_email: 'Correo electrónico',
      form_phone: 'Teléfono',
      form_message: 'Su mensaje',
      form_submit: 'Enviar solicitud',
      form_success: '¡Gracias! Su mensaje ha sido enviado, le contactaremos pronto.',
      info_address_label: 'Dirección',
      info_address: 'Zona Industrial, Carretera de Rabat, Tánger, Marruecos',
      info_phone_label: 'Teléfono',
      info_email_label: 'Correo electrónico',
      info_hours_label: 'Horario',
      info_hours: 'Lun – Sáb: 8:30 – 18:30',
    },
    footer: { tagline: 'El arte de la piedra natural, forjado con pasión.', rights: 'Todos los derechos reservados.' },
    theme: { light: 'Activar modo claro', dark: 'Activar modo oscuro' },
    lang_label: 'Idioma',
    menu_toggle: 'Abrir menú',
    whatsapp: { aria: 'Chatear por WhatsApp', message: 'Hola, me gustaría obtener más información sobre sus piedras y servicios.' },
  },
}

const STORAGE_KEY = 'ayoub-pierres-lang'

export function getInitialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'fr' || stored === 'en' || stored === 'ar' || stored === 'es') return stored
  const nav = navigator.language.slice(0, 2)
  if (nav === 'ar') return 'ar'
  if (nav === 'es') return 'es'
  if (nav === 'en') return 'en'
  return 'fr'
}

export function setStoredLang(lang: Lang) {
  localStorage.setItem(STORAGE_KEY, lang)
}
