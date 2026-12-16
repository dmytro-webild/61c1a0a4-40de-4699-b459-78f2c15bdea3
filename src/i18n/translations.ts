export type Language = 'en' | 'fr' | 'es' | 'de' | 'it';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
];

export const translations = {
  en: {
    nav: {
      home: "Home",
      products: "Products",
      sound: "Sound",
      engineering: "Engineering",
      faq: "FAQ",
      contact: "Contact",
      getQuote: "Get Quote",
    },
    hero: {
      tag: "Acoustic Panels",
      titleLine1: "Precision Acoustique",
      titleLine2: "pour des Espaces modernes",
      primaryButton: "Explore Products",
      statement: "Engineered for pure acoustic clarity.",
      label: "Acoustic Solutions",
      description: "Transform your space with precision-engineered panels designed for ultimate sound control.",
    },
    shop: {
      tag: "Acoustic Range",
      title: "Premium Acoustic Solutions",
      description: "High-performance sound absorption panels combining studio-grade acoustic control with elegant architectural finishes.",
      items: [
        {
          title: "Classic Slat Panel",
          meta: "Wood Slat",
          imageAlt: "Photo of metal texture pattern",
        },
        {
          title: "Textile Acoustic Tile",
          meta: "Soft Fabric",
          imageAlt: "Black background with rope",
        },
        {
          title: "Hexagon Studio Grid",
          meta: "Foam Grid",
          imageAlt: "Metallic grid texture",
        },
        {
          title: "Geometric Edge Panel",
          meta: "Modular Tile",
          imageAlt: "3D geometric abstract hexagonal wallpaper background",
        },
        {
          title: "Studio Pro Absorber",
          meta: "High Density",
          imageAlt: "Yellow elements on black background",
        },
        {
          title: "Architectural Surface",
          meta: "Textured Finish",
          imageAlt: "Black wall paint textured background",
        },
      ],
    },
    sound: {
      lines: ["PURE SOUND", "ZERO ECHO"],
    },
    metrics: {
      tag: "Proven Results",
      title: "Why Choose AcousticWave",
      items: [
        { value: "95%", label: "Maximum sound absorption" },
        { value: "500+", label: "Completed projects" },
        { value: "20+", label: "Years of experience" },
        { value: "100%", label: "Custom precision" },
      ],
    },
    services: {
      tag: "Our Expertise",
      title: "Advanced Acoustic Engineering",
      description: "Custom soundproofing solutions and tailored acoustic panels for home studios, open offices, and commercial spaces.",
      items: [
        {
          title: "Wall Panels",
          description: "Acoustic absorption panels designed to eliminate unwanted flutter echoes and reflections.",
          imageAlt: "Ceramic piece on a counter",
        },
        {
          title: "Ceiling Treatments",
          description: "Suspended baffles and acoustic islands bringing clarity and acoustic comfort.",
          imageAlt: "Minimalist desk near large window",
        },
        {
          title: "Custom Projects",
          description: "Acoustic surveys and bespoke fabrications built for your unique room geometry.",
          imageAlt: "Color swatches on marble",
        },
      ],
    },
    testimonial: {
      tag: "Testimonials",
      title: "Trusted by Professionals",
      items: [
        {
          quote: "The soundproofing panels reduced flutter echo in our main recording room instantly. Sound clarity for mixing is incredible.",
          name: "Chloe Okafor",
          role: "Studio Owner",
          imageAlt: "Hispanic business professional",
        },
        {
          quote: "AcousticWave panels delivered precise acoustic absorption and sleek design aesthetics for our commercial office project.",
          name: "Callum Patel",
          role: "Commercial Architect",
          imageAlt: "Businessman working in office",
        },
        {
          quote: "Our control room listening accuracy improved dramatically after installing these acoustic panels. Truly top-tier quality.",
          name: "Jessica Walsh",
          role: "Music Producer",
          imageAlt: "Businesswoman standing with crossed arms",
        },
        {
          quote: "Custom finishes matched our interior design vision perfectly while eliminating all flutter echo in the hall.",
          name: "Liam Foster",
          role: "Interior Designer",
          imageAlt: "Businessman working in his office",
        },
      ],
    },
    faq: {
      tag: "Support",
      title: "Frequently Asked Questions",
      description: "Find quick answers to common questions about panel installation, materials, and acoustic performance.",
      items: [
        {
          title: "Do acoustic panels actually help with soundproofing?",
          description: "Our panels absorb sound reflections, dramatically reducing echo, reverberation, and ambient noise in rooms, studios, and commercial spaces.",
        },
        {
          title: "How do I install AcousticWave panels on my wall?",
          description: "Most panels come with mounting hardware or high-tack adhesive strips for straightforward installation on walls and ceilings.",
        },
        {
          title: "Are your acoustic materials fire-rated for commercial spaces?",
          description: "Yes, all our acoustic core materials comply with commercial fire safety standards, making them safe for public and residential buildings.",
        },
        {
          title: "Can I order custom sizes and fabric finishes?",
          description: "Absolutely. We fabricate bespoke acoustic solutions matched to your exact room dimensions, shape preferences, and fabric colors.",
        },
        {
          title: "What sound absorption rating do your panels achieve?",
          description: "Engineered with a dense absorber core, our panels achieve up to 95% noise reduction coefficient for maximum acoustic control.",
        },
      ],
    },
    contact: {
      title: "Request a Custom Acoustic Solution",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "",
      messageLabel: "Space Details",
      messagePlaceholder: "Describe your room layout and acoustic control needs",
      buttonText: "Send Request",
      sendingText: "Sending request...",
      successText: "Thank you. Our acoustics team will respond within one business day.",
      errorText: "Failed to send. Please try again.",
      imageAlt: "Photo of metal texture pattern",
    },
    footer: {
      note: "Professional acoustic panels and soundproofing engineered for home studios, open offices, and commercial spaces.",
      productsTitle: "Products",
      panels: "Acoustic Panels",
      servicesLink: "Engineering Services",
      metricsLink: "Performance & Metrics",
      companyTitle: "Company",
      featuredSolutions: "Featured Solutions",
      testimonialsLink: "Client Testimonials",
      quoteLink: "Request a Quote",
      supportTitle: "Support",
      faqLink: "Frequently Asked Questions",
      contactLink: "Contact Us",
      copyright: "© 2026 AcousticWave Solutions. All rights reserved.",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      products: "Produits",
      sound: "Son",
      engineering: "Ingénierie",
      faq: "FAQ",
      contact: "Contact",
      getQuote: "Demande de devis",
    },
    hero: {
      tag: "Panneaux acoustiques",
      titleLine1: "Acoustique de précision",
      titleLine2: "pour espaces modernes",
      primaryButton: "Explorer les produits",
      statement: "Conçus pour une clarté acoustique pure.",
      label: "Solutions Acoustiques",
      description: "Transformez votre espace avec des panneaux de précision conçus pour le contrôle du son.",
    },
    shop: {
      tag: "Gamme Acoustique",
      title: "Solutions acoustiques haut de gamme",
      description: "Panneaux d'absorption acoustique haute performance alliant insonorisation de qualité studio et finitions architecturales élégantes.",
      items: [
        {
          title: "Panneau à tasseaux classique",
          meta: "Tasseaux bois",
          imageAlt: "Photo de motif de texture métallique",
        },
        {
          title: "Dalle acoustique textile",
          meta: "Tissu doux",
          imageAlt: "Fond noir avec corde",
        },
        {
          title: "Grille studio hexagonale",
          meta: "Grille mousse",
          imageAlt: "Texture de grille métallique",
        },
        {
          title: "Panneau à bords géométriques",
          meta: "Dalle modulaire",
          imageAlt: "Fond abstrait géométrique hexagonal 3D",
        },
        {
          title: "Absorbeur Studio Pro",
          meta: "Haute densité",
          imageAlt: "Éléments jaunes sur fond noir",
        },
        {
          title: "Surface architecturale",
          meta: "Finition texturée",
          imageAlt: "Fond texturé de peinture murale noire",
        },
      ],
    },
    sound: {
      lines: ["SON PUR", "ZÉRO ÉCHO"],
    },
    metrics: {
      tag: "Résultats prouvés",
      title: "Pourquoi choisir AcousticWave",
      items: [
        { value: "95%", label: "Absorption acoustique maximale" },
        { value: "500+", label: "Projets réalisés" },
        { value: "20+", label: "Années d'expérience" },
        { value: "100%", label: "Précision sur mesure" },
      ],
    },
    services: {
      tag: "Notre expertise",
      title: "Ingénierie acoustique de pointe",
      description: "Solutions d'insonorisation sur mesure et panneaux acoustiques personnalisés pour studios résidentiels, bureaux et espaces commerciaux.",
      items: [
        {
          title: "Panneaux muraux",
          description: "Panneaux d'absorption acoustique conçus pour éliminer les réverbérations et échos nuisibles.",
          imageAlt: "Pièce céramique sur un comptoir",
        },
        {
          title: "Traitement de plafond",
          description: "Solutions d'isolation suspendues et îlots acoustiques apportant clarté et confort sonore.",
          imageAlt: "Bureau minimaliste près d'une grande fenêtre",
        },
        {
          title: "Projets sur mesure",
          description: "Études acoustiques et créations personnalisées adaptées à l'architecture unique de votre espace.",
          imageAlt: "Échantillons de couleurs sur marbre",
        },
      ],
    },
    testimonial: {
      tag: "Témoignages",
      title: "La confiance des professionnels",
      items: [
        {
          quote: "Les panneaux d'insonorisation ont réduit la réverbération dans notre studio d'enregistrement principal instantanément. La clarté sonore pour le mixage est incroyable.",
          name: "Chloe Okafor",
          role: "Propriétaire de studio",
          imageAlt: "Professionnel d'origine hispanique",
        },
        {
          quote: "Les panneaux AcousticWave ont apporté une absorption acoustique précise et une esthétique élégante à notre projet de bureaux commerciaux.",
          name: "Callum Patel",
          role: "Architecte commercial",
          imageAlt: "Homme d'affaires travaillant dans un bureau",
        },
        {
          quote: "La précision d'écoute de notre studio s'est considérablement améliorée après l'installation de ces panneaux acoustiques. Une qualité vraiment exceptionnelle.",
          name: "Jessica Walsh",
          role: "Productrice de musique",
          imageAlt: "Femme d'affaires debout les bras croisés",
        },
        {
          quote: "Les finitions sur mesure s'intègrent parfaitement à notre concept de design tout en éliminant tous les échos flottants dans la salle.",
          name: "Liam Foster",
          role: "Designer d'intérieur",
          imageAlt: "Homme d'affaires travaillant dans son bureau",
        },
      ],
    },
    faq: {
      tag: "Assistance",
      title: "Foire aux questions",
      description: "Trouvez des réponses rapides aux questions fréquentes sur l'installation, les matériaux et l'efficacité des panneaux.",
      items: [
        {
          title: "Les panneaux acoustiques aident-ils réellement à l'insonorisation ?",
          description: "Nos panneaux absorbent les réflexions sonores, réduisant considérablement l'écho, la réverbération et le bruit ambiant dans les logements, studios et locaux commerciaux.",
        },
        {
          title: "Comment installer les panneaux AcousticWave sur mon mur ?",
          description: "La plupart des panneaux sont livrés avec les fixations nécessaires ou un adhésif haute résistance pour une installation simple aux murs et plafonds.",
        },
        {
          title: "Vos matériaux acoustiques sont-ils certifiés anti-feu pour les espaces commerciaux ?",
          description: "Tous nos panneaux acoustiques répondent aux normes de sécurité incendie en vigueur, ce qui les rend parfaitement sûrs pour les établissements publics et résidentiels.",
        },
        {
          title: "Puis-je commander des dimensions et des finitions en tissu sur mesure ?",
          description: "Oui, nous concevons des solutions acoustiques personnalisées selon les dimensions exactes de votre pièce, vos préférences de formes et vos choix de couleurs de tissus.",
        },
        {
          title: "Quel indice d'absorption acoustique vos panneaux atteignent-ils ?",
          description: "Conçus avec un cœur à haute densité, nos panneaux acoustiques absorbent jusqu'à 95 % des réflexions pour offrir une clarté sonore optimale dans tout espace.",
        },
      ],
    },
    contact: {
      title: "Demander une solution acoustique sur mesure",
      nameLabel: "Nom complet",
      namePlaceholder: "Entrez votre nom complet",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "",
      messageLabel: "Détails de votre espace",
      messagePlaceholder: "Décrivez votre pièce et vos besoins en contrôle acoustique",
      buttonText: "Envoyer la demande",
      sendingText: "Envoi de la demande en cours...",
      successText: "Merci. Notre équipe acoustique vous répondra sous un jour ouvrable.",
      errorText: "Échec de l'envoi. Veuillez réessayer.",
      imageAlt: "Photo de motif de texture métallique",
    },
    footer: {
      note: "Panneaux acoustiques professionnels et insonorisation conçus pour les studios à domicile, les bureaux ouverts et les espaces commerciaux.",
      productsTitle: "Produits",
      panels: "Panneaux acoustiques",
      servicesLink: "Services d'ingénierie",
      metricsLink: "Performances & métriques",
      companyTitle: "Entreprise",
      featuredSolutions: "Solutions vedettes",
      testimonialsLink: "Témoignages clients",
      quoteLink: "Demande de devis",
      supportTitle: "Assistance",
      faqLink: "Foire aux questions",
      contactLink: "Nous contacter",
      copyright: "© 2026 AcousticWave Solutions. Tous droits réservés.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      products: "Productos",
      sound: "Sonido",
      engineering: "Ingeniería",
      faq: "Preguntas",
      contact: "Contacto",
      getQuote: "Presupuesto",
    },
    hero: {
      tag: "Paneles Acústicos",
      titleLine1: "Acústica de Precisión",
      titleLine2: "para Espacios Modernos",
      primaryButton: "Explorar Productos",
      statement: "Diseñado para una claridad acústica pura.",
      label: "Soluciones Acústicas",
      description: "Transforme su espacio con paneles de alta precisión diseñados para un control de sonido supremo.",
    },
    shop: {
      tag: "Gama Acústica",
      title: "Soluciones Acústicas Premium",
      description: "Paneles de absorción acústica de alto rendimiento que combinan control de sonido de estudio con acabados arquitectónicos elegantes.",
      items: [
        {
          title: "Panel Clásico de Listones",
          meta: "Listones de Madera",
          imageAlt: "Textura metálica de alta calidad",
        },
        {
          title: "Panel Textil Acústico",
          meta: "Tejido Suave",
          imageAlt: "Fondo negro con cuerda",
        },
        {
          title: "Rejilla Hexagonal Studio",
          meta: "Espuma Acústica",
          imageAlt: "Textura de rejilla metálica",
        },
        {
          title: "Panel Modular Geométrico",
          meta: "Módulo 3D",
          imageAlt: "Fondo abstracto hexagonal 3D",
        },
        {
          title: "Absorbente Studio Pro",
          meta: "Alta Densidad",
          imageAlt: "Elementos amarillos sobre fondo negro",
        },
        {
          title: "Superficie Arquitectónica",
          meta: "Acabado Texturizado",
          imageAlt: "Fondo de textura de pared negra",
        },
      ],
    },
    sound: {
      lines: ["SONIDO PURO", "CERO ECO"],
    },
    metrics: {
      tag: "Resultados Probados",
      title: "Por qué elegir AcousticWave",
      items: [
        { value: "95%", label: "Absorción acústica máxima" },
        { value: "500+", label: "Proyectos completados" },
        { value: "20+", label: "Años de experiencia" },
        { value: "100%", label: "Precisión a medida" },
      ],
    },
    services: {
      tag: "Nuestra Experiencia",
      title: "Ingeniería Acústica Avanzada",
      description: "Soluciones de insonorización a medida y paneles personalizados para estudios, oficinas y espacios comerciales.",
      items: [
        {
          title: "Paneles de Pared",
          description: "Paneles absorbentes diseñados para eliminar la reverberación y los ecos molestos.",
          imageAlt: "Pieza de cerámica en mostrador",
        },
        {
          title: "Tratamiento de Techo",
          description: "Nubes y deflectores acústicos suspendidos que aportan claridad y confort sonoro.",
          imageAlt: "Escritorio minimalista junto a gran ventana",
        },
        {
          title: "Proyectos Personalizados",
          description: "Estudios acústicos y diseños a medida adaptados a la arquitectura de su espacio.",
          imageAlt: "Muestras de color sobre mármol",
        },
      ],
    },
    testimonial: {
      tag: "Testimonios",
      title: "Confianza Profesional",
      items: [
        {
          quote: "Los paneles absorbieron el eco en nuestra sala principal de grabación de inmediato. La claridad de mezcla es increíble.",
          name: "Chloe Okafor",
          role: "Propietaria de Estudio",
          imageAlt: "Profesional de negocios",
        },
        {
          quote: "AcousticWave aportó una absorción precisa y un diseño sofisticado a nuestro proyecto de oficinas comerciales.",
          name: "Callum Patel",
          role: "Arquitecto Comercial",
          imageAlt: "Empresario en la oficina",
        },
        {
          quote: "La precisión auditiva de nuestra sala de control mejoró enormemente tras instalar estos paneles. Calidad excepcional.",
          name: "Jessica Walsh",
          role: "Productora Musical",
          imageAlt: "Empresaria con brazos cruzados",
        },
        {
          quote: "Los acabados a medida se integran a la perfección con nuestro diseño de interiores reduciendo todo el eco flotante.",
          name: "Liam Foster",
          role: "Diseñador de Interiores",
          imageAlt: "Diseñador trabajando en su oficina",
        },
      ],
    },
    faq: {
      tag: "Soporte",
      title: "Preguntas Frecuentes",
      description: "Encuentre respuestas rápidas a dudas sobre instalación, materiales y rendimiento acústico.",
      items: [
        {
          title: "¿Los paneles acústicos realmente ayudan a insonorizar?",
          description: "Nuestros paneles absorben las reflexiones sonoras, reduciendo sensiblemente el eco, la reverberación y el ruido ambiental.",
        },
        {
          title: "¿Cómo instalo los paneles AcousticWave en la pared?",
          description: "La mayoría incluye herrajes o adhesivos de alto agarre para una instalación sencilla en paredes y techos.",
        },
        {
          title: "¿Sus materiales cuentan con certificación ignífuga?",
          description: "Sí, todos los núcleos acústicos cumplen con las normativas internacionales de seguridad contra incendios.",
        },
        {
          title: "¿Puedo solicitar dimensiones y acabados de tela personalizados?",
          description: "Por supuesto. Diseñamos y fabricamos soluciones a medida según sus medidas, formas y telas elegidas.",
        },
        {
          title: "¿Qué nivel de absorción acústica alcanzan los paneles?",
          description: "Gracias a su núcleo denso, logran absorber hasta el 95% de las reflexiones para un control acústico óptimo.",
        },
      ],
    },
    contact: {
      title: "Solicitar una Solución Acústica a Medida",
      nameLabel: "Nombre completo",
      namePlaceholder: "Ingrese su nombre",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "",
      messageLabel: "Detalles del espacio",
      messagePlaceholder: "Describa su habitación y necesidades de acondicionamiento acústico",
      buttonText: "Enviar Solicitud",
      sendingText: "Enviando solicitud...",
      successText: "Gracias. Nuestro equipo acústico le responderá en un plazo de un día hábil.",
      errorText: "Error al enviar. Por favor intente nuevamente.",
      imageAlt: "Textura metálica",
    },
    footer: {
      note: "Paneles acústicos profesionales e insonorización diseñados para estudios, oficinas abiertas y espacios comerciales.",
      productsTitle: "Productos",
      panels: "Paneles Acústicos",
      servicesLink: "Servicios de Ingeniería",
      metricsLink: "Rendimiento y Métricas",
      companyTitle: "Empresa",
      featuredSolutions: "Soluciones Destacadas",
      testimonialsLink: "Testimonios de Clientes",
      quoteLink: "Solicitar Presupuesto",
      supportTitle: "Soporte",
      faqLink: "Preguntas Frecuentes",
      contactLink: "Contáctenos",
      copyright: "© 2026 AcousticWave Solutions. Todos los derechos reservados.",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      products: "Produkte",
      sound: "Klang",
      engineering: "Engineering",
      faq: "FAQ",
      contact: "Kontakt",
      getQuote: "Angebot",
    },
    hero: {
      tag: "Akustikplatten",
      titleLine1: "Präzisions-Akustik",
      titleLine2: "für moderne Räume",
      primaryButton: "Kollektion entdecken",
      statement: "Entwickelt für reine akustische Klarheit.",
      label: "Akustik-Lösungen",
      description: "Verwandeln Sie Ihren Raum mit präzisionsgefertigten Paneelen für optimale Klangkontrolle.",
    },
    shop: {
      tag: "Akustik-Sortiment",
      title: "Premium Akustiklösungen",
      description: "Hochleistungs-Schallabsorber verbinden professionelle Raumakustik mit eleganten architektonischen Oberflächen.",
      items: [
        {
          title: "Klassisches Lamellenpaneel",
          meta: "Holzlamelle",
          imageAlt: "Metallstrukturmuster",
        },
        {
          title: "Textil-Akustikfliese",
          meta: "Weicher Stoff",
          imageAlt: "Schwarzer Hintergrund mit Seil",
        },
        {
          title: "Hexagon Studio-Raster",
          meta: "Schaumstoff-Raster",
          imageAlt: "Metallgitter-Textur",
        },
        {
          title: "Geometrisches Modulpaneel",
          meta: "Modul-Fliese",
          imageAlt: "3D geometrischer sechseckiger Hintergrund",
        },
        {
          title: "Studio Pro Absorber",
          meta: "Hohe Dichte",
          imageAlt: "Gelbe Elemente auf schwarzem Hintergrund",
        },
        {
          title: "Architektonische Oberfläche",
          meta: "Strukturierte Oberfläche",
          imageAlt: "Schwarze Wandfarbe Textur",
        },
      ],
    },
    sound: {
      lines: ["REINER KLANG", "NULL ECHO"],
    },
    metrics: {
      tag: "Bewährte Ergebnisse",
      title: "Warum AcousticWave wählen",
      items: [
        { value: "95%", label: "Maximale Schallabsorption" },
        { value: "500+", label: "Abgeschlossene Projekte" },
        { value: "20+", label: "Jahre Erfahrung" },
        { value: "100%", label: "Maßgeschneiderte Präzision" },
      ],
    },
    services: {
      tag: "Unsere Expertise",
      title: "Moderne Akustiktechnik",
      description: "Maßgeschneiderte Schallschutzlösungen und individuelle Akustikpaneele für Heimstudios, Großraumbüros und Gewerberäume.",
      items: [
        {
          title: "Wandpaneele",
          description: "Schallabsorbierende Paneele zur Eliminierung störender Flatterechos und Reflexionen.",
          imageAlt: "Keramikstück auf der Theke",
        },
        {
          title: "Deckenbehandlung",
          description: "Freihängende Baffeln und Akustik-Inseln für hervorragende Sprachverständlichkeit.",
          imageAlt: "Minimalistischer Schreibtisch am Fenster",
        },
        {
          title: "Sonderanfertigungen",
          description: "Akustische Messungen und individueller Nachbau abgestimmt auf Ihre Raumgeometrie.",
          imageAlt: "Farb-Muster auf Marmor",
        },
      ],
    },
    testimonial: {
      tag: "Kundenstimmen",
      title: "Vertraut von Profis",
      items: [
        {
          quote: "Die Akustikpaneele haben das Flatterecho in unserem Regieraum sofort eliminiert. Die Klarheit beim Mischen ist fantastisch.",
          name: "Chloe Okafor",
          role: "Studio-Inhaberin",
          imageAlt: "Geschäftsperson im Büro",
        },
        {
          quote: "AcousticWave Paneele boten punktgenaue Schallabsorption und edle Optik für unser Großraumbüro-Projekt.",
          name: "Callum Patel",
          role: "Gewerbearchitekt",
          imageAlt: "Geschäftsmann bei der Arbeit",
        },
        {
          quote: "Die Abhörgenauigkeit im Regieraum hat sich nach der Installation drastisch verbessert. Höchste Qualität.",
          name: "Jessica Walsh",
          role: "Musikproduzentin",
          imageAlt: "Geschäftsfrau mit verschränkten Armen",
        },
        {
          quote: "Die maßgeschneiderten Stoffbezüge fügen sich nahtlos in unser Innenarchitekturkonzept ein.",
          name: "Liam Foster",
          role: "Innenarchitekt",
          imageAlt: "Designer im Büro",
        },
      ],
    },
    faq: {
      tag: "Support",
      title: "Häufig gestellte Fragen",
      description: "Schnelle Antworten auf Fragen zu Montage, Materialien und Akustikleistung.",
      items: [
        {
          title: "Helfen Akustikpaneele wirklich gegen Lärm?",
          description: "Unsere Paneele absorbieren Schallreflexionen und reduzieren Nachhall, Echo und Hintergrundgeräusche spürbar.",
        },
        {
          title: "Wie werden AcousticWave Paneele an der Wand montiert?",
          description: "Die meisten Paneele werden mit praktischen Montageschienen oder Spezialkleber für einfache Montage geliefert.",
        },
        {
          title: "Sind die Akustikstoffe für öffentliche Gebäude brandgeschützt?",
          description: "Ja, alle Absorberkerne erfüllen geltende Brandschutzanforderungen für Gewerbe- und Wohnbereiche.",
        },
        {
          title: "Kann ich Sondermaße und individuelle Stofffarben bestellen?",
          description: "Selbstverständlich. Wir fertigen maßgeschneiderte Paneele exakt nach Ihren Raummaßen und Farbwünschen.",
        },
        {
          title: "Welchen Absorptionsgrad erreichen die Paneele?",
          description: "Dank unseres hochdichten Absorberkerns erreichen die Paneele bis zu 95% Schallabsorption.",
        },
      ],
    },
    contact: {
      title: "Individuelle Akustiklösung anfordern",
      nameLabel: "Vollständiger Name",
      namePlaceholder: "Geben Sie Ihren Namen ein",
      emailLabel: "E-Mail-Adresse",
      emailPlaceholder: "",
      messageLabel: "Raumdetails & Wünsche",
      messagePlaceholder: "Beschreiben Sie Ihren Raum und Ihre akustischen Anforderungen",
      buttonText: "Anfrage Absenden",
      sendingText: "Wird gesendet...",
      successText: "Vielen Dank. Unser Akustik-Team meldet sich innerhalb eines Werktages.",
      errorText: "Fehler beim Senden. Bitte erneut versuchen.",
      imageAlt: "Metallstruktur Muster",
    },
    footer: {
      note: "Professionelle Akustikpaneele und Schallschutzlösungen für Heimstudios, Großraumbüros und Gewerberäume.",
      productsTitle: "Produkte",
      panels: "Akustikpaneele",
      servicesLink: "Engineering-Services",
      metricsLink: "Leistung & Kennzahlen",
      companyTitle: "Unternehmen",
      featuredSolutions: "Highlight-Lösungen",
      testimonialsLink: "Kundenstimmen",
      quoteLink: "Angebot Anfordern",
      supportTitle: "Support",
      faqLink: "Häufige Fragen",
      contactLink: "Kontaktieren Sie uns",
      copyright: "© 2026 AcousticWave Solutions. Alle Rechte vorbehalten.",
    },
  },
  it: {
    nav: {
      home: "Home",
      products: "Prodotti",
      sound: "Suono",
      engineering: "Ingegneria",
      faq: "FAQ",
      contact: "Contatto",
      getQuote: "Preventivo",
    },
    hero: {
      tag: "Pannelli Acustici",
      titleLine1: "Acustica di Precisione",
      titleLine2: "per Spazi Moderni",
      primaryButton: "Esplora Prodotti",
      statement: "Progettato per una pura chiarezza acustica.",
      label: "Soluzioni Acustiche",
      description: "Trasforma il tuo spazio con pannelli ad alta precisione progettati per il massimo controllo del suono.",
    },
    shop: {
      tag: "Gamma Acustica",
      title: "Soluzioni Acustiche di Qualità",
      description: "Pannelli per l'assorbimento acustico ad alte prestazioni che combinano il controllo del suono da studio con eleganti finiture architettoniche.",
      items: [
        {
          title: "Pannello Classico a Doghe",
          meta: "Doghe in Legno",
          imageAlt: "Foto di trama metallica",
        },
        {
          title: "Pannello Acustico Tessile",
          meta: "Tessuto Morbido",
          imageAlt: "Sfondo nero con corda",
        },
        {
          title: "Griglia Studio Esagonale",
          meta: "Griglia in Schiuma",
          imageAlt: "Trama di griglia metallica",
        },
        {
          title: "Pannello Geometrico Modulare",
          meta: "Modulo 3D",
          imageAlt: "Sfondo astratto esagonale 3D",
        },
        {
          title: "Assorbitore Studio Pro",
          meta: "Alta Densità",
          imageAlt: "Elementi gialli su sfondo nero",
        },
        {
          title: "Superficie Architettonica",
          meta: "Finitura Strutturata",
          imageAlt: "Sfondo di pittura murale nera",
        },
      ],
    },
    sound: {
      lines: ["SUONO PURO", "ZERO ECO"],
    },
    metrics: {
      tag: "Risultati Comprovati",
      title: "Perché Scegliere AcousticWave",
      items: [
        { value: "95%", label: "Massimo assorbimento acustico" },
        { value: "500+", label: "Progetti completati" },
        { value: "20+", label: "Anni di esperienza" },
        { value: "100%", label: "Precisione su misura" },
      ],
    },
    services: {
      tag: "La Nostra Esperienza",
      title: "Ingegneria Acustica Avanzata",
      description: "Soluzioni di insonorizzazione su misura e pannelli acustici personalizzati per home studio, uffici open space e spazi commerciali.",
      items: [
        {
          title: "Pannelli a Parete",
          description: "Pannelli ad assorbimento acustico progettati per eliminare eco e riflessioni indesiderate.",
          imageAlt: "Pezzo in ceramica su un bancone",
        },
        {
          title: "Trattamenti a Soffitto",
          description: "Elementi sospesi e isole acustiche che donano chiarezza e comfort acustico.",
          imageAlt: "Scrivania minimalista vicino a una grande finestra",
        },
        {
          title: "Progetti Personalizzati",
          description: "Analisi acustiche e realizzazioni su misura adatte all'architettura unica del tuo ambiente.",
          imageAlt: "Campioni di colore su marmo",
        },
      ],
    },
    testimonial: {
      tag: "Testimonianze",
      title: "Scelto dai Professionisti",
      items: [
        {
          quote: "I pannelli di insonorizzazione hanno ridotto l'eco nella nostra sala di registrazione principale all'istante. La chiarezza del suono per il mixaggio è incredibile.",
          name: "Chloe Okafor",
          role: "Proprietaria di Studio",
          imageAlt: "Professionista d'affari",
        },
        {
          quote: "I pannelli AcousticWave hanno garantito un assorbimento acustico preciso e un design elegante per il nostro progetto di uffici commerciali.",
          name: "Callum Patel",
          role: "Architetto Commerciale",
          imageAlt: "Uomo d'affari al lavoro in ufficio",
        },
        {
          quote: "La precisione di ascolto della nostra regia è migliorata notevolmente dopo l'installazione di questi pannelli. Qualità davvero al top.",
          name: "Jessica Walsh",
          role: "Produttrice Musicale",
          imageAlt: "Donna d'affari a braccia conserte",
        },
        {
          quote: "Le finiture personalizzate si integrano perfettamente con il nostro interior design eliminando tutti gli echi fluttuanti.",
          name: "Liam Foster",
          role: "Interior Designer",
          imageAlt: "Uomo d'affari al lavoro nel suo ufficio",
        },
      ],
    },
    faq: {
      tag: "Supporto",
      title: "Domande Frequenti",
      description: "Trova risposte rapide alle domande comuni su installazione, materiali e prestazioni acustiche.",
      items: [
        {
          title: "I pannelli acustici aiutano davvero con l'insonorizzazione?",
          description: "I nostri pannelli assorbono le riflessioni sonore, riducendo drasticamente eco, riverbero e rumore ambientale in stanze, studio e spazi commerciali.",
        },
        {
          title: "Come posso installare i pannelli AcousticWave sulla parete?",
          description: "La maggior parte dei pannelli viene fornita con kit di montaggio o strisce adesive ad alta tenuta per un'installazione semplice su pareti e soffitti.",
        },
        {
          title: "I vostri materiali acustici sono certificati antincendio per ambienti commerciali?",
          description: "Sì, tutti i nostri materiali interni soddisfano gli standard di sicurezza antincendio per edifici pubblici e residenziali.",
        },
        {
          title: "Posso ordinare dimensioni e finiture in tessuto personalizzate?",
          description: "Assolutamente. Realizziamo soluzioni acustiche su misura in base alle dimensioni esatte della stanza, alle forme e ai colori dei tessuti preferiti.",
        },
        {
          title: "Quale grado di assorbimento acustico raggiungono i vostri pannelli?",
          description: "Progettati con un'anima ad alta densità, i nostri pannelli raggiungono fino al 95% di coefficiente di riduzione del rumore per il massimo controllo acustico.",
        },
      ],
    },
    contact: {
      title: "Richiedi una Soluzione Acustica Personalizzata",
      nameLabel: "Nome e Cognome",
      namePlaceholder: "Inserisci il tuo nome completo",
      emailLabel: "Indirizzo Email",
      emailPlaceholder: "",
      messageLabel: "Dettagli dello Spazio",
      messagePlaceholder: "Descrivi la disposizione della stanza e le esigenze di controllo acustico",
      buttonText: "Invia Richiesta",
      sendingText: "Invio richiesta in corso...",
      successText: "Grazie. Il nostro team acustico risponderà entro un giorno lavorativo.",
      errorText: "Invio non riuscito. Per favore riprova.",
      imageAlt: "Foto di trama metallica",
    },
    footer: {
      note: "Pannelli acustici professionali e insonorizzazione progettati per home studio, uffici open space e spazi commerciali.",
      productsTitle: "Prodotti",
      panels: "Pannelli Acustici",
      servicesLink: "Servizi di Ingegneria",
      metricsLink: "Prestazioni e Metriche",
      companyTitle: "Azienda",
      featuredSolutions: "Soluzioni In Evidenza",
      testimonialsLink: "Testimonianze Clienti",
      quoteLink: "Richiedi un Preventivo",
      supportTitle: "Supporto",
      faqLink: "Domande Frequenti",
      contactLink: "Contattaci",
      copyright: "© 2026 AcousticWave Solutions. Tutti i diritti riservati.",
    },
  },
};
