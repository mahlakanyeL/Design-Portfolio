export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-lg font-bold text-gradient">ML.</div>
        <p className="text-sm text-white/30">
          &copy; {new Date().getFullYear()} Mahlakanye. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#hero" className="text-sm text-white/30 hover:text-white/60 transition-colors">
            Home
          </a>
          <a href="#projects" className="text-sm text-white/30 hover:text-white/60 transition-colors">
            Work
          </a>
          <a href="#contact" className="text-sm text-white/30 hover:text-white/60 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
