"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const ServiceCard = ({ img, title }) => (
  <div className="bg-white/5 rounded-xl overflow-hidden">
    <img src={img} alt={title} className="w-full h-40 object-cover" />
    <div className="p-5">
      <h4 className="text-white font-semibold">{title}</h4>
    </div>
  </div>
);

const Services = () => (
  <section id="services" className={`${styles.paddings} relative z-10`}>
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto`}
    >
      <div className="text-center">
        <TypingText title="| Services" textStyles="text-center" />
        <TitleText title="What we offer" textStyles="text-center" />
      </div>

      <motion.div
        variants={fadeIn("up", "tween", 0.2, 1)}
        className="mt-[16px] grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-secondary-white"
      >
        <ServiceCard img="/planet-03.png" title="Real estate sales" />
        <ServiceCard img="/planet-05.png" title="Home loans" />
        <ServiceCard img="/planet-06.png" title="Interiors services" />
        <ServiceCard img="/planet-07.png" title="Property management" />
        <ServiceCard img="/planet-08.png" title="Consulting" />
        <ServiceCard img="/planet-09.png" title="More on request" />
      </motion.div>
    </motion.div>
  </section>
);

export default Services;