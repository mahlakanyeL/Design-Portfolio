import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollSection from './ScrollSection';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce solution with real-time inventory, AI-powered recommendations, and seamless checkout experience.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    color: 'from-violet-500/20 to-purple-600/20',
    link: '#',
  },
  {
    title: 'Social Media Dashboard',
    description:
      'Analytics dashboard with real-time data visualization, sentiment analysis, and automated reporting for social media managers.',
    tags: ['Next.js', 'TypeScript', 'D3.js', 'GraphQL'],
    color: 'from-pink-500/20 to-rose-600/20',
    link: '#',
  },
  {
    title: 'AI Content Studio',
    description:
      'Creative suite powered by machine learning for generating and editing images, text, and video content at scale.',
    tags: ['Python', 'TensorFlow', 'React', 'AWS'],
    color: 'from-blue-500/20 to-indigo-600/20',
    link: '#',
  },
  {
    title: 'Fitness Tracking App',
    description:
      'Mobile-first fitness application with workout planning, progress tracking, and social features to keep users motivated.',
    tags: ['React Native', 'Firebase', 'Node.js', 'MongoDB'],
    color: 'from-emerald-500/20 to-teal-600/20',
    link: '#',
  },
  {
    title: 'Real Estate Portal',
    description:
      'Property listing platform with virtual tours, smart search filters, mortgage calculator, and booking management.',
    tags: ['Next.js', 'Prisma', 'Mapbox', 'Tailwind'],
    color: 'from-amber-500/20 to-orange-600/20',
    link: '#',
  },
  {
    title: 'Music Streaming Service',
    description:
      'Audio streaming platform with personalized playlists, offline mode, lyrics sync, and social listening features.',
    tags: ['React', 'Rust', 'Redis', 'WebSocket'],
    color: 'from-cyan-500/20 to-sky-600/20',
    link: '#',
  },
];

export default function Projects() {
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
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight"
          >
            {renderTitle('Past Projects')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, i) => (
            <ScrollSection
              key={project.title}
              direction={i % 2 === 0 ? 'left' : 'right'}
            >
              <a href={project.link} className="block h-full group">
                <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col">
                  <div
                    className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
                  >
                    <div className="text-5xl font-display font-bold text-white/10 group-hover:text-white/20 transition-colors duration-500 group-hover:scale-110 transform">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-accent-light transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="glass-button px-3 py-1 rounded-full text-xs text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>
            </ScrollSection>
          ))}
        </div>
      </div>
    </section>
  );
}
