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

export default function TermsModal({ open, onClose }) {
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
            aria-labelledby="tm-title"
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
              <h2 id="tm-title" className="tm__title">
                Terms and Conditions
              </h2>

              <section className="tm__section">
                <h3 className="tm__heading">1. Introduction</h3>
                <p className="tm__p">
                  Welcome to our Website and Platform (&quot;Website&quot;,
                  &quot;Platform&quot;, &quot;we&quot;, &quot;our&quot; or &quot;us&quot;),
                  operated by Zeen Digital Solutions LLP.
                </p>
                <p className="tm__p">
                  We provide subscription-based VPN services designed to enhance online
                  security, privacy and internet connectivity.
                </p>
                <p className="tm__p">
                  By accessing our website, registering an account, purchasing a
                  subscription or using any of our services, you agree to these Terms
                  and Conditions. Please read them carefully before proceeding.
                </p>
                <p className="tm__p">
                  If you do not agree with these terms, please discontinue using our
                  website and services.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">2. Our Services</h3>
                <p className="tm__p">
                  Zeen Digital Solutions LLP currently provides the following
                  subscription-based digital service:
                </p>
                <h4 className="tm__subheading">VPN Service</h4>
                <p className="tm__p">
                  Our VPN service is designed to provide users with a more private and
                  secure internet connection by routing internet traffic through
                  supported VPN infrastructure.
                </p>
                <p className="tm__p">
                  The service may help protect data during internet usage and provide
                  additional privacy when accessing online networks.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">3. Eligibility and Account Registration</h3>
                <ul className="tm__list">
                  <li>
                    Users must provide accurate and complete information during
                    registration.
                  </li>
                  <li>
                    You are responsible for maintaining the confidentiality of your
                    account credentials.
                  </li>
                  <li>
                    You must not share, misuse, resell or transfer your account without
                    our prior written permission.
                  </li>
                  <li>
                    You must notify us promptly if you suspect unauthorised access to
                    your account.
                  </li>
                  <li>
                    We reserve the right to restrict access where fraudulent activity,
                    misuse or violations of these terms are identified.
                  </li>
                </ul>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">4. Subscription and Payments</h3>
                <ul className="tm__list">
                  <li>
                    Our VPN services are offered through paid subscription plans
                    displayed on the website.
                  </li>
                  <li>
                    Applicable subscription charges, duration and features will be
                    communicated before payment.
                  </li>
                  <li>
                    A subscription becomes active after successful payment and
                    confirmation.
                  </li>
                  <li>
                    Users are responsible for ensuring that their payment information is
                    accurate.
                  </li>
                  <li>
                    Payments are processed through authorised third-party payment
                    service providers.
                  </li>
                  <li>
                    We do not store complete debit or credit card details on our servers
                    unless expressly stated.
                  </li>
                </ul>
                <p className="tm__p">
                  Where recurring billing or automatic renewal is offered, the
                  applicable renewal amount, billing frequency and authorisation
                  requirements will be disclosed during checkout.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">5. Subscription Activation and Licence Usage</h3>
                <ul className="tm__list">
                  <li>
                    Access to VPN subscription services is provided after successful
                    payment and activation.
                  </li>
                  <li>
                    Certain services may require downloading, installing or activating
                    software on a supported device.
                  </li>
                  <li>
                    Software licences may be linked to a specific device or machine.
                  </li>
                  <li>
                    Users must comply with the applicable installation and activation
                    instructions.
                  </li>
                  <li>
                    A licence may not be transferable between devices unless the
                    relevant service permits it.
                  </li>
                  <li>
                    Free trials, where offered, are subject to the conditions displayed
                    at the time of registration.
                  </li>
                </ul>
                <p className="tm__p">
                  We reserve the right to suspend or deactivate licences where
                  unauthorised sharing, duplication or misuse is identified.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">6. Acceptable Use</h3>
                <p className="tm__p">Users agree not to:</p>
                <ul className="tm__list">
                  <li>Use our services for illegal activities.</li>
                  <li>
                    Attempt unauthorised access to systems, networks or accounts.
                  </li>
                  <li>Distribute malware, viruses or harmful software.</li>
                  <li>Interfere with the operation or security of our platform.</li>
                  <li>
                    Reverse engineer, modify, copy or redistribute our software without
                    authorisation.
                  </li>
                  <li>Use our VPN service to facilitate unlawful activities.</li>
                  <li>
                    Attempt to bypass licensing, subscription or security restrictions.
                  </li>
                </ul>
                <p className="tm__p">
                  Any violation may result in suspension or termination of access.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">7. Service Availability and Limitations</h3>
                <p className="tm__p">
                  We aim to maintain reliable access to our VPN services. However,
                  uninterrupted availability cannot be guaranteed.
                </p>
                <p className="tm__p">Services may occasionally be unavailable due to:</p>
                <ul className="tm__list">
                  <li>Scheduled maintenance.</li>
                  <li>Software updates.</li>
                  <li>Internet connectivity issues.</li>
                  <li>Device or operating system incompatibility.</li>
                  <li>Third-party infrastructure or service interruptions.</li>
                  <li>Circumstances beyond our reasonable control.</li>
                </ul>
                <p className="tm__p">
                  We shall not be responsible for interruptions caused by external
                  networks, unsupported devices or third-party service providers.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">8. User Responsibilities</h3>
                <p className="tm__p">Users are responsible for:</p>
                <ul className="tm__list">
                  <li>Using compatible devices and operating systems.</li>
                  <li>Maintaining updated device software.</li>
                  <li>Securing their account credentials.</li>
                  <li>Following installation and configuration instructions.</li>
                  <li>Maintaining a stable internet connection.</li>
                  <li>
                    Ensuring that their use of our services complies with applicable
                    laws.
                  </li>
                </ul>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">9. Intellectual Property</h3>
                <p className="tm__p">
                  All website content, software, logos, graphics, designs, trademarks
                  and other materials associated with Zeen Digital Solutions LLP are
                  protected by applicable intellectual property laws.
                </p>
                <p className="tm__p">
                  Users may not reproduce, distribute, modify, commercially exploit or
                  otherwise use our intellectual property without prior written
                  permission.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">10. Suspension and Termination</h3>
                <p className="tm__p">
                  We reserve the right to suspend or terminate access to our services
                  if:
                </p>
                <ul className="tm__list">
                  <li>These Terms and Conditions are violated.</li>
                  <li>Fraudulent payment activity is detected.</li>
                  <li>An account is involved in unauthorised use.</li>
                  <li>
                    A user attempts to compromise the security of our systems.
                  </li>
                  <li>
                    Continued service provision is restricted by applicable law.
                  </li>
                </ul>
                <p className="tm__p">
                  Where reasonably possible, users will be notified of such action.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">11. Third-Party Services</h3>
                <p className="tm__p">
                  Our platform may rely on third-party providers for payment processing,
                  software infrastructure, hosting, connectivity and other technical
                  services.
                </p>
                <p className="tm__p">
                  We are not responsible for the independent policies, availability or
                  actions of such third parties.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">12. Limitation of Liability</h3>
                <p className="tm__p">
                  To the maximum extent permitted by applicable law, Zeen Digital
                  Solutions LLP shall not be liable for indirect, incidental or
                  consequential losses arising from the use or inability to use our
                  services.
                </p>
                <p className="tm__p">
                  Our VPN services are provided to support digital security, privacy and
                  connectivity. No service can guarantee complete protection against
                  every cyber threat, malware attack, data breach or unauthorised
                  access.
                </p>
                <p className="tm__p">
                  Nothing in these terms excludes liability that cannot legally be
                  excluded under applicable law.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">13. Changes to These Terms</h3>
                <p className="tm__p">
                  We may update these Terms and Conditions from time to time to reflect
                  changes in our services, business operations or legal requirements.
                </p>
                <p className="tm__p">
                  Updated terms will be published on this website with a revised
                  effective date.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">14. Governing Law and Jurisdiction</h3>
                <p className="tm__p">
                  These Terms and Conditions shall be governed by the laws of India,
                  subject to applicable mandatory consumer protection laws.
                </p>
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
