import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CookieConsent from "react-cookie-consent";
import Logo from './logo2.svg';
import 'flag-icons/css/flag-icons.min.css';
import Logotyp3 from './logotyp3.svg';

const NovaWitryny: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'PL' | 'DE' | 'EN'>('PL');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState({
    hero: false,
    services: false,
    process: false,
    compatibility: false,
    testimonials: false,
    about: false,
    contact: false
  });
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentLightboxImage, setCurrentLightboxImage] = useState('');
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);

  const observerRefs = {
    hero: useRef(null),
    services: useRef(null),
    process: useRef(null),
    compatibility: useRef(null),
    testimonials: useRef(null),
    about: useRef(null),
    contact: useRef(null)
  };

  // Karuzela przeglądarek
  const browsers = [
    { name: "Google Chrome", icon: "fab fa-chrome", color: "#DB4437" },
    { name: "Mozilla Firefox", icon: "fab fa-firefox-browser", color: "#FF9500" },
    { name: "Safari", icon: "fab fa-safari", color: "#000000" },
    { name: "Microsoft Edge", icon: "fab fa-edge", color: "#0078D7" },
    { name: "Opera", icon: "fab fa-opera", color: "#FF1B2D" },
    { name: "Brave", icon: "fas fa-shield-alt", color: "#FB542B" }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2
    };
    
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const section = entry.target.getAttribute('data-section');
          if (section) {
            setIsVisible(prev => ({ ...prev, [section]: true }));
          }
        }
      });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    Object.keys(observerRefs).forEach(key => {
      if (observerRefs[key as keyof typeof observerRefs].current) {
        observer.observe(observerRefs[key as keyof typeof observerRefs].current!);
      }
    });
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleLangDropdown = () => setIsLangDropdownOpen(!isLangDropdownOpen);
  const selectLanguage = (lang: 'PL' | 'DE' | 'EN') => {
    setCurrentLanguage(lang);
    setIsLangDropdownOpen(false);
  };

  const openLightbox = (image: string, images: string[], index: number = 0) => {
    setCurrentLightboxImage(images[index]);
    setLightboxImages(images);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setCurrentLightboxImage('');
    setLightboxImages([]);
  };

  const navigateLightbox = (direction: 'next' | 'prev') => {
    const currentIndex = lightboxImages.indexOf(currentLightboxImage);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % lightboxImages.length;
    } else {
      newIndex = (currentIndex - 1 + lightboxImages.length) % lightboxImages.length;
    }
    
    setCurrentLightboxImage(lightboxImages[newIndex]);
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.pageYOffset - 80,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsFormSubmitted(true);
      
      setTimeout(() => setIsFormSubmitted(false), 5000);
    }, 1500);
  };

  const translations = {
    PL: {
      nav: { home: "Strona Główna", services: "Usługi", process: "Proces", compatibility: "Kompatybilność", testimonials: "Opinie", about: "O Nas", contact: "Kontakt", quote: "Wyceń projekt" },
      hero: { title: "", subtitle: "Profesjonalne projektowanie i tworzenie stron internetowych", cta: "Stwórzmy razem Twoją wymarzoną stronę", servicesBtn: "Nasze usługi", contactBtn: "Skontaktuj się" },
      services: { 
        title: "Nasze Usługi", 
        description: "Oferujemy kompleksowe usługi projektowania i tworzenia stron internetowych dostosowane do Twoich potrzeb.",
        webDesign: { title: "Projektowanie stron", description: "Nowoczesne, responsywne i estetyczne projekty stron internetowych.", items: ["Projektowanie UI/UX","Responsywność RWD","Optymalizacja konwersji","Projektowanie graficzne"] },
        webDev: { title: "Tworzenie stron", description: "Programowanie stron internetowych z wykorzystaniem najnowszych technologii.", items: ["Strony WWW","W strukturze one-page lub multi-page","Kompatybilność z urządzeniami i przeglądarki","Optymalizacja wydajności"] },
        seo: { title: "Pozycjonowanie SEO", description: "Zwiększ widoczność swojej strony w wynikach wyszukiwania.", items: ["Audyt SEO","Optymalizacja treści","Link building","Analiza konkurencji"] },
        maintenance: { title: "Wsparcie i utrzymanie", description: "Kompleksowa opieka nad stroną po jej wdrożeniu.", items: ["Aktualizacje i backup","Monitoring bezpieczeństwa","Wsparcie techniczne","Raporty efektywności"] }
      },
      process: {
        title: "Jak pracujemy",
        steps: [
          { title: "Konsultacja i analiza", description: "Rozmawiamy o Twoich potrzebach, celach i oczekiwaniach.", icon: "fas fa-comments" },
          { title: "Projekt koncepcyjny", description: "Przygotowujemy makietę i schemat strony.", icon: "fas fa-pencil-ruler" },
          { title: "Realizacja i kodowanie", description: "Programujemy stronę zgodnie z wcześniejszymi ustaleniami.", icon: "fas fa-code" },
          { title: "Testowanie i optymalizacja", description: "Sprawdzamy działanie strony na różnych urządzeniach i przeglądarkach.", icon: "fas fa-check-double" },
          { title: "Wdrożenie strony", description: "Uruchamiamy stronę i wyjaśniamy jej działanie oraz cechy.", icon: "fas fa-rocket" },
          { title: "Wsparcie posprzedażowe", description: "Zapewniamy opiekę techniczną po zakończeniu projektu w razie ewentualnych błędów czy zmian przez 7 dni.", icon: "fas fa-headset" }
        ]
      },
      compatibility: {
        title: "Pełna kompatybilność",
        description: "Nasze strony działają perfekcyjnie na wszystkich urządzeniach i przeglądarkach",
        subtitle: "Gwarantujemy optymalne działanie na każdym urządzeniu"
      },
      about: { 
        title: "O Nas", 
        description1: "NOVA Witryny to zespół doświadczonych projektantów i programistów z pasją do tworzenia nowoczesnych stron internetowych.", 
        description2: "Specjalizujemy się w tworzeniu responsywnych, wydajnych i funkcjonalnych rozwiązań internetowych, które przynoszą realne korzyści biznesowe.", 
        stats: [
          { value: "120+", label: "Zrealizowanych projektów" },
          { value: "7+", label: "Lat doświadczenia" },
          { value: "117+", label: "Zadowolonych klientów" },
          { value: "7 dni", label: "Posprzedażowe wsparcie techniczne" }
        ]
      },
      contact: { 
        title: "Kontakt", 
        description: "Skontaktuj się z nami, aby omówić swój projekt.", 
        infoTitle: "Kontakt", 
        phone: "Telefon", 
        email: "Email", 
        address: "Adres", 
        formTitle: "Wyślij zapytanie", 
        name: "Imię i nazwisko", 
        company: "Firma", 
        message: "Opis projektu", 
        send: "Wyślij zapytanie" 
      },
      footer: { 
        description: "Profesjonalne projektowanie i tworzenie stron internetowych.", 
        services: "Usługi", 
        company: "Firma", 
        hours: "Godziny otwarcia", 
        rights: "Wszelkie prawa zastrzeżone. Strona autorstwa NOVA Witryny" 
      }
    },
    DE: {
      nav: { home: "Startseite", services: "Dienstleistungen", process: "Prozess", compatibility: "Kompatibilität", testimonials: "Bewertungen", about: "Über uns", contact: "Kontakt", quote: "Angebot einholen" },
      hero: { title: "", subtitle: "Professionelles Webdesign und Webentwicklung", cta: "Lassen Sie uns gemeinsam Ihre Traumwebsite erstellen", servicesBtn: "Unsere Dienstleistungen", contactBtn: "Kontakt aufnehmen" },
      services: { 
        title: "Unsere Dienstleistungen", 
        description: "Wir bieten umfassende Webdesign- und Webentwicklungsdienstleistungen, die auf Ihre Bedürfnisse zugeschnitten sind.",
        webDesign: { title: "Webdesign", description: "Moderne, responsive und ästhetische Webseitendesigns.", items: ["UI/UX-Design","Responsive Design","Konversionsoptimierung","Grafikdesign"] },
        webDev: { title: "Webentwicklung", description: "Webseitenprogrammierung mit den neuesten Technologien.", items: ["Webseiten und Online-Shops","Webanwendungen","Systemintegrationen","Leistungsoptimierung"] },
        seo: { title: "SEO-Optimierung", description: "Erhöhen Sie die Sichtbarkeit Ihrer Website in den Suchergebnissen.", items: ["SEO-Audit","Content-Optimierung","Linkbuilding","Wettbewerbsanalyse"] },
        maintenance: { title: "Support und Wartung", description: "Umfassende Betreuung Ihrer Website nach dem Launch.", items: ["Updates und Backup","Sicherheitsüberwachung","Technischer Support","Leistungsberichte"] }
      },
      process: {
        title: "Unser Arbeitsprozess",
        steps: [
          { title: "Beratung und Analyse", description: "Wir besprechen Ihre Bedürfnisse, Ziele und Erwartungen.", icon: "fas fa-comments" },
          { title: "Konzeptentwurf", description: "Wir erstellen ein Mockup und Grafikdesign Ihrer Website.", icon: "fas fa-pencil-ruler" },
          { title: "Umsetzung und Programmierung", description: "Wir programmieren die Website gemäß den vorherigen Absprachen.", icon: "fas fa-code" },
          { title: "Testing und Optimierung", description: "Wir testen die Website auf verschiedenen Geräten und Browsern.", icon: "fas fa-check-double" },
          { title: "Launch und Einarbeitung", description: "Wir starten die Website und schulen Sie in ihrer Bedienung.", icon: "fas fa-rocket" },
          { title: "Nachbetreuung", description: "Wir bieten technische Unterstützung nach Projektabschluss.", icon: "fas fa-headset" }
        ]
      },
      compatibility: {
        title: "Volle Kompatibilität",
        description: "Unsere Websites funktionieren einwandfrei auf allen Geräten und Browsern",
        subtitle: "Wir garantieren eine optimale Leistung auf jedem Gerät"
      },
      about: { 
        title: "Über uns", 
        description1: "NOVA Witryny ist ein Team erfahrener Designer und Entwickler mit Leidenschaft für moderne Webseiten.", 
        description2: "Wir spezialisieren uns auf die Erstellung responsiver, leistungsstarker und funktionaler Web-Lösungen, die echte Geschäftsvorteile bringen.", 
        stats: [
          { value: "120+", label: "Abgeschlossene Projekte" },
          { value: "7+", label: "Jahre Erfahrung" },
          { value: "98%", label: "Zufriedene Kunden" },
          { value: "24h", label: "Technischer Support" }
        ]
      },
      contact: { 
        title: "Kontakt", 
        description: "Kontaktieren Sie uns, um Ihr Projekt zu besprechen.", 
        infoTitle: "Kontakt", 
        phone: "Telefon", 
        email: "E-Mail", 
        address: "Adresse", 
        formTitle: "Anfrage senden", 
        name: "Vor- und Nachname", 
        company: "Firma", 
        message: "Projektbeschreibung", 
        send: "Anfrage senden" 
      },
      footer: { 
        description: "Professionelles Webdesign und Webentwicklung.", 
        services: "Dienstleistungen", 
        company: "Firma", 
        hours: "Öffnungszeiten", 
        rights: "Alle Rechte vorbehalten. Seite erstellt von NOVA Witryny" 
      }
    },
    EN: {
      nav: { home: "Home", services: "Services", process: "Process", compatibility: "Compatibility", testimonials: "Testimonials", about: "About", contact: "Contact", quote: "Get a quote" },
      hero: { title: "", subtitle: "Professional web design and development services", cta: "Let's create your dream website together", servicesBtn: "Our services", contactBtn: "Contact us" },
      services: { 
        title: "Our Services", 
        description: "We offer comprehensive web design and development services tailored to your needs.",
        webDesign: { title: "Web Design", description: "Modern, responsive and aesthetic website designs.", items: ["UI/UX Design","RWD Responsiveness","Conversion Optimization","Graphic Design"] },
        webDev: { title: "Web Development", description: "Website programming using the latest technologies.", items: ["Websites and online stores","Web applications","System integrations","Performance optimization"] },
        seo: { title: "SEO Optimization", description: "Increase your website's visibility in search results.", items: ["SEO Audit","Content Optimization","Link Building","Competitor Analysis"] },
        maintenance: { title: "Support and Maintenance", description: "Comprehensive care for your website after launch.", items: ["Updates and Backup","Security Monitoring","Technical Support","Performance Reports"] }
      },
      process: {
        title: "Our Process",
        steps: [
          { title: "Consultation and Analysis", description: "We discuss your needs, goals and expectations.", icon: "fas fa-comments" },
          { title: "Concept Design", description: "We prepare a mockup and graphic design of the website.", icon: "fas fa-pencil-ruler" },
          { title: "Implementation and Coding", description: "We program the website according to previous arrangements.", icon: "fas fa-code" },
          { title: "Testing and Optimization", description: "We test the website on different devices and browsers.", icon: "fas fa-check-double" },
          { title: "Launch and Training", description: "We launch the website and train you in its operation.", icon: "fas fa-rocket" },
          { title: "After-sales Support", description: "We provide technical support after project completion.", icon: "fas fa-headset" }
        ]
      },
      compatibility: {
        title: "Full Compatibility",
        description: "Our websites work perfectly on all devices and browsers",
        subtitle: "We guarantee optimal performance on every device"
      },
      about: { 
        title: "About Us", 
        description1: "NOVA Witryny is a team of experienced designers and developers passionate about creating modern websites.", 
        description2: "We specialize in creating responsive, efficient and functional web solutions that deliver real business benefits.", 
        stats: [
          { value: "120+", label: "Completed projects" },
          { value: "7+", label: "Years of experience" },
          { value: "98%", label: "Satisfied clients" },
          { value: "24h", label: "Technical support" }
        ]
      },
      contact: { 
        title: "Contact", 
        description: "Get in touch with us to discuss your project.", 
        infoTitle: "Contact", 
        phone: "Phone", 
        email: "Email", 
        address: "Address", 
        formTitle: "Send inquiry", 
        name: "Full name", 
        company: "Company", 
        message: "Project description", 
        send: "Send inquiry" 
      },
      footer: { 
        description: "Professional web design and development services.", 
        services: "Services", 
        company: "Company", 
        hours: "Opening Hours", 
        rights: "All rights reserved. Site by NOVA Witryny" 
      }
    }
  };

  const t = translations[currentLanguage];

  const ListItem: React.FC<{ item: string }> = ({ item }) => (
    <li className="flex items-center opacity-80 group-hover:opacity-100 transition-opacity duration-300">
      <i className="fas fa-check text-blue-600 mr-2 transform group-hover:scale-110 transition-transform duration-300"></i>
      <span className="text-gray-700">{item}</span>
    </li>
  );

  const ServiceCard: React.FC<{ icon: string; title: string; description: string; items: string[] }> = ({ icon, title, description, items }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-200 hover:-translate-y-2 group cursor-pointer">
      <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="space-y-2">{items.map((item,i)=><ListItem key={i} item={item} />)}</ul>
    </div>
  );

  const ProcessStep: React.FC<{ step: { title: string; description: string; icon: string }; index: number }> = ({ step, index }) => (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600 text-2xl">
        <i className={step.icon}></i>
      </div>
      <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
        <div className="text-blue-600 font-bold text-lg mb-2">Krok {index + 1}</div>
        <h3 className="font-bold text-xl mb-2 text-gray-900">{step.title}</h3>
        <p className="text-gray-600">{step.description}</p>
      </div>
    </div>
  );

  const BrowserIcon: React.FC<{ browser: { name: string; icon: string; color: string } }> = ({ browser }) => (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="text-4xl mb-2" style={{ color: browser.color }}>
        <i className={browser.icon}></i>
      </div>
      <span className="text-sm font-medium text-gray-700">{browser.name}</span>
    </div>
  );

  return (
    <div className="bg-gray-50">
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 flex items-center justify-center bg-blue-600 z-50 transition-opacity duration-500">
          <div className="relative">
            <div className="w-28 h-28 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            <img src={Logotyp3} alt="NOVA Witryny" className="h-8 w-auto absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 filter invert brightness-200" />
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`fixed w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-gray-900 shadow-xl py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <a href="#" onClick={(e)=>{e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'});}} className="flex items-center">
            <img src={Logotyp3} alt="NOVA Witryny" className="h-12 md:h-16 w-auto filter brightness-0 invert"/>
          </a>

          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#" className={`font-medium transition-colors ${isScrolled ? 'text-white hover:text-blue-400' : 'text-white hover:text-blue-300'}`}>{t.nav.home}</a>
            <a href="#uslugi" onClick={(e)=>handleSmoothScroll(e,'#uslugi')} className={`font-medium transition-colors ${isScrolled ? 'text-white hover:text-blue-400' : 'text-white hover:text-blue-300'}`}>{t.nav.services}</a>
            <a href="#proces" onClick={(e)=>handleSmoothScroll(e,'#proces')} className={`font-medium transition-colors ${isScrolled ? 'text-white hover:text-blue-400' : 'text-white hover:text-blue-300'}`}>{t.nav.process}</a>
            <a href="#kompatybilnosc" onClick={(e)=>handleSmoothScroll(e,'#kompatybilnosc')} className={`font-medium transition-colors ${isScrolled ? 'text-white hover:text-blue-400' : 'text-white hover:text-blue-300'}`}>{t.nav.compatibility}</a>
            <a href="#onas" onClick={(e)=>handleSmoothScroll(e,'#onas')} className={`font-medium transition-colors ${isScrolled ? 'text-white hover:text-blue-400' : 'text-white hover:text-blue-300'}`}>{t.nav.about}</a>
            <a href="#kontakt" onClick={(e)=>handleSmoothScroll(e,'#kontakt')} className={`font-medium transition-colors ${isScrolled ? 'text-white hover:text-blue-400' : 'text-white hover:text-blue-300'}`}>{t.nav.contact}</a>

            <div className="relative">
              <button onClick={toggleLangDropdown} className={`flex items-center gap-2 px-3 py-1 rounded transition-colors ${isScrolled ? 'border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900' : 'border border-white text-white hover:bg-white hover:text-gray-900'}`}>
                {currentLanguage==='PL' && <span className="fi fi-pl"></span>}
                {currentLanguage==='DE' && <span className="fi fi-de"></span>}
                {currentLanguage==='EN' && <span className="fi fi-gb"></span>}
                {currentLanguage}
                <i className="fas fa-chevron-down ml-1"></i>
              </button>
              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-1 w-32 bg-white rounded shadow-xl z-50 border border-gray-200">
                  <button onClick={()=>selectLanguage('PL')} className="flex items-center gap-2 px-3 py-2 w-full hover:bg-gray-100 transition-colors">
                    <span className="fi fi-pl"></span> PL
                  </button>
                  <button onClick={()=>selectLanguage('DE')} className="flex items-center gap-2 px-3 py-2 w-full hover:bg-gray-100 transition-colors">
                    <span className="fi fi-de"></span> DE
                  </button>
                  <button onClick={()=>selectLanguage('EN')} className="flex items-center gap-2 px-3 py-2 w-full hover:bg-gray-100 transition-colors">
                    <span className="fi fi-gb"></span> EN
                  </button>
                </div>
              )}
            </div>

            <a href="#kontakt" onClick={(e)=>handleSmoothScroll(e,'#kontakt')} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5">{t.nav.quote}</a>
          </nav>

          <div className="md:hidden flex items-center">
            <button onClick={toggleMobileMenu} className={`${isScrolled ? 'text-white' : 'text-white'}`}>
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>

        <div className={`${isMobileMenuOpen?'max-h-96 opacity-100 py-4':'max-h-0 opacity-0 py-0'} md:hidden bg-gray-900 shadow-lg overflow-hidden transition-all duration-300 ease-in-out`}>
          <div className="container mx-auto px-4 flex flex-col space-y-4">
            <div className="flex justify-center">
              <img src={Logotyp3} alt="NOVA Witryny" className="h-12 w-auto filter brightness-0 invert"/>
            </div>
            
            <a href="#" className="font-medium text-white hover:text-blue-400 transition-colors py-2" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.home}</a>
            <a href="#uslugi" onClick={(e)=>{handleSmoothScroll(e,'#uslugi'); setIsMobileMenuOpen(false);}} className="font-medium text-white hover:text-blue-400 transition-colors py-2">{t.nav.services}</a>
            <a href="#proces" onClick={(e)=>{handleSmoothScroll(e,'#proces'); setIsMobileMenuOpen(false);}} className="font-medium text-white hover:text-blue-400 transition-colors py-2">{t.nav.process}</a>
            <a href="#kompatybilnosc" onClick={(e)=>{handleSmoothScroll(e,'#kompatybilnosc'); setIsMobileMenuOpen(false);}} className="font-medium text-white hover:text-blue-400 transition-colors py-2">{t.nav.compatibility}</a>
            <a href="#opinie" onClick={(e)=>{handleSmoothScroll(e,'#opinie'); setIsMobileMenuOpen(false);}} className="font-medium text-white hover:text-blue-400 transition-colors py-2">{t.nav.testimonials}</a>
            <a href="#onas" onClick={(e)=>{handleSmoothScroll(e,'#onas'); setIsMobileMenuOpen(false);}} className="font-medium text-white hover:text-blue-400 transition-colors py-2">{t.nav.about}</a>
            <a href="#kontakt" onClick={(e)=>{handleSmoothScroll(e,'#kontakt'); setIsMobileMenuOpen(false);}} className="font-medium text-white hover:text-blue-400 transition-colors py-2">{t.nav.contact}</a>
            
            <div className="flex space-x-4 justify-center py-2">
              <button onClick={()=>selectLanguage('PL')} className={`px-3 py-1 rounded transition-colors ${currentLanguage === 'PL' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}>PL</button>
              <button onClick={()=>selectLanguage('DE')} className={`px-3 py-1 rounded transition-colors ${currentLanguage === 'DE' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}>DE</button>
              <button onClick={()=>selectLanguage('EN')} className={`px-3 py-1 rounded transition-colors ${currentLanguage === 'EN' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}>EN</button>
            </div>
            <a href="#kontakt" onClick={(e)=>{handleSmoothScroll(e,'#kontakt'); setIsMobileMenuOpen(false);}} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center transform hover:-translate-y-0.5">{t.nav.quote}</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        ref={observerRefs.hero}
        data-section="hero"
        className="pt-20 hero-bg h-screen flex items-center justify-center text-white overflow-hidden relative"
        style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute top-0 right-0 -mt-16 mr-32 w-64 h-64 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 -mb-16 ml-32 w-64 h-64 bg-white opacity-10 rounded-full"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className={`transform transition-all duration-1000 ${
            isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          } flex justify-center mb-8`}>
            <img src={Logotyp3} alt="NOVA Witryny" className="h-24 md:h-32 w-auto filter brightness-0 invert" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-300">{t.hero.title}</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">{t.hero.subtitle}</p>
          <p className="text-lg md:text-xl mb-10 italic opacity-90">{t.hero.cta}</p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a
              href="#uslugi"
              onClick={(e) => handleSmoothScroll(e, '#uslugi')}
              className="bg-white text-blue-700 px-8 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              {t.hero.servicesBtn}
            </a>
            <a
              href="#kontakt"
              onClick={(e) => handleSmoothScroll(e, '#kontakt')}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-700 transition-all duration-300 transform hover:-translate-y-1"
            >
              {t.hero.contactBtn}
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="uslugi" ref={observerRefs.services} data-section="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{t.services.title}</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">{t.services.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className={`transform transition-all duration-700 ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <ServiceCard 
                icon="🖌️" 
                title={t.services.webDesign.title} 
                description={t.services.webDesign.description} 
                items={t.services.webDesign.items} 
              />
            </div>
            
            <div className={`transform transition-all duration-700 delay-100 ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <ServiceCard 
                icon="💻" 
                title={t.services.webDev.title} 
                description={t.services.webDev.description} 
                items={t.services.webDev.items} 
              />
            </div>
            
            <div className={`transform transition-all duration-700 delay-200 ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <ServiceCard 
                icon="🔍" 
                title={t.services.seo.title} 
                description={t.services.seo.description} 
                items={t.services.seo.items} 
              />
            </div>
            
            <div className={`transform transition-all duration-700 delay-300 ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <ServiceCard 
                icon="🛠️" 
                title={t.services.maintenance.title} 
                description={t.services.maintenance.description} 
                items={t.services.maintenance.items} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="proces" ref={observerRefs.process} data-section="process" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible.process ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{t.process.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.process.steps.map((step, index) => (
              <div 
                key={index} 
                className={`transform transition-all duration-700 delay-${index * 100} ${isVisible.process ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              >
                <ProcessStep step={step} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compatibility Section */}
      <section id="kompatybilnosc" ref={observerRefs.compatibility} data-section="compatibility" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible.compatibility ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{t.compatibility.title}</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">{t.compatibility.description}</p>
            <p className="text-gray-500 mt-2">{t.compatibility.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {browsers.map((browser, index) => (
              <div 
                key={index} 
                className={`transform transition-all duration-700 delay-${index * 100} ${isVisible.compatibility ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              >
                <BrowserIcon browser={browser} />
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Gwarancja kompatybilności</h3>
            <p className="mb-6">Każda stworzona przez nas strona przechodzi rygorystyczne testy na różnych urządzeniach i przeglądarkach, zapewniając doskonałe doświadczenie użytkownika.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center">
                <i className="fas fa-mobile-alt text-2xl mr-2"></i>
                <span>Responsywność mobilna</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-tachometer-alt text-2xl mr-2"></i>
                <span>Optymalna wydajność</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-check-circle text-2xl mr-2"></i>
                <span>Pełna funkcjonalność</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="onas" ref={observerRefs.about} data-section="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`transform transition-all duration-700 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">{t.about.title}</h2>
              <p className="text-gray-600 mb-4">{t.about.description1}</p>
              <p className="text-gray-600 mb-8">{t.about.description2}</p>
              
              <div className="grid grid-cols-2 gap-6">
                {t.about.stats.map((stat, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                    <div className="text-gray-700">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className={`transform transition-all duration-700 delay-300 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="relative">
                <div className="w-full h-96 bg-blue-600 rounded-xl overflow-hidden shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-90 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <h3 className="text-2xl font-bold mb-4">Dołącz do grona naszych zadowolonych klientów</h3>
                      <p className="mb-6">Zrealizujemy Twój projekt z pasją i zaangażowaniem</p>
                      <a href="#kontakt" onClick={(e) => handleSmoothScroll(e, '#kontakt')} className="bg-white text-blue-700 px-6 py-3 rounded-lg font-medium inline-block hover:bg-gray-100 transition-colors">
                        Skontaktuj się z nami
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" ref={observerRefs.contact} data-section="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{t.contact.title}</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">{t.contact.description}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={`transform transition-all duration-700 ${isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">{t.contact.infoTitle}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <i className="fas fa-phone text-blue-600"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{t.contact.phone}</h4>
                    <p className="text-gray-600">+48 534 926 285</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <i className="fas fa-envelope text-blue-600"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{t.contact.email}</h4>
                    <p className="text-gray-600">witryny@novahls.pl</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <i className="fas fa-map-marker-alt text-blue-600"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{t.contact.address}</h4>
                    <p className="text-gray-600">ul. Stanisławowska 47, 54-611 Wrocław, Polska</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10">
                <h4 className="font-medium text-gray-900 mb-4">Godziny otwarcia</h4>
                <p className="text-gray-600">Poniedziałek - Piątek: 10:00 - 16:00</p>
                <p className="text-gray-600">Sobota: Nieczynne</p>
                <p className="text-gray-600">Niedziela: Nieczynne</p>
              </div>
            </div>
            
            <div className={`transform transition-all duration-700 delay-300 ${isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">{t.contact.formTitle}</h3>
              
              {isFormSubmitted ? (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6">
                  <p className="font-medium">Dziękujemy za wysłanie wiadomości!</p>
                  <p>Skontaktujemy się z Tobą w ciągu 24 godzin.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">{t.contact.name}</label>
                    <input type="text" id="name" name="name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2">Email</label>
                    <input type="email" id="email" name="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-gray-700 mb-2">{t.contact.company}</label>
                    <input type="text" id="company" name="company" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-gray-700 mb-2">{t.contact.message}</label>
                    <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"></textarea>
                  </div>
                  
                  <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 disabled:opacity-70">
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                        Wysyłanie...
                      </span>
                    ) : (
                      t.contact.send
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <img src={Logotyp3} alt="NOVA Witryny" className="h-12 w-auto filter brightness-0 invert mb-4" />
              <p className="text-gray-400 mb-4">{t.footer.description}</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">{t.footer.services}</h4>
              <ul className="space-y-2">
                <li><a href="#uslugi" onClick={(e)=>handleSmoothScroll(e,'#uslugi')} className="text-gray-400 hover:text-white transition-colors">Projektowanie stron</a></li>
                <li><a href="#uslugi" onClick={(e)=>handleSmoothScroll(e,'#uslugi')} className="text-gray-400 hover:text-white transition-colors">Tworzenie stron</a></li>
                <li><a href="#uslugi" onClick={(e)=>handleSmoothScroll(e,'#uslugi')} className="text-gray-400 hover:text-white transition-colors">Pozycjonowanie SEO</a></li>
                <li><a href="#uslugi" onClick={(e)=>handleSmoothScroll(e,'#uslugi')} className="text-gray-400 hover:text-white transition-colors">Wsparcie i utrzymanie</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">{t.footer.company}</h4>
              <ul className="space-y-2">
                <li><a href="#onas" onClick={(e)=>handleSmoothScroll(e,'#onas')} className="text-gray-400 hover:text-white transition-colors">O nas</a></li>
                <li><a href="#proces" onClick={(e)=>handleSmoothScroll(e,'#proces')} className="text-gray-400 hover:text-white transition-colors">Proces</a></li>
                <li><a href="#kompatybilnosc" onClick={(e)=>handleSmoothScroll(e,'#kompatybilnosc')} className="text-gray-400 hover:text-white transition-colors">Kompatybilność</a></li>
                <li><a href="#kontakt" onClick={(e)=>handleSmoothScroll(e,'#kontakt')} className="text-gray-400 hover:text-white transition-colors">Kontakt</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">{t.footer.hours}</h4>
              <p className="text-gray-400">Poniedziałek - Piątek: 8:00 - 16:00</p>
              <p className="text-gray-400">Sobota: Nieczynne</p>
              <p className="text-gray-400">Niedziela: Nieczynne</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">{t.footer.rights}</p>
          </div>
        </div>
      </footer>

      {/* Cookie Consent */}
      <CookieConsent
        location="bottom"
        buttonText="Akceptuję"
        cookieName="cookieConsent"
        style={{ background: "#2B373B" }}
        buttonStyle={{ background: "#4f46e5", color: "white", fontSize: "13px", borderRadius: "4px" }}
        expires={150}
      >
        Ta strona korzysta z plików cookie, aby zapewnić najlepszą jakość usług.{" "}
        <span style={{ fontSize: "13px" }}>Dowiedz się więcej</span>
      </CookieConsent>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <button onClick={closeLightbox} className="absolute top-4 right-4 text-white text-3xl">
            <i className="fas fa-times"></i>
          </button>
          <button onClick={() => navigateLightbox('prev')} className="absolute left-4 text-white text-3xl">
            <i className="fas fa-chevron-left"></i>
          </button>
          <button onClick={() => navigateLightbox('next')} className="absolute right-4 text-white text-3xl">
            <i className="fas fa-chevron-right"></i>
          </button>
          <div className="max-w-5xl max-h-full">
            <img src={currentLightboxImage} alt="Portfolio" className="max-w-full max-h-full object-contain" />
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<NovaWitryny />} />
      </Routes>
    </Router>
  );
};

export default App;