import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./TermsModal.css";

gsap.registerPlugin(ScrollTrigger);

function enableMobileNormalizeScroll() {
  if (window.matchMedia("(max-width: 640px)").matches) {
    ScrollTrigger.normalizeScroll({
      allowNestedScroll: true,
      lockAxis: false,
      type: "touch,wheel,pointer",
    });
  }
}

export default function AboutModal({ open, onClose }) {
  const panelRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    ScrollTrigger.normalizeScroll(false);
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      enableMobileNormalizeScroll();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const fn = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="tm__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            className="tm__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="au-title"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => {
              const el = panelRef.current;
              if (el && open) el.style.transform = "none";
              if (scrollRef.current) scrollRef.current.scrollTop = 0;
            }}
          >
            <div className="tm__orb tm__orb--1" />
            <div className="tm__orb tm__orb--2" />

            <div className="tm__header">
              <button className="tm__close" onClick={onClose} aria-label="Back">
                <span className="tm__close-arrow" aria-hidden="true">←</span>
                Back
              </button>
            </div>

            <div className="tm__scroll" ref={scrollRef}>
              <h2 id="au-title" className="tm__title">
                About Us
              </h2>

              <p className="tm__lead">
                Simplifying Digital Security, Privacy &amp; Connectivity
              </p>
              <p className="tm__p">
                Welcome to Zeen Digital Solutions LLP, your destination for smarter
                VPN and digital privacy solutions.
              </p>
              <p className="tm__p">
                At Zeen Digital Solutions LLP, we believe that technology should make
                everyday digital experiences safer, simpler and more convenient. Our
                goal is to provide accessible, subscription-based VPN solutions that
                help individuals enhance their online privacy and protect their
                internet connections.
              </p>
              <p className="tm__p">
                We offer practical VPN technology designed to meet the evolving needs
                of today&apos;s connected world — reliable, user-friendly and built for
                everyday privacy.
              </p>

              <section className="tm__section">
                <h3 className="tm__heading">What We Offer</h3>
                <h4 className="tm__subheading">VPN – Privacy Without Compromise</h4>
                <p className="tm__p">
                  Our VPN subscription service is designed to provide a more secure
                  and private internet browsing experience. It helps users protect
                  their online connections and maintain greater privacy while
                  accessing the internet.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">Our Mission</h3>
                <p className="tm__p">
                  Our mission is to make essential VPN and online privacy solutions
                  accessible and convenient through reliable, user-friendly
                  subscription services.
                </p>
                <p className="tm__p">
                  We aim to simplify the way people manage their digital security and
                  online privacy by delivering useful VPN technology that keeps them
                  connected with confidence.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">Our Commitment</h3>
                <p className="tm__p">
                  At Zeen Digital Solutions LLP, we are committed to:
                </p>
                <ul className="tm__list">
                  <li>
                    <strong>Digital Security:</strong> Providing tools designed to
                    help protect devices and digital environments.
                  </li>
                  <li>
                    <strong>Online Privacy:</strong> Supporting safer and more private
                    internet experiences.
                  </li>
                  <li>
                    <strong>Better Connectivity:</strong> Making secure internet
                    access more convenient and reliable.
                  </li>
                  <li>
                    <strong>User Convenience:</strong> Offering accessible subscription
                    plans and straightforward service activation.
                  </li>
                  <li>
                    <strong>Continuous Improvement:</strong> Enhancing our VPN services
                    to meet changing technology requirements and user expectations.
                  </li>
                </ul>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">Experience a Smarter Digital Lifestyle</h3>
                <p className="tm__p">
                  Whether you are looking for additional online privacy or a more
                  secure internet connection, Zeen Digital Solutions LLP brings you
                  practical VPN solutions to support your everyday technology needs.
                </p>
                <p className="tm__p tm__p--emphasis">
                  Zeen Digital Solutions LLP – Your Digital World, Simplified.
                </p>
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
