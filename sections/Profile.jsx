"use client";

import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const Profile = () => (
  <section id="profile" className={`${styles.paddings} relative z-10`}>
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
        src="/planet-02.png"
        alt="profile"
        className="w-full h-auto rounded-xl object-cover"
      />

      <div>
        <TypingText title="| Profile" textStyles="text-left" />
        <TitleText title="Our profile" textStyles="text-left" />
        <motion.p
          variants={fadeIn("up", "tween", 0.3, 1)}
          className="mt-[16px] font-normal sm:text-[20px] text-[16px] text-left text-secondary-white"
        >
          Quick snapshot: years in business, markets served, team expertise, certifications. Replace this with your details.
        </motion.p>
      </div>
    </motion.div>
  </section>
);

export default Profile;