"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TypingText, TitleText } from "../components";
import styles from "../styles";
import { fadeIn, staggerContainer } from "../utils/motion";

const ContactUs = () => {
  const [status, setStatus] = useState({ type: null, msg: "" });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, msg: "" });
    setLoading(true);

    const form = e.currentTarget;
    const body = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      message: form.message.value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit");
      setStatus({ type: "success", msg: "Thanks! We'll get back to you soon." });
      form.reset();
    } catch (err) {
      setStatus({ type: "error", msg: err.message || "Submission failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-us" className={`${styles.paddings} relative z-10`}>
      <div className="gradient-02 z-0" />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
        className={`${styles.innerWidth} mx-auto`}
      >
        <div className="text-center">
          <TypingText title="| Contact us" textStyles="text-center" />
          <TitleText title="Get in touch" textStyles="text-center" />
        </div>

        <motion.form
          onSubmit={onSubmit}
          variants={fadeIn("up", "tween", 0.2, 1)}
          className="mt-6 grid md:grid-cols-2 gap-6 bg-white/5 p-6 rounded-xl"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-white/80 text-sm">Name</label>
            <input id="name" name="name" required className="px-4 py-2 rounded bg-black/50 text-white outline-none border border-white/10 focus:border-white/30" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-white/80 text-sm">Email</label>
            <input id="email" name="email" type="email" required className="px-4 py-2 rounded bg-black/50 text-white outline-none border border-white/10 focus:border-white/30" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label htmlFor="phone" className="text-white/80 text-sm">Phone</label>
            <input id="phone" name="phone" className="px-4 py-2 rounded bg-black/50 text-white outline-none border border-white/10 focus:border-white/30" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label htmlFor="message" className="text-white/80 text-sm">Message</label>
            <textarea id="message" name="message" required rows={5} className="px-4 py-2 rounded bg-black/50 text-white outline-none border border-white/10 focus:border-white/30" />
          </div>
          <div className="md:col-span-2 flex items-center gap-4">
            <button type="submit" disabled={loading} className="px-6 py-3 rounded bg-[#25618B] text-white hover:bg-[#1e4e6f] disabled:opacity-60">
              {loading ? "Sending..." : "Send message"}
            </button>
            {status.type && (
              <span className={status.type === "success" ? "text-green-400" : "text-red-400"}>
                {status.msg}
              </span>
            )}
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default ContactUs;