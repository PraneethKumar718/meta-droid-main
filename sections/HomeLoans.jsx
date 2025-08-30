"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const HomeLoans = () => (
  <section id="home-loans" className={`${styles.paddings} relative z-10`}>
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto grid md:grid-cols-2 gap-10 items-center`}
    >
      <motion.img
        variants={fadeIn("up", "tween", 0.2, 1)}
        src="/planet-05.png"
        alt="home loans"
        className="w-full h-auto rounded-xl object-cover"
      />

      <div>
        <TypingText title="| Home loans" textStyles="text-left" />
        <TitleText title="Easy financing" textStyles="text-left" />
        <motion.p
          variants={fadeIn("up", "tween", 0.3, 1)}
          className="mt-[16px] font-normal sm:text-[20px] text-[16px] text-left text-secondary-white"
        >
          Assistance with pre-approval, bank coordination, and best-rate comparisons. Replace with your specific loan partners and process.
        </motion.p>
      </div>
    </motion.div>
  </section>
);

export default HomeLoans;