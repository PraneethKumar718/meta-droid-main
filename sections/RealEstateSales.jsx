"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const RealEstateSales = () => (
  <section id="real-estate-sales" className={`${styles.paddings} relative z-10`}>
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto grid md:grid-cols-2 gap-10 items-center`}
    >
      <div>
        <TypingText title="| Real estate sales" textStyles="text-left" />
        <TitleText title="Properties visibility" textStyles="text-left" />
        <motion.p
          variants={fadeIn("up", "tween", 0.2, 1)}
          className="mt-[16px] font-normal sm:text-[20px] text-[16px] text-left text-secondary-white"
        >
          Showcase listings with high visibility across portals and social media. Placeholder text for your process, marketing strategy, and conversion metrics.
        </motion.p>
      </div>

      <motion.img
        variants={fadeIn("up", "tween", 0.2, 1)}
        src="/planet-04.png"
        alt="sales"
        className="w-full h-auto rounded-xl object-cover"
      />
    </motion.div>
  </section>
);

export default RealEstateSales;