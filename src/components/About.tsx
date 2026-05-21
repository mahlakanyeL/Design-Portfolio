import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollSection from './ScrollSection';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '100%', label: 'Dedication' },
];

export default function About() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    const chars = titleRef.current.querySelectorAll('.title-char');
    gsap.fromTo(
      chars,
      { opacity: 0, y: 60, rotateX: -90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const renderTitle = (text: string) =>
    text.split('').map((char, i) => (
      <span key={i} className="title-char inline-block" style={{ perspective: '500px' }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight"
          >
            {renderTitle('About Me')}
          </h2>
        </div>

        <ScrollSection direction="left" className="mb-16">
          <div className="glass-card rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-gradient mb-6">
                  Who I Am
                </h3>
                <p className="text-white/60 leading-relaxed mb-4">
                  I'm a passionate full-stack developer and designer who thrives on creating
                  immersive digital experiences. With a keen eye for detail and a love for
                  motion design, I bring interfaces to life.
                </p>
                <p className="text-white/60 leading-relaxed">
                  My approach combines clean code architecture with stunning visual
                  design, resulting in products that are both beautiful and performant.
                </p>
              </div>
              <div className="relative">
                <div className="glass rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
                  <div className="text-8xl font-display font-bold text-gradient animate-float">
                    ML
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollSection>

        <ScrollSection direction="right">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 text-center group"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient-warm mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/40 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollSection>
      </div>
    </section>
  );
}
