"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const PropCard = ({ img, title }) => (
  <div className="bg-white/5 rounded-xl overflow-hidden">
    <img src={img} alt={title} className="w-full h-40 object-cover" />
    <div className="p-5">
      <h4 className="text-white font-semibold">{title}</h4>
    </div>
  </div>
);

const PropertiesWeService = () => (
  <section id="properties-we-service" className={`${styles.paddings} relative z-10`}>
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto`}
    >
      <div className="text-center">
        <TypingText title="| Properties we service" textStyles="text-center" />
        <TitleText title="Types of properties" textStyles="text-center" />
      </div>

      <motion.div
        variants={fadeIn("up", "tween", 0.2, 1)}
        className="mt-[16px] grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-secondary-white"
      >
        <PropCard img="/planet-01.png" title="Apartments" />
        <PropCard img="/planet-02.png" title="Villas" />
        <PropCard img="/planet-03.png" title="Independent houses" />
        <PropCard img="/planet-04.png" title="Commercial spaces" />
        <PropCard img="/planet-05.png" title="Plots" />
        <PropCard img="/planet-06.png" title="More" />
      </motion.div>
    </motion.div>
  </section>
);

export default PropertiesWeService;