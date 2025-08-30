'use client';

import { motion } from 'framer-motion';
import { socials } from '../constants';

import styles from '../styles';
import { footerVariants } from '../utils/motion';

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

const Footer = () => (
  <motion.footer
    variants={footerVariants}
    initial="hidden"
    whileInView="show"
    className={`${styles.xPaddings} pt-12 pb-8 relative bg-black/40`}
  >
    <div className="footer-gradient" />
    <div className={`${styles.innerWidth} mx-auto`}
    >
      <div className="grid md:grid-cols-4 gap-10">
        {/* Short Info */}
        <div>
          <h4 className="font-extrabold text-[24px] text-white">METADROID</h4>
          <p className="mt-3 text-white/70 text-sm">
            Full-cycle real estate services: sales, loans, interiors, and more. Replace this with your short brand description and USP.
          </p>
        </div>

        {/* Sections */}
        <div>
          <h5 className="font-semibold text-white mb-3">Sections</h5>
          <ul className="space-y-2 text-white/80 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Location Map */}
        <div>
          <h5 className="font-semibold text-white mb-3">Location</h5>
          <img src="/map.png" alt="map" className="w-full h-36 object-cover rounded-lg" />
          <p className="mt-2 text-white/70 text-sm">Your address line 1, City, State</p>
        </div>

        {/* Social + Contact */}
        <div>
          <h5 className="font-semibold text-white mb-3">Connect</h5>
          <div className="flex gap-4 mb-4">
            {socials.map((social) => (
              <a key={social.name} href={social.link} aria-label={social.name} target="_blank" rel="noreferrer">
                <img
                  src={social.url}
                  alt={social.name}
                  className="w-[24px] h-[24px] object-contain"
                />
              </a>
            ))}
          </div>
          <ul className="text-white/80 text-sm space-y-1">
            <li>Phone: +91-00000 00000</li>
            <li>Email: contact@example.com</li>
            <li>Hours: Mon–Sat, 9am–7pm</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 h-[1px] bg-white/10" />
      <div className="mt-4 flex items-center justify-between flex-wrap gap-4 text-white/60 text-xs">
        <p>© {new Date().getFullYear()} Metadroid. All rights reserved.</p>
        <p>Privacy Policy · Terms</p>
      </div>
    </div>
  </motion.footer>
);

export default Footer;
