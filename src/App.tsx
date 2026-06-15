import React, { useState, useEffect, useRef } from 'react';
import { Language } from './types';
import { TRANSLATIONS, LANGUAGES, HERO_PORTRAIT, CORNER_IMAGES } from './data';
import { Globe, MousePointer, Info } from 'lucide-react';
import FadeIn from './components/FadeIn';
import Magnet from './components/Magnet';
import AnimatedText from './components/AnimatedText';
import ContactButton from './components/ContactButton';
import StickyProjectCard from './components/StickyProjectCard';
import FooterSection from './components/FooterSection';

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [scrollY, setScrollY] = useState(0);
  const [activeItem, setActiveItem] = useState<string>('about-section');
  
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [marqueeTop, setMarqueeTop] = useState(0);

  // Active translation
  const t = TRANSLATIONS[lang];

  // Monitor total window scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      // Simple active link visual highlighting based on scroll position
      const sections = ['about-section', 'services-section', 'projects-section', 'contact-section'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 300 && rect.bottom >= 300) {
            setActiveItem(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute marquee container position
  useEffect(() => {
    if (marqueeRef.current) {
      setMarqueeTop(marqueeRef.current.offsetTop);
    }
  }, [scrollY]);

  const handleScrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Double scroll offset for Marquee Horizontal Movement
  const offset = (scrollY - marqueeTop + (typeof window !== 'undefined' ? window.innerHeight : 900)) * 0.3;
  const row1X = offset - 200;
  const row2X = -(offset - 200);

  // Triple images for seamless endless loop scroll
  const row1Images = [
    'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
    'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
    'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
    'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
    'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
    'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
    'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
    'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
    'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
    'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
    'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
    'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
    'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
    'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
    'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
    'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
    'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
    'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
    'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
    'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
    'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
    'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
    'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
    'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
    'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
    'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
    'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
    'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
    'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
    'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
    'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
    'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
    'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif'
  ];

  const row2Images = [
    'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
    'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
    'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
    'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
    'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
    'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
    'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
    'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
    'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
    'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
    'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
    'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
    'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
    'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
    'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
    'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
    'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
    'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
    'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
    'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
    'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
    'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
    'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
    'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
    'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
    'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
    'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
    'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
    'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
    'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif'
  ];

  return (
    <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans antialiased overflow-x-clip relative">
      
      {/* 🚀 SECTION 1: HERO SECTION */}
      <header className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C] pb-6">
        
        {/* NAV BAR */}
        <FadeIn delay={0} y={-20} className="w-full relative z-30">
          <nav className="flex flex-col sm:flex-row items-center justify-between px-6 md:px-10 pt-6 md:pt-8 gap-4 w-full">
            
            {/* Nav links */}
            <div className="flex items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10">
              <button
                onClick={() => handleScrollToSection('about-section')}
                className={`text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeItem === 'about-section' ? 'text-white border-b-2 border-[#B600A8]' : 'text-[#D7E2EA]/75 hover:opacity-75'
                }`}
              >
                {t.nav.about}
              </button>
              <button
                onClick={() => handleScrollToSection('services-section')}
                className={`text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeItem === 'services-section' ? 'text-white border-b-2 border-[#B600A8]' : 'text-[#D7E2EA]/75 hover:opacity-75'
                }`}
              >
                {t.nav.price}
              </button>
              <button
                onClick={() => handleScrollToSection('projects-section')}
                className={`text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeItem === 'projects-section' ? 'text-white border-b-2 border-[#B600A8]' : 'text-[#D7E2EA]/75 hover:opacity-75'
                }`}
              >
                {t.nav.projects}
              </button>
              <button
                onClick={() => handleScrollToSection('contact-section')}
                className={`text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeItem === 'contact-section' ? 'text-white border-b-2 border-[#B600A8]' : 'text-[#D7E2EA]/75 hover:opacity-75'
                }`}
              >
                {t.nav.contact}
              </button>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full select-none shadow-md backdrop-blur-xs">
              <Globe className="w-4 h-4 text-[#D7E2EA]/60 shrink-0" />
              <div className="flex items-center gap-1.5 sm:gap-2.5 font-mono text-[10px] sm:text-xs">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`font-semibold cursor-pointer uppercase transition-colors px-1 rounded ${
                      lang === l.code
                        ? 'text-white bg-[#B600A8] px-1.5 py-0.5'
                        : 'text-[#D7E2EA]/50 hover:text-white'
                    }`}
                  >
                    {l.code}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </FadeIn>

        {/* HERO PORTRAIT (Magnet mouse interaction) - Centered absolutely */}
        <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[240px] sm:w-[320px] md:w-[400px] lg:w-[480px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
          <FadeIn delay={0.6} y={30} duration={0.9} className="flex justify-center">
            <Magnet padding={150} strength={3} className="w-full select-none cursor-pointer">
              <img
                src={HERO_PORTRAIT}
                alt={t.hero.portraitAlt}
                className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_25px_50px_rgba(182,0,168,0.2)]"
                referrerPolicy="no-referrer"
              />
            </Magnet>
          </FadeIn>
        </div>

        {/* HEADER HERO TEXT - Behind on mobil/sm and centered */}
        <div className="w-full overflow-hidden text-center select-none z-0 mt-6 sm:mt-4 md:-mt-5">
          <FadeIn delay={0.15} y={40} duration={0.8}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&apos;m dino
            </h1>
          </FadeIn>
        </div>

        {/* BOTTOM BAR: Left slogan text & Right Contact Me btn */}
        <div className="flex items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 w-full z-20 gap-4">
          <FadeIn delay={0.35} y={20} duration={0.7}>
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            >
              {t.hero.description}
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20} duration={0.7}>
            <ContactButton
              label={t.buttons.contactMe}
              onClick={() => handleScrollToSection('contact-section')}
            />
          </FadeIn>
        </div>

      </header>

      {/* 🚀 SECTION 2: MARQUEE SECTION */}
      <section 
        ref={marqueeRef} 
        className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden bg-[#0C0C0C] relative w-full"
      >
        <div className="flex flex-col gap-3 select-none">
          {/* Row 1 loops right */}
          <div
            className="flex gap-3 whitespace-nowrap"
            style={{
              transform: `translateX(${row1X}px)`,
              willChange: 'transform'
            }}
          >
            {row1Images.map((imgUrl, i) => (
              <img
                key={`row1-${i}`}
                src={imgUrl}
                alt="3D Object Render Preview Row 1"
                className="w-[420px] h-[270px] min-w-[420px] rounded-2xl object-cover pointer-events-none select-none border border-white/5 shadow-md"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>

          {/* Row 2 loops left */}
          <div
            className="flex gap-3 whitespace-nowrap"
            style={{
              transform: `translateX(${row2X}px)`,
              willChange: 'transform'
            }}
          >
            {row2Images.map((imgUrl, i) => (
              <img
                key={`row2-${i}`}
                src={imgUrl}
                alt="3D Object Render Preview Row 2"
                className="w-[420px] h-[270px] min-w-[420px] rounded-2xl object-cover pointer-events-none select-none border border-white/5 shadow-md"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 🚀 SECTION 3: ABOUT SECTION */}
      <section
        id="about-section"
        className="relative min-h-screen py-20 px-5 sm:px-8 md:px-10 flex flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] w-full"
      >
        {/* 4 Decorative Corner Images */}
        {/* Top-left: Moon */}
        <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 select-none pointer-events-none">
          <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
            <img
              src={CORNER_IMAGES.topLeftMoon}
              alt="Decorative Moon Glow"
              className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </FadeIn>
        </div>

        {/* Bottom-left: 3D Object */}
        <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 select-none pointer-events-none">
          <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
            <img
              src={CORNER_IMAGES.bottomLeftObj}
              alt="Decorative 3D Object"
              className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </FadeIn>
        </div>

        {/* Top-right: Lego Icon */}
        <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 select-none pointer-events-none">
          <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
            <img
              src={CORNER_IMAGES.topRightLego}
              alt="Decorative 3D Lego"
              className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </FadeIn>
        </div>

        {/* Bottom-right: 3D Group */}
        <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 select-none pointer-events-none">
          <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
            <img
              src={CORNER_IMAGES.bottomRightGrp}
              alt="Decorative 3D Cluster"
              className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </FadeIn>
        </div>

        {/* Central Contents: Heading, Scroll reveal paragraph, Contact Button */}
        <div className="max-w-[800px] mx-auto flex flex-col items-center justify-center text-center relative z-20">
          
          <FadeIn delay={0} y={40} duration={0.8}>
            <h2 
              className="hero-heading font-black uppercase text-center leading-none tracking-tight select-none"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {t.about.heading}
            </h2>
          </FadeIn>

          {/* Character-by-character scroll reveal text */}
          <div className="mt-10 sm:mt-14 md:mt-16 w-full px-4">
            <AnimatedText
              text={t.about.text}
              className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px] mx-auto text-base sm:text-lg md:text-xl"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' } as any}
            />
          </div>

          <div className="mt-16 sm:mt-20 md:mt-24">
            <FadeIn delay={0.2} y={20} duration={0.7}>
              <ContactButton
                label={t.buttons.contactMe}
                onClick={() => handleScrollToSection('contact-section')}
              />
            </FadeIn>
          </div>

        </div>
      </section>

      {/* 🚀 SECTION 4: SERVICES SECTION */}
      <section
        id="services-section"
        className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-20 shadow-2xl"
      >
        <div className="max-w-5xl mx-auto">
          
          <FadeIn delay={0} y={30}>
            <h2 
              className="text-center font-black uppercase text-[#0C0C0C] leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {t.services.heading}
            </h2>
          </FadeIn>

          {/* Vertical structured table list of services */}
          <div className="flex flex-col border-t border-[#0C0C0C]/15">
            {t.services.items.map((service, i) => (
              <div 
                key={service.id}
                className="w-full"
              >
                <FadeIn delay={i * 0.1} y={45} className="w-full">
                  <div className="flex items-start md:items-center py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 gap-6 sm:gap-10 md:gap-16">
                    {/* Size clamping on beautiful digits */}
                    <div 
                      className="font-black text-[#0C0C0C] leading-none shrink-0" 
                      style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
                    >
                      {service.number}
                    </div>

                    {/* Stacking Name & Description details */}
                    <div className="flex flex-col gap-2 md:gap-3">
                      <h3 
                        className="font-medium uppercase text-[#0C0C0C] tracking-tight leading-none"
                        style={{ fontSize: 'clamp(1.15rem, 2.2vw, 2.1rem)' }}
                      >
                        {service.name}
                      </h3>
                      <p 
                        className="font-light text-[#0C0C0C]/70 leading-relaxed max-w-2xl"
                        style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 🚀 SECTION 5: PROJECTS SECTION */}
      <section
        id="projects-section"
        className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-24 pb-16 px-5 sm:px-8 md:px-10 relative z-20 w-full"
      >
        <div className="max-w-5xl mx-auto">
          
          <FadeIn delay={0} y={30} className="mb-14 sm:mb-20">
            <h2 
              className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-4"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {t.projects.heading}
            </h2>
          </FadeIn>

          {/* Sticky Stacking Project Deck card grid */}
          <div className="flex flex-col gap-10 md:gap-14 relative w-full pt-6">
            {t.projects.items.map((project, index) => (
              <StickyProjectCard
                key={project.id}
                project={project}
                index={index}
                totalCards={t.projects.items.length}
                liveProjectLabel={t.projects.liveProjectLabel}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 🚀 SECTION 6: FOOTER & CONTACT INFO */}
      <FooterSection 
        t={t}
        currentLang={lang}
      />

    </div>
  );
}
