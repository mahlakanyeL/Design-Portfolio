import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AnimatedText from './AnimatedText';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 });

    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out' },
      '+=0.3'
    )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.5'
      )
      .fromTo(
        scrollIndicatorRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      );

    gsap.to(scrollIndicatorRef.current, {
      y: 10,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: 'sine.inOut',
    });
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <div className="hero-glow top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="hero-glow bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 text-center max-w-5xl">
        <AnimatedText
          text="Creative Developer"
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-none tracking-tighter mb-2"
          animation="chars"
          delay={0.3}
        />
        <AnimatedText
          text="& Designer"
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-none tracking-tighter text-gradient mb-8"
          animation="chars"
          delay={0.8}
        />

        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl md:text-2xl text-white/50 font-light max-w-2xl mx-auto leading-relaxed mb-12"
        >
          I craft digital experiences with fluid motion,
          <span className="text-white/80"> pixel-perfect design</span>, and
          <span className="text-accent-light"> cutting-edge technology</span>.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="glass-button px-8 py-4 rounded-full text-white font-semibold text-lg group relative overflow-hidden"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
          <a
            href="#contact"
            className="glass-button px-8 py-4 rounded-full text-white/80 font-medium text-lg"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
