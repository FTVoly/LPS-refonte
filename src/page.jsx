import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Sparkles, Menu, X, Cpu, CarFront, CalendarCheck, Shield, ArrowUpRight, Globe } from 'lucide-react';

// --- INJECTION DES POLICES ET STYLES (Thème Clair) ---
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600&family=Syne:wght@400;600;700;800&display=swap');
  
  :root {
    --gold: #D4AF37;
    --bg-light: #FDFBF7; /* Blanc cassé luxueux */
    --text-dark: #1A1A1A;
  }
  
  body {
    font-family: 'Manrope', sans-serif;
    background-color: var(--bg-light);
    color: var(--text-dark);
    overflow-x: hidden;
    cursor: none; 
  }

  h1, h2, h3, h4, h5, .font-syne {
    font-family: 'Syne', sans-serif;
  }

  html { scroll-behavior: smooth; }

  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: var(--bg-light); }
  ::-webkit-scrollbar-thumb { background: #E5E5E5; border-radius: 10px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--gold); }

  /* Glassmorphism pour le thème clair */
  .glass-panel {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
  }
  
  .glass-panel-gold {
    background: rgba(212, 175, 55, 0.1);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(212, 175, 55, 0.3);
  }

  .glow-gold {
    box-shadow: 0 0 40px rgba(212, 175, 55, 0.3);
  }
`;

// --- DICTIONNAIRE DE TRADUCTION ---
const dict = {
  fr: {
    nav: { drive: "Drive", rent: "Rent", conciergerie: "Conciergerie", wedding: "Wedding", conditions: "Nos Conditions" },
    hero: {
      subtitle: "Redéfinir l'excellence automobile",
      desc: "Bien plus qu'une location. Une ingénierie de services haut de gamme conçue pour ceux qui exigent la perfection, de la route à la conciergerie privée.",
      btn1: "Découvrir la flotte",
      btn2: "Conciergerie Privée"
    },
    home: {
      title: "Luxury Premium",
      span: "Services",
      desc: "Spécialisé dans la location de véhicules haut de gamme récents et parfaitement entretenus, avec ou sans chauffeur.",
      driveDesc: "Doté d'un service de conciergerie de prestige adapté à toutes vos demandes, LP DRIVE met à votre disposition des chauffeurs bilingues et expérimentés qui feront de vos déplacements un agréable moment à bord de nos véhicules.",
      rentDesc: "LP RENT vous propose une large gamme de véhicules exceptionnels (Porsche, Ferrari, Bentley, Rolls-Royce, Smart, Mercedes, BMW...) qui saura satisfaire tous vos besoins (déplacements professionnels et personnels).",
      conciergeDesc: "LP CONCIERGERIE met à votre disposition un service de conciergerie sur mesure qui répondra à toutes vos attentes.",
      pillarsTitle: "Nos Piliers d'Excellence",
      fleetTitle: "La Flotte",
      fleetBtn: "Voir tout le catalogue",
      footerDesc: "La quintessence du service automobile et de la conciergerie de luxe. L'excellence comme seul standard.",
      contactBtn: "Nous contacter",
      legal: "Légal",
      contact: "Contact",
      pillars: "Piliers"
    },
    rentPage: {
      dayRate: "JOURNÉE :",
      bookBtn: "Réserver ce véhicule",
      otherModels: "Autres modèles sur demande"
    },
    conditionsPage: {
      title1: "CONDITIONS GÉNÉRALES DE VENTE",
      section1_title: "Véhicule avec chauffeur particulier, transport de personnes",
      section1_text: "Les prix indiqués dans nos tarifs incluent la TVA au taux fixé par les réglementations en vigueur pour les prestations de transports (*), le service chauffeur, le carburant et les assurances illimitées « personnes transportées ». Les péages, frais de parking et repas sont à la charge des personnes transportées. Les bagages sont acceptés dans la limite de 30 kg par personne transportée et demeurant sous la garde de celle-ci. Sur demande, une fiche de transport est délivrée à la personne transportée à l’achèvement de la prestation de transport.",
      section2_title: "Modes de paiement acceptés",
      section2_text: "Espèces, chèques, cartes bancaires (Visa ou Master Card). Toute prestation de transport est payable comptant à son achèvement ; si la personne transportée possède la qualité de « client en compte », la prestation donne lieu à la facturation payable à réception, avant le 12 du mois suivant celui de son exécution. Toute réclamation n'est recevable que dans les 7 jours de l'exécution de la prestation de transport concernée. Tout différend relève des Tribunaux au lieu du Siège Social de la société Luxury Premium Services.",
      section3_title: "(*) Taux De TVA Appliqué",
      section3_text: "20% (taux qui serait à actualiser en cas de changement par toutes dispositions législatives et/ou réglementaires).",
      important_title: "TRÈS IMPORTANT",
      important_text: "Le transport de personnes à titre payant est une activité réglementée. Seuls les véhicules autorisés (Grande Remise, Transport occasionnel) peuvent effectuer ce service. Nous nous permettons de vous mettre en garde contre certaines organisations utilisant des voitures non agréées qui sont en dehors de toute légalité et ne peuvent vous offrir aucune garantie.",
      title2: "CONDITIONS GÉNÉRALES DE LOCATION",
      section4_title: "Extrait",
      section4_text1: "Nos prix sont exprimés en Euros T.T.C. (T.V.A. 20% incluse). Ils s’entendent par tranche de 24h. Au-delà une journée supplémentaire sera facturée. Nos prix comprennent le kilométrage inclus indiqué sur chaque contrat, la responsabilité civile, les assurances tiers-collision illimitées, vol-incendie (après déduction de la franchise non rachetable du véhicule, lorsque tout ou partie de la responsabilité du conducteur est engagée, ou sans possibilité de recours auprès d’un tiers), les dommages de carrosserie suite à un accident, l’entretien, excepté le carburant consommé qui reste à la charge du locataire.",
      section4_text2: "Les dommages causés aux parties hautes du véhicule ainsi que les chocs sous caisse sont exclus, de même que les marchandises transportées, les déchirures et crevaisons de pneumatiques, les frais de parking, les frais de fourrière, et tous les autres frais divers qui restent à la charge du locataire lorsque sa responsabilité se trouve engagée. Le matériel spécifique amovible (rampe d’accès, enrouleurs, sangles, ceintures etc.) doit impérativement être restitué avec le véhicule. Tout matériel non rendu ou détérioré sera facturé. Les bris de glace ne sont pas couverts. Le conducteur sera déchu de son assurance en cas de conduite en état d’ivresse ou sous l’emprise de stupéfiants.",
      section5_title: "Documents Nécessaires",
      section5_text: "Carte bancaire accréditée par Luxury Premium Services, chèque bancaire (après qualification), pièce d'identité, permis de conduire de plus de 3 ans, justificatif de domicile, un bon de commande (pour les entreprises) avec un chèque bancaire (après qualification). Dans tous les cas une pré-autorisation sera demandée.",
      section6_title: "Conditions De Locations",
      section6_text: "Le conducteur sera âgé de 25 ans minimum, et titulaire d'un permis de conduire de plus de 3 ans. Hormis certaines catégories de véhicules : voiture de sport et catégorie haut de gamme, où le titulaire devra être en possession d'un permis de conduire depuis plus de 5 ans et être âgé de 25 ans minimum. Conducteur de moins de 25 ans, majoration de 12,00 € TTC par location. Conducteur additionnel : 30,00 € TTC par location, avec un maximum de 2 conducteurs.",
      section7_title: "Abandon Du Véhicules",
      section7_text1: "Sauf accord préalable et écrit du loueur, le véhicule devra être restitué à l'agence qui a établi le contrat de location. En cas de force majeure, tout rapatriement et frais divers inhérents resteront à la charge totale du client.",
      section7_text2: "Pour plus d'informations, contactez notre agence."
    },
    pages: {
      drive: { 
        title: "LP Drive", 
        subtitle: "Des solutions adaptées à vos demandes pour vous accompagner tout au long de vos déplacements qu'ils soient dans un cadre professionnel ou privé.",
        content: [
          "LP Drive est spécialisé dans la location de véhicules haut de gamme avec chauffeur en France et dans les grandes villes Européennes.",
          "L'équipe LP DRIVE met à votre disposition des chauffeurs professionnels et expérimentés, en cas d'aléas, nous le remplaçons sans délai.",
          "Réactivité, Disponibilité et Confidentialité sont nos atouts maîtres."
        ],
        tableTitle: "NOS TARIFS",
        tableSubtitle: "Les prix affichés incluent le service avec chauffeur, l'assurance et les frais de carburant.",
        tableHeaders: ["Modèle", "Mise À Dispo Prix /Jour*", "Heure Supplémentaire"],
        tableNote1: "*Les prix indiqués sont pour une durée de contrat inférieur à 7 jours, au-delà nous effectuons un devis.",
        tableNote2: "Autres modèles sur demande"
      },
      rent: { 
        title: "LP Rent", 
        subtitle: "Tout au long de l'année l'équipe LP RENT œuvre afin de vous proposer des nouveautés en exclusivité.",
        content: [
          "LP RENT vous propose une large gamme de véhicules de luxe adaptée à vos besoins (Smart, Mini, Mercedes, BMW, Maserati, Bentley, Ferrari, Lamborghini, Rolls-Royce...)."
        ],
        hasCarGrid: true // Active la grille de véhicules
      },
      conciergerie: { 
        title: "LP Conciergerie", 
        subtitle: "La maîtrise d'un grand savoir-faire de toute une équipe motivée afin de faire de chacune de vos demandes un évènement exceptionnel.",
        content: [
          "LP CONCIERGERIE partagera avec vous ses adresses les plus confidentielles et les plus tendances.",
          "L'équipe vous signalera les événements les plus rares et imaginera pour vous le scénario de vos désirs (villa, yacht, jet privé, hélicoptère, accueil VIP)."
        ]
      },
      wedding: { 
        title: "LP Wedding", 
        subtitle: "POUR VOTRE MARIAGE, CHAQUE DÉTAIL COMPTE.",
        content: [
          "LP Wedding met à votre disposition son savoir-faire de plus de 5 ans dans le domaine du transport de personnes et vous propose la location avec chauffeur pour votre mariage.",
          "Le mariage est un jour unique dans votre vie !",
          "Parmi les nombreux critères auxquels il faut penser pour organiser une cérémonie de mariage, le transport des jeunes mariés est un élément essentiel pour lequel vous devez choisir ce qui se fait de mieux."
        ],
        statsLabel: "Années d'expérience",
        pricing: "Forfait mariage à partir de 850€ - demandez votre devis sur la page contact"
      },
      contact: { 
        title: "Nous Contacter", 
        desc: "Notre équipe est à votre disposition pour toute demande de réservation, devis sur-mesure ou information concernant nos services.",
        contactInfo: {
          phone: "01.48.42.54.77",
          email: "contact@infolps.fr"
        }
      }
    }
  },
  en: {
    nav: { drive: "Drive", rent: "Rent", conciergerie: "Concierge", wedding: "Wedding", conditions: "Terms & Conditions" },
    hero: {
      subtitle: "Redefining automotive excellence",
      desc: "More than a rental. High-end service engineering designed for those who demand perfection, from the road to private concierge services.",
      btn1: "Discover the fleet",
      btn2: "Private Concierge"
    },
    home: {
      title: "Luxury Premium",
      span: "Services",
      desc: "Specialized in renting recent, perfectly maintained high-end vehicles, with or without a driver.",
      driveDesc: "Equipped with a prestige concierge service adapted to all your requests, LP DRIVE provides bilingual and experienced drivers to make your travels a pleasant moment aboard our vehicles.",
      rentDesc: "LP RENT offers a wide range of exceptional vehicles (Porsche, Ferrari, Bentley, Rolls-Royce, Smart, Mercedes, BMW...) that will satisfy all your needs (professional and personal travel).",
      conciergeDesc: "LP CONCIERGERIE offers a tailor-made concierge service that will meet all your expectations.",
      pillarsTitle: "Our Pillars of Excellence",
      fleetTitle: "The Fleet",
      fleetBtn: "View full catalog",
      footerDesc: "The epitome of automotive service and luxury concierge. Excellence as the only standard.",
      contactBtn: "Contact us",
      legal: "Legal",
      contact: "Contact",
      pillars: "Pillars"
    },
    rentPage: {
      dayRate: "DAILY RATE:",
      bookBtn: "Book this vehicle",
      otherModels: "Other models upon request"
    },
    conditionsPage: {
      title1: "TERMS OF SALE",
      section1_title: "Private chauffeured vehicle, passenger transport",
      section1_text: "The prices indicated in our rates include VAT at the rate set by current regulations for transport services (*), driver service, fuel, and unlimited 'transported persons' insurance. Tolls, parking fees, and meals are the responsibility of the transported persons. Luggage is accepted up to a limit of 30 kg per person transported and remains under their custody. Upon request, a transport receipt is issued to the transported person upon completion of the transport service.",
      section2_title: "Accepted payment methods",
      section2_text: "Cash, checks, credit cards (Visa or MasterCard). Any transport service is payable in cash upon completion; if the transported person has 'account client' status, the service gives rise to invoicing payable upon receipt, before the 12th of the month following its execution. Any claim is only admissible within 7 days of the execution of the transport service concerned. Any dispute falls within the jurisdiction of the Courts at the Head Office of Luxury Premium Services.",
      section3_title: "(*) Applicable VAT Rate",
      section3_text: "20% (rate to be updated in the event of a change by any legislative and/or regulatory provisions).",
      important_title: "VERY IMPORTANT",
      important_text: "Passenger transport for hire or reward is a regulated activity. Only authorized vehicles (Grande Remise, Occasional Transport) can perform this service. We would like to warn you against certain organizations using unauthorized cars which are completely illegal and cannot offer you any guarantee.",
      title2: "RENTAL TERMS",
      section4_title: "Excerpt",
      section4_text1: "Our prices are expressed in Euros including VAT (20% VAT included). They are based on 24-hour periods. Beyond that, an additional day will be charged. Our prices include the mileage indicated on each contract, civil liability, unlimited third-party collision insurance, theft-fire (after deduction of the non-waivable vehicle deductible, when all or part of the driver's liability is engaged, or without the possibility of recourse against a third party), body damage following an accident, maintenance, excluding fuel consumed which remains the responsibility of the renter.",
      section4_text2: "Damage caused to the upper parts of the vehicle as well as underbody shocks are excluded, as are transported goods, tire tears and punctures, parking fees, impound fees, and all other miscellaneous costs which remain the responsibility of the renter when their liability is engaged. Specific removable equipment (access ramp, retractors, straps, belts, etc.) must imperatively be returned with the vehicle. Any unreturned or damaged equipment will be invoiced. Glass breakage is not covered. The driver will forfeit their insurance in the event of driving while intoxicated or under the influence of narcotics.",
      section5_title: "Required Documents",
      section5_text: "Credit card accredited by Luxury Premium Services, bank check (after qualification), ID, driver's license held for more than 3 years, proof of address, purchase order (for companies) with a bank check (after qualification). In all cases, a pre-authorization will be requested.",
      section6_title: "Rental Conditions",
      section6_text: "The driver must be at least 25 years old and hold a driver's license for more than 3 years. Except for certain vehicle categories: sports cars and high-end categories, where the holder must have held a driver's license for more than 5 years and be at least 25 years old. Driver under 25 years old, surcharge of €12.00 incl. VAT per rental. Additional driver: €30.00 incl. VAT per rental, with a maximum of 2 drivers.",
      section7_title: "Vehicle Abandonment",
      section7_text1: "Unless prior written agreement from the lessor, the vehicle must be returned to the agency that established the rental contract. In the event of force majeure, any repatriation and various inherent costs will remain the total responsibility of the customer.",
      section7_text2: "For more information, please contact our agency."
    },
    pages: {
      drive: { 
        title: "LP Drive", 
        subtitle: "Tailor-made solutions to accompany you throughout your travels, whether professional or private.",
        content: [
          "LP Drive specializes in high-end chauffeured vehicle rentals in France and major European cities.",
          "The LP DRIVE team provides professional and experienced drivers. In case of unexpected events, we replace them immediately.",
          "Responsiveness, Availability, and Confidentiality are our master assets."
        ],
        tableTitle: "PRICE LIST",
        tableSubtitle: "Prices shown include driver services, insurance policy and unlimited fuel.",
        tableHeaders: ["Model", "Daily Price*", "Extra Hour"],
        tableNote1: "*Prices indicated are for a contract duration of less than 7 days, beyond that we provide a custom quote.",
        tableNote2: "Other models upon request"
      },
      rent: { 
        title: "LP Rent", 
        subtitle: "Throughout the year, the LP RENT team works to bring you exclusive new releases.",
        content: [
          "LP RENT offers a wide range of luxury vehicles tailored to your needs (Smart, Mini, Mercedes, BMW, Maserati, Bentley, Ferrari, Lamborghini, Rolls-Royce...)."
        ],
        hasCarGrid: true
      },
      conciergerie: { 
        title: "LP Concierge", 
        subtitle: "The mastery of a highly motivated team's know-how to make each of your requests an exceptional event.",
        content: [
          "LP CONCIERGERIE will share its most confidential and trendy addresses with you.",
          "Our team will notify you of the rarest events and design the scenario of your desires (villa, yacht, private jet, helicopter, VIP reception)."
        ]
      },
      wedding: { 
        title: "LP Wedding", 
        subtitle: "FOR YOUR WEDDING, EVERY DETAIL COUNTS.",
        content: [
          "LP Wedding puts its 5+ years of know-how in passenger transport at your disposal and offers chauffeured rentals for your wedding.",
          "Your wedding is a unique day in your life!",
          "Among the many criteria to consider when organizing a wedding ceremony, the transport of the newlyweds is an essential element for which you must choose the absolute best."
        ],
        statsLabel: "Years of experience",
        pricing: "Wedding package starting at 850€ - request a quote on the contact page"
      },
      contact: { 
        title: "Contact Us", 
        desc: "Our team is at your disposal for any booking request, custom quote or information.",
        contactInfo: {
          phone: "01.48.42.54.77",
          email: "contact@infolps.fr"
        }
      }
    }
  }
};

// --- DATA FLOTTE DE VÉHICULES ---
const fleetCars = [
  { id: 1, brand: "Smart", model: "Fortwo EQ", price: "150€", img: "https://images.unsplash.com/photo-1552554746-88005b4ce883?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 2, brand: "Fiat", model: "500 E", price: "180€", img: "https://images.unsplash.com/photo-1512351735230-a07bef68ed4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 3, brand: "Mercedes", model: "AMG GT", price: "1200€", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 4, brand: "BMW", model: "X6 M", price: "900€", img: "https://images.unsplash.com/photo-1555626906-fcf10d6851b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 5, brand: "Range Rover", model: "Sport", price: "1000€", img: "https://images.unsplash.com/photo-1606016159991-dfce4404e455?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 6, brand: "Land Rover", model: "Defender", price: "850€", img: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 7, brand: "Mercedes", model: "G63 AMG", price: "1300€", img: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 8, brand: "Porsche", model: "Taycan", price: "1100€", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 9, brand: "Ferrari", model: "458 Spider", price: "1600€", img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 10, brand: "Porsche", model: "911 Turbo S", price: "1500€", img: "https://images.unsplash.com/photo-1503376712351-1f60046b8eb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { id: 11, brand: "Lamborghini", model: "Aventador", price: "2200€", img: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" }
];


// --- CUSTOM HOOKS ---
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const currentRef = domRef.current;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.1 });
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); };
  }, []);
  return [domRef, isVisible];
};

const useParallax = (speed = 0.5) => {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const handleScroll = () => setOffset(window.pageYOffset);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return offset * speed;
};

// --- COMPOSANTS UI ---
const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'button' || e.target.closest('.magnetic-zone') || e.target.closest('.car-card')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        className="fixed top-0 left-0 w-4 h-4 bg-[#D4AF37] rounded-full pointer-events-none z-[9999] transition-transform duration-100 ease-out mix-blend-difference"
        style={{ transform: `translate3d(${mousePosition.x - 8}px, ${mousePosition.y - 8}px, 0) scale(${isHovering ? 2.5 : 1})` }}
      />
      <div 
        className="fixed top-0 left-0 w-12 h-12 border border-[#D4AF37]/50 rounded-full pointer-events-none z-[9998] transition-transform duration-300 ease-out hidden md:block"
        style={{ transform: `translate3d(${mousePosition.x - 24}px, ${mousePosition.y - 24}px, 0) scale(${isHovering ? 1.5 : 1})` }}
      />
    </>
  );
};

const MagneticButton = ({ children, className, onClick }) => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.3;
    const y = (e.clientY - top - height / 2) * 0.3;
    setPosition({ x, y });
  };
  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`magnetic-zone relative overflow-hidden transition-transform duration-200 ease-out ${className}`}
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};

const Reveal = ({ children, className = "", delay = "delay-0" }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${delay} ${className}`}>
      {children}
    </div>
  );
};

// --- COMPOSANT AGENT IA ---
const AiConcierge = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end magnetic-zone">
      <div className={`glass-panel rounded-2xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-bottom-right mb-4 ${isOpen ? 'w-80 h-96 opacity-100 scale-100' : 'w-0 h-0 opacity-0 scale-50'}`}>
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white/50">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Cpu size={18} className="text-[#D4AF37]" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <span className="font-syne font-semibold text-sm tracking-wider uppercase text-gray-900">Agent LP-01</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-black transition-colors"><X size={16} /></button>
        </div>
        <div className="p-5 flex flex-col h-[calc(100%-60px)]">
          <div className="flex-1 text-sm text-gray-600 space-y-4">
            <p className="animate-fade-in">{lang === 'fr' ? 'Système initialisé. Connexion établie.' : 'System initialized. Connection established.'}</p>
            <p className="animate-fade-in delay-150 text-gray-900 font-medium">{lang === 'fr' ? 'Bonjour. Je suis l\'intelligence artificielle de Luxury Premium Services. Comment puis-je vous aider ?' : 'Hello. I am the AI of Luxury Premium Services. How can I help you?'}</p>
          </div>
          <div className="relative mt-auto">
            <input type="text" placeholder={lang === 'fr' ? 'Votre requête...' : 'Your request...'} className="w-full bg-white border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors" disabled />
            <Sparkles size={14} className="absolute right-3 top-3.5 text-[#D4AF37]" />
          </div>
        </div>
      </div>
      <button onClick={() => setIsOpen(!isOpen)} className="w-16 h-16 rounded-full bg-white border border-[#D4AF37]/50 flex items-center justify-center shadow-xl relative group">
        <div className="absolute inset-0 rounded-full bg-[#D4AF37]/20 animate-ping opacity-50" />
        <Cpu size={24} className="text-[#D4AF37] relative z-10 group-hover:scale-110 transition-transform duration-300" />
      </button>
    </div>
  );
};

// --- PAGES DYNAMIQUES ---
const GenericPage = ({ data, t }) => {
  const parallaxOffset = useParallax(0.2);
  const imgBg = data.img || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80";

  // Etat pour le Modal de voiture
  const [selectedCar, setSelectedCar] = useState(null);

  // Bloque le scroll arrière-plan quand le modal est ouvert
  useEffect(() => {
    if (selectedCar) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedCar]);

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden flex flex-col pt-32 pb-20">
        <div 
          className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center z-0 opacity-[0.07]"
          style={{ backgroundImage: `url('${imgBg}')`, transform: `translateY(${parallaxOffset}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-light)] via-transparent to-[var(--bg-light)] z-0" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 w-full flex-1 flex flex-col justify-center mt-12">
          <Reveal>
            <h1 className="font-syne text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-8 text-gray-900">
              {data.title.split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? "text-[#D4AF37]" : ""}>{word} </span>
              ))}
            </h1>

            {data.subtitle && (
              <h3 className="text-xl md:text-2xl text-gray-800 font-medium mb-10 border-l-4 border-[#D4AF37] pl-6 uppercase tracking-wide">
                {data.subtitle}
              </h3>
            )}

            <div className="space-y-6 text-gray-600 text-lg max-w-3xl font-light mb-12">
              {data.content ? data.content.map((p, i) => <p key={i}>{p}</p>) : <p>{data.desc}</p>}
            </div>

            {/* TABLEAU DES TARIFS (Spécifique LP Drive) */}
            {data.tableHeaders && (
              <div className="mt-12 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                 <div className="text-center mb-8">
                   <h4 className="font-syne text-2xl md:text-3xl uppercase tracking-widest text-gray-900 mb-2">{data.tableTitle}</h4>
                   <div className="h-[2px] w-16 bg-[#D4AF37] mx-auto mb-4" />
                   <p className="text-sm text-gray-500">{data.tableSubtitle}</p>
                 </div>
                 
                 <div className="overflow-x-auto">
                   <table className="w-full text-left border-collapse">
                     <thead>
                       <tr className="border-b border-gray-200">
                         <th className="py-4 font-semibold text-gray-900 uppercase text-xs tracking-wider">{data.tableHeaders[0]}</th>
                         <th className="py-4 font-semibold text-gray-900 uppercase text-xs tracking-wider">{data.tableHeaders[1]}</th>
                         <th className="py-4 font-semibold text-gray-900 uppercase text-xs tracking-wider">{data.tableHeaders[2]}</th>
                       </tr>
                     </thead>
                     <tbody className="text-sm text-gray-600">
                       {[
                         { m: "Class E", p: "600€", e: "60€" },
                         { m: "Class V", p: "650€", e: "60€" },
                         { m: "Class S 350**", p: "850€", e: "100€" },
                         { m: "Class S 580", p: "950€", e: "100€" },
                         { m: "Class S Maybach", p: "1100€", e: "150€" },
                         { m: "Range Rover Sport**", p: "1100€", e: "150€" },
                         { m: "Range Rover", p: "1400€", e: "180€" }
                       ].map((row, i) => (
                         <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                           <td className="py-4 font-medium text-gray-900">{row.m}</td>
                           <td className="py-4">{row.p}</td>
                           <td className="py-4">{row.e}</td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
                 <div className="mt-6 text-xs text-gray-400 space-y-1">
                   <p>{data.tableNote1}</p>
                   <p className="font-semibold">{data.tableNote2}</p>
                 </div>
              </div>
            )}

            {/* GRILLE DE VÉHICULES (Spécifique LP Rent) */}
            {data.hasCarGrid && (
              <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {fleetCars.map(car => (
                  <div 
                    key={car.id} 
                    onClick={() => setSelectedCar(car)}
                    className="car-card group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-lg bg-gray-100"
                  >
                    <img 
                      src={car.img} 
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                    />
                    {/* Overlay Sombre au hover */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <span className="text-[#D4AF37] font-bold text-xs uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        {car.brand}
                      </span>
                      <span className="text-white font-syne text-2xl font-bold uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        {car.model}
                      </span>
                    </div>
                  </div>
                ))}
                {/* Note finale du catalogue */}
                <div className="col-span-full text-center mt-8 text-gray-500 font-medium text-sm">
                  {t.rentPage.otherModels}
                </div>
              </div>
            )}

            {/* INFORMATIONS DE CONTACT (Spécifique Page Contact) */}
            {data.contactInfo && (
              <div className="mt-12 bg-black text-white rounded-2xl p-8 md:p-12 shadow-xl inline-block w-full max-w-2xl">
                <div className="mb-10">
                  <h4 className="font-syne text-2xl md:text-3xl font-bold mb-4">Luxury Premium Services :</h4>
                  <a href={`tel:${data.contactInfo.phone.replace(/\./g, '')}`} className="block text-[#D4AF37] text-3xl md:text-4xl font-light tracking-widest hover:text-white transition-colors duration-300">
                    {data.contactInfo.phone}
                  </a>
                </div>
                
                <div>
                  <h4 className="font-syne text-2xl md:text-3xl font-bold mb-4">Email :</h4>
                  <a href={`mailto:${data.contactInfo.email}`} className="block text-[#D4AF37] text-xl md:text-2xl font-light tracking-wider hover:text-white transition-colors duration-300">
                    {data.contactInfo.email}
                  </a>
                </div>
              </div>
            )}

            {(data.statsLabel || data.pricing) && (
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center mt-12 pt-8 border-t border-gray-200">
                {data.statsLabel && (
                  <div className="flex items-center gap-4">
                    <span className="font-syne text-5xl md:text-6xl text-[#D4AF37]">5+</span>
                    <span className="text-sm uppercase tracking-widest text-gray-500 w-24 leading-tight">{data.statsLabel}</span>
                  </div>
                )}
                {data.pricing && (
                  <div className="glass-panel-gold bg-[#D4AF37]/5 px-6 py-4 rounded-xl text-sm font-semibold tracking-wider text-[#D4AF37] uppercase">
                    {data.pricing}
                  </div>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* MODAL DE FICHE VÉHICULE */}
      {selectedCar && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-fade-in">
          {/* Arrière-plan flouté */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            onClick={() => setSelectedCar(null)}
          />
          
          {/* Contenu de la Fiche */}
          <div className="relative bg-[#FDFBF7] w-full max-w-5xl h-auto md:h-[600px] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row transform transition-all">
            {/* Bouton Fermer */}
            <button 
              onClick={() => setSelectedCar(null)} 
              className="absolute top-4 right-4 z-10 text-gray-500 hover:text-black bg-white/50 backdrop-blur-sm rounded-full p-2 transition-colors"
            >
              <X size={24} />
            </button>

            {/* Image Produit */}
            <div className="w-full md:w-1/2 h-64 md:h-full relative">
              <img src={selectedCar.img} alt={selectedCar.model} className="w-full h-full object-cover" />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-gray-900 shadow-sm">
                {selectedCar.brand}
              </div>
            </div>

            {/* Infos Produit (Reproduction fidèle de la maquette) */}
            <div className="w-full md:w-1/2 p-8 md:p-14 flex flex-col justify-center bg-[#FDFBF7]">
              <h2 className="font-syne text-3xl md:text-5xl uppercase font-medium text-gray-900 mb-2 tracking-tight">
                {selectedCar.model}
              </h2>
              
              <p className="text-gray-600 font-semibold mb-10 text-sm md:text-base">
                Luxury Premium Services
              </p>
              
              <p className="text-lg md:text-xl font-light text-gray-800 uppercase tracking-widest border-t border-gray-200 pt-8">
                {t.rentPage.dayRate} {selectedCar.price}
              </p>

              <button className="mt-12 bg-black text-white py-4 px-8 rounded-lg uppercase tracking-widest text-sm font-semibold hover:bg-[#D4AF37] transition-colors w-max shadow-lg">
                {t.rentPage.bookBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Composant Spécifique : Nos Conditions
const ConditionsPage = ({ t }) => {
  return (
    <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto bg-white min-h-screen">
      <Reveal>
        <div className="text-center mb-16 border-b border-[#D4AF37]/30 pb-8">
          <h1 className="font-syne text-3xl md:text-4xl text-gray-900 uppercase tracking-widest">
            {t.title1}
          </h1>
        </div>

        <div className="space-y-12 text-sm text-gray-600 leading-relaxed font-light">
          {/* CGV */}
          <div>
            <h3 className="text-[#D4AF37] uppercase tracking-wider mb-4 font-medium">{t.section1_title}</h3>
            <p>{t.section1_text}</p>
          </div>

          <div>
            <h3 className="text-[#D4AF37] uppercase tracking-wider mb-4 font-medium">{t.section2_title}</h3>
            <p>{t.section2_text}</p>
          </div>

          <div>
            <h3 className="text-[#D4AF37] uppercase tracking-wider mb-4 font-medium">{t.section3_title}</h3>
            <p>{t.section3_text}</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-400">
            <h3 className="text-gray-900 uppercase tracking-wider mb-2 font-semibold">{t.important_title}</h3>
            <p>{t.important_text}</p>
          </div>
        </div>

        <div className="text-center my-16 border-b border-[#D4AF37]/30 pb-8">
          <h1 className="font-syne text-3xl md:text-4xl text-gray-900 uppercase tracking-widest">
            {t.title2}
          </h1>
        </div>

        <div className="space-y-12 text-sm text-gray-600 leading-relaxed font-light">
           {/* CGL */}
           <div>
            <h3 className="text-[#D4AF37] uppercase tracking-wider mb-4 font-medium">{t.section4_title}</h3>
            <p className="mb-4">{t.section4_text1}</p>
            <p>{t.section4_text2}</p>
          </div>

          <div>
            <h3 className="text-[#D4AF37] uppercase tracking-wider mb-4 font-medium">{t.section5_title}</h3>
            <p>{t.section5_text}</p>
          </div>

          <div>
            <h3 className="text-[#D4AF37] uppercase tracking-wider mb-4 font-medium">{t.section6_title}</h3>
            <p>{t.section6_text}</p>
          </div>

          <div>
            <h3 className="text-[#D4AF37] uppercase tracking-wider mb-4 font-medium">{t.section7_title}</h3>
            <p>{t.section7_text1}</p>
            <p className="mt-4 font-medium">{t.section7_text2}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};


// --- SECTIONS PRINCIPALES DU SITE ---

const Navbar = ({ onNavigate, lang, setLang }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const tNav = dict[lang].nav;

  const handleNav = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-40 px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO IMAGE */}
        <button onClick={() => handleNav('home')} className="flex items-center">
          <img src="/IMG_7586.png" alt="LPS Logo" className="h-12 md:h-16 object-contain drop-shadow-sm" />
        </button>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-widest uppercase text-gray-600">
          {['drive', 'rent', 'conciergerie', 'wedding'].map(item => (
            <button key={item} onClick={() => handleNav(item)} className="hover:text-[#D4AF37] transition-colors">{tNav[item]}</button>
          ))}
          <button onClick={() => handleNav('conditions')} className="hover:text-[#D4AF37] transition-colors">{tNav.conditions}</button>
          
          <div className="w-[1px] h-4 bg-gray-300" />
          
          <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} className="flex items-center gap-2 hover:text-black transition-colors font-bold text-lg">
            <Globe size={16} /> {lang === 'fr' ? 'FR' : 'EN'}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 py-6 px-6 flex flex-col gap-6 shadow-xl">
          {['drive', 'rent', 'conciergerie', 'wedding', 'conditions'].map(item => (
            <button key={item} onClick={() => handleNav(item)} className="text-left font-syne uppercase text-lg text-gray-800">{tNav[item]}</button>
          ))}
          <div className="border-t border-gray-100 pt-4">
             <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} className="flex items-center gap-2 text-gray-900 font-bold">
               <Globe size={18} /> {lang === 'fr' ? 'Passer en English' : 'Switch to Français'}
             </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = ({ onNavigate, t }) => {
  const parallaxOffset = useParallax(0.3);
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#FDFBF7]">
      <div 
        className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center z-0 opacity-10"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503376712351-1f60046b8eb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80')", transform: `translateY(${parallaxOffset}px)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FDFBF7]/50 to-[#FDFBF7] z-0" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <Reveal delay="delay-100">
          <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs md:text-sm font-semibold mb-6">
            {t.subtitle}
          </p>
        </Reveal>
        <Reveal delay="delay-200">
          <h1 className="font-syne text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.85] uppercase tracking-tighter mb-8 text-gray-900">
            <span className="block">Luxury</span>
            <span className="block text-[#D4AF37]">Premium</span>
            <span className="block">Services</span>
          </h1>
        </Reveal>
        <Reveal delay="delay-300">
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
            {t.desc}
          </p>
        </Reveal>
        <Reveal delay="delay-400">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <MagneticButton onClick={() => onNavigate('rent')} className="bg-[#D4AF37] text-white hover:bg-black px-8 py-4 rounded-full font-semibold tracking-wider uppercase text-sm w-full md:w-auto transition-colors">
              {t.btn1} <ArrowUpRight size={16} />
            </MagneticButton>
            <MagneticButton onClick={() => onNavigate('conciergerie')} className="border border-gray-300 text-gray-900 hover:border-[#D4AF37] hover:text-[#D4AF37] px-8 py-4 rounded-full font-semibold tracking-wider uppercase text-sm w-full md:w-auto transition-colors">
              {t.btn2}
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const HomePresentation = ({ t }) => (
  <section className="py-24 px-6 bg-[#FDFBF7] relative z-10">
    <div className="max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-20">
          <h2 className="font-syne text-3xl md:text-5xl text-gray-900 uppercase tracking-tight mb-8">
            {t.title} <span className="text-[#D4AF37]">{t.span}</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed max-w-4xl mx-auto">
            {t.desc}
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left relative">
        <div className="hidden md:block absolute top-0 bottom-0 left-1/3 w-[1px] bg-gray-200" />
        <div className="hidden md:block absolute top-0 bottom-0 left-2/3 w-[1px] bg-gray-200" />

        <Reveal delay="delay-100" className="md:pr-8">
          <h3 className="text-[#D4AF37] font-syne text-2xl uppercase mb-6 flex items-center gap-3">
            <Shield size={24} /> LP Drive
          </h3>
          <p className="text-gray-600 text-base leading-relaxed">{t.driveDesc}</p>
        </Reveal>
        <Reveal delay="delay-200" className="md:px-4">
          <h3 className="text-[#D4AF37] font-syne text-2xl uppercase mb-6 flex items-center gap-3">
            <CarFront size={24} /> LP Rent
          </h3>
          <p className="text-gray-600 text-base leading-relaxed">{t.rentDesc}</p>
        </Reveal>
        <Reveal delay="delay-300" className="md:pl-8">
          <h3 className="text-[#D4AF37] font-syne text-2xl uppercase mb-6 flex items-center gap-3">
            <Sparkles size={24} /> Conciergerie
          </h3>
          <p className="text-gray-600 text-base leading-relaxed">{t.conciergeDesc}</p>
        </Reveal>
      </div>
    </div>
  </section>
);

const Pillars = ({ onNavigate, t }) => {
  const pillars = [
    { id: 'drive', title: "LP Drive", desc: t.driveDesc.substring(0, 80) + '...', icon: <Shield size={24}/>, img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 'rent', title: "LP Rent", desc: t.rentDesc.substring(0, 80) + '...', icon: <CarFront size={24}/>, img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 'conciergerie', title: "LP Conciergerie", desc: t.conciergeDesc.substring(0, 80) + '...', icon: <Sparkles size={24}/>, img: "https://images.unsplash.com/photo-1551882547-ff40c0d12c5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 'wedding', title: "LP Wedding", desc: "L'élégance automobile au service de votre jour le plus mémorable.", icon: <CalendarCheck size={24}/>, img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <section className="py-32 px-6 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="font-syne text-4xl md:text-6xl uppercase tracking-tighter mb-20 text-gray-900 border-b border-gray-200 pb-8">
            {t.pillarsTitle.split(' ')[0]} <span className="text-[#D4AF37]">{t.pillarsTitle.split(' ')[1]}</span> {t.pillarsTitle.split(' ').slice(2).join(' ')}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <Reveal key={idx} delay={`delay-[${idx * 100}ms]`}>
              <div onClick={() => onNavigate(pillar.id)} className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer bg-gray-100 shadow-md">
                <div className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-80 transition-opacity duration-700 group-hover:scale-110 ease-out" style={{ backgroundImage: `url(${pillar.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end transition-transform duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <div className="text-[#D4AF37] mb-4 opacity-70 group-hover:opacity-100 transition-opacity">{pillar.icon}</div>
                  <h3 className="font-syne text-2xl font-bold uppercase tracking-tight mb-2 text-white">{pillar.title}</h3>
                  <p className="text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{pillar.desc}</p>
                  <div className="mt-6 w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:border-transparent transition-all duration-300">
                    <ArrowUpRight size={18} className="text-white" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const FleetSlider = ({ onNavigate, t }) => (
  <section className="py-32 overflow-hidden relative bg-[#F8F8F5]">
     <div className="max-w-7xl mx-auto px-6 mb-16 flex justify-between items-end">
       <Reveal>
        <h2 className="font-syne text-4xl md:text-5xl uppercase tracking-tighter text-gray-900">
          {t.fleetTitle.split(' ')[0]} <span className="text-[#D4AF37]">{t.fleetTitle.split(' ')[1]}</span>
        </h2>
       </Reveal>
       <Reveal delay="delay-100">
          <button onClick={() => onNavigate('rent')} className="hidden md:flex items-center text-xs tracking-widest uppercase text-gray-500 hover:text-[#D4AF37] font-semibold">
            {t.fleetBtn} <ChevronRight size={14} className="ml-1"/>
          </button>
       </Reveal>
     </div>
     <div className="flex gap-8 px-6 pb-12 w-[300vw] md:w-[150vw] hover:-translate-x-10 transition-transform duration-[2s] ease-out">
        {/* Card 1 */}
        <div onClick={() => onNavigate('rent')} className="w-[80vw] md:w-[40vw] flex-shrink-0 group cursor-pointer">
          <div className="h-[50vh] rounded-2xl overflow-hidden relative mb-6 shadow-xl">
            <img src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Porsche" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-black font-bold">LP Rent</div>
          </div>
          <h4 className="font-syne text-2xl uppercase tracking-tight text-gray-900 group-hover:text-[#D4AF37] transition-colors font-bold">Porsche 911 GT3 RS</h4>
          <div className="flex gap-4 mt-3 text-xs text-gray-500 tracking-wider font-semibold"><span>520 CH</span><span>•</span><span>0-100 KM/H 3.2S</span></div>
        </div>
        {/* Card 2 */}
        <div onClick={() => onNavigate('drive')} className="w-[80vw] md:w-[40vw] flex-shrink-0 group cursor-pointer mt-12 md:mt-24">
          <div className="h-[50vh] rounded-2xl overflow-hidden relative mb-6 shadow-xl">
            <img src="https://images.unsplash.com/photo-1520031441872-265e4ff70366?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Mercedes" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-black font-bold">LP Drive</div>
          </div>
          <h4 className="font-syne text-2xl uppercase tracking-tight text-gray-900 group-hover:text-[#D4AF37] transition-colors font-bold">Mercedes G63 AMG</h4>
          <div className="flex gap-4 mt-3 text-xs text-gray-500 tracking-wider font-semibold"><span>585 CH</span><span>•</span><span>PRESTIGE SUV</span></div>
        </div>
     </div>
  </section>
);

const Footer = ({ onNavigate, t, tNav }) => (
  <footer className="py-20 px-6 bg-white border-t border-gray-200 relative overflow-hidden flex flex-col justify-between">
    <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
      
      {/* LOGO FOOTER */}
      <div>
        <button onClick={() => onNavigate('home')} className="flex items-center mb-6">
          <img src="/IMG_7586.png" alt="LPS Logo" className="h-16 md:h-20 object-contain drop-shadow-sm grayscale hover:grayscale-0 transition-all duration-300" />
        </button>
        <p className="text-gray-500 text-sm mb-8 pr-4">{t.footerDesc}</p>
      </div>
      
      <div>
        <h5 className="font-syne text-gray-900 uppercase tracking-widest mb-6 font-bold">{t.pillars}</h5>
        <ul className="space-y-4 text-sm text-gray-500 font-semibold">
          <li><button onClick={() => onNavigate('drive')} className="hover:text-[#D4AF37] transition-colors">LP Drive</button></li>
          <li><button onClick={() => onNavigate('rent')} className="hover:text-[#D4AF37] transition-colors">LP Rent</button></li>
          <li><button onClick={() => onNavigate('conciergerie')} className="hover:text-[#D4AF37] transition-colors">LP Conciergerie</button></li>
          <li><button onClick={() => onNavigate('wedding')} className="hover:text-[#D4AF37] transition-colors">LP Wedding</button></li>
        </ul>
      </div>
      <div>
        <h5 className="font-syne text-gray-900 uppercase tracking-widest mb-6 font-bold">{t.legal}</h5>
        <ul className="space-y-4 text-sm text-gray-500 font-semibold">
          <li><button onClick={() => onNavigate('conditions')} className="hover:text-black transition-colors">{tNav.conditions}</button></li>
          {/* Politique de confidentialité a été supprimée d'ici */}
        </ul>
      </div>
      <div>
        <h5 className="font-syne text-gray-900 uppercase tracking-widest mb-6 font-bold">{t.contact}</h5>
        <button onClick={() => onNavigate('contact')} className="w-full py-4 bg-gray-900 text-white text-sm uppercase tracking-widest hover:bg-[#D4AF37] rounded-lg transition-colors font-semibold shadow-md">
          {t.contactBtn}
        </button>
      </div>
    </div>
    
    {/* Copyright Section */}
    <div className="max-w-7xl mx-auto w-full mt-20 pt-8 border-t border-gray-100 text-center">
      <p className="text-gray-400 text-sm font-light uppercase tracking-wider">
        © 2026 luxury premium services. Inc. All rights reserved
      </p>
    </div>
  </footer>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [lang, setLang] = useState('fr');

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentDict = dict[lang];

  const renderPage = () => {
    if (currentPage === 'home') {
      return (
        <>
          <Hero onNavigate={handleNavigate} t={currentDict.hero} />
          <HomePresentation t={currentDict.home} />
          <Pillars onNavigate={handleNavigate} t={currentDict.home} />
          <FleetSlider onNavigate={handleNavigate} t={currentDict.home} />
        </>
      );
    }
    
    if (currentPage === 'conditions') {
      return <ConditionsPage t={currentDict.conditionsPage} />;
    }
    
    const pageContent = currentDict.pages[currentPage];
    if (pageContent) {
      return <GenericPage data={pageContent} t={currentDict} />;
    }
    
    return null;
  };

  return (
    <>
      <style>{fontStyles}</style>
      <div className="relative min-h-screen">
        <CustomCursor />
        <Navbar onNavigate={handleNavigate} lang={lang} setLang={setLang} />
        <main>{renderPage()}</main>
        <Footer onNavigate={handleNavigate} t={currentDict.home} tNav={currentDict.nav} />
        <AiConcierge lang={lang} />
      </div>
    </>
  );
}