"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const AboutUs = () => (
  <section id="about-us" className={`${styles.paddings} relative z-10`}>
    <div className="gradient-02 z-0" />

    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto grid md:grid-cols-2 gap-10 items-center`}
    >
      <div className="order-2 md:order-1">
        <TypingText title="| About us" textStyles="text-left" />
        <TitleText title="Who we are" textStyles="text-left" />

        <motion.p
          variants={fadeIn("up", "tween", 0.2, 1)}
          className="mt-[16px] font-normal sm:text-[20px] text-[16px] text-left text-secondary-white"
        >
          We are a real estate-focused team delivering sales, loans, interiors, and end-to-end property services. This is placeholder text you can replace with your story and value proposition.
        </motion.p>
      </div>

      <motion.img
        variants={fadeIn("up", "tween", 0.2, 1)}
        src="/planet-01.png"
        alt="about"
        className="order-1 md:order-2 w-full h-auto rounded-xl object-cover"
      />
    </motion.div>
  </section>
);

export default AboutUs;