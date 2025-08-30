"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const TestimonialCard = ({ img, quote, author }) => (
  <motion.div
    variants={fadeIn("up", "tween", 0.2, 1)}
    className="bg-white/5 p-5 rounded-lg text-secondary-white flex gap-4 items-start"
  >
    <img src={img} alt={author} className="w-12 h-12 rounded-full object-cover" />
    <div>
      <p className="italic">“{quote}”</p>
      <p className="mt-2 text-white/70">— {author}</p>
    </div>
  </motion.div>
);

const Testimonials = () => (
  <section id="testimonials" className={`${styles.paddings} scroll-mt-24 relative z-10`}>
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto`}
    >
      <div className="text-center">
        <TypingText title="| Testimonials" textStyles="text-center" />
        <TitleText title="What our clients say" textStyles="text-center" />
      </div>

      <div className="mt-[16px] grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <TestimonialCard img="/people-01.png" quote="Great service and smooth closing." author="Client name" />
        <TestimonialCard img="/people-02.png" quote="Professional team, highly recommend." author="Client name" />
        <TestimonialCard img="/people-03.png" quote="Transparent process from start to finish." author="Client name" />
      </div>
    </motion.div>
  </section>
);

export default Testimonials;