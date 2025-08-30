"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const InteriorsServices = () => (
  <section id="interiors-services" className={`${styles.paddings} relative z-10`}>
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto ${styles.flexCenter} flex-col`}
    >
      <TypingText title="| Interiors services" textStyles="text-center" />
      <TitleText title="Design and execution" textStyles="text-center" />
      <motion.p
        variants={fadeIn("up", "tween", 0.2, 1)}
        className="mt-[16px] font-normal sm:text-[20px] text-[16px] text-center text-secondary-white max-w-3xl"
      >
        Modular kitchens, wardrobes, and full home interiors with on-time delivery. Replace with your portfolio and USP.
      </motion.p>
    </motion.div>
  </section>
);

export default InteriorsServices;