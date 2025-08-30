'use client';

import { motion } from 'framer-motion';
import styles from '../styles';
import { navVariants } from '../utils/motion';

const links = [
  { href: '#about-us', label: 'About us' },
  { href: '#profile', label: 'Profile' },
  { href: '#services', label: 'Services' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#properties-we-service', label: 'Properties we service' },
  { href: '#real-estate-sales', label: 'Real estate sales' },
  { href: '#home-loans', label: 'Home loans' },
  { href: '#interiors-services', label: 'Interiors services' },
  { href: '#contact-us', label: 'Contact us' },
];

const Navbar = () => (
  <motion.nav
    variants={navVariants}
    initial="hidden"
    whileInView="show"
    className={`${styles.xPaddings} py-4 relative sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 bg-black/70`}
  >
    <div className="absolute w-[50%] inset-0 gradient-01 pointer-events-none" />
    <div className={`${styles.innerWidth} mx-auto flex items-center justify-between gap-8`}>
      <h2 className="font-extrabold text-[20px] sm:text-[24px] text-white leading-[30px] tracking-wide">
        METADROID
      </h2>

      <ul className="hidden md:flex items-center gap-6 text-white/80">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="hover:text-white transition-colors text-sm"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <img
        src="/menu.svg"
        alt="menu"
        className="md:hidden w-[24px] h-[24px] object-contain"
      />
    </div>
  </motion.nav>
);

export default Navbar;
