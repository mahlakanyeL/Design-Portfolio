import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollSection from './ScrollSection';

gsap.registerPlugin(ScrollTrigger);

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/mahlakanyeL',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    href: 'mailto:mahlakanye18@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function Contact() {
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
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight"
          >
            {renderTitle('Get In Touch')}
          </h2>
        </div>

        <ScrollSection direction="left" className="mb-12">
          <div className="glass-card rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-white/50 mb-2 font-medium">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="glass-input w-full px-5 py-3 rounded-xl text-white placeholder-white/30"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/50 mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="glass-input w-full px-5 py-3 rounded-xl text-white placeholder-white/30"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-white/50 mb-2 font-medium">Subject</label>
                <input
                  type="text"
                  placeholder="What's this about?"
                  className="glass-input w-full px-5 py-3 rounded-xl text-white placeholder-white/30"
                />
              </div>
              <div>
                <label className="block text-sm text-white/50 mb-2 font-medium">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="glass-input w-full px-5 py-3 rounded-xl text-white placeholder-white/30 resize-none"
                />
              </div>
              <button
                type="submit"
                className="glass-button w-full py-4 rounded-xl text-white font-semibold text-lg relative overflow-hidden group"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </form>
          </div>
        </ScrollSection>

        <ScrollSection direction="right">
          <div className="flex justify-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button p-4 rounded-xl text-white/60 hover:text-white transition-colors"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </ScrollSection>
      </div>
    </section>
  );
}
