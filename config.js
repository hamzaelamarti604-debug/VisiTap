/* =====================================================================
   VisiTap — config.js
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour ajouter ou mettre à jour
   un professionnel. Aucune modification de index.html n'est nécessaire.

   Ajouter un profil :
     1. Copiez le modèle ci-dessous dans la liste PROFILES
        (entre les crochets [ ... ], séparé des autres par une virgule).
     2. Donnez-lui un "slug" unique : minuscules, chiffres, tirets.
     3. Remplissez les champs utiles ; laissez "" pour les autres.
     4. Le profil est accessible sur : https://votre-domaine/<slug>

   Règles :
     - Un objet = un professionnel. Un slug = une URL. Ne changez plus
       un slug une fois la carte NFC / le QR code imprimés.
     - Un champ vide ("") n'affiche rien : ni icône, ni ligne, ni bouton.
     - Réseaux sociaux : lien complet OU simple identifiant
       (ex. "sarah.archi" ou "@sarah.archi").
     - Photo : placez-la dans le dossier photos/ et indiquez
       "/photos/nom-du-fichier.jpg" (carrée, ~800 px, JPEG).
     - Thèmes : "noir", "ivoire", "nuit", "emeraude", "bordeaux".
     - Attention aux guillemets : une apostrophe dans un texte est
       sans risque entre guillemets doubles "…" (ex. "d'espaces").

   Modèle à copier :
   {
     slug: "prenom-nom",
     firstName: "", lastName: "",
     profession: "", company: "",
     photo: "",
     description: "",

     phone: "", email: "", address: "", mapsUrl: "",

     whatsapp: "", whatsappMessage: "",
     website: "",
     appointmentUrl: "", appointmentLabel: "",
     googleReviewsUrl: "",

     instagram: "", facebook: "", tiktok: "", linkedin: "",
     youtube: "", x: "", snapchat: "", pinterest: "",
     otherSocials: [],   // ex. [{ label: "Portfolio", url: "https://..." }]

     theme: "noir"
   },

   Champs facultatifs supplémentaires (à ajouter seulement si besoin) :
     nameAr: "",          // nom en arabe, affiché sous le nom
     descriptionAr: "",   // description en arabe, sous la description
     hours: [             // horaires
       { days: "Lundi – Vendredi", time: "9h00 – 19h00" },
       { days: "Dimanche", time: "Fermé", note: "Sur rendez-vous" }
     ],
     team: {              // bouton qui ouvre la liste de l'équipe (WhatsApp)
       label: "Écrire à l'équipe", subtitle: "", message: "",
       members: [ { name: "Prénom", role: "Fonction", whatsapp: "06..." } ]
     },
   ===================================================================== */

const BRAND = {
  name: "VisiTap",
  tagline: "Your identity. One tap away.",

  // Domaine définitif SANS « / » final, ex. "https://visitap.vercel.app".
  // Utilisé pour le QR code, le partage et la fiche contact : c'est aussi
  // l'adresse à programmer dans les puces NFC. Vide = adresse actuelle du site.
  baseUrl: "https://visitap.carte-ma.workers.dev",

  // Indicatif ajouté aux numéros WhatsApp saisis au format local
  // (ex. "0600000000" devient "212600000000"). Vide = désactivé.
  defaultCountryCode: "212",

  defaultTheme: "noir",

  // Espace de modification des clients (/modifier). INTERRUPTEUR GÉNÉRAL :
  // false = tous les profils réaffichent leur version d'origine de ce fichier.
  editsEnabled: true,
  showQr: true,

  // Lien facultatif « Créer ma carte VisiTap » en bas de chaque carte.
  ctaUrl: "",
  ctaLabel: "Créer ma carte VisiTap",

  // Facultatif : slug d'un profil à afficher sur la page d'accueil "/".
  homeSlug: ""
};

const PROFILES = [

  /* ===================================================================
     PROFILS DE DÉMONSTRATION (personnes et coordonnées FICTIVES)
     -------------------------------------------------------------------
     sarah-benali, youssef-alaoui, salma-idrissi, lina-hair :
     exemples montrant toutes les possibilités du design. Ils ne sont liés
     à aucune carte imprimée : vous pouvez les supprimer avant la mise en
     production sans aucun risque pour les profils profil-01 à profil-50.
     ATTENTION : bijouterie-hafsa n'est pas une démo, c'est la vraie carte
     de Bijouterie Hafsa (ancien profil démo dr-yassine). Ne pas le supprimer.
     =================================================================== */
  {
    // Profil complet — identique à l'aperçu validé (preview.html)
    slug: "sarah-benali",
    firstName: "Sarah",
    lastName: "Benali",
    profession: "Architecte",
    company: "Atelier Benali",
    photo: "",
    description: "Profil de démonstration aux données fictives. Conception d'espaces contemporains, résidentiels et commerciaux, du premier croquis à la livraison.",

    phone: "+212 600 000 001",
    email: "sarah@example.com",
    address: "Av. Mohammed VI, Agdal, Rabat",
    mapsUrl: "",

    whatsapp: "+212 600 000 001",
    whatsappMessage: "Bonjour Sarah, je vous contacte depuis votre carte VisiTap.",
    website: "https://example.com",
    appointmentUrl: "https://example.com/rendez-vous",
    appointmentLabel: "",
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Atelier+Benali+Rabat",

    instagram: "atelier.benali.demo",
    facebook: "atelier.benali.demo",
    tiktok: "atelier.benali.demo",
    linkedin: "sarah-benali-demo",
    youtube: "atelier.benali.demo",
    x: "atelierbenali_demo",
    snapchat: "atelier.benali.demo",
    pinterest: "atelierbenalidemo",
    otherSocials: [],

    editable: true,                     // espace de modification (/modifier) — test
    theme: "noir"
  },

  {
    // Bijouterie Hafsa (Meknès) — carte cadeau de la boutique
    slug: "bijouterie-hafsa",
    firstName: "Bijouterie",
    lastName: "Hafsa",
    nameAr: "مجوهرات حفصة",
    profession: "L'élégance au quotidien",
    company: "",
    photo: "/photos/bijouterie-hafsa.jpg",
    description: "Bijoux en or et parures de mariage, pour les grands jours comme pour chaque jour. Venez découvrir nos collections et laissez nos conseillères vous guider.",
    descriptionAr: "مجوهرات من الذهب وأطقم الأعراس، للمناسبات الكبرى كما لكل يوم. تفضّلوا لاكتشاف مجموعاتنا، ومستشاراتنا في خدمتكم لإرشادكم.",

    phone: "+212 6 61 69 95 83",
    email: "z.bettahi@bijouteriehafsa.ma",
    address: "183 Av. Mellah, Meknès",
    mapsUrl: "https://maps.app.goo.gl/vwpiqd9VnBin7n7F6",

    whatsapp: "0661699583",
    whatsappMessage: "Bonjour, je vous contacte depuis votre carte Bijouterie Hafsa.",
    website: "",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "https://search.google.com/local/writereview?placeid=ChIJqZLK9WdboA0RclBcSUqgtjA",

    instagram: "bijouterie_hafsa",
    facebook: "https://www.facebook.com/share/1NDsF7PaMN/",
    tiktok: "bijouterie_hafsa_",
    youtube: "https://www.youtube.com/@bijouteriehafsaofficiel7142",
    linkedin: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    hours: [
      { days: "Lundi – Jeudi", time: "9h30 – 20h30" },
      { days: "Vendredi", time: "Fermé", note: "Sur rendez-vous" },
      { days: "Samedi – Dimanche", time: "9h30 – 20h30" }
    ],

    team: {
      label: "Écrire à une conseillère",
      subtitle: "Choisissez la personne à contacter",
      message: "Bonjour, je vous contacte depuis la carte Bijouterie Hafsa.",
      members: [
        { name: "Zakaria", role: "Gérant", whatsapp: "0661699583" },
        { name: "Samia", role: "Conseillère bijoux", whatsapp: "0674358833" },
        { name: "Fatima-Zahra", role: "Conseillère bijoux", whatsapp: "0645453704" },
        { name: "Youssra", role: "Conseillère bijoux", whatsapp: "0770812243" },
        { name: "Israe", role: "Conseillère bijoux", whatsapp: "0664030509" },
        { name: "Salma", role: "Conseillère bijoux", whatsapp: "0614046242" },
        { name: "Kabira", role: "Conseillère bijoux", whatsapp: "0631187639" },
        { name: "Laila", role: "Conseillère bijoux", whatsapp: "0770834823" }
      ]
    },

    theme: "bordeaux"
  },

  {
    // KEYORA Conciergerie (Marrakech · Casablanca)
    slug: "keyora-conciergerie",
    firstName: "KEYORA",
    lastName: "Conciergerie",
    profession: "Conciergerie & Gestion Locative Premium",
    company: "",
    photo: "/photos/keyora-conciergerie.jpg",
    description: "Précision d'ingénieur. Hospitalité marocaine. Nous prenons en charge l'intégralité de la gestion de votre bien à Marrakech et Casablanca, pendant que vous profitez de vos revenus.",

    phone: "+212 6 60 58 82 72",
    email: "contact@keyora-conciergerie.com",
    address: "Marrakech · Casablanca",
    mapsUrl: "",

    whatsapp: "+212660588272",
    whatsappLabel: "Demander une étude gratuite",
    whatsappSubtitle: "Gratuit et sans engagement",
    whatsappMessage: "Bonjour KEYORA, je souhaite une étude gratuite pour mon bien.\nVille : \nType de bien : \nLien de l'annonce (si existante) : ",
    servicesTitle: "Contact",
    primaryAction: "whatsapp",
    saveSubtitle: "Gardez notre numéro",
    website: "https://keyora-conciergerie.com",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "",

    stepsTitle: "En cinq étapes",
    steps: [
      { title: "Contact", text: "Vous nous contactez — nous prenons le temps d'écouter vos objectifs et de comprendre votre bien." },
      { title: "Visite", text: "Visite sur place, audit technique et projection de rendement personnalisée." },
      { title: "Mise en ligne", text: "Reportage photo éditorial, rédaction de l'annonce et lancement multi-canal." },
      { title: "Accueil voyageurs", text: "Accueil concierge, suivi des voyageurs et rotations aux standards hôteliers, 24/7." },
      { title: "Paiement", text: "Versement mensuel transparent, accompagné d'un relevé détaillé — sans aucune surprise." }
    ],

    badgesTitle: "Nos services",
    badges: [
      { label: "Gestion Airbnb & Booking", sub: "Calendriers synchronisés", icon: "globe" },
      { label: "Stratégie de prix (yield)", sub: "Tarifs ajustés chaque jour", icon: "chart" },
      { label: "Marketing digital", sub: "Airbnb, Booking & canal direct", icon: "megaphone" },
      { label: "Service voyageurs", sub: "Réponse en moins de 15 min", icon: "chat" },
      { label: "Check-in & check-out", sub: "Accueil & remise des clés", icon: "key" },
      { label: "Ménage & linge", sub: "Standards hôteliers", icon: "sparkle" },
      { label: "Maintenance & réparations", sub: "Artisans de confiance", icon: "tool" },
      { label: "Protection du bien", sub: "Assurances & dédommagements", icon: "shield" },
      { label: "Fiches de police & conformité", sub: "Location en règle", icon: "scale" },
      { label: "Reporting mensuel", sub: "Revenus & dépenses", icon: "doc" },
      { label: "Gestion e‑réputation", sub: "Réponse à chaque avis", icon: "star" },
      { label: "Photographie professionnelle", sub: "En option", icon: "camera" }
    ],

    badgeGroups: [
      { title: "En chiffres", badges: [
        { label: "+35 %", sub: "Hausse moyenne des revenus", icon: "chart" },
        { label: "4,92 ★", sub: "Note voyageurs", icon: "star" },
        { label: "24/7", sub: "Conciergerie disponible", icon: "clock" },
        { label: "Aucun frais caché", sub: "Relevé détaillé chaque mois", icon: "check" }
      ] }
    ],

    instagram: "keyora_conciergerie", facebook: "https://www.facebook.com/share/1HRVBgzJSX/", tiktok: "", linkedin: "https://www.linkedin.com/in/keyora-conciergerie-a77a8344b", youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    // AKIL TRANSPORT TOURISTIQUE — Akil Dohar (Marrakech) — vraie carte client, ne pas supprimer — profil FR / EN
    slug: "akil-transport",
    firstName: "Akil",
    lastName: "Dohar",
    profession: "Guide · Transport touristique",
    company: "AKIL Transport Touristique · Marrakech",
    photo: "/photos/akil-transport.jpg",
    description: "Transport touristique et chauffeur privé à Marrakech, à bord d'un van confortable. Transferts aéroport, excursions et circuits partout au Maroc, 7j/7 et 24h/24. Voyagez en toute sérénité.",

    phone: "+212 6 87 00 53 32",
    email: "akil.dohar@gmail.com",
    address: "Marrakech, Maroc",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Marrakech%2C%20Maroc",

    whatsapp: "+212687005332",
    whatsappLabel: "Réserver sur WhatsApp",
    whatsappSubtitle: "Réponse rapide · 7j/7 · 24h/24",
    whatsappMessage: "Bonjour Akil, je souhaite réserver un transport pour : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer AKIL Transport dans votre téléphone",
    website: "",

    badgesTitle: "Nos services",
    badges: [
      { label: "Transferts aéroport", sub: "Accueil à l'arrivée, aller et retour", icon: "car" },
      { label: "Excursions", sub: "Journées depuis Marrakech", icon: "compass" },
      { label: "Circuits désert", sub: "Dunes, vallées et montagnes", icon: "sparkle" },
      { label: "Chauffeur privé", sub: "Mise à disposition sur mesure", icon: "key" }
    ],
    stepsTitle: "Comment réserver",
    steps: [
      { title: "Écrivez-nous", text: "Envoyez la date, l'heure, le lieu de départ et le nombre de passagers sur WhatsApp." },
      { title: "Confirmation", text: "Nous confirmons le trajet et le prix, sans surprise." },
      { title: "Prise en charge", text: "Votre chauffeur vous attend à l'heure, à l'aéroport ou à votre hôtel." }
    ],
    chipGroups: [
      { title: "Pourquoi AKIL", items: ["Van confortable", "Climatisé", "Ponctualité", "Disponible 7j/7 · 24h/24", "Service sur mesure"] }
    ],

    instagram: "akildohar", facebook: "https://www.facebook.com/share/1A2ycahssG/", tiktok: "akildohar", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "ivoire",

    lang: "fr",
    i18n: {
      en: {
        profession: "Guide · Tourist transport",
        company: "AKIL Tourist Transport · Marrakech",
        description: "Tourist transport and private driver in Marrakech, in a comfortable van. Airport transfers, day trips and tours all over Morocco, 7 days a week, 24/7. Travel with peace of mind.",
        address: "Marrakech, Morocco",
        whatsappLabel: "Book on WhatsApp",
        whatsappSubtitle: "Quick reply · 7 days a week · 24/7",
        whatsappMessage: "Hello Akil, I would like to book a ride for: ",
        servicesTitle: "Contact",
        saveSubtitle: "Save AKIL Transport to your phone",
        badgesTitle: "Our services",
        badges: [
          { label: "Airport transfers", sub: "Meet & greet, one way or return", icon: "car" },
          { label: "Day trips", sub: "Excursions from Marrakech", icon: "compass" },
          { label: "Desert tours", sub: "Dunes, valleys and mountains", icon: "sparkle" },
          { label: "Private driver", sub: "Tailor-made, at your disposal", icon: "key" }
        ],
        stepsTitle: "How to book",
        steps: [
          { title: "Message us", text: "Send the date, time, pick-up place and number of passengers on WhatsApp." },
          { title: "Confirmation", text: "We confirm the ride and the price, no surprises." },
          { title: "Pick-up", text: "Your driver is waiting on time, at the airport or at your hotel." }
        ],
        chipGroups: [
          { title: "Why AKIL", items: ["Comfortable van", "Air-conditioned", "Always on time", "Available 7 days, 24/7", "Tailor-made service"] }
        ]
      }
    }
  },

  {
    // ABDELILAH SAHRAOUI (Marrakech) — CEO · Entrepreneur, carte noir & or (Koutoubia) — vraie carte client, ne pas supprimer
    slug: "abdelilah-sahraoui",
    nameOneLine: true,
    nameScale: 0.7,
    firstName: "Abdelilah",
    lastName: "SAHRAOUI",
    profession: "CEO · Entrepreneur",
    company: "Marrakech – Maroc",
    photo: "/photos/abdelilah-sahraoui.jpg",
    description: "Entrepreneur basé à Marrakech, actif dans le tourisme et les services de voyage, la technologie mobile, le développement web et le développement d'entreprise.",

    phone: "+212 6 55 41 91 63",
    phone2: "",
    email: "",
    address: "Marrakech, Maroc",
    mapsUrl: "",
    whatsapp: "+212655419163",
    whatsappLabel: "Me contacter sur WhatsApp",
    whatsappSubtitle: "+212 655 419 163",
    whatsappMessage: "Bonjour M. Sahraoui,",
    servicesTitle: "Contact",
    actions: [],
    saveSubtitle: "Enregistrer Abdelilah SAHRAOUI dans votre téléphone",
    website: "",

    badgesTitle: "Domaines d'activité",
    badges: [
      { label: "Tourisme & voyages", sub: "Services de voyage", icon: "van" },
      { label: "Technologie mobile", sub: "", icon: "mobile" },
      { label: "Développement web", sub: "", icon: "code" },
      { label: "Développement d'entreprise", sub: "", icon: "chart" }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // MOHAMED OUARDI (El Jadida) — Directeur Agence Etendard, Bank of Africa — vraie carte client, ne pas supprimer
    slug: "mohamed-ouardi",
    nameOneLine: true,
    companyLikeName: true, font: "palatino",
    nameScale: 0.74,
    firstName: "Mohamed",
    lastName: "OUARDI",
    profession: "Directeur Agence Étendard",
    company: "BANK OF AFRICA · Agence EL JADIDA 17001",
    photo: "/photos/mohamed-ouardi-logo.jpg",
    description: "",

    phone: "+212 6 57 97 19 70",
    phone2: "+212 5 23 37 94 80",
    email: "moouardi@bankofafrica.ma",
    address: "9 Rue Fkih Mhammed Errafi, EL JADIDA, MAROC",
    mapsUrl: "https://maps.app.goo.gl/kdGXZnUbYL1HsYSi8",
    whatsapp: "+212657971970",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappSubtitle: "+212 6 57 97 19 70",
    whatsappMessage: "Bonjour Monsieur Ouardi,",
    servicesTitle: "Contact",
    actions: [
      { label: "Localisation de l'agence", sub: "Agence EL JADIDA 17001 · Itinéraire", url: "https://maps.app.goo.gl/kdGXZnUbYL1HsYSi8", icon: "compass" }
    ],
    saveSubtitle: "Enregistrer Mohamed OUARDI dans votre téléphone",
    website: "https://www.bankofafrica.ma",

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "systemair"
  },

  {
    // CABINET MAÎTRE HAMID EZZAYTOUNI BEN SALH (Salé) — profil du cabinet, carte bordeaux, bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "cabinet-ezzaytouni",
    firstName: "Cabinet",
    lastName: "Ezzaytouni",
    nameAr: "مكتب الأستاذ حميد الزيتوني بن صالح",
    profession: "Cabinet d'avocat · Conseil juridique",
    company: "Maître Hamid Ezzaytouni Ben Salh · Avocat au Barreau de Rabat",
    photo: "/photos/cabinet-ezzaytouni.jpg",
    description: "Cabinet d'avocat à Salé. Maître Hamid Ezzaytouni Ben Salh, avocat au Barreau de Rabat et agréé près la Cour de cassation, vous accompagne en conseil, en assistance juridique et dans vos procédures à tous les degrés de juridiction. Droit · Justice · Engagement.",

    phone: "+212 5 37 80 97 00",
    email: "ezzaytouniavocat@gmail.com",
    address: "Avenue du 20 Août, Hay Salam, Bloc 23, N° 1185, Salé – Maroc",
    mapsUrl: "https://maps.app.goo.gl/LcENXmwvqnPguDCP8",
    googleReviewsUrl: "https://myqrcode.mobi/ee123893",

    whatsapp: "",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le cabinet dans votre téléphone",
    website: "",

    hours: [
      { days: "Lundi – Jeudi", time: "8h30 – 17h30" },
      { days: "Vendredi", time: "8h30 – 15h30" },
      { days: "Samedi – Dimanche", time: "Fermé" }
    ],

    badgesTitle: "Le cabinet",
    badges: [
      { label: "Barreau de Rabat", sub: "avocat inscrit depuis 2010", icon: "scale" },
      { label: "Cour de cassation", sub: "agréé pour y plaider", icon: "castle" },
      { label: "4,9 ★ sur Google", sub: "plus de 120 avis clients", icon: "trophy" },
      { label: "N° national", sub: "02/1068", icon: "card" }
    ],
    companiesTitle: "Domaines d'intervention",
    companies: [
      { name: "Conseil & assistance juridique", text: "Consultations, conseil et accompagnement juridique des particuliers et des entreprises." },
      { name: "Contentieux", text: "Représentation et défense devant les tribunaux, à tous les degrés de juridiction, jusqu'à la Cour de cassation." },
      { name: "Droit de la famille", text: "Accompagnement dans toutes les affaires familiales." },
      { name: "Droit immobilier", text: "Litiges et dossiers immobiliers." },
      { name: "Droit des assurances", text: "Litiges avec les compagnies d'assurance et indemnisation." },
      { name: "Droit des affaires, pénal & civil", text: "Défense et conseil en droit des affaires, en droit pénal et en droit civil." }
    ],

    instagram: "maitreezzaytounihamid", facebook: "https://www.facebook.com/share/19dqiB4qSg/", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "bordeaux",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "مكتب",
        lastName: "الأستاذ الزيتوني",
        nameAr: "Cabinet Maître Hamid Ezzaytouni Ben Salh",
        profession: "مكتب محاماة · استشارات قانونية",
        company: "الأستاذ حميد الزيتوني بن صالح · محام بهيئة الرباط",
        description: "مكتب محاماة بمدينة سلا. الأستاذ حميد الزيتوني بن صالح، محام بهيئة الرباط ومقبول للترافع لدى محكمة النقض، يرافقكم في الاستشارة والمساعدة القانونية وفي التقاضي بمختلف درجاته. القانون · العدالة · الالتزام.",
        address: "شارع 20 غشت، حي السلام، بلوك 23، رقم 1185، سلا – المغرب",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ المكتب في هاتفك",
        hours: [
          { days: "الاثنين – الخميس", time: "⁦8:30 – 17:30⁩" },
          { days: "الجمعة", time: "⁦8:30 – 15:30⁩" },
          { days: "السبت – الأحد", time: "مغلق" }
        ],
        badgesTitle: "المكتب",
        badges: [
          { label: "هيئة الرباط", sub: "محام مسجل منذ ⁦2010⁩", icon: "scale" },
          { label: "محكمة النقض", sub: "مقبول للترافع لديها", icon: "castle" },
          { label: "⁦4,9 ★⁩ على Google", sub: "أكثر من ⁦120⁩ رأي", icon: "trophy" },
          { label: "الرقم الوطني", sub: "⁦02/1068⁩", icon: "card" }
        ],
        companiesTitle: "مجالات التدخل",
        companies: [
          { name: "الاستشارة والمساعدة القانونية", text: "استشارات ونصائح ومرافقة قانونية للأشخاص والشركات." },
          { name: "التقاضي بمختلف درجاته", text: "التمثيل والدفاع أمام المحاكم بمختلف درجاتها، إلى غاية محكمة النقض." },
          { name: "قانون الأسرة", text: "المرافقة في جميع القضايا الأسرية." },
          { name: "القانون العقاري", text: "النزاعات والملفات العقارية." },
          { name: "قانون التأمين", text: "النزاعات مع شركات التأمين والتعويض." },
          { name: "قانون الأعمال والقانون الجنائي والمدني", text: "الدفاع والاستشارة في قانون الأعمال والقانون الجنائي والقانون المدني." }
        ]
      }
    }
  },

  {
    // MAÎTRE HAMID EZZAYTOUNI BEN SALH (Salé) — profil personnel, carte bleue, bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "hamid-ezzaytouni",
    firstName: "Maître Hamid",
    lastName: "Ezzaytouni",
    nameAr: "الأستاذ حميد الزيتوني بن صالح",
    profession: "Avocat au Barreau de Rabat",
    company: "Agréé près la Cour de cassation",
    photo: "/photos/hamid-ezzaytouni.jpg",
    description: "Avocat au Barreau de Rabat depuis 2010 et agréé près la Cour de cassation, Maître Hamid Ezzaytouni Ben Salh exerce à Salé. Conseil, assistance et défense : droit des affaires, pénal, civil, famille, immobilier et assurances.",

    phone: "+212 6 61 20 49 46",
    phone2: "+212 5 37 80 97 00",
    email: "ezzaytouniavocat@gmail.com",
    address: "Avenue du 20 Août, Hay Salam, Bloc 23, N° 1185, Salé – Maroc",
    mapsUrl: "https://maps.app.goo.gl/LcENXmwvqnPguDCP8",
    googleReviewsUrl: "https://myqrcode.mobi/ee123893",

    whatsapp: "+212661204946",
    whatsappLabel: "Écrire à Maître Ezzaytouni",
    whatsappSubtitle: "Rendez-vous et questions · WhatsApp",
    whatsappMessage: "Bonjour Maître, je souhaite vous consulter au sujet de : ",
    servicesTitle: "Contact",
    actions: [
      { label: "Le cabinet", sub: "Fixe · 05 37 80 97 00", url: "tel:+212537809700", icon: "phone" }
    ],
    saveSubtitle: "Enregistrer Maître Ezzaytouni dans votre téléphone",
    website: "",

    hours: [
      { days: "Lundi – Jeudi", time: "8h30 – 17h30" },
      { days: "Vendredi", time: "8h30 – 15h30" },
      { days: "Samedi – Dimanche", time: "Fermé" }
    ],

    badgesTitle: "En bref",
    badges: [
      { label: "Barreau de Rabat", sub: "avocat inscrit depuis 2010", icon: "scale" },
      { label: "Cour de cassation", sub: "agréé pour y plaider", icon: "castle" },
      { label: "4,9 ★ sur Google", sub: "plus de 120 avis clients", icon: "trophy" },
      { label: "N° national", sub: "02/1068", icon: "card" }
    ],
    chipGroups: [
      { title: "Domaines d'intervention", items: ["Conseil & assistance", "Contentieux", "Droit des affaires", "Droit pénal", "Droit civil", "Droit de la famille", "Droit immobilier", "Droit des assurances"] }
    ],

    instagram: "maitreezzaytounihamid", facebook: "https://www.facebook.com/share/19dqiB4qSg/", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "الأستاذ حميد",
        lastName: "الزيتوني بن صالح",
        nameAr: "Maître Hamid Ezzaytouni Ben Salh",
        profession: "محام بهيئة الرباط",
        company: "مقبول للترافع لدى محكمة النقض",
        description: "محام بهيئة الرباط منذ ⁦2010⁩ ومقبول للترافع لدى محكمة النقض، يمارس الأستاذ حميد الزيتوني بن صالح بمدينة سلا. استشارة ومساعدة ودفاع: قانون الأعمال، القانون الجنائي، القانون المدني، قانون الأسرة، القانون العقاري وقانون التأمين.",
        address: "شارع 20 غشت، حي السلام، بلوك 23، رقم 1185، سلا – المغرب",
        whatsappLabel: "راسل الأستاذ الزيتوني",
        whatsappSubtitle: "المواعيد والاستفسارات · واتساب",
        whatsappMessage: "السلام عليكم أستاذ، أود استشارتكم بخصوص: ",
        servicesTitle: "تواصل معنا",
        actions: [
          { label: "المكتب", sub: "الهاتف الثابت · ⁦05 37 80 97 00⁩", url: "tel:+212537809700", icon: "phone" }
        ],
        saveSubtitle: "حفظ الأستاذ الزيتوني في هاتفك",
        hours: [
          { days: "الاثنين – الخميس", time: "⁦8:30 – 17:30⁩" },
          { days: "الجمعة", time: "⁦8:30 – 15:30⁩" },
          { days: "السبت – الأحد", time: "مغلق" }
        ],
        badgesTitle: "باختصار",
        badges: [
          { label: "هيئة الرباط", sub: "محام مسجل منذ ⁦2010⁩", icon: "scale" },
          { label: "محكمة النقض", sub: "مقبول للترافع لديها", icon: "castle" },
          { label: "⁦4,9 ★⁩ على Google", sub: "أكثر من ⁦120⁩ رأي", icon: "trophy" },
          { label: "الرقم الوطني", sub: "⁦02/1068⁩", icon: "card" }
        ],
        chipGroups: [
          { title: "مجالات التدخل", items: ["الاستشارة والمساعدة", "التقاضي", "قانون الأعمال", "القانون الجنائي", "القانون المدني", "قانون الأسرة", "القانون العقاري", "قانون التأمين"] }
        ]
      }
    }
  },

  {
    // ROBE CHIC CASABLANCA — boutique de robes (Gautier), carte ivoire & bordeaux — vraie carte client, ne pas supprimer
    slug: "robe-chic-casablanca",
    firstName: "Robe Chic",
    lastName: "",
    profession: "Casablanca",
    company: "Spécialisé en robes de soirée & mode",
    photo: "/photos/robe-chic-casablanca.jpg",
    description: "Boutique de prêt-à-porter féminin, spéciale robes : robes de cocktail et robes de soirée.\nOuvert 7j/7 de 10h à 20h · Livraison à domicile.",

    phone: "+212 6 74 34 68 57",
    phone2: "05 20 76 38 29",
    email: "",
    address: "9 rue Badr Assayab, Gautier, Casablanca",
    mapsUrl: "https://maps.app.goo.gl/JB6ZAo1bPtcy1suV7",
    whatsapp: "0674346857",
    whatsappMessage: "Bonjour, je vous contacte depuis votre carte Robe Chic.",
    actions: [
      { label: "Instagram", sub: "@robe.chiccasablanca", url: "https://www.instagram.com/robe.chiccasablanca/", icon: "instagram" }
    ],
    saveSubtitle: "Enregistrer Robe Chic dans votre téléphone",
    website: "https://robechic.bio.link",

    instagram: "robe.chiccasablanca",
    tiktok: "robe.chiccasablanca",
    facebook: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],

    hours: [
      { days: "Tous les jours", time: "10h – 20h" }
    ],
    theme: "robechic"
  },

  {
    // KHALIL TAGHI — Khalil Marimar Beauty (produits de bain et soins), carte VisiTap standard « Ondes » — vraie carte client, ne pas supprimer
    slug: "khalil-taghi",
    firstName: "Khalil",
    lastName: "Taghi",
    profession: "Khalil Marimar Beauty",
    company: "",
    photo: "",
    description: "Produits de bain et de hammam. Soin, propreté et beauté, avec la qualité et l'élégance dans chaque détail. Prenez soin de votre corps et profitez de la fraîcheur.",
    descriptionAr: "منتجات الحمّام والاستحمام\nعناية ونظافة وجمال\nالجودة والأناقة في كل تفصيلة\nدلّل جسمك واستمتع بالانتعاش",

    phone: "+212 6 61 39 95 93",
    phone2: "",
    email: "",
    address: "",
    mapsUrl: "https://maps.app.goo.gl/bHrDvypyL1hgAUzp9",
    whatsapp: "0661399593",
    whatsappMessage: "Bonjour, je vous contacte depuis votre carte Khalil Marimar Beauty.",
    saveSubtitle: "Enregistrer Khalil Taghi dans votre téléphone",
    website: "",

    instagram: "khaliloffiiciel",
    tiktok: "https://vt.tiktok.com/ZSsbKqQY5/",
    facebook: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    galleryTitle: "Nos produits",
    gallery: [
      { src: "/photos/khalil-taghi/1.jpg", caption: "Coffrets et trousses de bain" },
      { src: "/photos/khalil-taghi/2.jpg", caption: "Coffrets cadeaux" },
      { src: "/photos/khalil-taghi/3.jpg", caption: "Trousses de toilette" },
      { src: "/photos/khalil-taghi/4.jpg", caption: "Gants et éponges de bain" },
      { src: "/photos/khalil-taghi/5.jpg", caption: "Fleurs de douche et accessoires" },
      { src: "/photos/khalil-taghi/6.jpg", caption: "Gants et éponges naturels" },
      { src: "/photos/khalil-taghi/7.jpg", caption: "Gants de bain pour enfants" }
    ],
    theme: "noir"
  },

  {
    // SOHAIB ZEFRI — X Rider Trail (créateur de contenu moto), carte VisiTap standard — vraie carte client, ne pas supprimer
    slug: "sohaib-zefri",
    firstName: "Sohaib",
    lastName: "ZEFRI",
    profession: "",
    company: "",
    photo: "",
    description: "",

    phone: "+212 6 63 26 62 20",
    email: "sohaib.zefri@gmail.com",
    address: "",
    mapsUrl: "",
    whatsapp: "+212663266220",
    whatsappMessage: "Salut Sohaib,",
    saveSubtitle: "Enregistrer Sohaib ZEFRI dans votre téléphone",
    website: "",
    actions: [
      { label: "Instagram", sub: "@xrider_trail", url: "https://www.instagram.com/xrider_trail/", icon: "instagram" },
      { label: "Snapchat", sub: "X Rider", url: "https://snapchat.com/t/SWPrzouW", icon: "snapchat" },
      { label: "Facebook", sub: "X Rider Trail", url: "https://www.facebook.com/share/1NkJqejrqc/", icon: "facebook" }
    ],

    instagram: "xrider_trail", facebook: "https://www.facebook.com/share/1NkJqejrqc/", snapchat: "https://snapchat.com/t/SWPrzouW",
    tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // CLAIRE OPTOMETRY — Asmae El Bachrioui, opticienne optométriste & contactologue (Tanger) — vraie carte client, ne pas supprimer
    slug: "claire-optometry",
    firstName: "Asmae",
    lastName: "EL BACHRIOUI",
    nameOneLine: true, nameScale: .7,
    profession: "Opticienne optométriste & contactologue",
    company: "Claire Optometry · Tanger",
    photo: "/photos/claire-optometry.jpg",
    description: "Diplômée de l'Université de Grenade (Espagne).\nDepuis 2004, une attention personnalisée & humaine.",

    phone: "+212 5 39 94 77 70",
    phone2: "+212 7 88 89 67 35",
    email: "elbachriouiasmae3@gmail.com",
    address: "6, Rue Prince Héritier, Imm. N° 6, Local 8 (en face de la RAM), Tanger",
    mapsUrl: "https://maps.app.goo.gl/hjy9EMoqJH8VsZ7B9",
    whatsapp: "+212788896735",
    whatsappMessage: "Bonjour, je vous contacte depuis votre carte Claire Optometry.",
    saveSubtitle: "Enregistrer Claire Optometry dans votre téléphone",
    website: "",
    actions: [
      { label: "Fixe", sub: "05 39 94 77 70", url: "tel:+212539947770", icon: "phone" },
      { label: "Mobile", sub: "07 88 89 67 35", url: "tel:+212788896735", icon: "mobile" }
    ],

    badgesTitle: "Nos services",
    badges: [
      { label: "Examen de vue", sub: "Bilan visuel complet", icon: "sparkle" },
      { label: "Lentilles de contact", sub: "Souples et rigides", icon: "star" }
    ],

    instagram: "claireoptometry2004", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],
    theme: "claire"
  },

  {
    // AYMAN DIAG SERVIS (ADS) — diagnostic & programmation moto, carte noir & rouge (visuel du client) — vraie carte client, ne pas supprimer
    slug: "ayman-diag-servis",
    firstName: "Ayman",
    lastName: "Diag Servis",
    profession: "Motorcycle service",
    company: "Diagnostic & programmation · toutes motos",
    photo: "/photos/ayman-diag-servis.jpg",
    description: "Atelier spécialisé dans l'électronique moto : diagnostic, programmation de calculateurs et de clés, recherche de pannes sur tous les systèmes. Toutes marques, avec du matériel professionnel.",

    phone: "+212 6 50 19 86 23",
    email: "",
    address: "",
    mapsUrl: "https://maps.app.goo.gl/92oRQVJCG7ziJoYm9",
    whatsapp: "+212650198623",
    whatsappLabel: "Prendre rendez-vous",
    whatsappSubtitle: "Diagnostic, devis, disponibilité",
    whatsappMessage: "Bonjour Ayman Diag Servis, j'ai besoin d'un diagnostic pour ma moto.",
    actions: [
      { label: "Instagram", sub: "@ayman_diag_servise", url: "https://www.instagram.com/ayman_diag_servise/", icon: "instagram" }
    ],
    saveSubtitle: "Enregistrer Ayman Diag Servis dans votre téléphone",
    website: "",

    badgesTitle: "Nos services",
    badges: [
      { label: "Diagnostic & réparation ECU", sub: "Calculateur moteur", icon: "chart" },
      { label: "Programmation ECU (Remap)", sub: "Optimisation moteur", icon: "tool" },
      { label: "Lecture & écriture ECU", sub: "Sauvegarde et réécriture", icon: "check" },
      { label: "Dépannage tous systèmes", sub: "Électrique & électronique", icon: "wrench" },
      { label: "Solutions CAN Bus", sub: "Réseau et modules", icon: "link" },
      { label: "Programmation de clés", sub: "Toutes motos", icon: "key" }
    ],

    hours: [
      { days: "Samedi – Jeudi", time: "9h – 19h30" },
      { days: "Vendredi", time: "Fermé" }
    ],

    instagram: "ayman_diag_servise", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],
    theme: "racing"
  },

  {
    // ELEGANT TOURS MOROCCO (Casablanca) — Said Daanoune, agence de tours privés & excursions — vraie carte client, ne pas supprimer
    slug: "elegant-tours-morocco",
    firstName: "Elegant Tours",
    lastName: "Morocco",
    profession: "Tours privés & excursions",
    company: "Said Daanoune · Casablanca",
    photo: "/photos/elegant-tours-morocco.jpg",
    description: "Agence de tourisme basée à Casablanca : tours privés et en groupe, transferts aéroport, circuits de plusieurs jours, excursions pour les croisiéristes et visites privées des villes du Maroc.",

    primaryAction: "review",
    googleReviewsUrl: "https://g.page/r/CWPPo1bqSL52EBE/review",
    reviewLabel: "Laisser un avis Google",

    phone: "+212 6 34 67 54 76",
    phone2: "+212 6 68 77 75 22",
    email: "eleganttoursmorocco@gmail.com",
    address: "33 Rue Rguibate, Derb Tazi, Casablanca",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=33%20Rue%20Rguibate%20Derb%20Tazi%20Casablanca",

    whatsapp: "+212634675476",
    whatsappLabel: "Réserver sur WhatsApp",
    whatsappSubtitle: "Écrivez-nous pour votre excursion",
    whatsappMessage: "Bonjour Elegant Tours, je souhaite réserver une excursion : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Elegant Tours dans votre téléphone",
    website: "https://www.eleganttoursmorocco.com",

    badgesTitle: "Nos services",
    badges: [
      { label: "Tours privés", sub: "Un guide et un véhicule rien que pour vous", icon: "key" },
      { label: "Tours en groupe", sub: "Partagez l'aventure", icon: "users" },
      { label: "Transferts aéroport", sub: "Accueil et dépose", icon: "plane" },
      { label: "Circuits de plusieurs jours", sub: "À travers le Maroc", icon: "compass" },
      { label: "Excursions croisière", sub: "Pour les passagers en escale", icon: "sparkle" },
      { label: "Visites privées des villes", sub: "Casablanca, Marrakech, Fès…", icon: "city" }
    ],
    chipGroups: [
      { title: "Excursions populaires", items: ["Casablanca Full Day", "Patrimoine juif de Casablanca", "Marrakech Full Day", "Fès Full Day", "Volubilis & Meknès", "Sahara : lever et coucher du soleil"] }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    i18n: {
      en: {
        profession: "Private tours & excursions",
        description: "Casablanca-based tour agency: private and group tours, airport transfers, multi-day tours, cruise excursions and private city tours across Morocco.",
        reviewLabel: "Leave a Google review",
        address: "33 Rue Rguibate, Derb Tazi, Casablanca, Morocco",
        whatsappLabel: "Book on WhatsApp",
        whatsappSubtitle: "Message us about your tour",
        whatsappMessage: "Hello Elegant Tours, I would like to book a tour: ",
        servicesTitle: "Contact",
        saveSubtitle: "Save Elegant Tours to your phone",
        badgesTitle: "Our services",
        badges: [
          { label: "Private tours", sub: "A guide and a vehicle just for you", icon: "key" },
          { label: "Group tours", sub: "Share the adventure", icon: "users" },
          { label: "Airport transfers", sub: "Pick-up and drop-off", icon: "plane" },
          { label: "Multi-day tours", sub: "Across Morocco", icon: "compass" },
          { label: "Cruise excursions", sub: "For passengers in port", icon: "sparkle" },
          { label: "Private city tours", sub: "Casablanca, Marrakech, Fez…", icon: "city" }
        ],
        chipGroups: [
          { title: "Popular tours", items: ["Casablanca Full Day Highlights", "Casablanca Jewish Heritage Tour", "Marrakesh Full Day Adventure", "Fez Full Day Tour", "Volubilis Roman Ruins & Meknes", "Sahara Sunrise & Sunset Experience"] }
        ]
      }
    },
    theme: "noir"
  },

  {
    // KHALIL BENSSASSI (Casablanca) — gérant de Traiteur Benssassi, carte personnelle bleu & blanc — vraie carte client, ne pas supprimer
    slug: "khalil-benssassi",
    firstName: "Khalil",
    lastName: "BENSSASSI",
    profession: "Gérant",
    company: "Traiteur Benssassi",
    photo: "/photos/khalil-benssassi.jpg",
    description: "Traiteur Benssassi : mariages et événements d'exception à Casablanca et partout au Maroc. Plus de 20 ans d'expérience au service de vos réceptions.",

    phone: "+212 6 61 83 23 03",
    phone2: "+212 6 06 89 89 19",
    email: "khalilbenssassi@gmail.com",
    address: "Casablanca et partout au Maroc",
    mapsUrl: "https://maps.app.goo.gl/2C2F1j6kc1WyLVXq6",

    whatsapp: "+212606898919",
    whatsappLabel: "WhatsApp",
    whatsappSubtitle: "Demandez votre devis",
    whatsappMessage: "Bonjour M. Benssassi, je souhaite un devis pour un événement : ",
    servicesTitle: "Contact",
    actions: [
      { label: "Instagram", sub: "@traiteur_benssassi", url: "https://www.instagram.com/traiteur_benssassi", icon: "instagram" }
    ],
    saveSubtitle: "Enregistrer Khalil Benssassi dans votre téléphone",
    website: "https://www.traiteurbenssassi.ma",

    badgesTitle: "Nos prestations",
    badges: [
      { label: "Mariages", sub: "Votre grand jour, sublimé", icon: "heart" },
      { label: "Fiançailles", sub: "Réceptions élégantes", icon: "sparkle" },
      { label: "Cocktails & buffets", sub: "Saveurs raffinées", icon: "drop" },
      { label: "Séminaires & conférences", sub: "Événements d'entreprise", icon: "briefcase" },
      { label: "Galas & soirées", sub: "Des moments d'exception", icon: "star" },
      { label: "Événements privés", sub: "Anniversaires, soirées privées", icon: "users" }
    ],

    instagram: "traiteur_benssassi", facebook: "https://www.facebook.com/share/1Er7UmnJW8/", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "systemair"
  },

  {
    // IBRAHIM MOUHIB (Safi) — livreur, carte VisiTap standard noir & or — vraie carte client, ne pas supprimer
    slug: "ibrahim-mouhib",
    firstName: "Ibrahim",
    lastName: "MOUHIB",
    profession: "Livreur",
    company: "Livraison à Safi",
    photo: "",
    description: "Livreur à Safi : livraison rapide et soignée de vos colis, commandes et courses. Appelez ou écrivez sur WhatsApp, je m'occupe du reste.",

    phone: "+212 6 56 49 63 37",
    email: "brahim.mouhib@icloud.com",
    address: "Safi, Maroc",
    mapsUrl: "",

    whatsapp: "+212656496337",
    whatsappLabel: "Commander sur WhatsApp",
    whatsappSubtitle: "Réponse rapide",
    whatsappMessage: "Bonjour Ibrahim, j'ai besoin d'une livraison : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Ibrahim Mouhib dans votre téléphone",
    website: "",

    hours: [
      { days: "Mercredi – Lundi", time: "9h – 00h" },
      { days: "Mardi", time: "Fermé" }
    ],
    badgesTitle: "Mes services",
    badges: [
      { label: "Livraison express", sub: "Rapide, partout à Safi", icon: "bolt" },
      { label: "Service fiable", sub: "Vos colis entre de bonnes mains", icon: "shield" },
      { label: "Ponctualité", sub: "À l'heure, à chaque livraison", icon: "clock" },
      { label: "Service soigné", sub: "Sérieux et à votre écoute", icon: "heart" }
    ],

    instagram: "mouhibibrahim04", facebook: "https://www.facebook.com/share/1Dd95ZDous/", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    editable: true,                     // espace de modification (/modifier) — ouvert le 25 déc. 2026
    theme: "noir"
  },

  {
    // TAHA SHOP (Khémisset) — magasin enfants & bébé (vêtements, jouets, puériculture), carte crème/marine/corail — vraie carte client, ne pas supprimer
    slug: "taha-shop",
    firstName: "Taha",
    lastName: "Shop",
    profession: "Kids & Baby Store",
    company: "Rue Mohamed Zerktouni · Khémisset",
    photo: "/photos/taha-shop.jpg",
    description: "Tout pour vos enfants, de la naissance à l'adolescence : vêtements, jouets, poussettes, vélos, biberons et articles de puériculture. Les meilleures tendances, des prix imbattables et un service aux petits soins.",

    phone: "+212 6 05 94 97 38",
    email: "",
    address: "Rue Mohamed Zerktouni, Khémisset",
    mapsUrl: "https://maps.app.goo.gl/R8xZtQfSvC1h3QXr8",

    whatsapp: "+212605949738",
    whatsappLabel: "Commander sur WhatsApp",
    whatsappSubtitle: "Disponibilité, prix, tailles",
    whatsappMessage: "Bonjour Taha Shop, je voudrais des informations sur : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Taha Shop dans votre téléphone",
    website: "",

    badgesTitle: "Nos rayons",
    badges: [
      { label: "Vêtements enfants", sub: "Bébé, enfant et ado", icon: "hanger" },
      { label: "Jouets", sub: "Pour tous les âges", icon: "star" },
      { label: "Poussettes & vélos", sub: "Sorties en toute sécurité", icon: "wheel" },
      { label: "Puériculture", sub: "Biberons et accessoires bébé", icon: "baby" }
    ],
    chipGroups: [
      { title: "Pourquoi Taha Shop", items: ["Les meilleures tendances", "Prix imbattables", "Large choix", "Service aux petits soins", "Tout pour l'enfant au même endroit"] }
    ],

    instagram: "taha.shop2026", facebook: "https://www.facebook.com/share/1DqAuCKeP8/", tiktok: "taha.choop", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "taha"
  },

  {
    // ANAS FATIH (Casablanca, Hay Mohammadi) — Fatih Optic, opticien optométriste visagiste (carte offerte par une cliente) — vraie carte client, ne pas supprimer
    slug: "anas-fatih",
    firstName: "Anas",
    lastName: "FATIH",
    profession: "Opticien · Optométriste · Visagiste",
    company: "Fatih Optic · Hay Mohammadi, Casablanca",
    photo: "/photos/anas-fatih.jpg",
    description: "Votre regard mérite le meilleur.\nDe l'examen de vue au choix de la monture,\nAnas Fatih vous accompagne avec l'œil d'un visagiste pour trouver les lunettes qui vous ressemblent.",

    phone: "+212 6 71 13 91 30",
    phone2: "+212 6 26 59 35 36",
    email: "anassfatih@gmail.com",
    address: "Saada 02, Bd Grande Ceinture, N°345/A, Hay Mohammadi, Casablanca",
    mapsUrl: "https://maps.app.goo.gl/oCdKy2uUjEqjF4ge9",
    googleReviewsUrl: "https://www.google.com/searchviewer/10?client=ms-android-xiaomi-rvo3&sca_esv=1814fa2a4600643d&output=search&svid=CCYSGioYOhYweDA6MHg2MTVkNmQwMTc3NWQyNjBjGAo#sv=CAESzQEKuQEStgEKd0FERGJXZVpfb01rT1VzNlpOd2Z6cW5WWnpVbUd1NnZfVUVtTlpNaGFVNlFMYjlSODA5ZHpOVUhVeElzTFNhSVJvZnJaOHJhWWlJLTUxSlh1STgzMHVYVGRPNTBnNjMyWGhOV2xaYzdmN1k4YXFrQmpIcXZFcWVnEhdNcjRaYV9xdFBOSFk3TThQMmN1Xy1BbxoiQUhOMEU3RUlYZF9Ja1hvbllJWWxIVFBCZ1ZTRE90QTFZZxIEODA1MRoBMyoAMAA4AUAAGAAgtqL9ggY6AEoCEAE",

    whatsapp: "+212671139130",
    whatsappLabel: "Prendre rendez-vous",
    whatsappSubtitle: "Examen de vue, essayage de montures",
    whatsappMessage: "Bonjour, je souhaite prendre rendez-vous chez Fatih Optic : ",
    servicesTitle: "Contact",
    actions: [
      { label: "Appeler la boutique", sub: "+212 6 26 59 35 36", url: "tel:+212626593536", icon: "phone" },
      { label: "Instagram", sub: "@fatih_optic", url: "https://www.instagram.com/fatih_optic", icon: "instagram" }
    ],
    saveSubtitle: "Enregistrer Anas Fatih dans votre téléphone",
    website: "https://fatihoptic.ma",

    badgesTitle: "Nos services",
    badges: [
      { label: "Examen de la vue", sub: "Bilan complet, mesure de la correction", icon: "eye" },
      { label: "Lunettes de vue", sub: "Large choix de montures et verres correcteurs", icon: "glasses" },
      { label: "Lunettes de soleil", sub: "Protection solaire, marques variées", icon: "sun" },
      { label: "Lentilles de contact", sub: "Adaptation et suivi", icon: "check" },
      { label: "Conseil visagisme", sub: "La monture qui correspond à votre visage", icon: "sparkle" },
      { label: "Réparation & ajustement", sub: "Service après-vente sur toutes montures", icon: "tool" }
    ],

    instagram: "fatih_optic", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "claire"
  },

  {
    // YOUNESS DK (Casablanca) — chauffeur privé 24h/24 (InDrive, Uber…), carte VisiTap standard noir & or — vraie carte client, ne pas supprimer
    slug: "youness-dk",
    firstName: "Youness",
    lastName: "DK",
    profession: "Chauffeur privé",
    company: "Casablanca · 24h/24",
    photo: "",
    description: "Chauffeur privé à Casablanca, disponible 24h/24 et 7j/7. Trajets en ville, aéroport et gares : un service ponctuel, sûr et confortable.",

    phone: "+212 7 00 00 06 43",
    email: "",
    address: "Casablanca, Maroc",
    mapsUrl: "",

    whatsapp: "+212700000643",
    whatsappLabel: "Réserver une course",
    whatsappSubtitle: "Sur WhatsApp, 24h/24",
    whatsappMessage: "Bonjour Youness, je voudrais réserver une course : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Youness dans votre téléphone",
    website: "",

    badgesTitle: "Mes services",
    badges: [
      { label: "Disponible 24h/24", sub: "Jour et nuit, 7j/7", icon: "clock" },
      { label: "Ponctuel", sub: "Toujours à l'heure", icon: "check" },
      { label: "Confort & sécurité", sub: "Conduite souple et prudente", icon: "shield" },
      { label: "Clients satisfaits", sub: "Un service sérieux et courtois", icon: "star" }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // NOVA KITCHEN (Marrakech) — Mustapha Zahouan, cuisines, menuiserie & décoration, carte VisiTap standard noir & or — vraie carte client, ne pas supprimer
    slug: "nova-kitchen",
    firstName: "Nova",
    lastName: "Kitchen",
    profession: "Cuisines · Menuiserie · Décoration",
    company: "Mustapha Zahouan · Marrakech",
    photo: "/photos/nova-kitchen.jpg",
    description: "Experts en conception et fabrication de cuisines et de menuiserie haut de gamme.\nNous transformons le bois en qualité, et vos idées en espaces pratiques et élégants.\nPrécision. Design. Savoir-faire.",

    phone: "+212 6 55 12 67 59",
    email: "",
    address: "Marrakech, Maroc",
    mapsUrl: "",

    whatsapp: "+212655126759",
    whatsappLabel: "Demander un devis",
    whatsappSubtitle: "Parlez-nous de votre projet",
    whatsappMessage: "Bonjour Nova Kitchen, j'ai un projet : ",
    servicesTitle: "Contact",
    actions: [
      { label: "Instagram", sub: "@nova_kutchen · nos réalisations", url: "https://www.instagram.com/nova_kutchen", icon: "instagram" }
    ],
    saveSubtitle: "Enregistrer Nova Kitchen dans votre téléphone",
    website: "",

    badgesTitle: "Nos services",
    badges: [
      { label: "Cuisines sur mesure", sub: "Conception et fabrication", icon: "home" },
      { label: "Dressings & placards", sub: "Rangements pensés pour vous", icon: "hanger" },
      { label: "Menuiserie", sub: "Bois travaillé avec précision", icon: "tool" },
      { label: "Décoration intérieure", sub: "Des espaces élégants et pratiques", icon: "sparkle" }
    ],
    chipGroups: [
      { title: "Pourquoi Nova Kitchen", items: ["Travail sur mesure", "Finitions soignées", "Matériaux de qualité", "Design moderne", "Respect des délais"] }
    ],

    instagram: "nova_kutchen", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // INSAR VAPE SHOP (Meknès, El Menzeh) — boutique de cigarettes électroniques — vraie carte client, ne pas supprimer
    slug: "insar-vape-shop",
    firstName: "Insar",
    lastName: "Vape Shop",
    profession: "Boutique de cigarettes électroniques",
    company: "El Menzeh · Meknès",
    photo: "/photos/insar-vape-shop.jpg",
    description: "Votre boutique vape à Meknès : cigarettes électroniques, e-liquides, puffs jetables et préparation de résistances et pods.\nDes produits de qualité et des conseils sur mesure, dans un accueil chaleureux.",

    phone: "+212 6 65 01 57 16",
    email: "elbazhicham01@gmail.com",
    address: "Rue Safi, Passage Nahid, El Menzeh, Meknès",
    mapsUrl: "https://maps.app.goo.gl/X2uhcBXzVxQjUnwd6",

    whatsapp: "+212665015716",
    whatsappLabel: "Commander sur WhatsApp",
    whatsappSubtitle: "Disponibilité, saveurs, prix",
    whatsappMessage: "Bonjour Insar Vape Shop, je voudrais des informations sur : ",
    actions: [
      { label: "Instagram", sub: "@insar_vape_shop", url: "https://www.instagram.com/insar_vape_shop", icon: "instagram" }
    ],
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Insar Vape Shop dans votre téléphone",
    website: "",

    hours: [
      { days: "Lundi – Dimanche (7j/7)", time: "10h30 – 22h30" }
    ],
    badgesTitle: "Nos services",
    badges: [
      { label: "Cigarettes électroniques", sub: "Appareils et kits pour tous", icon: "bag" },
      { label: "Résistances & pods", sub: "Préparation sur place", icon: "tool" },
      { label: "E-liquides", sub: "Large choix de saveurs", icon: "drop" },
      { label: "Puffs jetables", sub: "Les modèles du moment", icon: "sparkle" }
    ],
    chipGroups: [
      { title: "Pourquoi Insar Vape", items: ["Clients satisfaits", "Produits de qualité", "Accueil chaleureux", "Conseils personnalisés", "Large choix de saveurs"] }
    ],

    instagram: "insar_vape_shop", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit"
  },
  {
    // EL ALAMI (Fès) — meubles neufs et d'occasion, carte verte émeraude, bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "el-alami",
    firstName: "El Alami",
    lastName: "",
    nameAr: "العلمي",
    profession: "Achat & vente de meubles · Fès",
    company: "Meubles de maison neufs et d'occasion",
    photo: "/photos/el-alami.jpg",
    description: "Achat et vente de tous types de meubles de maison, neufs et d'occasion : salons, chambres, salles à manger, buffets, lits et matelas.\nVenez nous voir à Souk Nakhil, Fès.",

    phone: "+212 6 90 68 01 63",
    email: "",
    address: "Souk Nakhil, Hafat Moulay Idriss, Zenka 12 – Fès",
    mapsUrl: "https://maps.app.goo.gl/RHs9PW5aERvVWbrv6",

    whatsapp: "+212690680163",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappSubtitle: "Prix, disponibilité, photos",
    whatsappMessage: "Bonjour, je voudrais des informations sur vos meubles : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",

    badgesTitle: "Nos services",
    badges: [
      { label: "Vente de meubles", sub: "neufs et d'occasion", icon: "bag" },
      { label: "Achat de meubles", sub: "nous rachetons vos meubles", icon: "cash" },
      { label: "Salons & chambres", sub: "tous les styles", icon: "bed" },
      { label: "Salles à manger", sub: "tables, chaises, buffets", icon: "box" }
    ],

    galleryTitle: "Nos meubles",
    gallery: [
      { src: "/photos/el-alami/1.jpg", caption: "Salon moderne en velours" },
      { src: "/photos/el-alami/2.jpg", caption: "Lit design capitonné" },
      { src: "/photos/el-alami/3.jpg", caption: "Chambre en bois et doré" },
      { src: "/photos/el-alami/4.jpg", caption: "Salon d'angle" },
      { src: "/photos/el-alami/5.jpg", caption: "Table et chaises" },
      { src: "/photos/el-alami/6.jpg", caption: "Buffet laqué" },
      { src: "/photos/el-alami/7.jpg", caption: "Salon marocain de luxe" },
      { src: "/photos/el-alami/8.jpg", caption: "Lits et matelas" }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "emeraude",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "العلمي",
        lastName: "",
        nameAr: "El Alami",
        profession: "بيع وشراء الأثاث · فاس",
        company: "الأثاث المنزلي الجديد والمستعمل",
        description: "بيع وشراء جميع أنواع الأثاث المنزلية المستعملة والجديدة: صالونات، غرف النوم، غرف الأكل، بوفيهات، أسرّة وأفرشة.\nمرحبا بكم في سوق النخيل، فاس.",
        address: "فاس، سوق النخيل، حافة مولاي ادريس، الزنقة ⁦12⁩",
        whatsappLabel: "راسلنا على واتساب",
        whatsappSubtitle: "الأثمنة، التوفر، الصور",
        whatsappMessage: "السلام عليكم، أريد معلومات عن الأثاث: ",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ الرقم في هاتفك",
        badgesTitle: "خدماتنا",
        badges: [
          { label: "بيع الأثاث", sub: "جديد ومستعمل", icon: "bag" },
          { label: "شراء الأثاث", sub: "نشتري أثاثكم", icon: "cash" },
          { label: "صالونات وغرف نوم", sub: "جميع الأنماط", icon: "bed" },
          { label: "غرف الأكل", sub: "طاولات، كراسي، بوفيهات", icon: "box" }
        ],
        galleryTitle: "أثاثنا",
        gallery: [
          { src: "/photos/el-alami/1.jpg", caption: "صالون عصري من القطيفة" },
          { src: "/photos/el-alami/2.jpg", caption: "سرير عصري مبطن" },
          { src: "/photos/el-alami/3.jpg", caption: "غرفة نوم من الخشب والذهبي" },
          { src: "/photos/el-alami/4.jpg", caption: "صالون زاوية" },
          { src: "/photos/el-alami/5.jpg", caption: "طاولة وكراسي" },
          { src: "/photos/el-alami/6.jpg", caption: "بوفيه" },
          { src: "/photos/el-alami/7.jpg", caption: "صالون مغربي فاخر" },
          { src: "/photos/el-alami/8.jpg", caption: "أسرّة وأفرشة" }
        ]
      }
    }
  },

  {
    // SVRMX — 3D artist & game developer, carte photo + lignes ondulées cuivre (design fourni par le client) — vraie carte client, ne pas supprimer
    slug: "svrmx",
    firstName: "SvrMx",
    lastName: "",
    profession: "3D Artist • Game Developer",
    company: "Create • Build • Imagine",
    photo: "/photos/svrmx.jpg",
    description: "Artiste 3D et développeur de jeux vidéo passionné, je donne vie à vos idées avec des créations 3D soignées et des jeux immersifs.\nUn travail professionnel, créatif et livré dans les délais.\nDécouvrez mon portfolio sur 3DSvrMx.com.",

    phone: "+212 6 73 45 58 88",
    email: "",
    address: "",
    website: "",

    whatsapp: "+212673455888",
    whatsappLabel: "Me contacter sur WhatsApp",
    whatsappSubtitle: "Projets, collaborations, devis",
    whatsappMessage: "Bonjour SvrMx, je viens de votre carte et je voudrais vous parler d'un projet : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer SvrMx dans votre téléphone",

    actions: [
      { label: "Voir mon portfolio", sub: "3DSvrMx.com", url: "https://3dsvrmx.com/", icon: "globe" }
    ],

    badgesTitle: "Ce que je fais",
    badges: [
      { label: "Artiste 3D", sub: "modélisation & rendu", icon: "camera" },
      { label: "Game Developer", sub: "création de jeux vidéo", icon: "code" }
    ],
    chipGroups: [
      { title: "Pourquoi travailler avec SvrMx", items: ["Travail professionnel", "Clients satisfaits", "Rendus de haute qualité", "Créativité & sens du détail", "Respect des délais", "À l'écoute de vos idées"] }
    ],

    instagram: "", facebook: "https://www.facebook.com/share/1Zv8DNRb3R/", tiktok: "hichamsvr", linkedin: "", youtube: "https://youtube.com/@svrmx", x: "", pinterest: "https://pin.it/6Y9xsCBu9", snapchat: "",
    otherSocials: [
      { label: "ArtStation", url: "https://www.artstation.com/hichamsvr", icon: "camera" },
      { label: "Sketchfab", url: "https://sketchfab.com/HichamSvr/models", icon: "globe" },
      { label: "Fab", url: "https://www.fab.com/sellers/SvrMx", icon: "bag" }
    ],
    theme: "noir"
  },

  {
    // TRAITEUR EL MABROUKI (Fès) — أفراح المبروكي, Chez Youssef — bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "traiteur-el-mabrouki",
    firstName: "Traiteur El Mabrouki",
    lastName: "",
    nameAr: "أفراح المبروكي",
    profession: "Organisation · Réception · Événement",
    company: "Chez Youssef · Fès et partout au Maroc",
    photo: "/photos/traiteur-el-mabrouki.jpg",
    description: "Organisation et préparation de vos fêtes de luxe : mariages, réceptions et tous vos événements.\nSalles mobiles et location de tout le matériel pour vos fêtes.\nÀ Fès et partout au Maroc.",

    phone: "+212 6 44 20 51 70",
    phone2: "+212 6 64 47 03 26",
    email: "",
    address: "Avenue Hay Drissi, Al Morabitin – Fès",
    mapsUrl: "https://maps.app.goo.gl/5YpjLHEfZDcFYibD9",

    whatsapp: "+212644205170",
    whatsappLabel: "Réserver sur WhatsApp",
    whatsappSubtitle: "Devis, disponibilités, menus",
    whatsappMessage: "Bonjour Traiteur El Mabrouki, je voudrais un devis pour un événement : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    actions: [
      { label: "Instagram", sub: "@yossef_el_mabrouki", url: "https://www.instagram.com/yossef_el_mabrouki", icon: "instagram" }
    ],

    badgesTitle: "Nos services",
    badges: [
      { label: "Mariages", sub: "organisation complète", icon: "star" },
      { label: "Réceptions & fêtes", sub: "tous vos événements", icon: "calendar" },
      { label: "Salles mobiles", sub: "installées chez vous", icon: "home" },
      { label: "Location de matériel", sub: "tout pour vos fêtes", icon: "box" }
    ],
    chipGroups: [
      { title: "Pourquoi El Mabrouki", items: ["Service de luxe", "Cuisine raffinée", "Équipe professionnelle", "Fès et partout au Maroc", "Clients satisfaits"] }
    ],

    galleryAtEnd: true,
    galleryTitle: "Nos réalisations",
    gallery: [
      { src: "/photos/traiteur-el-mabrouki/1.jpg", caption: "Mariage de luxe" },
      { src: "/photos/traiteur-el-mabrouki/2.jpg", caption: "Service du thé" },
      { src: "/photos/traiteur-el-mabrouki/3.jpg", caption: "Accueil de vos invités" },
      { src: "/photos/traiteur-el-mabrouki/4.jpg", caption: "Avec notre équipe" },
      { src: "/photos/traiteur-el-mabrouki/5.jpg", caption: "Notre équipe" },
      { src: "/photos/traiteur-el-mabrouki/6.jpg", caption: "Notre enseigne" },
      { src: "/photos/traiteur-el-mabrouki/7.jpg", caption: "Dans nos salles" },
      { src: "/photos/traiteur-el-mabrouki/8.jpg", caption: "Le service traditionnel du thé" }
    ],

    instagram: "yossef_el_mabrouki", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "أفراح المبروكي",
        lastName: "",
        nameAr: "Traiteur El Mabrouki",
        profession: "تنظيم · استقبال · مناسبات",
        company: "عند يوسف · فاس وجميع أنحاء المغرب",
        description: "تنظيم وتجهيز حفلاتكم الفاخرة: الأعراس، الحفلات وجميع المناسبات.\nقاعات متنقلة وكراء جميع لوازم الأفراح والمناسبات.\nفي فاس وفي جميع أنحاء المغرب.",
        address: "فاس، شارع حي الدريسي، المرابطين",
        whatsappLabel: "احجز عبر واتساب",
        whatsappSubtitle: "عرض الأثمنة، المواعيد، القوائم",
        whatsappMessage: "السلام عليكم، أريد عرض ثمن لمناسبة: ",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ الرقم في هاتفك",
        badgesTitle: "خدماتنا",
        badges: [
          { label: "الأعراس", sub: "تنظيم شامل", icon: "star" },
          { label: "الحفلات والمناسبات", sub: "جميع مناسباتكم", icon: "calendar" },
          { label: "قاعات متنقلة", sub: "تُنصب عندكم", icon: "home" },
          { label: "كراء اللوازم", sub: "كل ما تحتاجه حفلتكم", icon: "box" }
        ],
        chipGroups: [
          { title: "لماذا المبروكي", items: ["خدمة فاخرة", "طبخ راقٍ", "فريق محترف", "فاس وجميع أنحاء المغرب", "زبناء راضون"] }
        ],
        galleryTitle: "أعمالنا",
        gallery: [
          { src: "/photos/traiteur-el-mabrouki/1.jpg", caption: "عرس فاخر" },
          { src: "/photos/traiteur-el-mabrouki/2.jpg", caption: "تقديم الشاي" },
          { src: "/photos/traiteur-el-mabrouki/3.jpg", caption: "استقبال الضيوف" },
          { src: "/photos/traiteur-el-mabrouki/4.jpg", caption: "مع فريقنا" },
          { src: "/photos/traiteur-el-mabrouki/5.jpg", caption: "فريقنا" },
          { src: "/photos/traiteur-el-mabrouki/6.jpg", caption: "شعارنا" },
          { src: "/photos/traiteur-el-mabrouki/7.jpg", caption: "في قاعاتنا" },
          { src: "/photos/traiteur-el-mabrouki/8.jpg", caption: "الخدمة التقليدية للشاي" }
        ]
      }
    }
  },

  {
    // NEGAFA MAISON IBDESIGN (Casablanca, Sidi Bernoussi) — negafa & nekacha, carte émeraude « caftan » — vraie carte client, ne pas supprimer
    slug: "negafa-maison-ibdesign",
    firstName: "Negafa Maison Ibdesign",
    lastName: "",
    profession: "Negafa · Nekacha",
    company: "For every event",
    photo: "/photos/negafa-maison-ibdesign.jpg",
    description: "Habillage de la mariée, henné et créations sur mesure pour vos plus beaux jours : henna day, mariage, fiançailles, Tyafer prestige…\nAccessoires, tableaux personnalisés, verres et bougies de mariage.\nÀ Casablanca, Sidi Bernoussi.",

    phone: "+212 7 62 29 73 28",
    email: "",
    address: "Quartier El Maâgiz, près du terminus du tram – Sidi Bernoussi, Casablanca",
    mapsUrl: "https://maps.app.goo.gl/vq9wDtFYEYS4hX4g6",

    whatsapp: "+212762297328",
    whatsappLabel: "Réserver sur WhatsApp",
    whatsappSubtitle: "Disponibilités, tenues, prestations",
    whatsappMessage: "Bonjour Negafa Maison Ibdesign, je voudrais des informations pour mon événement : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    actions: [
      { label: "Instagram", sub: "@negafa_ibdesign", url: "https://www.instagram.com/negafa_ibdesign", icon: "instagram" }
    ],

    badgesTitle: "Nos prestations",
    badges: [
      { label: "Negafa", sub: "habillage de la mariée", icon: "star" },
      { label: "Nekacha", sub: "henné traditionnel", icon: "heart" },
      { label: "Accessoires", sub: "henna day, mariage, fiançailles", icon: "bag" },
      { label: "Tyafer prestige", sub: "présentations de cadeaux", icon: "box" },
      { label: "Tableaux personnalisés", sub: "créations sur mesure", icon: "camera" },
      { label: "Verres & bougies", sub: "personnalisés pour le mariage", icon: "calendar" }
    ],
    chipGroups: [
      { title: "Pourquoi Maison Ibdesign", items: ["Mariées sublimées", "Tenues de prestige", "Créations sur mesure", "Équipe professionnelle", "Clientes satisfaites"] }
    ],

    galleryAtEnd: true,
    galleryTitle: "Nos réalisations",
    gallery: [
      { src: "/photos/negafa-maison-ibdesign/1.jpg", caption: "Mariée en caftan vert & perles" },
      { src: "/photos/negafa-maison-ibdesign/2.jpg", caption: "Caftan bordeaux brodé or" },
      { src: "/photos/negafa-maison-ibdesign/3.jpg", caption: "Bijoux & tenue traditionnelle" },
      { src: "/photos/negafa-maison-ibdesign/4.jpg", caption: "Henné · Nekacha" },
      { src: "/photos/negafa-maison-ibdesign/5.jpg", caption: "Décoration henna day" },
      { src: "/photos/negafa-maison-ibdesign/6.jpg", caption: "Bougies & verres personnalisés" },
      { src: "/photos/negafa-maison-ibdesign/7.jpg", caption: "Décoration en velours vert" }
    ],

    instagram: "negafa_ibdesign", facebook: "https://www.facebook.com/share/1BkLVRJL9g/", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "emeraude"
  },

  {
    // YASSINE DIAGNOSTIC (Casablanca) — diagnostic auto & programmation de clés, carte bleu nuit avec mécanicien — vraie carte client, ne pas supprimer
    slug: "yassine-diagnostic",
    firstName: "Yassine",
    lastName: "",
    profession: "Diagnostic auto · Clés & programmation",
    company: "Électronique automobile · Casablanca",
    photo: "/photos/yassine-diagnostic.jpg",
    description: "Diagnostic automobile, programmation de clés et télécommandes, électronique moteur.\nUn travail rapide, précis et soigné, toutes marques.\nÀ Casablanca.",

    phone: "+212 6 22 57 73 53",
    email: "",
    address: "Casablanca",
    mapsUrl: "https://maps.app.goo.gl/YzQUCCuq2gvbDma66",

    whatsapp: "+212699178526",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappSubtitle: "Diagnostic, clés, rendez-vous",
    whatsappMessage: "Bonjour Yassine, je voudrais un renseignement pour ma voiture : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",

    badgesTitle: "Nos services",
    badges: [
      { label: "Diagnostic automobile", sub: "toutes marques", icon: "car" },
      { label: "Programmation clés auto", sub: "clés & télécommandes", icon: "key" },
      { label: "Immo off · calculateur", sub: "électronique moteur", icon: "tool" },
      { label: "FAP / EGR · TPMS", sub: "valves de pneus", icon: "wrench" }
    ],
    chipGroups: [
      { title: "Pourquoi Yassine", items: ["Travail précis", "Matériel professionnel", "Toutes marques", "Rapide & fiable", "Clients satisfaits"] }
    ],

    instagram: "", facebook: "https://www.facebook.com/share/1FY6KfebCx/", tiktok: "user7987429413803", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit"
  },

  {
    // YLHAM ELEGANT (Abu Dhabi, EAU) — haute couture marocaine, caftans & gandouras, carte ivoire « Boutique » — vraie carte client, ne pas supprimer
    slug: "ylham-elegant",
    lang: "en",
    i18n: { en: {} },
    firstName: "Ylham Elegant",
    lastName: "",
    profession: "Moroccan Haute Couture",
    company: "Atelier Ylham Elegant · Abu Dhabi",
    photo: "/photos/ylham-elegant.jpg",
    description: "Caftans & gandouras, designed and handcrafted in Morocco by Atelier Ylham Elegant.\nVelvet, silk and fine embroidery: each piece is made by hand with the art of Moroccan couture.\nBased in Abu Dhabi, delivered all across the UAE.",

    phone: "",
    email: "",
    address: "",
    mapsUrl: "",

    whatsapp: "",
    servicesTitle: "Contact",
    website: "",
    actions: [
      { label: "Order on Instagram", sub: "@ylham_elegant · send us a message", url: "https://www.instagram.com/ylham_elegant", icon: "instagram" }
    ],

    galleryTitle: "Our creations",
    gallery: [
      { src: "/photos/ylham-elegant/1.jpg", caption: "Sage silk caftan, hand-braided Sfifa, Zouak Lamaalem & gold brooch" },
      { src: "/photos/ylham-elegant/2.jpg", caption: "Burgundy velvet caftan, gold embroidery" }
    ],

    badgesTitle: "Our craft",
    badges: [
      { label: "Caftans", sub: "Moroccan haute couture", icon: "star" },
      { label: "Gandouras", sub: "elegant everyday wear", icon: "heart" },
      { label: "Handcrafted in Morocco", sub: "sfifa, aakad & embroidery", icon: "tool" },
      { label: "UAE delivery", sub: "all across the Emirates", icon: "box" }
    ],
    chipGroups: [
      { title: "Why Ylham Elegant", items: ["Handmade artistry", "Noble fabrics", "Fine embroidery", "Made in Morocco", "Delivered to all Emirates"] }
    ],

    instagram: "ylham_elegant", facebook: "", tiktok: "ylhamelegant7", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "ivoire"
  },

  {
    // BIJOUTERIE MARDY (Fès, Montfleuri 1) — bijouterie or 18 carats, gérant Jaouad Mardy, bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "bijouterie-mardy",
    firstName: "Bijouterie Mardy",
    lastName: "",
    nameAr: "مجوهرات مرضي",
    profession: "Bijouterie · Or 18 carats",
    company: "Jaouad Mardy · Gérant",
    photo: "/photos/bijouterie-mardy.jpg",
    description: "Bijoux en or 18 carats : or beldi et or romi, bagues, bracelets, chaînes, colliers et parures.\nDes produits garantis, un service après-vente et votre satisfaction avant tout.\nBienvenue à Montfleuri 1, Fès.",

    phone: "+212 6 67 01 24 07",
    email: "",
    address: "N° 198, Rue Al Manama, Montfleuri 1, près de Kissariat Al Oumara – Fès",
    mapsUrl: "https://maps.google.com/?q=34.015152,-4.986870",

    whatsapp: "+212667012407",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappSubtitle: "Prix, modèles, disponibilité",
    whatsappMessage: "Bonjour Bijouterie Mardy, je voudrais des informations sur vos bijoux : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    actions: [
      { label: "Instagram", sub: "@bijouterie_jawad_mardy · nos nouveautés", url: "https://www.instagram.com/bijouterie_jawad_mardy", icon: "instagram" }
    ],

    badgesTitle: "Notre bijouterie",
    badges: [
      { label: "Or 18 carats", sub: "uniquement de l'or 18 K", icon: "sparkle" },
      { label: "Or beldi & or romi", sub: "traditionnel et moderne", icon: "star" },
      { label: "Produits garantis", sub: "garantie sur nos bijoux", icon: "shield" },
      { label: "Service après-vente", sub: "toujours à votre écoute", icon: "tool" }
    ],
    chipGroups: [
      { title: "Votre satisfaction, notre priorité", items: ["Bagues", "Bracelets", "Chaînes & gourmettes", "Colliers & parures"] }
    ],

    galleryAtEnd: true,
    galleryTitle: "Notre bijouterie en images",
    gallery: [
      { src: "/photos/bijouterie-mardy/1.jpg", caption: "Notre boutique à Montfleuri 1, Fès" },
      { src: "/photos/bijouterie-mardy/2.jpg", caption: "Colliers, parures et bracelets en or 18 carats" },
      { src: "/photos/bijouterie-mardy/3.jpg", caption: "Bagues, chaînes et gourmettes" },
      { src: "/photos/bijouterie-mardy/4.jpg", caption: "Notre vitrine" },
      { src: "/photos/bijouterie-mardy/5.jpg", caption: "Or beldi et or romi" }
    ],

    instagram: "bijouterie_jawad_mardy", facebook: "https://www.facebook.com/share/v/1FUqdbTDNr/", tiktok: "bijouterie_jawad1", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "ivoire",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "مجوهرات مرضي",
        lastName: "",
        nameAr: "Bijouterie Mardy",
        profession: "مجوهرات · ذهب عيار 18",
        company: "جواد مرضي · المسير",
        description: "مجوهرات من الذهب عيار 18: الذهب البلدي والذهب الرومي، خواتم، دمالج، سلاسل، قلادات وأطقم.\nمنتجات مضمونة، خدمة ما بعد البيع، ورضاكم أولويتنا.\nمرحبا بكم في مونفلوري 1، فاس.",
        address: "فاس، مونفلوري 1، شارع المنامة رقم ⁦198⁩، قرب قيسارية الأمراء",
        whatsappLabel: "راسلنا على واتساب",
        whatsappSubtitle: "الأثمنة، الموديلات، التوفر",
        whatsappMessage: "السلام عليكم، أريد معلومات عن المجوهرات: ",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ الرقم في هاتفك",
        actions: [
          { label: "إنستغرام", sub: "@bijouterie_jawad_mardy · جديدنا", url: "https://www.instagram.com/bijouterie_jawad_mardy", icon: "instagram" }
        ],
        badgesTitle: "مجوهراتنا",
        badges: [
          { label: "ذهب عيار 18", sub: "الذهب عيار 18 فقط", icon: "sparkle" },
          { label: "الذهب البلدي والرومي", sub: "تقليدي وعصري", icon: "star" },
          { label: "منتجات مضمونة", sub: "ضمان على مجوهراتنا", icon: "shield" },
          { label: "خدمة ما بعد البيع", sub: "دائما في خدمتكم", icon: "tool" }
        ],
        galleryTitle: "مجوهراتنا بالصور",
        gallery: [
          { src: "/photos/bijouterie-mardy/1.jpg", caption: "محلنا في مونفلوري 1، فاس" },
          { src: "/photos/bijouterie-mardy/2.jpg", caption: "قلادات وأطقم ودمالج من الذهب عيار 18" },
          { src: "/photos/bijouterie-mardy/3.jpg", caption: "خواتم وسلاسل" },
          { src: "/photos/bijouterie-mardy/4.jpg", caption: "واجهة المحل" },
          { src: "/photos/bijouterie-mardy/5.jpg", caption: "الذهب البلدي والذهب الرومي" }
        ],
        chipGroups: [
          { title: "رضاكم أولويتنا", items: ["خواتم", "دمالج", "سلاسل", "قلادات وأطقم"] }
        ]
      }
    }
  },

  {
    // BIJOUTERIE SBAAI (Kénitra, Kissariat El Mellah) — achat, vente, réparation or & argent, bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "bijouterie-sbaai",
    firstName: "Bijouterie Sbaai",
    lastName: "",
    nameAr: "مجوهرات السباعي",
    profession: "Bijouterie · Or & argent",
    company: "Kissariat El Mellah · Kénitra",
    photo: "/photos/bijouterie-sbaai.jpg",
    description: "Achat, vente et réparation de l'or et de l'argent.\nPerçage d'oreilles et façonnage de l'agate.\nBienvenue à Kissariat El Mellah, Kénitra.",

    phone: "+212 6 61 22 73 07",
    email: "",
    address: "Kissariat El Mellah, Kénitra",
    mapsUrl: "https://maps.app.goo.gl/KaA11H47d6ciJ7Tp7",

    whatsapp: "+212661227307",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappSubtitle: "Prix, modèles, réparation",
    whatsappMessage: "Bonjour Bijouterie Sbaai, je voudrais des informations : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    actions: [
      { label: "Instagram", sub: "@bijouteriesbaai · nos bijoux", url: "https://www.instagram.com/bijouteriesbaai", icon: "instagram" }
    ],

    featureImage: "/photos/bijouterie-sbaai/affiche.jpg",
    featureAlt: "Bijouterie Sbaai — مجوهرات السباعي",

    badgesTitle: "Nos services",
    badges: [
      { label: "Vente", sub: "bijoux en or et en argent", icon: "sparkle" },
      { label: "Achat", sub: "or et argent", icon: "cash" },
      { label: "Réparation", sub: "tous types de bijoux", icon: "tool" },
      { label: "Perçage d'oreilles", sub: "et façonnage de l'agate", icon: "star" }
    ],

    galleryAtEnd: true,
    galleryTitle: "Nos créations & notre savoir-faire",
    gallery: [
      { src: "/photos/bijouterie-sbaai/6.jpg", caption: "Collier de perles et pendentif doré" },
      { src: "/photos/bijouterie-sbaai/7.jpg", caption: "Bracelet bleu et maillons dorés" },
      { src: "/photos/bijouterie-sbaai/8.jpg", caption: "Collier de perles torsadé" },
      { src: "/photos/bijouterie-sbaai/9.jpg", caption: "Collier de perles multicolores" },
      { src: "/photos/bijouterie-sbaai/10.jpg", caption: "Parure perles et pierres vertes" },
      { src: "/photos/bijouterie-sbaai/5.jpg", caption: "Notre boutique à Kissariat El Mellah" },
      { src: "/photos/bijouterie-sbaai/3.jpg", caption: "Réparation d'une gourmette en or" },
      { src: "/photos/bijouterie-sbaai/2.jpg", caption: "Soudure d'une bague" },
      { src: "/photos/bijouterie-sbaai/4.jpg", caption: "Réparation d'une chaîne" },
      { src: "/photos/bijouterie-sbaai/1.jpg", caption: "Travail à l'atelier" }
    ],

    instagram: "bijouteriesbaai", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "ivoire",

    editable: true,                     // espace de modification (/modifier) — ouvert le 22 déc. 2026
    lang: "fr",
    i18n: {
      ar: {
        firstName: "مجوهرات السباعي",
        lastName: "",
        nameAr: "Bijouterie Sbaai",
        profession: "مجوهرات · ذهب وفضة",
        company: "قيسارية الملاح · القنيطرة",
        description: "بيع، شراء، وإصلاح الذهب والفضة.\nثقب الأذنين وتشكيل العقيق.\nمرحبا بكم في قيسارية الملاح، القنيطرة.",
        address: "قيسارية الملاح، القنيطرة",
        whatsappLabel: "راسلنا على واتساب",
        whatsappSubtitle: "الأثمنة، الموديلات، الإصلاح",
        whatsappMessage: "السلام عليكم، أريد معلومات: ",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ الرقم في هاتفك",
        actions: [
          { label: "إنستغرام", sub: "@bijouteriesbaai · مجوهراتنا", url: "https://www.instagram.com/bijouteriesbaai", icon: "instagram" }
        ],
        badgesTitle: "خدماتنا",
        badges: [
          { label: "بيع", sub: "مجوهرات الذهب والفضة", icon: "sparkle" },
          { label: "شراء", sub: "الذهب والفضة", icon: "cash" },
          { label: "إصلاح", sub: "جميع أنواع المجوهرات", icon: "tool" },
          { label: "ثقب الأذنين", sub: "وتشكيل العقيق", icon: "star" }
        ],
        galleryTitle: "إبداعاتنا وحرفتنا",
        gallery: [
          { src: "/photos/bijouterie-sbaai/6.jpg", caption: "قلادة لؤلؤ بقلادة ذهبية" },
          { src: "/photos/bijouterie-sbaai/7.jpg", caption: "سوار أزرق بحلقات ذهبية" },
          { src: "/photos/bijouterie-sbaai/8.jpg", caption: "قلادة لؤلؤ مجدولة" },
          { src: "/photos/bijouterie-sbaai/9.jpg", caption: "قلادة بخرز ملون" },
          { src: "/photos/bijouterie-sbaai/10.jpg", caption: "طقم لؤلؤ بأحجار خضراء" },
          { src: "/photos/bijouterie-sbaai/5.jpg", caption: "محلنا في قيسارية الملاح" },
          { src: "/photos/bijouterie-sbaai/3.jpg", caption: "إصلاح سلسلة ذهبية" },
          { src: "/photos/bijouterie-sbaai/2.jpg", caption: "لحام خاتم" },
          { src: "/photos/bijouterie-sbaai/4.jpg", caption: "إصلاح سلسلة" },
          { src: "/photos/bijouterie-sbaai/1.jpg", caption: "العمل في الورشة" }
        ]
      }
    }
  },

  {
    // SIMOHAMMED EL FOUNTI (Tanger) — saxophoniste & trompettiste, tous événements partout au Maroc — vraie carte client, ne pas supprimer
    slug: "simohammed-el-founti",
    firstName: "Simohammed",
    lastName: "El Founti",
    profession: "Saxophoniste · Trompettiste",
    company: "Founti Sax · Tanger, Maroc",
    photo: "/photos/simohammed-el-founti.jpg",
    description: "Saxophone et trompette en live pour sublimer vos événements.\nMariages, réceptions, ouvertures, soirées, galas, etc. Partout au Maroc.\nRéservations par WhatsApp ou par e-mail.",

    phone: "+212 6 25 33 19 08",
    email: "simohammedelfounti@gmail.com",
    address: "Tanger · disponible partout au Maroc",
    mapsUrl: "",

    whatsapp: "",
    servicesTitle: "Réservations",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    // Ordre demandé : Instagram, WhatsApp, YouTube (WhatsApp en bouton pour respecter l'ordre)
    actions: [
      { label: "Instagram", sub: "simohammedelfounti · vidéos de mes prestations", url: "https://www.instagram.com/simohammedelfounti", icon: "instagram" },
      { label: "Réserver sur WhatsApp", sub: "Date, lieu et type d'événement", url: "https://wa.me/212625331908?text=Bonjour%20Simohammed%2C%20je%20souhaite%20vous%20r%C3%A9server%20pour%20un%20%C3%A9v%C3%A9nement%20%3A%20", icon: "whatsapp" },
      { label: "Écouter sur YouTube", sub: "Hallelujah (sax cover) et plus encore", url: "https://www.youtube.com/@simohammedelfounti", icon: "youtube" }
    ],

    featureImage: "/photos/simohammed-el-founti/scene.jpg",
    featureAlt: "Saxophone sur scène",

    badgesTitle: "Ce que je propose",
    badges: [
      { label: "Saxophone", sub: "en live, tous styles", icon: "star" },
      { label: "Trompette", sub: "pour vos moments forts", icon: "sparkle" },
      { label: "Tous événements", sub: "privés et professionnels", icon: "calendar" },
      { label: "Partout au Maroc", sub: "basé à Tanger", icon: "car" }
    ],
    chipGroups: [
      { title: "Tous vos événements", items: ["Mariages", "Réceptions", "Ouvertures", "Soirées", "Galas", "etc."] }
    ],

    instagram: "simohammedelfounti", facebook: "", tiktok: "simohammedelfount", linkedin: "", youtube: "https://www.youtube.com/@simohammedelfounti", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    editable: true,                     // espace de modification (/modifier) — ouvert le 22 déc. 2026
    theme: "noir"
  },

  {
    // SAMIR CARS (Lahcen Samir) — location de voitures & transport touristique, aéroport Mohammed V, Casablanca — vraie carte client, ne pas supprimer
    slug: "samir-cars",
    firstName: "Samir",
    lastName: "Cars",
    profession: "Transport touristique · Location de voitures",
    company: "Aéroport Mohammed V · Casablanca",
    photo: "/photos/samir-cars.jpg",
    description: "Transport touristique et location de voitures à Casablanca, au départ de l'aéroport Mohammed V.\nRéservation simple et rapide sur WhatsApp.",

    phone: "+212 6 88 80 53 28",
    email: "samirlahcen92@gmail.com",
    address: "Aéroport Mohammed V, Casablanca",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=A%C3%A9roport+Mohammed+V+Casablanca",

    whatsapp: "+212688805328",
    whatsappLabel: "Réserver sur WhatsApp",
    whatsappSubtitle: "Voiture, transfert ou excursion",
    whatsappMessage: "Bonjour Samir Cars, je souhaite réserver : ",
    servicesTitle: "Réservations",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",

    // Ordre : 1) Transport touristique (texte + véhicules) 2) Location de voitures (texte + points forts)
    companiesTitle: "Transport touristique",
    companies: [
      { name: "Transferts, excursions et visites", text: "Voyagez à Casablanca en tout confort, avec un chauffeur à votre écoute : transferts entre l'aéroport Mohammed V et la ville, trajets d'une ville à l'autre, excursions et sorties à Casablanca, visites des monuments et des lieux phares de la ville.", tags: ["Transferts aéroport", "Entre villes", "Excursions", "Visites de Casablanca"] }
    ],

    galleryTitle: "Nos véhicules",
    gallery: [
      { src: "/photos/samir-cars/2.jpg", caption: "SUV familial 7 places" },
      { src: "/photos/samir-cars/1.jpg", caption: "Berline confort" },
      { src: "/photos/samir-cars/3.jpg", caption: "Van pour groupes et transferts" }
    ],

    badgesTitle: "Location de voitures",
    badgesIntro: "Location de voitures à Casablanca : plusieurs modèles disponibles, des véhicules garantis et bien entretenus, un personnel sérieux et accueillant. Nos clients sont satisfaits, et c'est notre fierté.",
    badges: [
      { label: "Plusieurs voitures", sub: "au choix selon vos besoins", icon: "car" },
      { label: "Véhicules garantis", sub: "qualité et entretien", icon: "shield" },
      { label: "Personnel sérieux", sub: "accueil professionnel", icon: "heart" },
      { label: "Clients satisfaits", sub: "un service de confiance", icon: "star" }
    ],

    fleetTitle: "Nos voitures de location",
    fleet: [
      { img: "/photos/samir-cars/clio.jpg", label: "Renault Clio", sub: "citadine économique" },
      { img: "/photos/samir-cars/tucson.jpg", label: "Hyundai Tucson", sub: "SUV confortable" },
      { img: "/photos/samir-cars/troc.jpg", label: "Volkswagen T-Roc", sub: "SUV compact" },
      { img: "/photos/samir-cars/tiguan.jpg", label: "Volkswagen Tiguan", sub: "SUV familial" },
      { img: "/photos/samir-cars/touareg.jpg", label: "Volkswagen Touareg", sub: "SUV haut de gamme" }
    ],

    instagram: "lahcen1091", facebook: "https://www.facebook.com/share/1FKSKE3agJ/", tiktok: "lahcensamir1", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "samirlehcen18",
    otherSocials: [],
    theme: "nuit",

    editable: true,                     // espace de modification (/modifier) — ouvert le 22 déc. 2026
    lang: "fr",
    i18n: {
      en: {
        profession: "Tourist transport · Car rental",
        company: "Mohammed V Airport · Casablanca",
        description: "Tourist transport and car rental in Casablanca, from Mohammed V Airport.\nQuick and easy booking on WhatsApp.",
        address: "Mohammed V Airport, Casablanca",
        whatsappLabel: "Book on WhatsApp",
        whatsappSubtitle: "Car, transfer or excursion",
        whatsappMessage: "Hello Samir Cars, I would like to book: ",
        servicesTitle: "Bookings",
        saveSubtitle: "Save the number to your phone",
        companiesTitle: "Tourist transport",
        companies: [
          { name: "Transfers, excursions and tours", text: "Travel around Casablanca in comfort, with an attentive driver: transfers between Mohammed V Airport and the city, trips from one city to another, excursions and outings in Casablanca, visits to the city's monuments and landmarks.", tags: ["Airport transfers", "City to city", "Excursions", "Casablanca tours"] }
        ],
        galleryTitle: "Our vehicles",
        gallery: [
          { src: "/photos/samir-cars/2.jpg", caption: "7-seat family SUV" },
          { src: "/photos/samir-cars/1.jpg", caption: "Comfort sedan" },
          { src: "/photos/samir-cars/3.jpg", caption: "Van for groups and transfers" }
        ],
        badgesTitle: "Car rental",
        badgesIntro: "Car rental in Casablanca: several models available, guaranteed and well-maintained vehicles, serious and friendly staff. Our customers are satisfied, and that is our pride.",
        badges: [
          { label: "Several cars", sub: "to suit your needs", icon: "car" },
          { label: "Guaranteed vehicles", sub: "quality and maintenance", icon: "shield" },
          { label: "Serious staff", sub: "professional welcome", icon: "heart" },
          { label: "Satisfied customers", sub: "a service you can trust", icon: "star" }
        ],
        fleetTitle: "Our rental cars",
        fleet: [
          { img: "/photos/samir-cars/clio.jpg", label: "Renault Clio", sub: "economy city car" },
          { img: "/photos/samir-cars/tucson.jpg", label: "Hyundai Tucson", sub: "comfortable SUV" },
          { img: "/photos/samir-cars/troc.jpg", label: "Volkswagen T-Roc", sub: "compact SUV" },
          { img: "/photos/samir-cars/tiguan.jpg", label: "Volkswagen Tiguan", sub: "family SUV" },
          { img: "/photos/samir-cars/touareg.jpg", label: "Volkswagen Touareg", sub: "premium SUV" }
        ]
      },
      ar: {
        firstName: "سمير",
        lastName: "كارز",
        nameAr: "Samir Cars",
        profession: "النقل السياحي · كراء السيارات",
        company: "مطار محمد الخامس · الدار البيضاء",
        description: "النقل السياحي وكراء السيارات بالدار البيضاء، انطلاقا من مطار محمد الخامس.\nحجز سهل وسريع عبر واتساب.",
        address: "مطار محمد الخامس، الدار البيضاء",
        whatsappLabel: "احجز عبر واتساب",
        whatsappSubtitle: "سيارة، نقل أو جولة",
        whatsappMessage: "السلام عليكم، أريد الحجز: ",
        servicesTitle: "الحجز",
        saveSubtitle: "حفظ الرقم في هاتفك",
        companiesTitle: "النقل السياحي",
        companies: [
          { name: "النقل، الرحلات والجولات", text: "تنقلوا في الدار البيضاء براحة تامة مع سائق في خدمتكم: النقل بين مطار محمد الخامس والمدينة، التنقل بين المدن، رحلات وخرجات في الدار البيضاء، وزيارة معالم المدينة وأبرز أماكنها.", tags: ["النقل من وإلى المطار", "بين المدن", "رحلات", "جولات في الدار البيضاء"] }
        ],
        galleryTitle: "سياراتنا",
        gallery: [
          { src: "/photos/samir-cars/2.jpg", caption: "سيارة عائلية 7 مقاعد" },
          { src: "/photos/samir-cars/1.jpg", caption: "سيارة مريحة" },
          { src: "/photos/samir-cars/3.jpg", caption: "حافلة صغيرة للمجموعات والنقل" }
        ],
        badgesTitle: "كراء السيارات",
        badgesIntro: "كراء السيارات بالدار البيضاء: عدة موديلات متوفرة، سيارات مضمونة ومعتنى بها، وطاقم جاد ومرحب. زبناؤنا راضون، وهذا فخرنا.",
        badges: [
          { label: "سيارات متعددة", sub: "حسب احتياجاتكم", icon: "car" },
          { label: "سيارات مضمونة", sub: "جودة وصيانة", icon: "shield" },
          { label: "طاقم جاد", sub: "استقبال مهني", icon: "heart" },
          { label: "زبناء راضون", sub: "خدمة موثوقة", icon: "star" }
        ],
        fleetTitle: "سيارات الكراء",
        fleet: [
          { img: "/photos/samir-cars/clio.jpg", label: "رونو كليو", sub: "سيارة اقتصادية" },
          { img: "/photos/samir-cars/tucson.jpg", label: "هيونداي توسان", sub: "سيارة رياضية مريحة" },
          { img: "/photos/samir-cars/troc.jpg", label: "فولكسفاغن تي-روك", sub: "سيارة رياضية صغيرة" },
          { img: "/photos/samir-cars/tiguan.jpg", label: "فولكسفاغن تيغوان", sub: "سيارة عائلية" },
          { img: "/photos/samir-cars/touareg.jpg", label: "فولكسفاغن طوارق", sub: "سيارة فاخرة" }
        ]
      }
    }
  },

  {
    // GOÛT DE PARFUM (Slimane Alaoui, Casablanca) — parfums authentiques & décantes 10 ml — vraie carte client, ne pas supprimer
    slug: "gout-de-parfum",
    firstName: "Goût de Parfum",
    lastName: "",
    profession: "Parfums authentiques · Décantes 10 ml",
    company: "Slimane El Alaoui · Head Manager",
    photo: "/photos/gout-de-parfum.jpg",
    description: "« Le parfum est le souvenir de l'âme. »\nDes produits authentiques, des parfums originaux.\nNos décantes 10 ml vous permettent de tester un parfum avant d'acheter le grand flacon.",

    phone: "+212 7 77 54 60 36",
    email: "",
    address: "Casablanca, Maroc",
    mapsUrl: "",

    whatsapp: "+212777546036",
    whatsappLabel: "Commander sur WhatsApp",
    whatsappSubtitle: "Parfum, décante ou coffret cadeau",
    whatsappMessage: "Bonjour Goût de Parfum, je voudrais commander : ",
    servicesTitle: "Commander",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    actions: [
      { label: "Notre boutique en ligne", sub: "goutdeparfum.com", url: "https://goutdeparfum.com", icon: "globe" },
      { label: "Instagram", sub: "gout_de_parfum · nouveautés et avis clients", url: "https://www.instagram.com/gout_de_parfum", icon: "instagram" }
    ],

    badgesTitle: "Pourquoi Goût de Parfum",
    badges: [
      { label: "100 % authentiques", sub: "des parfums originaux", icon: "shield" },
      { label: "Décantes 10 ml", sub: "testez avant le grand flacon", icon: "sparkle" },
      { label: "Idées cadeaux", sub: "coffrets et sélections", icon: "heart" },
      { label: "Conseils personnalisés", sub: "trouvez votre signature", icon: "star" }
    ],
    chipGroups: [
      { title: "Notre univers", items: ["Parfums originaux", "Décantes 10 ml", "Coffrets cadeaux", "Collections", "Avis clients"] }
    ],

    instagram: "gout_de_parfum", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // MAZOUZE DÉCOR — aluminium, verre & miroir, MDF & bois — vraie carte client, ne pas supprimer
    slug: "mazouze-decor",
    firstName: "Mazouze Décor",
    lastName: "",
    profession: "Aluminium · Verre · Bois",
    company: "L'esthétique et la durabilité pour votre intérieur",
    photo: "/photos/mazouze-decor.jpg",
    description: "Mazouze Décor réalise vos travaux d'aménagement intérieur : menuiserie aluminium, verre et miroirs, MDF et bois. Qualité et élégance, partout au Maroc.",

    phone: "+212 6 75 57 36 60",
    email: "",
    address: "Maroc",
    mapsUrl: "",

    whatsapp: "+212675573660",
    whatsappLabel: "Demander un devis sur WhatsApp",
    whatsappSubtitle: "Envoyez-nous votre projet et vos mesures",
    whatsappMessage: "Bonjour Mazouze Décor, je voudrais un devis pour : ",
    servicesTitle: "Votre projet",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",

    badgesTitle: "Nos métiers",
    badges: [
      { label: "Aluminium sur mesure", sub: "portes, fenêtres, cloisons", icon: "home" },
      { label: "Verre & Miroir", sub: "miroirs, parois, vitrages", icon: "sparkle" },
      { label: "MDF & Bois", sub: "placards, cuisines, habillages", icon: "star" }
    ],
    chipGroups: [
      { title: "Zone d'intervention", items: ["Partout au Maroc"] },
      { title: "Pourquoi nous choisir", items: ["Travail sur mesure", "Finitions soignées", "Matériaux durables", "Devis sur demande"] }
    ],

    instagram: "mazouze_decor", facebook: "https://www.facebook.com/share/19zJPnrF2m/", tiktok: "rodewan_el", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // BIJOUTERIE GOLD MARDY (Fès, Kissariat Al Manama, Monfleuri 1) — bijouterie or 18 carats (frère de Bijouterie Mardy), bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "bijouterie-gold-mardy",
    firstName: "Bijouterie Gold Mardy",
    lastName: "",
    nameAr: "مجوهرات مرضي",
    profession: "Bijouterie · Or 18 carats",
    company: "Kissariat Al Manama · Monfleuri 1, Fès",
    photo: "/photos/bijouterie-gold-mardy.jpg",
    description: "Bijoux en or 18 carats : or beldi et or romi, bagues, bracelets, chaînes, colliers et parures.\nDes produits garantis, un service après-vente et votre satisfaction avant tout.\nBienvenue à Kissariat Al Manama, Monfleuri 1, Fès.",

    phone: "+212 6 66 38 20 05",
    email: "",
    address: "Kissariat Al Manama, local n° 167, Monfleuri 1 – Fès",
    mapsUrl: "https://maps.app.goo.gl/5i8jmSyp9pMRePD3A",

    whatsapp: "+212660159078",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappSubtitle: "Prix, modèles, disponibilité",
    whatsappMessage: "Bonjour Bijouterie Gold Mardy, je voudrais des informations sur vos bijoux : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    actions: [
      { label: "Instagram", sub: "bijouterie_gold_mardy · nos nouveautés", url: "https://www.instagram.com/bijouterie_gold_mardy", icon: "instagram" },
      { label: "TikTok", sub: "bijouterie_gold_m · nos vidéos", url: "https://www.tiktok.com/@bijouterie_gold_m", icon: "tiktok" }
    ],
    badgesTitle: "Notre bijouterie",
    badges: [
      { label: "Or 18 carats", sub: "uniquement de l'or 18 K", icon: "sparkle" },
      { label: "Or beldi & or romi", sub: "traditionnel et moderne", icon: "star" },
      { label: "Produits garantis", sub: "garantie sur nos bijoux", icon: "shield" },
      { label: "Service après-vente", sub: "toujours à votre écoute", icon: "tool" }
    ],
    chipGroups: [
      { title: "Votre satisfaction, notre priorité", items: ["Bagues", "Bracelets", "Chaînes & gourmettes", "Colliers & parures"] }
    ],

    galleryAtEnd: true,
    galleryTitle: "Notre bijouterie en images",
    gallery: [
      { src: "/photos/bijouterie-gold-mardy/2.jpg", caption: "L'inauguration de la bijouterie" },
      { src: "/photos/bijouterie-gold-mardy/1.jpg", caption: "Notre boutique à Kissariat Al Manama, Fès" },
      { src: "/photos/bijouterie-gold-mardy/3.jpg", caption: "Notre vitrine" },
      { src: "/photos/bijouterie-gold-mardy/4.jpg", caption: "L'intérieur de la boutique" }
    ],

    instagram: "bijouterie_gold_mardy", facebook: "", tiktok: "bijouterie_gold_m", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "ivoire",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "مجوهرات مرضي",
        lastName: "",
        nameAr: "Bijouterie Gold Mardy",
        profession: "مجوهرات · ذهب عيار 18",
        company: "قيسارية المنامة · مونفلوري 1، فاس",
        description: "مجوهرات من الذهب عيار 18: الذهب البلدي والذهب الرومي، خواتم، دمالج، سلاسل، قلادات وأطقم.\nمنتجات مضمونة، خدمة ما بعد البيع، ورضاكم أولويتنا.\nمرحبا بكم في قيسارية المنامة، مونفلوري 1، فاس.",
        address: "قيسارية المنامة، المحل رقم ⁦167⁩، مونفلوري 1 – فاس",
        whatsappLabel: "راسلنا على واتساب",
        whatsappSubtitle: "الأثمنة، الموديلات، التوفر",
        whatsappMessage: "السلام عليكم، أريد معلومات عن المجوهرات: ",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ الرقم في هاتفك",
        actions: [
          { label: "إنستغرام", sub: "bijouterie_gold_mardy · جديدنا", url: "https://www.instagram.com/bijouterie_gold_mardy", icon: "instagram" },
          { label: "تيك توك", sub: "bijouterie_gold_m · فيديوهاتنا", url: "https://www.tiktok.com/@bijouterie_gold_m", icon: "tiktok" }
        ],
        badgesTitle: "مجوهراتنا",
        badges: [
          { label: "ذهب عيار 18", sub: "الذهب عيار 18 فقط", icon: "sparkle" },
          { label: "الذهب البلدي والرومي", sub: "تقليدي وعصري", icon: "star" },
          { label: "منتجات مضمونة", sub: "ضمان على مجوهراتنا", icon: "shield" },
          { label: "خدمة ما بعد البيع", sub: "دائما في خدمتكم", icon: "tool" }
        ],
        chipGroups: [
          { title: "رضاكم أولويتنا", items: ["خواتم", "دمالج", "سلاسل", "قلادات وأطقم"] }
        ],
        galleryTitle: "مجوهراتنا بالصور",
        gallery: [
          { src: "/photos/bijouterie-gold-mardy/2.jpg", caption: "افتتاح المحل" },
          { src: "/photos/bijouterie-gold-mardy/1.jpg", caption: "محلنا في قيسارية المنامة، فاس" },
          { src: "/photos/bijouterie-gold-mardy/3.jpg", caption: "واجهة المحل" },
          { src: "/photos/bijouterie-gold-mardy/4.jpg", caption: "داخل المحل" }
        ]
      }
    }
  },

  {
    // JALAL MOKHTARI — Terraprom (promotion immobilière) — vraie carte client, ne pas supprimer
    // Cases libres : une case vide ne s'affiche pas ; le client les remplit lui-même sur /modifier.
    slug: "jalal-mokhtari",
    firstName: "Jalal",
    lastName: "Mokhtari",
    profession: "Commercial",
    company: "TERRAPROM",
    photo: "/photos/jalal-mokhtari.png",
    vcardPhoto: false,
    description: "Commercial chez TERRAPROM, société de promotion immobilière.\nJe vous accompagne dans votre projet immobilier : contactez-moi par téléphone, WhatsApp ou e-mail.",

    phone: "+212 6 66 05 63 56", phone2: "+212 6 61 97 57 06", email: "jalal.mokhtari81@gmail.com", address: "", mapsUrl: "",

    whatsapp: "+212666056356", whatsappLabel: "WhatsApp", whatsappSubtitle: "06 66 05 63 56",
    whatsappMessage: "Bonjour M. Mokhtari, je souhaite des informations sur vos projets immobiliers.",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    servicesTitle: "Contact",
    actions: [
      { label: "Téléphone 1", sub: "06 66 05 63 56", url: "tel:+212666056356", icon: "phone" },
      { label: "Téléphone 2", sub: "06 61 97 57 06", url: "tel:+212661975706", icon: "phone" },
      { label: "WhatsApp 2", sub: "Écrire un message", url: "", icon: "whatsapp", waSlot: true },   // case libre : le client écrit juste son numéro
      { label: "", sub: "", url: "", icon: "link" },
      { label: "", sub: "", url: "", icon: "link" },
      { label: "", sub: "", url: "", icon: "link" }
    ],

    companiesTitle: "La société",
    companies: [
      { name: "TERRAPROM", text: "TERRAPROM est une société de promotion immobilière.", url: "" }
    ],

    badgesTitle: "Nos services",
    badges: [
      { label: "Promotion immobilière", sub: "", icon: "city" },
      { label: "", sub: "", icon: "home" },
      { label: "", sub: "", icon: "key" },
      { label: "", sub: "", icon: "check" },
      { label: "", sub: "", icon: "check" },
      { label: "", sub: "", icon: "check" },
      { label: "", sub: "", icon: "check" },
      { label: "", sub: "", icon: "check" }
    ],

    hours: [
      { days: "", time: "", note: "" },
      { days: "", time: "", note: "" },
      { days: "", time: "", note: "" }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    editable: true,                     // espace de modification (/modifier)
    openSlots: true,                    // /modifier montre les cases vides avec « (à remplir : …) »
    theme: "terraprom"
  },

  {
    // YASSINE FARHATE — Bawwabaty (agence de voyages), Errachidia Branch Manager — bilingue EN / AR — vraie carte client, ne pas supprimer
    slug: "yassine-farhate",
    editable: true,                     // espace de modification (/modifier) — ouvert le 30 déc. 2026
    lang: "en",
    firstName: "Yassine",
    lastName: "Farhate",
    nameAr: "ياسين فرحات",
    profession: "Errachidia Branch Manager",
    company: "Bawwabaty · Tourism & Travel",
    photo: "/photos/yassine-farhate.jpg",
    description: "Your travel partner in Errachidia: Hajj and Umrah, organized tours in Morocco and abroad, flights, hotels and visas.\nA friendly welcome, personal follow-up and travellers who come back satisfied.",

    phone: "+212 6 387 66 387",
    phone2: "+212 5 357 93 583",
    email: "Farhate@Bawwabaty.com",
    address: "M11 BIS Kissaria Oued El Ahmar – rue Madghra 1, Errachidia",
    mapsUrl: "https://maps.app.goo.gl/PzxE92WvaMZi92Zj6",

    whatsapp: "+212638766387",
    whatsappLabel: "Message on WhatsApp",
    whatsappSubtitle: "Trips, prices, availability",
    whatsappMessage: "Hello Mr. Farhate, I would like information about a trip: ",
    servicesTitle: "Contact",
    saveSubtitle: "Save the number in your phone",
    website: "",
    actions: [
      { label: "Agency landline", sub: "+212 5 357 93 583 · Bawwabaty Errachidia", url: "tel:+212535793583", icon: "phone" },
      { label: "X (Twitter)", sub: "@yassine_farhate", url: "https://x.com/yassine_farhate", icon: "x" },
      { label: "Telegram", sub: "t.me/andostoller", url: "https://t.me/andostoller", icon: "telegram" }
    ],

    badgesTitle: "Our services",
    badges: [
      { label: "Hajj & Umrah", sub: "complete Hajj and Umrah trips", icon: "star" },
      { label: "Organized tours", sub: "domestic & international trips", icon: "compass" },
      { label: "Flight tickets", sub: "to every destination", icon: "plane" },
      { label: "Hotels", sub: "in Morocco and abroad", icon: "bed" },
      { label: "Tourist transport", sub: "comfortable transfers & tours", icon: "van" },
      { label: "Visas", sub: "help with your visa file", icon: "doc" }
    ],
    chipGroups: [
      { title: "Travel programs", items: ["Hajj", "Umrah", "Trips across Morocco", "International trips", "Group trips", "Family trips", "Honeymoons"] },
      { title: "Why travel with us", items: ["Satisfied travellers", "Friendly, warm welcome", "Personal follow-up", "Advice before & during the trip"] }
    ],

    instagram: "yassinefarhate", facebook: "https://www.facebook.com/share/1GGmLKM2EK/", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "https://snapchat.com/t/SNYi2skc",
    otherSocials: [
      { label: "Website", url: "https://www.bawwabaty.com", icon: "globe" }
    ],
    theme: "bawwabaty",

    i18n: {
      ar: {
        firstName: "ياسين",
        lastName: "فرحات",
        nameAr: "Yassine Farhate",
        profession: "مدير بوابتي الرشيدية",
        company: "بوابتي للسياحة و السفر",
        description: "شريككم في السفر بالرشيدية: الحج والعمرة، رحلات منظمة داخل المغرب وخارجه، تذاكر الطيران، الفنادق والتأشيرات.\nاستقبال ودود، مواكبة شخصية، وزبناء يعودون راضين.",
        address: "M11 BIS قيسارية واد الأحمر – زنقة مدغرة 1، الرشيدية",
        whatsappLabel: "راسلني على واتساب",
        whatsappSubtitle: "الرحلات، الأثمنة، التوفر",
        whatsappMessage: "السلام عليكم السيد فرحات، أريد معلومات عن رحلة: ",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ الرقم في هاتفك",
        actions: [
          { label: "الهاتف الثابت للوكالة", sub: "0535793583", url: "tel:+212535793583", icon: "phone" },
          { label: "إكس (تويتر)", sub: "@yassine_farhate", url: "https://x.com/yassine_farhate", icon: "x" },
          { label: "تيليغرام", sub: "t.me/andostoller", url: "https://t.me/andostoller", icon: "telegram" }
        ],
        otherSocials: [
          { label: "الموقع الإلكتروني", url: "https://www.bawwabaty.com", icon: "globe" }
        ],
        badgesTitle: "خدماتنا",
        badges: [
          { label: "الحج والعمرة", sub: "رحلات الحج والعمرة", icon: "star" },
          { label: "رحلات منظمة", sub: "رحلات داخلية وخارجية", icon: "compass" },
          { label: "تذاكر الطيران", sub: "إلى جميع الوجهات", icon: "plane" },
          { label: "الفنادق", sub: "داخل وخارج المملكة", icon: "bed" },
          { label: "النقل السياحي", sub: "تنقلات مريحة وجولات", icon: "van" },
          { label: "التأشيرات", sub: "مساعدة في ملف التأشيرة", icon: "doc" }
        ],
        chipGroups: [
          { title: "برامج الرحلات", items: ["الحج", "العمرة", "رحلات داخل المغرب", "رحلات خارج المغرب", "رحلات جماعية", "رحلات عائلية", "شهر العسل"] },
          { title: "لماذا تسافر معنا", items: ["زبناء راضون", "استقبال ودود ومعاملة طيبة", "مواكبة شخصية", "نصائح قبل وأثناء الرحلة"] }
        ]
      }
    }
  },

  {
    // HOUDA MABTOUL (El Jadida) — Secrétaire générale ESEF, Docteur en Sciences de Gestion — vraie carte client, ne pas supprimer
    slug: "houda-mabtoul",
    nameOneLine: true,
    nameScale: 0.66,
    nameParts: [{ text: "Mme", gold: true }, { text: "Houda" }, { text: "MABTOUL", gold: true }],
    firstName: "Mme Houda",
    lastName: "MABTOUL",
    profession: "Secrétaire générale",
    company: "Docteur en Sciences de Gestion",
    photo: "/photos/houda-mabtoul.jpg",
    description: "Secrétaire générale de l'École Supérieure d'Éducation et de Formation (ESEF) d'EL JADIDA.",

    phone: "+212 6 68 16 34 39",
    phone2: "",
    email: "Mabtoul.h@ucd.ac.ma",
    address: "Route Nationale n°1, AL HAOUZIA, 24000 EL JADIDA",
    mapsUrl: "",
    whatsapp: "+212668163439",
    whatsappSubtitle: "Écrire un message",
    servicesTitle: "Contact",
    actions: [],
    saveSubtitle: "Enregistrer Mme Houda MABTOUL dans votre téléphone",
    website: "https://www.ucd.ac.ma/esef",

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // LUXE WHEELS EXCLUSIVE (Marrakech) — location de voitures premium, carte noir & or (NFC) — vraie carte client, ne pas supprimer
    slug: "luxe-wheels-exclusive",
    firstName: "Luxe Wheels",
    lastName: "Exclusive",
    nameScale: 0.88,
    profession: "Location de voitures premium",
    company: "Marrakech · Maroc",
    photo: "/photos/luxe-wheels-exclusive.jpg",
    description: "Luxe Wheels Exclusive met à votre disposition une flotte allant de la citadine au SUV de prestige. Votre voiture vous attend là où vous êtes\u00A0: à l'aéroport, à votre hôtel, riad ou villa, à Marrakech comme dans tout le Maroc.",

    phone: "+212 6 61 65 54 88",
    phone2: "",
    email: "",
    address: "Marrakech, Maroc",
    mapsUrl: "",
    whatsapp: "+212661655488",
    whatsappLabel: "Demander une disponibilité",
    whatsappSubtitle: "Réponse rapide sur WhatsApp",
    whatsappMessage: "Bonjour Luxe Wheels Exclusive, je souhaite louer une voiture.",
    servicesTitle: "Contact",
    actions: [],
    saveSubtitle: "Enregistrer Luxe Wheels Exclusive dans votre téléphone",
    website: "",

    fleetAtEnd: true,
    fleetGroupsTitle: "La flotte",
    fleetGroups: [
      { title: "Citadines", items: [{ img: "/photos/infinity/clio-6.jpg", label: "Renault Clio 6" }, { img: "/photos/infinity/peugeot-208.jpg", label: "Peugeot 208" }, { img: "/photos/infinity/seat-ibiza-fr.jpg", label: "Seat Ibiza FR" }], more: "Également disponible : Renault Clio 5" },
      { title: "Berlines & compactes premium", items: [{ img: "/photos/infinity/golf-8-5-r-line.jpg", label: "Volkswagen Golf 8.5 R-Line" }, { img: "/photos/infinity/mercedes-cla-220.jpg", label: "Mercedes CLA 220" }, { img: "/photos/infinity/mercedes-classe-c.jpg", label: "Mercedes Classe C" }], more: "Également disponibles : Mercedes Classe A, Audi A3 Sportback" },
      { title: "Sport & cabriolet", items: [{ img: "/photos/infinity/audi-rs3.jpg", label: "Audi RS3" }, { img: "/photos/infinity/mercedes-cle-cabriolet.jpg", label: "Mercedes CLE Cabriolet" }, { img: "/photos/infinity/porsche-panamera-s.jpg", label: "Porsche Panamera S" }], more: "Également disponibles : Seat Cupra, Porsche 911" },
      { title: "SUV & tout-terrain", items: [{ img: "/photos/infinity/toyota-prado.jpg", label: "Toyota Prado" }, { img: "/photos/infinity/range-rover-sport.jpg", label: "Range Rover Sport" }, { img: "/photos/infinity/porsche-cayenne.jpg", label: "Porsche Cayenne" }, { img: "/photos/infinity/audi-q8.jpg", label: "Audi Q8" }, { img: "/photos/infinity/porsche-macan-s.jpg", label: "Porsche Macan S" }], more: "Également disponibles : Volkswagen Touareg, Volkswagen T-Roc, Audi Q3, Range Rover Evoque R-Dynamic, Porsche Macan" },
      { title: "Haut de gamme", items: [{ img: "/photos/infinity/rolls-royce-cullinan.jpg", label: "Rolls-Royce Cullinan" }, { img: "/photos/infinity/bentley-bentayga.jpg", label: "Bentley Bentayga" }, { img: "/photos/infinity/mercedes-g63.jpg", label: "Mercedes G63" }], more: "Également disponible : Range Rover Vogue" },
      { title: "Minivan", items: [{ img: "/photos/infinity/mercedes-vito.jpg", label: "Mercedes Vito" }] }
    ],

    badgesTitle: "Nos prestations",
    badges: [
      { label: "Journée, week-end ou séjour", sub: "Des formules souples", icon: "clock" },
      { label: "Remise à l'aéroport", sub: "Dans toutes les villes du Maroc", icon: "plane" },
      { label: "Mariages & événements", sub: "Arrivées, cérémonies, shootings", icon: "sparkle" },
      { label: "Déplacements d'affaires", sub: "Rendez-vous et transferts VIP", icon: "briefcase" },
      { label: "Location longue durée", sub: "Conditions sur demande", icon: "key" },
      { label: "Aide au choix", sub: "Le véhicule adapté à votre besoin", icon: "chat" }
    ],

    chipGroups: [
      { title: "Remise & retour du véhicule", items: ["Aéroports du Maroc", "Hôtels", "Riads", "Villas", "Domicile", "Adresse de votre choix"] },
      { title: "Règlement", items: ["Cash", "TPE / carte bancaire", "Virement", "Paiement en ligne"] }
    ],

    instagram: "luxe_wheels_exclusive_rentals",
    facebook: "",
    tiktok: "luxewheelsexclusive",
    linkedin: "", youtube: "", x: "", pinterest: "",
    snapchat: "",
    otherSocials: [],
    theme: "ivoire"
  },
  {
    // AMA LUXURY CAR (Marrakech) — location de voitures premium, carte noir & or (NFC) — vraie carte client, ne pas supprimer
    slug: "ama-luxury-car",
    firstName: "AMA",
    lastName: "Luxury Car",
    nameScale: 0.88,
    profession: "Premium car rental",
    company: "Marrakech · Maroc",
    photo: "/photos/ama-luxury-car.jpg",
    description: "AMA Luxury Car vous accompagne dans tous vos déplacements avec une sélection de véhicules soigneusement entretenus, de la citadine pratique au SUV d'exception. Nous vous remettons les clés là où vous en avez besoin\u00A0: aéroport, hôtel, riad ou villa, à Marrakech et partout au Maroc.",

    phone: "+212 7 72 14 90 17",
    phone2: "",
    email: "",
    address: "Marrakech, Maroc",
    mapsUrl: "https://www.google.com/maps/place/31%C2%B040'23.1%22N+8%C2%B003'13.9%22W/@31.6750165,-8.0540257,15z/data=!4m4!3m3!8m2!3d31.673093!4d-8.053854",
    whatsapp: "+212772149017",
    whatsappLabel: "Réserver votre véhicule",
    whatsappSubtitle: "Devis et disponibilité sur WhatsApp",
    whatsappMessage: "Bonjour AMA Luxury Car, je souhaite réserver un véhicule.",
    servicesTitle: "Contact",
    actions: [],
    saveSubtitle: "Enregistrer AMA Luxury Car dans votre téléphone",
    website: "",

    fleetGroupsTitle: "Notre collection",
    fleetGroups: [
      { title: "Citadines", items: [{ img: "/photos/infinity/clio-6.jpg", label: "Renault Clio 6" }], more: "Également disponible : Renault Clio 5" },
      { title: "Berlines & compactes", items: [{ img: "/photos/infinity/golf-8-5-r-line.jpg", label: "Volkswagen Golf 8.5 R-Line" }, { img: "/photos/infinity/mercedes-cla-220.jpg", label: "Mercedes CLA 220" }, { img: "/photos/infinity/mercedes-classe-c.jpg", label: "Mercedes Classe C" }], more: "Également disponibles : Mercedes Classe A, Audi A3 Sportback" },
      { title: "Sportives & cabriolet", items: [{ img: "/photos/infinity/audi-rs3.jpg", label: "Audi RS3" }, { img: "/photos/infinity/mercedes-cle-cabriolet.jpg", label: "Mercedes CLE Cabriolet" }, { img: "/photos/infinity/porsche-panamera-s.jpg", label: "Porsche Panamera S" }], more: "Également disponible : Porsche 911" },
      { title: "SUV & 4x4", items: [{ img: "/photos/infinity/toyota-prado.jpg", label: "Toyota Prado" }, { img: "/photos/infinity/range-rover-sport.jpg", label: "Range Rover Sport" }, { img: "/photos/infinity/porsche-cayenne.jpg", label: "Porsche Cayenne" }, { img: "/photos/infinity/audi-q8.jpg", label: "Audi Q8" }, { img: "/photos/infinity/porsche-macan-s.jpg", label: "Porsche Macan S" }], more: "Également disponibles : Volkswagen Touareg, Volkswagen T-Roc, Audi Q3, Range Rover Evoque R-Dynamic, Porsche Macan" },
      { title: "Prestige", items: [{ img: "/photos/infinity/rolls-royce-cullinan.jpg", label: "Rolls-Royce Cullinan" }, { img: "/photos/infinity/bentley-bentayga.jpg", label: "Bentley Bentayga" }, { img: "/photos/infinity/mercedes-g63.jpg", label: "Mercedes G63" }], more: "Également disponible : Range Rover Vogue" },
      { title: "Minivan", items: [{ img: "/photos/infinity/mercedes-vito.jpg", label: "Mercedes Vito" }] }
    ],

    badgesTitle: "Nos services",
    badges: [
      { label: "À la journée ou au mois", sub: "Tarifs adaptés à la durée", icon: "clock" },
      { label: "Accueil à l'aéroport", sub: "Partout au Maroc", icon: "plane" },
      { label: "Mariages & cérémonies", sub: "Des voitures pour vos grands jours", icon: "sparkle" },
      { label: "Voyages d'affaires", sub: "Transferts et rendez-vous", icon: "briefcase" },
      { label: "Longue durée", sub: "Offres sur demande", icon: "key" },
      { label: "Conseil personnalisé", sub: "On vous aide à choisir", icon: "chat" }
    ],

    chipGroups: [
      { title: "Où récupérer votre voiture", items: ["Aéroports", "Hôtels", "Riads", "Villas", "À domicile", "Lieu de votre choix"] },
      { title: "Modes de paiement", items: ["Espèces", "Carte bancaire (TPE)", "Virement bancaire", "Paiement en ligne"] }
    ],

    instagram: "ama_rental_car",
    facebook: "",
    tiktok: "ama_rental_car",
    linkedin: "", youtube: "", x: "", pinterest: "",
    snapchat: "https://snapchat.com/t/gWEMuLRF",
    otherSocials: [],
    theme: "noir"
  },
  {
    // INFINITY LUXURY RENTALS (Marrakech) — location de voitures, livraison aéroports & villes du Maroc, carte noir & or (NFC) — vraie carte client, ne pas supprimer
    slug: "infinity-luxury-rentals",
    firstName: "Infinity",
    lastName: "Luxury Rentals",
    profession: "Location de voitures",
    company: "Agence basée à Marrakech",
    nameScale: 0.88,
    photo: "/photos/infinity-luxury-rentals.jpg",
    description: "INFINITY LUXURY RENTALS – Location de voitures haut de gamme à Marrakech et partout au Maroc.\n\nNous proposons un service de location de voitures adapté à tous vos besoins, de la citadine au véhicule de prestige. Profitez d’une expérience de location alliant confort, élégance et flexibilité, avec livraison et récupération de votre véhicule à l’adresse de votre choix\u00A0: aéroport, hôtel, riad, villa, domicile ou tout autre lieu au Maroc.\n\nAvec INFINITY LUXURY RENTALS, bénéficiez d’un service personnalisé et d’une expérience de conduite à la hauteur de vos attentes.",

    phone: "+212 6 08 58 91 63",
    phone2: "",
    email: "",
    address: "Marrakech, Maroc",
    mapsUrl: "",
    whatsapp: "+212608589163",
    whatsappLabel: "Réserver sur WhatsApp",
    whatsappSubtitle: "Disponibilité et tarifs",
    whatsappMessage: "Bonjour Infinity Luxury Rentals, je souhaite réserver une voiture.",
    servicesTitle: "Contact",
    actions: [],
    saveSubtitle: "Enregistrer Infinity Luxury Rentals dans votre téléphone",
    website: "",

    badgesTitle: "Livraison & récupération",
    badges: [
      { label: "Aéroports", sub: "Tous les aéroports du Maroc", icon: "plane" },
      { label: "Hôtels & riads", sub: "À votre adresse", icon: "city" },
      { label: "Villas & domicile", sub: "Partout au Maroc", icon: "key" },
      { label: "Événements", sub: "Mariages, cérémonies, shootings", icon: "sparkle" }
    ],

    chipGroups: [
      { title: "Modes de paiement", items: ["Espèces", "Carte bancaire (TPE)", "Virement bancaire", "Paiement en ligne"] }
    ],

    fleetAtEnd: true,
    fleetGroupsTitle: "Nos voitures",
    fleetGroups: [
      { title: "Économique", items: [{ img: "/photos/infinity/clio-6.jpg", label: "Renault Clio 6" }, { img: "/photos/infinity/peugeot-208.jpg", label: "Peugeot 208" }, { img: "/photos/infinity/seat-ibiza-fr.jpg", label: "Seat Ibiza FR" }], more: "Et plus : Renault Clio 5" },
      { title: "Confort & Premium", items: [{ img: "/photos/infinity/golf-8-5-r-line.jpg", label: "Volkswagen Golf 8.5 R-Line" }, { img: "/photos/infinity/mercedes-cla-220.jpg", label: "Mercedes CLA 220" }, { img: "/photos/infinity/mercedes-classe-c.jpg", label: "Mercedes Classe C" }], more: "Et plus : Mercedes Classe A, Audi A3 Sportback" },
      { title: "Sportive", items: [{ img: "/photos/infinity/audi-rs3.jpg", label: "Audi RS3" }, { img: "/photos/infinity/mercedes-cle-cabriolet.jpg", label: "Mercedes CLE Cabriolet" }, { img: "/photos/infinity/porsche-panamera-s.jpg", label: "Porsche Panamera S" }], more: "Et plus : Seat Cupra, Porsche 911" },
      { title: "SUV & 4x4", items: [{ img: "/photos/infinity/toyota-prado.jpg", label: "Toyota Prado" }, { img: "/photos/infinity/range-rover-sport.jpg", label: "Range Rover Sport" }, { img: "/photos/infinity/porsche-cayenne.jpg", label: "Porsche Cayenne" }, { img: "/photos/infinity/audi-q8.jpg", label: "Audi Q8" }, { img: "/photos/infinity/porsche-macan-s.jpg", label: "Porsche Macan S" }], more: "Et plus : Volkswagen Touareg, Volkswagen T-Roc, Audi Q3, Range Rover Evoque R-Dynamic, Porsche Macan" },
      { title: "Prestige", items: [{ img: "/photos/infinity/rolls-royce-cullinan.jpg", label: "Rolls-Royce Cullinan" }, { img: "/photos/infinity/bentley-bentayga.jpg", label: "Bentley Bentayga" }, { img: "/photos/infinity/mercedes-g63.jpg", label: "Mercedes G63" }], more: "Et plus : Range Rover Vogue" },
      { title: "Van", items: [{ img: "/photos/infinity/mercedes-vito.jpg", label: "Mercedes Vito" }] }
    ],

    companiesTitle: "Nos services",
    companies: [
      { name: "Location courte durée", text: "Une journée, un week-end ou un séjour, à Marrakech et partout au Maroc." },
      { name: "Livraison aéroport", text: "Livraison et récupération dans tous les aéroports du Maroc : Marrakech, Casablanca, Rabat, Agadir, Tanger, Fès et autres sur demande." },
      { name: "Événements & mariages", text: "Voitures de prestige pour arrivées, cérémonies, shootings et moments d'exception." },
      { name: "Séjours business", text: "Rendez-vous, transferts VIP et déplacements professionnels." },
      { name: "Longue durée", text: "Tarifs et conditions sur demande pour les entreprises et les clients réguliers." },
      { name: "Conseil véhicule", text: "Nous vous aidons à choisir la voiture adaptée à votre besoin." }
    ],

    instagram: "infinity_luxury_rentals",
    facebook: "",
    tiktok: "infinity_rentals",
    linkedin: "", youtube: "", x: "", pinterest: "",
    snapchat: "https://snapchat.com/t/74NqSYf7",
    otherSocials: [
      { label: "Instagram personnel", url: "https://www.instagram.com/hicham_b36", icon: "instagram" }
    ],
    theme: "noir"
  },
  {
    // SYSTEMAIR MAROC (Mohammedia) — YASSINE ELKRATI, Directeur Général — vraie carte client, ne pas supprimer
    slug: "yassine-elkrati",
    discreetBrand: true,
    firstName: "Yassine",
    lastName: "ELKRATI",
    profession: "Directeur Général",
    company: "Systemair Maroc",
    photo: "/photos/systemair.jpg",
    description: "Systemair Maroc, à Mohammedia, accompagne vos projets de ventilation, de traitement de l'air et de climatisation\u00A0: ventilateurs, centrales de traitement d'air, diffusion d'air, sécurité incendie, rideaux d'air Frico et service, pour le résidentiel, le tertiaire et l'industrie.",
    phone: "+212 6 61 96 15 28", phone2: "",
    email: "y.elkrati@systemair.ma",
    address: "Mohammedia, Maroc",
    mapsUrl: "https://maps.app.goo.gl/KBjimRyDQG622GcAA",
    whatsapp: "",
    servicesTitle: "Contact",
    actions: [
      { label: "Catalogue produits 2026", sub: "Télécharger le PDF · 13 Mo", url: "/catalogues/systemair-product-overview-2026.pdf", icon: "download" },
      { label: "Prendre rendez-vous", sub: "Par e-mail", url: "mailto:y.elkrati@systemair.ma?subject=Demande%20de%20rendez-vous", icon: "calendar" }
    ],
    saveSubtitle: "Enregistrer Yassine Elkrati dans votre téléphone",
    website: "https://www.systemair.com/fr-ma",
    companiesTitle: "Nos gammes",
    companies: [
      { name: "Ventilateurs", text: "Ventilateurs de gaine, axiaux, de toiture, jet fans et centrifuges." },
      { name: "Centrales de traitement d'air", text: "Centrales modulaires et compactes, dont des modèles à conception hygiénique." },
      { name: "Climatisation", text: "Polarix, Serena, SysTemp, systèmes VRF et Split." },
      { name: "Diffusion d'air", text: "Diffuseurs, grilles et persiennes, régulation du débit et de la pression." },
      { name: "Sécurité incendie", text: "Clapets coupe-feu, volets de désenfumage et fermetures étanches aux fumées." },
      { name: "Systèmes résidentiels", text: "Récupérateurs de chaleur SAVE et ventilateurs domestiques." },
      { name: "Frico", text: "Rideaux d'air, aérothermes et panneaux radiants." },
      { name: "Service", text: "Mise en service, maintenance, pièces détachées, réparations et rénovation (retrofit)." }
    ],
    chipGroups: [
      { title: "Secteurs", items: ["Infrastructures et transport", "Enseignement", "Santé", "Hôtellerie et loisirs", "Résidentiel", "Commercial", "Industrie"] }
    ],
    instagram: "https://www.instagram.com/systemair/", facebook: "", tiktok: "", linkedin: "https://www.linkedin.com/company/systemair-maroc/posts/", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "systemair"
  },

  {
    // SYSTEMAIR MAROC (Mohammedia) — SOUFIANE MOUBARIK, Directeur Administratif et Financier — vraie carte client, ne pas supprimer
    slug: "soufiane-moubarik",
    discreetBrand: true,
    firstName: "Soufiane",
    lastName: "MOUBARIK",
    profession: "Directeur Administratif et Financier",
    company: "Systemair Maroc",
    photo: "/photos/systemair.jpg",
    description: "Systemair Maroc, à Mohammedia, accompagne vos projets de ventilation, de traitement de l'air et de climatisation\u00A0: ventilateurs, centrales de traitement d'air, diffusion d'air, sécurité incendie, rideaux d'air Frico et service, pour le résidentiel, le tertiaire et l'industrie.",
    phone: "+212 6 61 87 69 18", phone2: "",
    email: "s.moubarik@systemair.ma",
    address: "Mohammedia, Maroc",
    mapsUrl: "https://maps.app.goo.gl/KBjimRyDQG622GcAA",
    whatsapp: "",
    servicesTitle: "Contact",
    actions: [
      { label: "Catalogue produits 2026", sub: "Télécharger le PDF · 13 Mo", url: "/catalogues/systemair-product-overview-2026.pdf", icon: "download" },
      { label: "Prendre rendez-vous", sub: "Par e-mail", url: "mailto:s.moubarik@systemair.ma?subject=Demande%20de%20rendez-vous", icon: "calendar" }
    ],
    saveSubtitle: "Enregistrer Soufiane Moubarik dans votre téléphone",
    website: "https://www.systemair.com/fr-ma",
    companiesTitle: "Nos gammes",
    companies: [
      { name: "Ventilateurs", text: "Ventilateurs de gaine, axiaux, de toiture, jet fans et centrifuges." },
      { name: "Centrales de traitement d'air", text: "Centrales modulaires et compactes, dont des modèles à conception hygiénique." },
      { name: "Climatisation", text: "Polarix, Serena, SysTemp, systèmes VRF et Split." },
      { name: "Diffusion d'air", text: "Diffuseurs, grilles et persiennes, régulation du débit et de la pression." },
      { name: "Sécurité incendie", text: "Clapets coupe-feu, volets de désenfumage et fermetures étanches aux fumées." },
      { name: "Systèmes résidentiels", text: "Récupérateurs de chaleur SAVE et ventilateurs domestiques." },
      { name: "Frico", text: "Rideaux d'air, aérothermes et panneaux radiants." },
      { name: "Service", text: "Mise en service, maintenance, pièces détachées, réparations et rénovation (retrofit)." }
    ],
    chipGroups: [
      { title: "Secteurs", items: ["Infrastructures et transport", "Enseignement", "Santé", "Hôtellerie et loisirs", "Résidentiel", "Commercial", "Industrie"] }
    ],
    instagram: "https://www.instagram.com/systemair/", facebook: "", tiktok: "", linkedin: "https://www.linkedin.com/company/systemair-maroc/posts/", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "systemair"
  },

  {
    // SYSTEMAIR MAROC (Mohammedia) — OUALID EL ALAOUI, Responsable IT & Commercial — vraie carte client, ne pas supprimer
    slug: "oualid-el-alaoui",
    discreetBrand: true,
    firstName: "Oualid",
    lastName: "EL\u00A0ALAOUI",
    profession: "Responsable IT & Commercial",
    company: "Systemair Maroc",
    photo: "/photos/systemair.jpg",
    description: "Systemair Maroc, à Mohammedia, accompagne vos projets de ventilation, de traitement de l'air et de climatisation\u00A0: ventilateurs, centrales de traitement d'air, diffusion d'air, sécurité incendie, rideaux d'air Frico et service, pour le résidentiel, le tertiaire et l'industrie.",
    phone: "+212 6 61 87 46 31", phone2: "+212 7 03 03 09 04",
    email: "o.elalaoui@systemair.ma",
    address: "Mohammedia, Maroc",
    mapsUrl: "https://maps.app.goo.gl/KBjimRyDQG622GcAA",
    whatsapp: "",
    servicesTitle: "Contact",
    actions: [
      { label: "Catalogue produits 2026", sub: "Télécharger le PDF · 13 Mo", url: "/catalogues/systemair-product-overview-2026.pdf", icon: "download" },
      { label: "Prendre rendez-vous", sub: "Par e-mail", url: "mailto:o.elalaoui@systemair.ma?subject=Demande%20de%20rendez-vous", icon: "calendar" }
    ],
    saveSubtitle: "Enregistrer Oualid El Alaoui dans votre téléphone",
    website: "https://www.systemair.com/fr-ma",
    companiesTitle: "Nos gammes",
    companies: [
      { name: "Ventilateurs", text: "Ventilateurs de gaine, axiaux, de toiture, jet fans et centrifuges." },
      { name: "Centrales de traitement d'air", text: "Centrales modulaires et compactes, dont des modèles à conception hygiénique." },
      { name: "Climatisation", text: "Polarix, Serena, SysTemp, systèmes VRF et Split." },
      { name: "Diffusion d'air", text: "Diffuseurs, grilles et persiennes, régulation du débit et de la pression." },
      { name: "Sécurité incendie", text: "Clapets coupe-feu, volets de désenfumage et fermetures étanches aux fumées." },
      { name: "Systèmes résidentiels", text: "Récupérateurs de chaleur SAVE et ventilateurs domestiques." },
      { name: "Frico", text: "Rideaux d'air, aérothermes et panneaux radiants." },
      { name: "Service", text: "Mise en service, maintenance, pièces détachées, réparations et rénovation (retrofit)." }
    ],
    chipGroups: [
      { title: "Secteurs", items: ["Infrastructures et transport", "Enseignement", "Santé", "Hôtellerie et loisirs", "Résidentiel", "Commercial", "Industrie"] }
    ],
    instagram: "https://www.instagram.com/systemair/", facebook: "", tiktok: "", linkedin: "https://www.linkedin.com/company/systemair-maroc/posts/", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "systemair"
  },

  {
    // SASSAOUI GÉOTECHNIQUE & SERVICES — M. Abderrahim SASSAOUI, expert technique — vraie carte client, ne pas supprimer
    slug: "sassaoui-geotechnique",
    firstName: "Abderrahim",
    lastName: "Sassaoui",
    profession: "Expert technique · Géotechnique",
    company: "Sassaoui Géotechnique & Services",
    photo: "/photos/sassaoui-geotechnique.jpg",
    description: "Sassaoui Géotechnique & Services accompagne vos projets au Maroc et en Afrique : sondages, forages, essais in situ, consulting et formation. 35 années d'expérience dans la reconnaissance géotechnique, au service de projets durables.",

    phone: "+212 6 61 23 86 19",
    email: "abdosassaoui@gmail.com",
    address: "Maroc & Afrique",

    whatsapp: "+212661238619",
    whatsappLabel: "Parler de votre projet",
    whatsappSubtitle: "Demande de devis ou d'intervention",
    whatsappMessage: "Bonjour M. Sassaoui, je vous contacte au sujet d'un projet : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Abderrahim Sassaoui dans votre téléphone",
    website: "",

    badgesTitle: "En bref",
    badges: [
      { label: "35 ans", sub: "d'expérience en reconnaissance géotechnique", icon: "trophy" },
      { label: "Maroc & Afrique", sub: "interventions sur tout le continent", icon: "compass" },
      { label: "Expertise", sub: "solutions adaptées à chaque terrain", icon: "shield" },
      { label: "Formation", sub: "sondeurs, techniciens, ingénieurs", icon: "grad" }
    ],
    companiesTitle: "Nos prestations",
    companies: [
      { name: "Sondages géotechniques", text: "Reconnaissance des sols pour vos projets de construction et d'infrastructure." },
      { name: "Forages tous diamètres", text: "Forages adaptés à chaque terrain et à chaque besoin." },
      { name: "Essais in situ", text: "Pressiomètre, SPT, pénétromètre, etc." },
      { name: "Carottage et prélèvements", text: "Prélèvement d'échantillons de sol et de roche pour analyse." },
      { name: "Sondages offshore et travaux maritimes", text: "Reconnaissance géotechnique en mer et sur les ouvrages maritimes." },
      { name: "Instrumentation des ouvrages", text: "Mise en place d'instruments de mesure et suivi des ouvrages." }
    ],
    chipGroups: [
      { title: "Consulting & formation", items: ["Conseil et assistance technique", "Études et suivi de projets", "Formation professionnelle", "Renforcement des compétences : sondeurs, techniciens, ingénieurs"] },
      { title: "Notre engagement", items: ["Une expertise éprouvée", "Des solutions adaptées", "Un accompagnement personnalisé", "Une présence au Maroc et en Afrique"] }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit"
  },

  {
    // MAJDA FASHION (Kénitra) — boutique de mode féminine, carte noir & or « Maison MF » — vraie carte client, ne pas supprimer
    slug: "majda-fashion",
    firstName: "Majda",
    lastName: "Fashion",
    profession: "Women's apparel & accessories",
    company: "Boutique de mode féminine · Kénitra",
    photo: "/photos/majda-fashion.jpg",
    description: "Majda Fashion, c'est votre boutique de mode féminine à Kénitra : vêtements, tenues et accessoires choisis avec soin pour chaque occasion. Découvrez nos nouveautés sur Instagram et TikTok, puis écrivez-nous sur WhatsApp pour connaître la disponibilité, les tailles et les prix.",

    phone: "+212 6 70 98 48 11",
    email: "",
    address: "Kénitra, Maroc",
    mapsUrl: "https://maps.app.goo.gl/iqeTsG5CE3UReJeT8",

    whatsapp: "+212670984811",
    whatsappLabel: "Commander sur WhatsApp",
    whatsappSubtitle: "Disponibilité, tailles et prix",
    whatsappMessage: "Bonjour Majda Fashion, je suis intéressée par cet article : ",
    servicesTitle: "Contact",
    actions: [
      { label: "Voir la boutique sur la carte", sub: "Kénitra · itinéraire Google Maps", url: "https://maps.app.goo.gl/iqeTsG5CE3UReJeT8", icon: "pin" }
    ],
    saveSubtitle: "Enregistrer Majda Fashion dans votre téléphone",
    website: "",

    badgesTitle: "La boutique",
    badges: [
      { label: "Vêtements femme", sub: "Tenues pour chaque occasion", icon: "hanger" },
      { label: "Accessoires", sub: "Sacs et petits détails", icon: "bag" },
      { label: "Nouveautés", sub: "À découvrir sur Instagram & TikTok", icon: "sparkle" },
      { label: "Conseil", sub: "On vous aide à choisir", icon: "heart" }
    ],

    instagram: "majda_fashion59", facebook: "fashionmajda", tiktok: "magad166", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // KHATIR DESIGNS — Moulay Driss EL KHATIR (Salé), artiste-designer bois / époxy — vraie carte client, ne pas supprimer
    slug: "khatir-designs",
    firstName: "Moulay Driss",
    lastName: "El Khatir",
    profession: "Artiste designer · Gérant",
    company: "Khatir Designs",
    photo: "/photos/khatir-designs.jpg",
    description: "Khatir Designs crée des pièces uniques en bois massif et en résine époxy : tables, mobilier sur mesure, sculptures et objets de décoration. Chaque pièce est pensée et façonnée à la main dans notre atelier de Salé.",

    phone: "+212 6 61 92 34 78",
    phone2: "+212 7 66 23 63 46",
    email: "khatir.designs@gmail.com",
    address: "Oulja Factory, Route de Kénitra (N1), Oulja – Salé",
    mapsUrl: "https://maps.app.goo.gl/zQKafD47WEatNRH99",

    whatsapp: "+212661923478",
    whatsappLabel: "Parler de votre projet",
    whatsappSubtitle: "Devis et informations sur WhatsApp",
    whatsappMessage: "Bonjour, j'ai vu votre travail et je souhaite un devis pour : ",
    servicesTitle: "Contact",
    actions: [
      { label: "Deuxième numéro", sub: "+212 7 66 23 63 46", url: "tel:+212766236346", icon: "phone" }
    ],
    saveSubtitle: "Enregistrer Khatir Designs dans votre téléphone",
    website: "https://khatirdesign.com",

    galleryAtEnd: true,
    galleryTitle: "Quelques créations",
    gallery: [
      { src: "/photos/khatir/1.jpg", caption: "Tables en bois brut" },
      { src: "/photos/khatir/2.jpg", caption: "Tables basses rondins" },
      { src: "/photos/khatir/3.jpg", caption: "Lit et tête de lit en bois massif" },
      { src: "/photos/khatir/4.jpg", caption: "Table à manger live edge" },
      { src: "/photos/khatir/5.jpg", caption: "Grande table de salle à manger" },
      { src: "/photos/khatir/6.jpg", caption: "Porte coulissante en bois brut" },
      { src: "/photos/khatir/7.jpg", caption: "Salon et lustre en bois flotté" }
    ],
    badgesTitle: "Notre savoir-faire",
    badges: [
      { label: "Tables en bois massif", sub: "Live edge, pièces uniques", icon: "tool" },
      { label: "Résine époxy", sub: "Tables et objets d'art", icon: "sparkle" },
      { label: "Mobilier sur mesure", sub: "Canapés, meubles, rangements", icon: "bed" },
      { label: "Sculpture & décoration", sub: "Fontaines, objets, art mural", icon: "compass" }
    ],
    stepsTitle: "Votre pièce sur mesure",
    steps: [
      { title: "Votre idée", text: "Envoyez-nous une photo, une inspiration ou vos dimensions sur WhatsApp." },
      { title: "Bois et finitions", text: "Nous choisissons ensemble le bois, la résine, les couleurs et la forme." },
      { title: "Fabrication à l'atelier", text: "Votre pièce est façonnée à la main à Salé." },
      { title: "Livraison", text: "Nous livrons et installons votre création chez vous." }
    ],
    chipGroups: [
      { title: "Pour", items: ["Maisons et villas", "Salons", "Hôtels et riads", "Restaurants et cafés", "Bureaux", "Cadeaux d'exception"] }
    ],

    instagram: "moulay_driss_elkhatir", facebook: "Metier.art.contemporain", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "emeraude"
  },

  {
    // CABINET DR. JALAL ACHRAF BOUKHALF (Rabat) — profil du cabinet, bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "cabinet-boukhalf",
    firstName: "Dr. Jalal Achraf",
    lastName: "Boukhalf",
    nameAr: "الأستاذ الدكتور جلال أشرف بوخالف",
    profession: "Cabinet d'avocat · Conseil juridique",
    company: "Dr. Jalal Achraf Boukhalf · Avocat au Barreau de Rabat",
    photo: "/photos/cabinet-boukhalf.jpg",
    description: "Cabinet d'avocat et de conseil juridique à Rabat, inscrit au Barreau de Rabat. Plus de 16 ans de pratique du droit, avec un attachement particulier à la confidentialité et au professionnalisme.",

    phone: "+212 6 61 18 55 17",
    email: "jalalbouka@gmail.com",
    address: "Rabat, Maroc",
    mapsUrl: "https://maps.app.goo.gl/ef9isBbCH9etFn3u7",

    whatsapp: "+212661185517",
    whatsappLabel: "Prendre rendez-vous",
    whatsappSubtitle: "Sur WhatsApp",
    whatsappMessage: "Bonjour, je souhaite prendre rendez-vous avec Maître Boukhalf au sujet de : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le cabinet dans votre téléphone",
    website: "",

    badgesTitle: "Le cabinet",
    badges: [
      { label: "+16 ans", sub: "de pratique du droit", icon: "trophy" },
      { label: "Barreau de Rabat", sub: "avocat inscrit", icon: "scale" },
      { label: "Confidentialité", sub: "secret professionnel", icon: "shield" },
      { label: "Docteur en droit", sub: "Dr. J. A. Boukhalf", icon: "grad" }
    ],
    companiesTitle: "Domaines d'intervention",
    companies: [
      { name: "Droit de la famille", text: "Litiges familiaux : mariage, divorce, garde des enfants, pension alimentaire, polygamie… Accompagnement des Marocains et des étrangers dans les dossiers de mariage mixte.",
        tags: ["Mariage", "Divorce", "Garde", "Pension alimentaire", "Mariage mixte"] },
      { name: "Droit administratif & marchés publics", text: "Relations entre l'administration et les citoyens, suivi des dossiers de marchés publics et des contrats.",
        tags: ["Contentieux administratif", "Marchés publics", "Contrats"] },
      { name: "Civil, commercial & sociétés", text: "Consultations juridiques, rédaction de contrats, suivi des affaires de droit privé, d'immobilier et de commerce.",
        tags: ["Consultations", "Rédaction de contrats", "Immobilier", "Sociétés"] },
      { name: "Affaires pénales", text: "Plaidoirie et représentation dans les dossiers criminels : terrorisme, viol, blanchiment d'argent…",
        tags: ["Défense pénale", "Plaidoirie", "Représentation"] },
      { name: "Délits", text: "Accidents de la circulation, flagrants délits avec ou sans détention.",
        tags: ["Accidents de la route", "Flagrant délit", "Détention"] }
    ],
    chipGroups: [
      { title: "Toutes les juridictions du Maroc", items: ["Civiles", "Commerciales", "Administratives", "Sociales", "Sportives", "Pénales", "Immobilières"] },
      { title: "Pour qui", items: ["Particuliers", "Personnes morales", "Entreprises", "Administrations", "Marocains du monde & étrangers"] }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "الدكتور جلال أشرف",
        lastName: "بوخالف",
        nameAr: "Dr. Jalal Achraf Boukhalf",
        profession: "مكتب محاماة · استشارات قانونية",
        company: "الدكتور جلال أشرف بوخالف · محام بهيئة الرباط",
        description: "مكتب محاماة واستشارات قانونية بمدينة الرباط، ينتمي إلى هيئة المحامين بالرباط، ويتمتع بخبرة تزيد عن ستة عشر سنة في الممارسة القانونية مع التركيز على السرية والمهنية.",
        address: "الرباط، المغرب",
        whatsappLabel: "حجز موعد",
        whatsappSubtitle: "عبر واتساب",
        whatsappMessage: "السلام عليكم، أود حجز موعد مع الأستاذ بوخالف بخصوص: ",
        servicesTitle: "تواصل معنا",
        saveSubtitle: "حفظ المكتب في هاتفك",
        badgesTitle: "المكتب",
        badges: [
          { label: "أكثر من 16 سنة", sub: "من الممارسة القانونية", icon: "trophy" },
          { label: "هيئة الرباط", sub: "محام مسجل", icon: "scale" },
          { label: "السرية", sub: "السر المهني", icon: "shield" },
          { label: "دكتور في القانون", sub: "ذ. ج. أ. بوخالف", icon: "grad" }
        ],
        companiesTitle: "التخصصات والخدمات القانونية",
        companies: [
          { name: "قانون الأسرة", text: "معالجة النزاعات الأسرية وقضايا الزواج والطلاق والحضانة والنفقة والتعدد… بالإضافة إلى مرافقة المغاربة والأجانب في ملفات الزواج المختلط.",
            tags: ["الزواج", "الطلاق", "الحضانة", "النفقة", "الزواج المختلط"] },
          { name: "القانون الإداري والصفقات العمومية", text: "تنظيم العلاقة بين الإدارة والمواطن، ومتابعة ملفات الصفقات العمومية والعقود.",
            tags: ["المنازعات الإدارية", "الصفقات العمومية", "العقود"] },
          { name: "القضايا المدنية والتجارية والشركات", text: "تقديم الاستشارات القانونية وصياغة العقود ومتابعة قضايا القانون الخاص والعقار والتجارة.",
            tags: ["استشارات", "صياغة العقود", "العقار", "الشركات"] },
          { name: "القضايا الجنائية", text: "الترافع والتمثيل القانوني في الملفات الجنائية: الإرهاب، الاغتصاب، غسيل الأموال…",
            tags: ["الدفاع الجنائي", "الترافع", "التمثيل القانوني"] },
          { name: "القضايا الجنحية", text: "حوادث السير، جنح تلبسية تأديبية سراح، وجنح تلبسية تأديبية اعتقال.",
            tags: ["حوادث السير", "التلبس", "الاعتقال"] }
        ],
        chipGroups: [
          { title: "جميع المحاكم المغربية", items: ["مدنية", "تجارية", "إدارية", "اجتماعية", "رياضية", "جنائية", "عقارية"] },
          { title: "لمن نقدم خدماتنا", items: ["الأشخاص الذاتيون", "الأشخاص الاعتباريون", "الشركات", "الإدارات", "المغاربة المقيمون بالخارج والأجانب"] }
        ]
      }
    }
  },

  {
    // DR. JALAL ACHRAF BOUKHALF (Rabat) — profil personnel, bilingue FR / AR — vraie carte client, ne pas supprimer
    slug: "rachid-rmidi",
    urlPath: "Rachid-rmidi",            // écriture du lien demandée par le client
    aliases: ["jalal-achraf-boukhalf"], // ancien lien des cartes (NFC + QR) : il ouvre ce profil et affiche /Rachid-rmidi
    firstName: "Maître Rachid",
    lastName: "Rmidi",
    nameAr: "الأستاذ رشيد الرميدي",
    profession: "",
    company: "",
    photo: "/photos/jalal-achraf-boukhalf.jpg",
    descriptionCollapse: 2,
    description: "Maître Rachid Rmidi est titulaire d’un diplôme de technicien en infirmiers auxiliaires, ainsi que d’un diplôme de correspondant de presse professionnelle.\n\nIl est membre du Bureau du Croissant-Rouge Marocain – Comité préfectoral de Salé. Il exerce également en qualité de cadre international et de membre du Mouvement international de la Croix-Rouge et du Croissant-Rouge. Il est par ailleurs président fondateur de l’Instance Nationale de Secourisme et de Sauvetage.\n\nIl est également titulaire d’une ceinture noire, 1er Dan, de niveau international en Taekwondo.\n\nSur le plan professionnel, il a exercé au sein d’un cabinet d’avocats relevant du Barreau de Rabat, en qualité de secrétaire chargé des procédures juridiques.\n\nActuellement, il exerce en tant qu’écrivain public, médiateur social et conseiller en matière de démarches administratives et de consultations juridiques.",

    phone: "+212 6 61 07 76 71",
    email: "rachidlhaj092@gmail.com",
    address: "Rabat, Maroc",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rabat%2C%20Maroc",

    whatsapp: "+212719193666",
    whatsappLabel: "Prendre rendez-vous",
    whatsappSubtitle: "Via le secrétariat du cabinet",
    whatsappMessage: "Bonjour, je souhaite prendre rendez-vous avec Maître Rmidi au sujet de : ",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Maître Rmidi dans votre téléphone",
    website: "",

    badgesTitle: "En bref",
    badges: [
      { label: "Diplôme universitaire", sub: "technicien spécialisé", icon: "grad" },
      { label: "Croissant-Rouge", sub: "membre inscrit", icon: "heart" },
      { label: "+18 ans", sub: "d'expérience sur le terrain", icon: "trophy" },
      { label: "Confidentialité", sub: "secret professionnel", icon: "shield" }
    ],
    chipGroups: [
      { title: "Domaines", items: ["Rédaction des plaintes", "Médiation sociale", "Consultation juridique", "Droit de la famille", "Droit administratif", "Marchés publics", "Civil & commercial", "Sociétés", "Immobilier", "Pénal", "Délits"] }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "الأستاذ رشيد",
        lastName: "الرميدي",
        nameAr: "Maître Rachid Rmidi",
        profession: "",
        company: "",
        descriptionCollapse: 0,
        description: "الأستاذ رشيد الرميدي حاصل على شهادة تقني ممرض مساعد، ودبلوم مراسل صحافي محترف، وكذا عضو بمكتب الهلال الأحمر المغربي لجنة عمالة سلا، إطار دولي وعضو في منظمة الصليب الأحمر الدولي والهلال الأحمر، وكذا رئيس مؤسس للهيئة الوطنية للإسعاف والإنقاذ.\n\nحاصل على حزام أسود درجة أولى دولي في رياضة التايكواندو.\n\nاشتغل في مكتب المحاماة التابع لهيئة المحامين بالرباط «كاتب الإجراءات»، وهو الآن يشتغل كاتبًا عموميًا ووسيطًا اجتماعيًا، ويقدّم الاستشارات الإدارية والقانونية.",
        address: "الرباط، المغرب",
        whatsappLabel: "حجز موعد",
        whatsappSubtitle: "عبر كتابة المكتب",
        whatsappMessage: "السلام عليكم، أود حجز موعد مع الأستاذ الرميدي بخصوص: ",
        servicesTitle: "تواصل",
        saveSubtitle: "حفظ الأستاذ الرميدي في هاتفك",
        badgesTitle: "باختصار",
        badges: [
          { label: "شهادة جامعية", sub: "تقني متخصص", icon: "grad" },
          { label: "الهلال الأحمر", sub: "عضو مسجل", icon: "heart" },
          { label: "أكثر من 18 سنة", sub: "من الممارسة الميدانية", icon: "trophy" },
          { label: "السرية", sub: "السر المهني", icon: "shield" }
        ],
        chipGroups: [
          { title: "مجالات التدخل", items: ["تحرير الشكايات", "الوساطة الاجتماعية", "الاستشارة القانونية", "قانون الأسرة", "القانون الإداري", "الصفقات العمومية", "المدني والتجاري", "الشركات", "العقار", "الجنائي", "الجنحي"] }
        ]
      },
      en: {
        firstName: "Maître Rachid",
        lastName: "Rmidi",
        descriptionCollapse: 2,
        description: "Maître Rachid Rmidi holds a diploma as an auxiliary nursing technician, as well as a diploma as a professional press correspondent.\n\nHe is a member of the Bureau of the Moroccan Red Crescent – Salé Prefectural Committee. He also serves as an international officer and member of the International Red Cross and Red Crescent Movement. He is, moreover, the founding president of the National Authority for First Aid and Rescue.\n\nHe also holds an international-level 1st Dan black belt in Taekwondo.\n\nProfessionally, he worked in a law firm under the Rabat Bar Association as a clerk in charge of legal procedures.\n\nHe currently works as a public scribe, social mediator and advisor on administrative procedures and legal consultations.",
        address: "Rabat, Morocco",
        whatsappLabel: "Book an appointment",
        whatsappSubtitle: "Via the office secretariat",
        whatsappMessage: "Hello, I would like to book an appointment with Maître Rmidi regarding: ",
        servicesTitle: "Contact",
        saveSubtitle: "Save Maître Rmidi to your phone",
        badgesTitle: "At a glance",
        badges: [
          { label: "University diploma", sub: "specialised technician", icon: "grad" },
          { label: "Red Crescent", sub: "registered member", icon: "heart" },
          { label: "18+ years", sub: "of field experience", icon: "trophy" },
          { label: "Confidentiality", sub: "professional secrecy", icon: "shield" }
        ],
        chipGroups: [
          { title: "Areas of practice", items: ["Drafting complaints", "Social mediation", "Legal consultation", "Family law", "Administrative law", "Public procurement", "Civil & commercial", "Companies", "Real estate", "Criminal", "Misdemeanours"] }
        ]
      }
    }
  },

  {
    // HASSAN MOUTCHOU — B.E.C.J, comptable agréé (Agadir) — vraie carte client, ne pas supprimer
    slug: "hassan-moutchou",
    firstName: "Hassan",
    lastName: "Moutchou",
    profession: "Comptable agréé",
    company: "B.E.C.J · Bureau d'Études & Conseils Juridiques",
    photo: "/photos/hassan-moutchou-becj3.jpg",
    description: "Comptable agréé à Agadir. Le bureau B.E.C.J accompagne entreprises, commerçants et porteurs de projets : comptabilité, fiscalité, création de société, études de projets, contrôle de gestion et conseil juridique.",

    phone: "+212 6 46 72 08 43",
    phone2: "+212 5 28 21 00 37",
    email: "hassan.becj@gmail.com",
    address: "Lot A N° 576, Cité Al Qods, Agadir",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cit%C3%A9%20Al%20Qods%2C%20Agadir",

    whatsapp: "+212646720843",
    whatsappLabel: "Demander un rendez-vous",
    whatsappSubtitle: "Réponse sur WhatsApp",
    whatsappMessage: "Bonjour M. Moutchou, je souhaite prendre rendez-vous au sujet de : ",
    servicesTitle: "Contact",
    actions: [
      { label: "Fixe du bureau", sub: "05 28 21 00 37", url: "tel:+212528210037", icon: "phone" }
    ],
    saveSubtitle: "Enregistrer Hassan Moutchou dans votre téléphone",
    website: "",

    badgesTitle: "Nos services",
    badges: [
      { label: "Comptabilité", sub: "Tenue et bilans", icon: "calc" },
      { label: "Fiscalité", sub: "Déclarations et conseil", icon: "percent" },
      { label: "Constitution de sociétés", sub: "Création de A à Z", icon: "briefcase" },
      { label: "Études de projets", sub: "Faisabilité et montage", icon: "compass" },
      { label: "Contrôle de gestion", sub: "Suivi et tableaux de bord", icon: "chart" },
      { label: "Conseil juridique", sub: "Assistance et conseils", icon: "scale" }
    ],
    stepsTitle: "Comment ça se passe",
    steps: [
      { title: "Prise de contact", text: "Appelez ou écrivez sur WhatsApp en expliquant votre besoin." },
      { title: "Étude de votre dossier", text: "Rendez-vous au bureau pour analyser votre situation et vos documents." },
      { title: "Accompagnement", text: "Prise en charge de vos démarches et suivi régulier de votre activité." }
    ],
    chipGroups: [
      { title: "Pour qui", items: ["Entreprises", "Commerçants", "Auto-entrepreneurs", "Porteurs de projets", "Professions libérales"] }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit"
  },

  {
    // GHALI BARIK-ALALLAH (Dakhla) — chauffeur professionnel & agent de sécurité privée — vraie carte client, ne pas supprimer — profil bilingue FR / AR
    slug: "ghali-barik-alallah",
    firstName: "Ghali",
    lastName: "Barik-Alallah",
    nameAr: "غالي بارك الله",
    profession: "Chauffeur professionnel · Agent de sécurité privée",
    company: "Basé à Dakhla",
    photo: "/photos/ghali-barik-alallah.jpg",
    description: "Chauffeur professionnel depuis 2015, titulaire des permis B et D, et agent de sécurité privée avec 7 ans d'expérience. Conduite sûre, ponctualité et accueil professionnel.",

    phone: "+212 6 55 27 17 30",
    phone2: "+212 6 72 42 14 20",
    email: "",
    address: "Dakhla, Maroc",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dakhla%2C%20Maroc",

    whatsapp: "+212655271730",
    whatsappLabel: "WhatsApp",
    whatsappSubtitle: "Écrire un message",
    whatsappMessage: "Bonjour Ghali, ",
    servicesTitle: "Contact",
    actions: [
      { label: "Deuxième numéro", sub: "+212 6 72 42 14 20", url: "tel:+212672421420", icon: "phone" }
    ],
    website: "",

    badgesTitle: "En bref",
    badges: [
      { label: "Depuis 2015", sub: "chauffeur professionnel", icon: "wheel" },
      { label: "7 ans", sub: "agent de sécurité privée", icon: "shield" },
      { label: "Permis B · D", sub: "véhicules légers et transport de voyageurs", icon: "car" },
      { label: "Bac +2", sub: "niveau d'études", icon: "grad" }
    ],
    companiesTitle: "Expérience",
    companies: [
      { name: "Chauffeur professionnel", text: "Depuis 2015. Conduite de véhicules légers (permis B depuis 2015) et de minibus de transport de voyageurs et de personnel (permis D depuis 2026).",
        tags: ["Conduite sûre et maîtrisée", "Ponctualité", "Bonne connaissance des routes", "Contrôle quotidien du véhicule", "Accueil des passagers", "Respect du code de la route"] },
      { name: "Agent de sécurité privée", text: "7 ans d'expérience. Surveillance et sécurisation des sites, des biens et des personnes, avec un contrôle rigoureux des entrées et sorties.",
        tags: ["Rondes de surveillance", "Prévention des risques", "Intervention rapide en cas d'urgence", "Accueil et orientation des visiteurs", "Rapports et registre de garde"] }
    ],
    chipGroups: [
      { title: "Langues", items: ["Arabe · langue maternelle", "Français · intermédiaire", "Anglais · notions de base"] }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit",

    lang: "fr",
    i18n: {
      ar: {
        firstName: "غالي",
        lastName: "بارك الله",
        nameAr: "Ghali Barik-Alallah",
        profession: "سائق مهني · حارس أمن خاص",
        company: "مقيم بمدينة الداخلة",
        description: "سائق مهني منذ 2015، حاصل على رخصة السياقة صنف B وصنف D، وحارس أمن خاص بخبرة 7 سنوات. سياقة آمنة، التزام بالمواعيد وتعامل باحترافية.",
        address: "الداخلة، المغرب",
        whatsappSubtitle: "أرسل رسالة",
        whatsappMessage: "السلام عليكم غالي، ",
        servicesTitle: "تواصل معي",
        actions: [
          { label: "الرقم الثاني", sub: "+212 6 72 42 14 20", url: "tel:+212672421420", icon: "phone" }
        ],
        badgesTitle: "باختصار",
        badges: [
          { label: "منذ 2015", sub: "سائق مهني", icon: "wheel" },
          { label: "7 سنوات", sub: "حارس أمن خاص", icon: "shield" },
          { label: "رخصة B · D", sub: "سيارات خفيفة ونقل الركاب", icon: "car" },
          { label: "باك +2", sub: "المستوى الدراسي", icon: "grad" }
        ],
        companiesTitle: "الخبرة المهنية",
        companies: [
          { name: "سائق مهني", text: "منذ 2015. سياقة السيارات الخفيفة (صنف B منذ 2015) وحافلات نقل الركاب والمستخدمين (صنف D منذ 2026).",
            tags: ["سياقة آمنة ومنضبطة", "الالتزام التام بالمواعيد", "معرفة جيدة بالطرق والمسارات", "المراقبة اليومية للمركبة", "حسن استقبال الركاب", "احترام قانون السير"] },
          { name: "حارس أمن خاص", text: "خبرة 7 سنوات. حراسة وتأمين المنشآت والممتلكات والأشخاص، ومراقبة عمليات الدخول والخروج بدقة.",
            tags: ["جولات تفقدية منتظمة", "الوقاية من المخاطر", "التدخل السريع في الحالات الطارئة", "استقبال وتوجيه الزوار", "التقارير اليومية في سجل الحراسة"] }
        ],
        chipGroups: [
          { title: "اللغات", items: ["العربية · اللغة الأم", "الفرنسية · مستوى متوسط", "الإنجليزية · مستوى مبتدئ"] }
        ]
      }
    }
  },

  {
    // YASSINE SADIK (Settat) — aménagement & décoration d'intérieur — vraie carte client, ne pas supprimer
    slug: "yassine-sadik",
    firstName: "Yassine",
    lastName: "Sadik",
    profession: "Aménagement & décoration d'intérieur",
    company: "",
    photo: "/photos/yassine-sadik.jpg",
    description: "Aménagement et décoration d'intérieur à Settat et ses environs : salons, chambres, cuisines et espaces professionnels. Un accompagnement complet, de l'idée jusqu'aux finitions, pour des intérieurs modernes et soignés.",

    phone: "+212 6 90 10 99 45",
    email: "",
    address: "Settat",
    mapsUrl: "",

    whatsapp: "+212690109945",
    whatsappLabel: "Demander un devis",
    whatsappSubtitle: "Réponse rapide sur WhatsApp",
    whatsappMessage: "Bonjour Yassine, je souhaite un devis pour l'aménagement de mon intérieur.\nVille : \nType de travaux : \nSurface approximative : ",
    primaryAction: "whatsapp",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    website: "",
    googleReviewsUrl: "",

    galleryTitle: "Nos réalisations",
    gallery: [
      { src: "/photos/yassine/1.jpg", caption: "Salon & plafond lumineux" },
      { src: "/photos/yassine/2.jpg", caption: "Éclairage indirect" },
      { src: "/photos/yassine/3.jpg", caption: "Lignes lumineuses croisées" },
      { src: "/photos/yassine/4.jpg", caption: "Cuisine ouverte & lignes LED" },
      { src: "/photos/yassine/5.jpg", caption: "Caisson lumineux" },
      { src: "/photos/yassine/6.jpg", caption: "Couloir & corniches LED" },
      { src: "/photos/yassine/7.jpg", caption: "Caissons & spots" },
      { src: "/photos/yassine/8.jpg", caption: "Faux plafond modulaire" },
      { src: "/photos/yassine/9.jpg", caption: "Chantier en cours" }
    ],

    badgesTitle: "Nos services",
    badges: [
      { label: "Aménagement complet", sub: "De l'idée aux finitions", icon: "home" },
      { label: "Décoration intérieure", sub: "Matières, couleurs, ambiance", icon: "sparkle" },
      { label: "Faux plafonds & éclairage", sub: "Caissons, LED indirect", icon: "bolt" },
      { label: "Habillage mural", sub: "Moulures, meubles TV", icon: "tool" }
    ],

    instagram: "yassinesadik5", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "noir"
  },

  {
    // DR.PHONES (Tanger) — Anass Benachir, réparation mobile — vraie carte client, ne pas supprimer
    slug: "dr-phones",
    firstName: "Dr.phones",
    lastName: "",
    profession: "Réparation iPhone & Android · Tanger",
    company: "Anass Benachir · Fondateur",
    photo: "/photos/dr-phones.jpg",
    description: "Votre téléphone, notre expertise. Réparation iPhone et Android, microsoudure et diagnostic professionnel à Tanger, pour les particuliers comme pour les magasins.",

    phone: "+212 6 61 97 65 89",
    email: "anass.drphones@gmail.com",
    address: "Tanger",
    mapsUrl: "https://maps.app.goo.gl/V9QfueAtMr63qpHU7",

    whatsapp: "+212661976589",
    whatsappLabel: "Demander une réparation",
    whatsappSubtitle: "Réponse rapide sur WhatsApp",
    whatsappMessage: "Bonjour Dr.phones, j'ai besoin d'une réparation.\nModèle du téléphone : \nProblème : ",
    primaryAction: "whatsapp",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer Dr.phones dans votre téléphone",
    website: "",
    googleReviewsUrl: "https://search.google.com/local/writereview?placeid=ChIJ47uExK-HCw0RkkOqt05uJqM",

    badgesTitle: "Pour les particuliers",
    badges: [
      { label: "Écran & batterie", sub: "Remplacement soigné", icon: "phone" },
      { label: "Problème de charge", sub: "Connecteur, batterie", icon: "bolt" },
      { label: "Panne logicielle", sub: "Blocage, mise à jour", icon: "tool" },
      { label: "Tous les modèles", sub: "iPhone & Android", icon: "check" }
    ],
    badgeGroups: [
      { title: "Pour les magasins", badges: [
        { label: "Microsoudure", sub: "IC repair", icon: "wrench" },
        { label: "Cartes mères", sub: "Réparation électronique", icon: "tool" },
        { label: "Diagnostic avancé", sub: "Pannes complexes", icon: "chart" },
        { label: "Service B2B", sub: "Partenariat de confiance", icon: "briefcase" }
      ] },
      { title: "Pourquoi Dr.phones", badges: [
        { label: "Qualité garantie", sub: "Pièces et travail", icon: "shield" },
        { label: "Service rapide", sub: "Délais courts", icon: "clock" },
        { label: "Technicien expérimenté", sub: "Diagnostic précis", icon: "star" },
        { label: "Tanger", sub: "Atelier Dr.phones", icon: "pin" }
      ] }
    ],

    instagram: "anassbenachir", facebook: "https://www.facebook.com/share/19uRy9H4qJ/", tiktok: "dr_phones", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit"
  },

  {
    // YOUSSEF MANSOURI — vraie carte client, ne pas supprimer — Authentic Morocco by Mansouri (Casa Transfer + Casablanca Travel Experience) — profil bilingue FR / EN
    slug: "youssef-mansouri",
    firstName: "Youssef",
    lastName: "Mansouri",
    profession: "Tour Planner & Transport Services",
    company: "Fondateur · Authentic Morocco by Mansouri",
    photo: "/photos/youssef-mansouri.jpg",
    description: "Transferts privés, chauffeur VIP et circuits sur mesure à Casablanca et dans tout le Maroc. Plus de 11 ans d'expérience au service des voyageurs du monde entier.",

    phone: "+212 660 604 600",
    email: "mansouriyoussef305@gmail.com",
    address: "Aéroport Mohammed V · Casablanca",
    mapsUrl: "https://maps.app.goo.gl/s2nxMjSiPzUyQBrL6",

    whatsapp: "+212660604600",
    whatsappLabel: "Planifier mon voyage",
    whatsappSubtitle: "Réponse rapide sur WhatsApp",
    whatsappMessage: "Bonjour Youssef, je souhaite organiser un voyage.\nDate : \nNombre de personnes : \nLieu de prise en charge : \nService (transfert, circuit, expérience) : ",
    primaryAction: "whatsapp",
    waRow: true,
    waRowSubtitle: "+212 660 604 600",
    servicesTitle: "Contact",
    saveSubtitle: "Enregistrer le numéro dans votre téléphone",
    actions: [
      { label: "Telegram", sub: "+212 631 27 12 26", url: "https://t.me/+212631271226", icon: "telegram" }
    ],
    website: "",
    googleReviewsUrl: "https://g.page/r/CUBEyAenpuWIEBE/review",

    companiesTitle: "Nos entreprises",
    companies: [
      { name: "Casa Transfer", logo: "/photos/casa-transfer-logo.png", url: "https://casatransfer.com",
        text: "Transferts privés et chauffeur VIP depuis l'aéroport Mohammed V (CMN), à Casablanca et dans tout le Maroc.",
        tags: ["Accueil à l'aéroport", "Chauffeur privé", "Excursions", "24h/24 · 7j/7"] },
      { name: "Casablanca Travel Experience", logo: "/photos/casablanca-travel-experience-logo.png", url: "https://casablancatravelexperience.com",
        text: "Visites privées de Casablanca, circuits d'escale et expériences culinaires avec un guide local.",
        tags: ["Visite d'escale", "Cours de cuisine", "Hammam", "Visite gastronomique"] }
    ],

    badgesTitle: "En chiffres",
    badges: [
      { label: "11+ ans", sub: "d'expérience", icon: "trophy" },
      { label: "5.0 ★", sub: "plus de 450 avis", icon: "star" },
      { label: "24h/24", sub: "7 jours sur 7", icon: "clock" },
      { label: "100 % privé", sub: "aucun frais caché", icon: "shield" }
    ],
    fleetTitle: "Notre flotte",
    fleet: [
      { img: "/photos/ym-skoda.jpg", label: "Berline d'affaires", sub: "Skoda Superb · 1 à 3 pers." },
      { img: "/photos/ym-classe-e.jpg", label: "Berline VIP", sub: "Mercedes Classe E" },
      { img: "/photos/ym-vito.jpg", label: "Van VIP", sub: "Mercedes Vito · 7 places" },
      { img: "/photos/ym-sprinter.jpg", label: "Minibus VIP", sub: "Sprinter · 17 places" }
    ],
    chipGroups: [
      { title: "Destinations", items: ["Casablanca", "Rabat", "Fès", "Chefchaouen", "Marrakech", "Essaouira", "Atlas", "Merzouga & Sahara", "Tanger"] },
      { title: "Paiement", items: ["Espèces", "Carte bancaire / TPE", "PayPal", "Virement", "Lien de paiement"] }
    ],
    stepsTitle: "Comment réserver",
    steps: [
      { title: "Choisissez votre service", text: "Transfert aéroport, chauffeur privé, visite de la ville, circuit au Maroc ou expérience culinaire." },
      { title: "Envoyez vos détails", text: "Date, horaires de vol, nombre de personnes, lieu de prise en charge et demandes particulières." },
      { title: "Recevez la confirmation", text: "Itinéraire et prix clair par WhatsApp ou e-mail. Réservez maintenant, payez à votre arrivée." }
    ],

    instagram: "authentic_morocco_by_mansouri", facebook: "https://www.facebook.com/share/1JUciKMKK5/", tiktok: "casatransfertaxi", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "ivoire",

    lang: "fr",
    i18n: {
      en: {
        profession: "Tour Planner & Transport Services",
        company: "Founder · Authentic Morocco by Mansouri",
        description: "Private transfers, VIP chauffeur and tailor-made tours in Casablanca and across Morocco. Over 11 years of experience welcoming travellers from all over the world.",
        address: "Mohammed V Airport · Casablanca",
        whatsappLabel: "Plan my trip",
        whatsappSubtitle: "Quick reply on WhatsApp",
        whatsappMessage: "Hello Youssef, I would like to plan a trip.\nDate: \nNumber of travellers: \nPick-up location: \nService (transfer, tour, experience): ",
        servicesTitle: "Contact",
        saveSubtitle: "Save the number to your phone",
        companiesTitle: "Our companies",
        companies: [
          { name: "Casa Transfer", logo: "/photos/casa-transfer-logo.png", url: "https://casatransfer.com",
            text: "Private transfers and VIP chauffeur service from Mohammed V Airport (CMN), in Casablanca and across Morocco.",
            tags: ["Airport meet & greet", "Private driver", "Day trips", "24/7"] },
          { name: "Casablanca Travel Experience", logo: "/photos/casablanca-travel-experience-logo.png", url: "https://casablancatravelexperience.com",
            text: "Private Casablanca tours, layover tours and food experiences with a local guide.",
            tags: ["Layover tour", "Cooking class", "Hammam", "Food tour"] }
        ],
        badgesTitle: "Key figures",
        badges: [
          { label: "11+ years", sub: "of experience", icon: "trophy" },
          { label: "5.0 ★", sub: "450+ reviews", icon: "star" },
          { label: "24/7", sub: "every day", icon: "clock" },
          { label: "100% private", sub: "no hidden fees", icon: "shield" }
        ],
        fleetTitle: "Our fleet",
        fleet: [
          { img: "/photos/ym-skoda.jpg", label: "Business sedan", sub: "Skoda Superb · 1 to 3 pax" },
          { img: "/photos/ym-classe-e.jpg", label: "VIP sedan", sub: "Mercedes E-Class" },
          { img: "/photos/ym-vito.jpg", label: "VIP van", sub: "Mercedes Vito · 7 seats" },
          { img: "/photos/ym-sprinter.jpg", label: "VIP minibus", sub: "Sprinter · 17 seats" }
        ],
        chipGroups: [
          { title: "Destinations", items: ["Casablanca", "Rabat", "Fes", "Chefchaouen", "Marrakech", "Essaouira", "Atlas Mountains", "Merzouga & Sahara", "Tangier"] },
          { title: "Payment", items: ["Cash", "Credit / debit card", "PayPal", "Bank transfer", "Payment link"] }
        ],
        stepsTitle: "How to book",
        steps: [
          { title: "Choose your service", text: "Airport transfer, private driver, city tour, Morocco tour or food experience." },
          { title: "Send your details", text: "Date, flight times, number of travellers, pick-up location and any special requests." },
          { title: "Get your confirmation", text: "Clear itinerary and price by WhatsApp or email. Book now, pay on arrival." }
        ]
      }
    }
  },

  {
    // MEHDI DELIVERY (Casablanca) — livreur / coursier — vraie carte client, ne pas supprimer
    slug: "mehdi-delivery",
    firstName: "Mehdi",
    lastName: "Delivery",
    profession: "Livreur · Coursier",
    company: "",
    photo: "/photos/mehdi-delivery.jpg",
    description: "Courses express, livraison de colis et de documents à Casablanca, pour les particuliers comme pour les professionnels. Un service rapide, fiable et soigné.",

    phone: "+212 6 00 76 39 56",
    email: "maatani43@gmail.com",
    address: "Casablanca",
    mapsUrl: "",

    whatsapp: "+212600763956",
    whatsappLabel: "Commander une course",
    whatsappSubtitle: "Réponse rapide sur WhatsApp",
    whatsappMessage: "Bonjour Mehdi, je souhaite une livraison.\nRécupération : \nLivraison : \nÀ livrer : \nPour quand : ",
    servicesTitle: "Contact",
    primaryAction: "whatsapp",
    saveSubtitle: "Pour vos prochaines courses",
    website: "",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "",

    stepsTitle: "Comment commander",
    steps: [
      "Envoyez votre demande sur WhatsApp : adresse de récupération et de livraison",
      "Mehdi vous confirme le tarif et l'heure de passage",
      "Votre commande est récupérée et livrée rapidement"
    ],

    badgesTitle: "Nos services",
    badges: [
      { label: "Courses express", sub: "Achats du quotidien ou imprévus", icon: "bolt" },
      { label: "Particuliers", sub: "Courses et colis à domicile", icon: "home" },
      { label: "Professionnels", sub: "Documents, courriers, marchandise", icon: "briefcase" },
      { label: "Livraison de colis", sub: "Dans tout Casablanca", icon: "box" }
    ],

    hours: [
      { days: "Lundi – Vendredi", time: "8h00 – 19h00" },
      { days: "Samedi", time: "8h00 – 17h00" },
      { days: "Dimanche", time: "Fermé" }
    ],

    instagram: "mehdi_delivry", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "", snapchat: "",
    otherSocials: [],
    theme: "nuit"
  },

  {
    // Taxi Parisien Van (Paris) — chauffeur privé — vraie carte client, ne pas supprimer
    slug: "taxi-parisien-van",
    firstName: "Taxi Parisien",
    lastName: "Van",
    profession: "Chauffeur privé · Paris",
    company: "",
    photo: "/photos/taxi-parisien-van.jpg",
    description: "Votre chauffeur privé en van 8 places, 24h/24 et 7j/7 : courses dans Paris, transferts vers les aéroports, les gares et Disneyland, et longs trajets partout en France et vers les pays frontaliers.",

    phone: "+33 7 58 02 49 84",
    email: "ettaliifati87@gmail.com",
    address: "Paris",
    mapsUrl: "",

    whatsapp: "+33758024984",
    whatsappLabel: "Réserver mon trajet",
    whatsappSubtitle: "Réponse rapide sur WhatsApp",
    whatsappMessage: "Bonjour, je souhaite réserver un trajet.\nDépart : \nArrivée : \nDate et heure : \nNombre de passagers : ",
    servicesTitle: "Contact",
    primaryAction: "whatsapp",
    saveSubtitle: "Pour vos prochains trajets",
    website: "",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "",

    stepsTitle: "Comment réserver",
    steps: [
      "Envoyez votre trajet sur WhatsApp : départ, arrivée, date et heure",
      "Nous vous confirmons le tarif et la prise en charge",
      "Votre chauffeur vous attend à l'heure convenue"
    ],

    badgesTitle: "Nos trajets",
    badges: [
      { label: "Courses en ville", sub: "Dans tout Paris", icon: "city" },
      { label: "Aéroports", sub: "Roissy-CDG · Orly · Beauvais", icon: "plane" },
      { label: "Gares", sub: "Toutes les gares de Paris", icon: "train" },
      { label: "Disneyland Paris", sub: "Depuis Paris", icon: "castle" },
      { label: "Toute la France", sub: "Longue distance", icon: "route" },
      { label: "Pays frontaliers", sub: "Belgique, Suisse, Allemagne…", icon: "globe" }
    ],

    badgeGroups: [
      { title: "Votre confort", badges: [
        { label: "Van 8 places", sub: "Idéal familles & groupes", icon: "van" },
        { label: "Siège bébé", sub: "Inclus sur demande", icon: "baby" },
        { label: "24h/24 · 7j/7", sub: "Jour, nuit et week-end", icon: "clock" },
        { label: "Paris", sub: "Prise en charge dans tout Paris", icon: "pin" }
      ] },
      { title: "Paiement", badges: [
        { label: "Carte bancaire", sub: "CB acceptée", icon: "card" },
        { label: "Espèces", icon: "cash" },
        { label: "Paiement en ligne", icon: "link" }
      ] }
    ],

    instagram: "ettaliifati",
    snapchat: "fati_ettalii",
    facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    // ULTRA PROJETS (Agadir) — même gérant que RIBATE PRO — vraie carte client, ne pas supprimer
    slug: "ultra-projets",
    firstName: "Maati",
    lastName: "RIBATE",
    profession: "Gérant",
    company: "ULTRA PROJETS",
    photo: "/photos/ultra-projets-logo.jpg",
    description: "ULTRA PROJETS réalise vos travaux de génie civil, de forage et d'irrigation, ainsi que vos installations de pompage solaire, partout au Maroc.",

    phone: "+212 6 61 38 50 41",
    email: "ribate@hotmail.com",
    address: "Quartier El Houda, Agadir",
    mapsUrl: "https://maps.app.goo.gl/QztC6SjqSH8JC7Cg6",

    whatsapp: "0661385041",
    whatsappLabel: "Demander un devis",
    whatsappSubtitle: "Réponse sur WhatsApp",
    whatsappMessage: "Bonjour, je souhaite un devis pour des travaux.",
    servicesTitle: "Devis gratuit",
    website: "",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "",

    badgesTitle: "Nos activités",
    badges: [
      { label: "Travaux génie civil", icon: "helmet" },
      { label: "Forage & irrigation", icon: "drop" },
      { label: "Pompage solaire", icon: "solar" },
      { label: "Basé à Agadir", icon: "pin" }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },  {
    // RIBATE PRO (Agadir) — génie civil — vraie carte client, ne pas supprimer
    slug: "ribate-pro",
    firstName: "Maati",
    lastName: "RIBATE",
    profession: "Gérant",
    company: "RIBATE PRO",
    photo: "/photos/ribate-pro-logo.jpg",
    description: "RIBATE PRO réalise vos travaux de génie civil, de forage et d'irrigation, ainsi que vos installations de pompage solaire, partout au Maroc.",

    phone: "+212 6 61 38 50 41",
    email: "ribate@hotmail.com",
    address: "Quartier El Houda, Agadir",
    mapsUrl: "https://maps.app.goo.gl/QztC6SjqSH8JC7Cg6",

    whatsapp: "0661385041",
    whatsappLabel: "Demander un devis",
    whatsappSubtitle: "Réponse sur WhatsApp",
    whatsappMessage: "Bonjour, je souhaite un devis pour des travaux.",
    servicesTitle: "Devis gratuit",
    website: "",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "",

    badgesTitle: "Nos activités",
    badges: [
      { label: "Travaux génie civil", icon: "helmet" },
      { label: "Forage & irrigation", icon: "drop" },
      { label: "Pompage solaire", icon: "solar" },
      { label: "Basé à Agadir", icon: "pin" }
    ],

    instagram: "", facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    // Mohamed Soufiane El Ouahabi — commerce — vraie carte client, ne pas supprimer
    slug: "soufiane-el-ouahabi",
    firstName: "Mohamed Soufiane",
    lastName: "El Ouahabi",
    profession: "Commerce",
    company: "",
    photo: "/photos/soufiane-el-ouahabi.jpg",
    description: "N'hésitez pas à me contacter : je vous réponds rapidement sur WhatsApp, Telegram et Botim.",

    phone: "+212 7 09 32 55 87",
    email: "elouahabimohamedsofian@gmail.com",
    address: "",
    mapsUrl: "",

    whatsapp: "0719142580",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappSubtitle: "07 19 14 25 80",
    whatsappMessage: "Bonjour, je vous contacte depuis votre carte VisiTap.",
    website: "",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "",

    servicesTitle: "Me contacter",
    actions: [
      { label: "Écrire sur Telegram", sub: "07 19 14 25 80", url: "https://t.me/+212719142580", icon: "telegram" },
      { label: "Botim : 07 19 14 25 80", sub: "Touchez pour copier le numéro", copy: "0719142580", toast: "Numéro copié, collez-le dans Botim", icon: "chat" }
    ],

    instagram: "mohamed_sofian_el_ouahabi",
    facebook: "https://www.facebook.com/share/1A5evZ1Cvd/",
    tiktok: "", linkedin: "", youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "nuit"
  },

  {
    // Zaman Horlogerie (Rabat) — vraie carte client, ne pas supprimer
    slug: "zaman-horlogerie",
    firstName: "Zaman",
    lastName: "Horlogerie",
    profession: "Montres vintage originales",
    company: "",
    photo: "/photos/zaman-logo.jpg",
    description: "Des montres vintage authentiques, sélectionnées une à une : Seiko, Orient, Citizen, Junghans… Basés à Rabat, livraison gratuite.",

    phone: "+212 6 64 21 24 57",
    email: "",
    address: "",
    mapsUrl: "",

    whatsapp: "0664212457",
    whatsappLabel: "Commander sur WhatsApp",
    whatsappSubtitle: "Réponse rapide",
    whatsappMessage: "Bonjour, je suis intéressé(e) par une de vos montres.",
    website: "",
    appointmentUrl: "",
    appointmentLabel: "",
    googleReviewsUrl: "",

    actions: [
      { label: "Commander en DM Instagram", sub: "Écrivez-nous en message privé", url: "https://ig.me/m/zaman_1953_ma", icon: "chat" },
      { label: "Voir toutes nos montres", sub: "@zaman_1953_ma sur Instagram", url: "https://www.instagram.com/zaman_1953_ma", icon: "instagram" }
    ],

    galleryTitle: "Quelques pièces",
    gallery: [
      { src: "/photos/zaman/1.jpg", caption: "Carl Edmond" },
      { src: "/photos/zaman/2.jpg", caption: "Seiko 5 · Automatique" },
      { src: "/photos/zaman/3.jpg", caption: "Junghans" },
      { src: "/photos/zaman/4.jpg", caption: "Seiko Quartz" },
      { src: "/photos/zaman/5.jpg", caption: "Seiko Quartz" },
      { src: "/photos/zaman/6.jpg", caption: "Seiko 5 · Automatique" }
    ],

    stepsTitle: "Comment commander",
    steps: [
      "Choisissez votre montre sur notre Instagram",
      "Écrivez-nous en DM ou sur WhatsApp",
      "Réservez-la avec un acompte",
      "Recevez-la chez vous, livraison gratuite"
    ],

    badgesTitle: "Nos garanties",
    badges: [
      { label: "100 % original", icon: "check" },
      { label: "Livraison gratuite", icon: "truck" },
      { label: "Basé à Rabat", icon: "pin" },
      { label: "Réparation & entretien", sub: "@dr.watch.ma", url: "https://www.instagram.com/dr.watch.ma", icon: "wrench" }
    ],

    instagram: "zaman_1953_ma",
    facebook: "", tiktok: "", linkedin: "", youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "ivoire"
  },

  {
    slug: "youssef-alaoui",
    firstName: "Youssef",
    lastName: "Alaoui",
    profession: "Avocat au barreau",
    company: "Cabinet Alaoui & Associés",
    photo: "",
    description: "Profil de démonstration aux données fictives. Conseil et contentieux en droit des affaires et droit immobilier.",

    phone: "+212 600 000 002",
    email: "contact@example.com",
    address: "Boulevard d'Anfa, Casablanca",
    mapsUrl: "",

    whatsapp: "0600000002",
    whatsappMessage: "",
    website: "www.example.com",
    appointmentUrl: "",
    googleReviewsUrl: "",

    linkedin: "https://www.linkedin.com/in/youssef-alaoui-demo",
    x: "@youssefalaoui_demo",
    otherSocials: [
      { label: "Publications juridiques", url: "https://example.com/publications" }
    ],

    theme: "nuit"
  },

  {
    slug: "salma-idrissi",
    firstName: "Salma",
    lastName: "Idrissi",
    profession: "Dermatologue",
    company: "",
    photo: "",
    description: "Profil de démonstration aux données fictives. Dermatologie médicale et esthétique.",

    phone: "",
    email: "salma@example.com",
    address: "Hay Riad, Rabat",

    appointmentUrl: "https://example.com/rdv",
    instagram: "@dr.salma.demo",

    theme: "emeraude"
  },
   
  {
    slug: "salma-amarti",
    firstName: "Salma",
    lastName: "el amarti",
    profession: "Dermatologue",
    company: "",
    photo: "",
    description: "Profil de démonstration aux données fictives. Dermatologie médicale et esthétique.",

    phone: "",
    email: "salma@example.com",
    address: "Hay Riad, Rabat",

    appointmentUrl: "https://example.com/rdv",
    instagram: "@dr.salma.demo",

    theme: "emeraude"
  },
   
  {
    // Profil minimal : seuls les éléments renseignés s'affichent
    slug: "lina-hair",
    firstName: "Lina",
    lastName: "",
    profession: "Coiffeuse & coloriste",
    company: "Lina Hair Studio",
    photo: "",
    description: "Profil de démonstration aux données fictives.",

    phone: "+212 600 000 004",
    instagram: "@linahair.demo",
    tiktok: "linahair.demo",

    theme: "bordeaux"
  },

  /* ===================================================================
     CARTES PRÉPARÉES : profil-01 à profil-50
     -------------------------------------------------------------------
     Chaque carte physique pointe vers https://<votre-domaine>/profil-XX.
     Lors de la vente d'une carte : remplacez UNIQUEMENT les informations
     (nom, métier, photo, coordonnées, réseaux, thème…) du profil
     correspondant. Ne modifiez JAMAIS la ligne « slug » et ne supprimez
     pas le profil : l'adresse et le QR code imprimés en dépendent.
     =================================================================== */
  {
    slug: "profil-01",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "hamza",
    lastName: "elamarti",
    profession: "medecin cardiologue",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "0656916627", email: "hamzaelamarti604@gmail.com", address: "", mapsUrl: "",

    whatsapp: "0656916627", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-02",                  // NE PAS MODIFIER : adresse et QR code imprimés — profil de DÉMONSTRATION (pub VisiTap, carte standard), identité fictive
    firstName: "Salma",
    lastName: "BENNANI",
    profession: "Responsable Marketing",
    company: "Meridia Finance · Casablanca",
    photo: "",
    description: "Je pilote la stratégie de marque, les campagnes digitales et la communication de Meridia Finance. Échangeons sur vos projets de partenariat, d'événement ou de visibilité.",

    phone: "+212 6 00 00 00 00",
    email: "s.bennani@meridia-finance.ma",
    address: "Boulevard d'Anfa, Casablanca",
    mapsUrl: "",

    whatsapp: "+212600000000",
    whatsappMessage: "Bonjour Mme Bennani,",
    saveSubtitle: "Enregistrer Salma BENNANI dans votre téléphone",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    badgesTitle: "Expertises",
    badges: [
      { label: "Stratégie de marque", sub: "Positionnement & image", icon: "sparkle" },
      { label: "Marketing digital", sub: "Campagnes & réseaux sociaux", icon: "megaphone" },
      { label: "Partenariats", sub: "Sponsoring & co-branding", icon: "users" },
      { label: "Événementiel", sub: "Salons & lancements", icon: "trophy" }
    ],

    instagram: "https://www.instagram.com/", facebook: "https://www.facebook.com/", tiktok: "", linkedin: "https://www.linkedin.com/",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-03",                  // NE PAS MODIFIER : adresse et QR code imprimés — profil de DÉMONSTRATION (pub VisiTap, carte personnalisée), cabinet fictif
    firstName: "Atelier",
    lastName: "Sable",
    profession: "Architecture & Intérieur",
    company: "Kenza EL ALAOUI · Architecte fondatrice",
    photo: "/photos/profil-03.jpg",
    description: "Cabinet d'architecture basé à Marrakech : villas contemporaines, rénovation de riads et architecture intérieure. De l'esquisse à la remise des clés, nous concevons des lieux qui respirent la lumière et la matière.",

    phone: "+212 6 00 00 00 00",
    email: "contact@atelier-sable.ma",
    address: "Guéliz, Marrakech",
    mapsUrl: "",

    whatsapp: "+212600000000",
    whatsappMessage: "Bonjour Atelier Sable, j'aimerais parler d'un projet.",
    saveSubtitle: "Enregistrer Atelier Sable dans votre téléphone",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    badgesTitle: "Nos savoir-faire",
    badges: [
      { label: "Villas & résidences", sub: "Conception sur mesure", icon: "city" },
      { label: "Rénovation de riads", sub: "Patrimoine & modernité", icon: "key" },
      { label: "Architecture intérieure", sub: "Mobilier & matières", icon: "sparkle" },
      { label: "Suivi de chantier", sub: "Jusqu'à la remise des clés", icon: "helmet" }
    ],

    hours: [
      { days: "Lundi – Vendredi", time: "9h – 18h" },
      { days: "Samedi", time: "Sur rendez-vous" }
    ],

    instagram: "atelier.sable", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "sable"
  },

  {
    slug: "profil-04",                  // NE PAS MODIFIER : adresse et QR code imprimés — profil de DÉMONSTRATION (pub VisiTap, carte personnalisée), agence fictive
    firstName: "Azur",
    lastName: "Voyages",
    profession: "Agence de voyages",
    company: "Agdal · Rabat",
    photo: "/photos/profil-04.jpg",
    description: "Billets d'avion, séjours, circuits et voyages de noces : nous organisons votre voyage de A à Z, au Maroc comme à l'étranger, avec un conseiller qui vous suit avant, pendant et après le départ.",

    phone: "+212 6 00 00 00 00",
    email: "contact@azur-voyages.ma",
    address: "Agdal, Rabat",
    mapsUrl: "",

    whatsapp: "+212600000000",
    whatsappMessage: "Bonjour Azur Voyages, je souhaite préparer un voyage.",
    saveSubtitle: "Enregistrer Azur Voyages dans votre téléphone",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    badgesTitle: "Nos services",
    badges: [
      { label: "Billetterie avion", sub: "Toutes compagnies", icon: "plane" },
      { label: "Séjours & hôtels", sub: "Au Maroc et à l'étranger", icon: "key" },
      { label: "Circuits organisés", sub: "En groupe ou en famille", icon: "users" },
      { label: "Voyages de noces", sub: "Sur mesure", icon: "sparkle" }
    ],

    hours: [
      { days: "Lundi – Samedi", time: "9h – 19h" }
    ],

    instagram: "https://www.instagram.com/", facebook: "https://www.facebook.com/", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "nuit"
  },

  {
    slug: "profil-05",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "05",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-06",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "06",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-07",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "07",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-08",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "08",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-09",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "09",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-10",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "10",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-11",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "11",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-12",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "12",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-13",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "13",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-14",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "14",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-15",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "15",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-16",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "16",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-17",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "17",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-18",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "18",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-19",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "19",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-20",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "20",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-21",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "21",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-22",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "22",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-23",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "23",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-24",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "24",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-25",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "25",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-26",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "26",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-27",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "27",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-28",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "28",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-29",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "29",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-30",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "30",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-31",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "31",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-32",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "32",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-33",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "33",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-34",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "34",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-35",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "35",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-36",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "36",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-37",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "37",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-38",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "38",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-39",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "39",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-40",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "40",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-41",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "41",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-42",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "42",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-43",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "43",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-44",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "44",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-45",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "45",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-46",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "46",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-47",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "47",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-48",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "48",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    theme: "noir"
  },

  {
    slug: "profil-49",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "49",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    editable: true,                     // espace de modification (/modifier) — test
    theme: "noir"
  },

  {
    slug: "profil-50",                  // NE PAS MODIFIER : adresse et QR code imprimés
    firstName: "Profil",
    lastName: "50",
    profession: "Carte VisiTap disponible",
    company: "",
    photo: "",
    description: "Profil fictif en attente d'attribution. Informations à remplacer par celles du client.",

    phone: "", email: "", address: "", mapsUrl: "",

    whatsapp: "", whatsappMessage: "",
    website: "",
    appointmentUrl: "", appointmentLabel: "",
    googleReviewsUrl: "",

    instagram: "", facebook: "", tiktok: "", linkedin: "",
    youtube: "", x: "", snapchat: "", pinterest: "",
    otherSocials: [],

    editable: true,                     // espace de modification (/modifier) — test
    theme: "noir"
  }
];
