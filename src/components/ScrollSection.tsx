import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollSectionProps {
  children: ReactNode;
  direction: 'left' | 'right';
  className?: string;
  id?: string;
}

export default function ScrollSection({
  children,
  direction,
  className = '',
  id,
}: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const xStart = direction === 'left' ? -120 : 120;

    gsap.fromTo(
      el,
      {
        x: xStart,
        opacity: 0,
        filter: 'blur(8px)',
      },
      {
        x: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [direction]);

  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}
