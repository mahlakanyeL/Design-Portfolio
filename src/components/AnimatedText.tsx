import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  animation?: 'chars' | 'words' | 'lines' | 'wave' | 'glitch';
}

export default function AnimatedText({
  text,
  className = '',
  delay = 0,
  as: Tag = 'h1',
  animation = 'chars',
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chars = el.querySelectorAll('.anim-char');
    const words = el.querySelectorAll('.anim-word');

    const tl = gsap.timeline({ delay });

    switch (animation) {
      case 'chars':
        tl.fromTo(
          chars,
          {
            opacity: 0,
            y: 80,
            rotateX: -90,
            scale: 0.5,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.03,
            ease: 'back.out(1.7)',
          }
        );
        break;

      case 'words':
        tl.fromTo(
          words,
          {
            opacity: 0,
            y: 50,
            rotateZ: 3,
            filter: 'blur(10px)',
          },
          {
            opacity: 1,
            y: 0,
            rotateZ: 0,
            filter: 'blur(0px)',
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
          }
        );
        break;

      case 'lines':
        tl.fromTo(
          el,
          {
            opacity: 0,
            y: 40,
            clipPath: 'inset(100% 0% 0% 0%)',
          },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1,
            ease: 'power4.out',
          }
        );
        break;

      case 'wave':
        tl.fromTo(
          chars,
          {
            opacity: 0,
            y: 40,
            color: '#7c3aed',
          },
          {
            opacity: 1,
            y: 0,
            color: '#e2e8f0',
            duration: 0.6,
            stagger: {
              each: 0.04,
              from: 'start',
            },
            ease: 'elastic.out(1, 0.5)',
          }
        );
        break;

      case 'glitch':
        tl.fromTo(
          chars,
          {
            opacity: 0,
            x: () => gsap.utils.random(-30, 30),
            y: () => gsap.utils.random(-20, 20),
            scale: 0,
            rotation: () => gsap.utils.random(-15, 15),
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.6,
            stagger: 0.02,
            ease: 'power4.out',
          }
        );
        break;
    }

    return () => {
      tl.kill();
    };
  }, [text, delay, animation]);

  const renderText = () => {
    const wordsArr = text.split(' ');
    return wordsArr.map((word, wi) => (
      <span key={wi} className="anim-word inline-block mr-[0.3em]">
        {word.split('').map((char, ci) => (
          <span
            key={ci}
            className="anim-char inline-block"
            style={{ perspective: '500px' }}
          >
            {char}
          </span>
        ))}
      </span>
    ));
  };

  return (
    <div ref={containerRef} className={className} style={{ perspective: '1000px' }}>
      <Tag className="inline">{renderText()}</Tag>
    </div>
  );
}
