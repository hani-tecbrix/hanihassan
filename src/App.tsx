import { useState, useEffect, useRef } from 'react';
import { ArrowRight, MoveUpRight, Mail, Linkedin, ChevronDown, Award, Layers, Cpu, Zap, Download } from 'lucide-react';

const BehanceIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.6 2c2.4 0 4.1 1.7 4.1 4s-1.7 4-4.1 4H2.1V2h2.5zm0 2.3c-.9 0-1.6.7-1.6 1.7s.7 1.7 1.6 1.7 1.6-.7 1.6-1.7-.7-1.7-1.6-1.7zM11 20.2c-1.3 0-2.3-.4-3-1.3-.7-.9-1.1-2.1-1.1-3.6s.4-2.7 1.1-3.6c.7-.9 1.7-1.3 3-1.3h2.3c.5 0 .9.2 1.1.4.3.3.4.7.4 1.1s-.1.8-.4 1.1c-.3.3-.7.4-1.1.4H11c-.5 0-.9.2-1.1.4-.3.3-.4.7-.4 1.1s.1.8.4 1.1c.3.3.7.4 1.1.4h2.3c.5 0 .9.2 1.1.4.3.3.4.7.4 1.1s-.1.8-.4 1.1c-.3.3-.7.4-1.1.4H11zm9.3-15.7h-2.2c-.6 0-1.2.2-1.5.7s-.4 1.1-.4 1.8v8.6c0 .7.1 1.3.4 1.8.3.5.9.7 1.5.7h2.2c.6 0 1.2-.2 1.5-.7s.4-1.1.4-1.8V6.3c0-.7-.1-1.3-.4-1.8-.3-.5-.9-.7-1.5-.7z"/>
  </svg>
);

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.901 1.153h3.687l-8.583 9.943L24 22.844h-5.918l-7.033-8.679L4.015 22.844H.327l8.948-10.373L0 1.153h6.297l5.242 6.945L18.901 1.153z" />
  </svg>
);

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !scrollRef.current) return;

    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    e.preventDefault();
  };

  const handleMouseLeaveOrUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return;

    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;

    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const cursorStyle = {
    left: `${mousePosition.x}px`,
    top: `${mousePosition.y}px`,
    transform: `translate(-50%, -50%) scale(${isHovering ? 2.5 : 1})`,
  };

  const handleHoverStart = () => setIsHovering(true);
  const handleHoverEnd = () => setIsHovering(false);

  const experienceData = [
    { company: "Vaival Technologies", role: "Expert AI/UI/UX", period: "Aug 2019 - Present", desc: "Leading the convergence of AI and UX. Crafting intuitive interfaces for complex systems." },
    { company: "IQVIS Technologies", role: "Senior UI/UX Designer", period: "Feb 2010 - Aug 2019", desc: "Delivered high-impact design solutions for global enterprise clients." },
    { company: "SoftSolution", role: "Lead Design Department", period: "Mar 2008 - Aug 2018", desc: "Managed design teams and rigorous UI engineering workflows." },
    { company: "Soft Source Inc.", role: "Web Designer", period: "Aug 2009 - Nov 2009", desc: "Early adoption of responsive web standards and layout design." },
    { company: "Aesthetics Mgt.", role: "Senior Graphic Designer", period: "Dec 2007 - Aug 2009", desc: "Specialized in brand identity and print layouts." },
    { company: "Creative Consultant", role: "Graphic Designer", period: "Jan 2006 - Nov 2007", desc: "Foundation in visual communication and commercial art." },
    { company: "Connoisseur School", role: "Graphic Designer", period: "May 2002 - Dec 2005", desc: "Educational material design and layout typography." }
  ];

  const workImages = {
    branding: [
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1626785774573-4b799314346d?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541560052-77ec1bbc09f7?q=80&w=600&auto=format&fit=crop"
    ],
    app: [
      "https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&w=600&auto=format&fit=crop"
    ],
    social: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=600&auto=format&fit=crop"
    ]
  };

  const profileImageUrl = 'me_hani.jpg';

  return (
    <div className="bg-[#f4f4f4] min-h-screen font-sans selection:bg-[#21cb98] selection:text-white overflow-x-hidden relative text-[#1a1a1a]">

      <div
        className="fixed w-8 h-8 bg-[#21cb98] rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-300 ease-out hidden md:block"
        style={cursorStyle}
      />

      <div className="fixed inset-0 opacity-[0.04] pointer-events-none z-40"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-6 md:p-10 z-40 mix-blend-exclusion text-white">
        <div className="text-xl font-bold tracking-tighter" onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>HH.</div>
        <div className="flex gap-6 text-sm font-medium tracking-widest uppercase">
          <a href="#journey" className="hover:text-[#21cb98] transition-colors" onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>Journey</a>
          <a href="#work" className="hover:text-[#21cb98] transition-colors" onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>Work</a>
          <a href="#about" className="hover:text-[#21cb98] transition-colors" onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>About</a>
        </div>
      </nav>

      <header className="relative min-h-screen flex flex-col justify-center px-4 md:px-12 pt-20 overflow-hidden">

        <div className="absolute top-0 right-1/4 w-px h-full bg-black/5 hidden md:block"></div>
        <div className="absolute top-1/3 left-0 w-full h-px bg-black/5"></div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="overflow-hidden relative">
            <h1 className="text-[15vw] leading-[0.85] font-black tracking-tighter text-[#1a1a1a] uppercase transform transition-transform duration-1000 ease-out inline-block relative"
                style={{ transform: `translateY(${scrollY * 0.2}px)` }}>
              HANI
              <span className="absolute top-4 -right-2 md:-right-24 text-lg md:text-2xl font-mono tracking-widest text-[#21cb98] -rotate-6 normal-case font-bold z-50 whitespace-nowrap">
                aka #greenhani
              </span>
            </h1>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between">
             <div className="overflow-hidden">
                <h1 className="text-[15vw] leading-[0.85] font-black tracking-tighter text-[#21cb98] uppercase mix-blend-multiply relative z-20"
                    style={{ transform: `translateY(-${scrollY * 0.1}px)` }}>
                  HASSAN
                </h1>
             </div>

             <div className="mb-4 md:mb-12 md:mr-12 flex flex-col items-start md:items-end z-20">
               <div className="bg-black text-white p-4 md:p-6 shadow-[10px_10px_0px_0px_#21cb98] rotate-3 hover:rotate-0 transition-transform duration-500" onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>
                 <p className="text-4xl md:text-6xl font-bold font-mono">15+</p>
                 <p className="text-xs tracking-widest uppercase mt-1 text-[#21cb98]">Years Exp.</p>
               </div>
             </div>
          </div>

          <div className="mt-12 md:mt-0 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between border-t-4 border-black pt-6">
            <div className="text-xl md:text-3xl font-bold uppercase tracking-tight max-w-xl">
              Expert Designer <span className="bg-[#21cb98] text-black px-2">UI / UX / AI</span>
            </div>
            <div className="flex gap-4">
              <span className="text-sm font-mono opacity-60">SCROLL FOR IMPACT</span>
              <ChevronDown className="animate-bounce" />
            </div>
          </div>
        </div>
      </header>

      <div className="bg-[#1a1a1a] text-[#f0f0f0] py-6 overflow-hidden whitespace-nowrap border-y border-[#21cb98]">
        <div className="inline-flex animate-marquee">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-4xl md:text-6xl font-black uppercase tracking-tighter mx-8 flex items-center gap-4">
            Digital Innovation <span className="text-[#21cb98] text-2xl">●</span> AI Strategy <span className="text-[#21cb98] text-2xl">●</span> UX Engineering <span className="text-[#21cb98] text-2xl">●</span> Branding <span className="text-[#21cb98] text-2xl">●</span>
            </span>
          ))}
        </div>
      </div>

      <section id="journey" className="py-24 px-4 md:px-12 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12">

            <div className="hidden md:flex flex-col justify-between w-24 border-r border-black/10 pr-6">
              <div className="h-full relative">
                <h2 className="text-8xl font-black tracking-tighter uppercase origin-top-left rotate-90 absolute top-0 left-8 whitespace-nowrap text-transparent stroke-text">
                  The Journey
                </h2>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-4xl md:text-7xl font-bold leading-tight mb-16">
                FROM GRAPHIC ROOTS TO <br/>
                <span className="text-[#21cb98]">AI-DRIVEN UX STRATEGY.</span>
              </h3>

              <div
                ref={scrollRef}
                className={`flex overflow-x-auto border-t border-black hide-scrollbar-custom pb-6 snap-x snap-mandatory cursor-grab ${isDragging ? 'cursor-grabbing' : ''}`}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeaveOrUp}
                onMouseUp={handleMouseLeaveOrUp}
                onMouseMove={handleMouseMove}
                onTouchStart={(e) => handleMouseDown({ pageX: e.touches[0].pageX, preventDefault: e.preventDefault, button: 0 } as any)}
                onTouchEnd={handleMouseLeaveOrUp}
                onTouchMove={(e) => handleMouseMove({ pageX: e.touches[0].pageX, preventDefault: e.preventDefault } as any)}
              >
                {experienceData.map((job, idx) => (
                   <div key={idx}
                        className="flex-shrink-0 w-[85vw] sm:w-80 md:w-96 border-r border-b border-black p-8 md:p-12 hover:bg-[#21cb98] hover:text-white transition-colors duration-500 relative snap-start"
                        onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>
                     <div className="flex justify-between items-start mb-8">
                       <span className="text-xs md:text-sm font-mono border border-current px-2 py-1 rounded-full">{job.period}</span>
                       <MoveUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                     </div>
                     <h4 className="text-2xl font-black uppercase mb-2 leading-none">{job.company}</h4>
                     <h5 className="text-lg font-mono opacity-80 mb-4">{job.role}</h5>
                     <p className="text-base opacity-70 leading-relaxed max-w-sm">
                       {job.desc}
                     </p>

                     <div className="absolute bottom-4 right-4 text-6xl font-black opacity-5 group-hover:opacity-20 transition-opacity">
                        {idx + 1 < 10 ? `0${idx+1}` : idx+1}
                     </div>
                   </div>
                ))}
                <div className="flex-shrink-0 w-8 md:w-16 h-auto"></div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-[#21cb98] text-black relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-10">
           <span className="text-[25vw] font-black uppercase leading-none">SKILLS</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="bg-black text-[#21cb98] px-6 py-2 text-xl md:text-3xl font-mono uppercase tracking-widest mb-6 -rotate-2 inline-block">Methodology</h2>
            <p className="text-3xl md:text-5xl font-bold max-w-[720px] leading-tight">
              "Design is not just what it looks like. <span className="bg-white px-2">Design is how it works.</span>"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             {[
               { icon: <Cpu size={40}/>, title: "Artificial Intelligence", desc: "Blending aesthetics with data-driven AI strategy." },
               { icon: <Layers size={40}/>, title: "User Experience", desc: "Research-backed flows and intuitive architectures." },
               { icon: <Award size={40}/>, title: "Brand Identity", desc: "Visual storytelling that cuts through the noise." },
               { icon: <Zap size={40}/>, title: "Prototyping", desc: "High-fidelity interactions in Figma & Code." }
             ].map((skill, idx) => (
               <div key={idx}
                    className="bg-white p-8 h-80 flex flex-col justify-between hover:-translate-y-4 transition-transform duration-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-black"
                    onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>
                  <div className="text-[#21cb98]">{skill.icon}</div>
                  <div>
                    <h3 className="text-2xl font-black uppercase mb-2 leading-none">{skill.title}</h3>
                    <p className="text-sm font-medium opacity-70">{skill.desc}</p>
                  </div>
                  <div className="w-full h-1 bg-black/10 mt-4 overflow-hidden">
                    <div className="h-full bg-black w-1/3 animate-pulse"></div>
                  </div>
               </div>
             ))}
          </div>

          <div className="mt-16 border-t-2 border-black pt-8 flex flex-wrap justify-between items-center font-mono font-bold text-lg md:text-2xl">
            <span>TOOLS:</span>
            <span>FIGMA</span>
            <span>ADOBE SUITE</span>
            <span>HTML5 / CSS3</span>
            <span>REACT</span>
            <span>TAILWIND</span>
          </div>
        </div>
      </section>

      <section id="work" className="py-32 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 z-20 pointer-events-none">
           <h2 className="text-8xl font-black tracking-tighter text-transparent stroke-text opacity-20 uppercase">Selected Work</h2>
        </div>

        <div className="transform -rotate-6 scale-110 -my-12">

            <div className="flex gap-8 mb-8 animate-marquee-slow">
               {[...workImages.branding, ...workImages.branding, ...workImages.branding].map((img, i) => (
                   <div key={`brand-${i}`} className="flex-shrink-0 w-80 h-52 bg-gray-200 overflow-hidden shadow-lg border-2 border-black group relative">
                       <img src={img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110" alt="Branding Work" />
                       <div className="absolute bottom-0 left-0 bg-[#21cb98] text-black text-xs font-bold px-2 py-1 uppercase z-10">Branding</div>
                   </div>
               ))}
            </div>

             <div className="flex gap-8 mb-8 animate-marquee-reverse">
               {[...workImages.app, ...workImages.app, ...workImages.app].map((img, i) => (
                   <div key={`app-${i}`} className="flex-shrink-0 w-96 h-64 bg-gray-200 overflow-hidden shadow-lg border-2 border-black group relative">
                       <img src={img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110" alt="App Work" />
                       <div className="absolute bottom-0 left-0 bg-black text-[#21cb98] text-xs font-bold px-2 py-1 uppercase z-10">Mobile & Web</div>
                   </div>
               ))}
            </div>

            <div className="flex gap-8 animate-marquee">
               {[...workImages.social, ...workImages.social, ...workImages.social].map((img, i) => (
                   <div key={`social-${i}`} className="flex-shrink-0 w-72 h-72 bg-gray-200 overflow-hidden shadow-lg border-2 border-black group relative">
                       <img src={img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110" alt="Social Media" />
                       <div className="absolute bottom-0 left-0 bg-[#21cb98] text-black text-xs font-bold px-2 py-1 uppercase z-10">Social Media</div>
                   </div>
               ))}
            </div>

        </div>
      </section>

      <section className="py-24 bg-[#111] text-white overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
               <div className="relative">
                  <div className="relative aspect-[3/4] bg-[#222] overflow-hidden group">
                     <div className="absolute inset-0 bg-gradient-to-tr from-[#21cb98] to-transparent opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                     <img
                       src={profileImageUrl}
                       alt="Hani Hassan Portrait"
                       className="w-full h-full object-cover grayscale contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-700"
                     />

                     <div className="absolute bottom-8 right-8 bg-[#21cb98] text-black p-4 font-black text-xl leading-none shadow-[5px_5px_0px_0px_white]">
                        HANI<br/>HASSAN
                     </div>
                  </div>
                  <div className="absolute top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#21cb98]"></div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-[#21cb98]"></div>
               </div>

               <div className="space-y-8">
                  <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">
                    BOLD<br/>
                    COMMUNICATION<br/>
                    <span className="text-transparent stroke-text-white">IMPACT</span>
                  </h2>
                  <p className="text-xl md:text-2xl opacity-70 max-w-md">
                    Creating digital experiences that merge the precision of engineering with the soul of communication design.
                  </p>

                  <a href="Hani Hassan UI UX Resume.pdf" download className="bg-white text-black px-8 py-5 text-lg font-bold hover:bg-[#21cb98] hover:text-black transition-colors duration-300 flex items-center gap-3 w-fit group shadow-[5px_5px_0px_0px_#21cb98] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                          onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>
                    <Download className="group-hover:animate-bounce" size={24}/> DOWNLOAD RESUME
                  </a>
               </div>
            </div>
         </div>
      </section>

      <footer id="contact" className="bg-black text-white pt-24 pb-12 px-4 md:px-12 border-t border-white/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">

          <div>
            <h2 className="text-[12vw] leading-none font-black tracking-tighter text-[#21cb98] mix-blend-screen hover:skew-x-6 transition-transform origin-left cursor-default">
              LET'S TALK
            </h2>
            <div className="mt-8 flex flex-col gap-2 text-xl md:text-2xl font-light">
              <a href="mailto:inbox@hanihassan.com" className="hover:text-[#21cb98] transition-colors flex items-center gap-3 group" onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>
                <Mail className="group-hover:rotate-12 transition-transform"/> inbox@hanihassan.com
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6 items-start md:items-end">
             <div className="flex gap-4">
                {[
                  { Icon: Linkedin, href: "https://linkedin.com/in/greenhani" },
                  { Icon: XIcon, href: "https://x.com/greenhani" },
                  { Icon: BehanceIcon, href: "https://behance.net/greenhani" }
                ].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-[#21cb98] hover:border-[#21cb98] hover:text-black transition-all duration-300"
                     onMouseEnter={handleHoverStart} onMouseLeave={handleHoverEnd}>
                    <social.Icon width={20} />
                  </a>
                ))}
             </div>
             <p className="text-sm opacity-40 font-mono">© 2048 Hani Hassan. All Rights Reserved.</p>
          </div>

        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton:wght@400&family=Inter:wght@300;400;700;900&family=JetBrains+Mono:wght@400;700&display=swap');

        .font-sans { font-family: 'Inter', sans-serif; }
        .font-black { font-family: 'Anton', sans-serif; font-weight: 400; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        .stroke-text {
          -webkit-text-stroke: 2px #1a1a1a;
        }
        .stroke-text-white {
          -webkit-text-stroke: 1px white;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee-slow {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 25s linear infinite;
        }

        .hide-scrollbar-custom::-webkit-scrollbar {
            height: 0px;
        }
        .hide-scrollbar-custom {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }

        .cursor-grab {
          cursor: grab;
        }
        .cursor-grabbing {
          cursor: grabbing;
        }

        ::-webkit-scrollbar {
            width: 10px;
        }
        ::-webkit-scrollbar-track {
            background: #111;
        }
        ::-webkit-scrollbar-thumb {
            background: #21cb98;
            border-radius: 5px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #18a078;
        }
      `}</style>
    </div>
  );
}

export default App;
