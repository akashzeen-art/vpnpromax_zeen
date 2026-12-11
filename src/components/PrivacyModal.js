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

export default function PrivacyModal({ open, onClose }) {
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
            aria-labelledby="pp-title"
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
              <h2 id="pp-title" className="tm__title">
                Privacy Policy
              </h2>

              <section className="tm__section">
                <h3 className="tm__heading">1. Introduction</h3>
                <p className="tm__p">
                  At Zeen Digital Solutions LLP, we value your privacy and are
                  committed to protecting the personal information of our users.
                </p>
                <p className="tm__p">
                  This Privacy Policy explains how we collect, use, store, process and
                  protect information when you visit our website, register an account,
                  purchase a subscription or use our VPN services.
                </p>
                <p className="tm__p">
                  By using our website and services, you acknowledge the practices
                  described in this Privacy Policy.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">2. Information We Collect</h3>
                <p className="tm__p">
                  Depending on how you interact with our website and VPN services, we
                  may collect the following categories of information:
                </p>

                <h4 className="tm__subheading">A. Personal Information</h4>
                <ul className="tm__list">
                  <li>Name.</li>
                  <li>Email address.</li>
                  <li>Mobile number.</li>
                  <li>Account registration details.</li>
                  <li>Billing and transaction information.</li>
                  <li>Other information voluntarily provided by users.</li>
                </ul>

                <h4 className="tm__subheading">B. Payment Information</h4>
                <p className="tm__p">
                  When you purchase a subscription, payment information is processed
                  through authorised third-party payment gateways.
                </p>
                <p className="tm__p">
                  We may receive transaction-related details such as:
                </p>
                <ul className="tm__list">
                  <li>Payment status.</li>
                  <li>Transaction reference number.</li>
                  <li>Payment date and amount.</li>
                  <li>Subscription and billing information.</li>
                </ul>
                <p className="tm__p">
                  Complete card or banking credentials are generally handled by the
                  authorised payment service provider rather than stored directly by us.
                </p>

                <h4 className="tm__subheading">C. Technical and Device Information</h4>
                <p className="tm__p">
                  We may collect certain technical information, including:
                </p>
                <ul className="tm__list">
                  <li>Device type and operating system.</li>
                  <li>Browser information.</li>
                  <li>IP address.</li>
                  <li>Device identifiers, where required.</li>
                  <li>Login and access information.</li>
                  <li>Usage logs and technical diagnostics.</li>
                </ul>

                <h4 className="tm__subheading">D. VPN Service Information</h4>
                <p className="tm__p">
                  Our VPN service may process technical information required for
                  authentication, connection management, troubleshooting and service
                  operation.
                </p>
                <p className="tm__p">
                  The information processed may depend on the VPN infrastructure,
                  configuration and third-party service providers involved.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">3. How We Use Your Information</h3>
                <p className="tm__p">
                  We use collected information for legitimate business and
                  service-related purposes, including:
                </p>
                <ul className="tm__list">
                  <li>Creating and managing user accounts.</li>
                  <li>Processing subscription purchases and payments.</li>
                  <li>Activating and managing software licences.</li>
                  <li>Providing VPN services.</li>
                  <li>Managing subscription access.</li>
                  <li>Providing customer support.</li>
                  <li>Identifying technical issues and improving performance.</li>
                  <li>
                    Detecting fraudulent transactions and unauthorised activities.
                  </li>
                  <li>Communicating important service updates.</li>
                  <li>
                    Complying with applicable legal and regulatory requirements.
                  </li>
                </ul>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">4. Cookies and Tracking Technologies</h3>
                <p className="tm__p">
                  Our website may use cookies and similar technologies to:
                </p>
                <ul className="tm__list">
                  <li>Maintain website functionality.</li>
                  <li>Remember user preferences.</li>
                  <li>Improve website performance.</li>
                  <li>Understand website usage.</li>
                  <li>Support security and fraud prevention.</li>
                </ul>
                <p className="tm__p">
                  Users may manage or disable cookies through their browser settings.
                  However, certain website features may not function properly if cookies
                  are disabled.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">5. Sharing of Information</h3>
                <p className="tm__p">We do not sell users&apos; personal information.</p>
                <p className="tm__p">We may share relevant information with:</p>
                <ul className="tm__list">
                  <li>Payment gateway providers for processing transactions.</li>
                  <li>Hosting and cloud infrastructure providers.</li>
                  <li>Software and technology service providers.</li>
                  <li>Customer support and operational partners.</li>
                  <li>
                    Legal or regulatory authorities where required by law.
                  </li>
                </ul>
                <p className="tm__p">
                  Such sharing is limited to what is reasonably necessary for the
                  relevant purpose and subject to applicable legal requirements.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">6. Data Storage and Security</h3>
                <p className="tm__p">
                  We implement reasonable technical and organisational security measures
                  to protect personal information against unauthorised access,
                  alteration, disclosure, loss or misuse.
                </p>
                <p className="tm__p">
                  These measures may include access controls, authentication procedures,
                  security monitoring and encryption where appropriate.
                </p>
                <p className="tm__p">
                  However, no internet-based system can guarantee absolute security.
                </p>
                <p className="tm__p">
                  Users are also responsible for maintaining the confidentiality of
                  their login credentials.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">7. Data Retention</h3>
                <p className="tm__p">
                  We retain personal information only for as long as reasonably
                  necessary to:
                </p>
                <ul className="tm__list">
                  <li>Provide our services.</li>
                  <li>Maintain subscription and transaction records.</li>
                  <li>Resolve disputes and customer complaints.</li>
                  <li>Meet legal, accounting and regulatory obligations.</li>
                  <li>Prevent fraud and unauthorised activity.</li>
                </ul>
                <p className="tm__p">
                  Information that is no longer required will be deleted, anonymised or
                  securely disposed of, subject to applicable legal requirements.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">8. International Data Processing</h3>
                <p className="tm__p">
                  Certain technology, hosting, software or payment service providers may
                  process information in locations outside the user&apos;s country.
                </p>
                <p className="tm__p">
                  Where personal information is transferred internationally, we will
                  take steps to ensure that such processing complies with applicable
                  data protection requirements.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">9. User Rights and Choices</h3>
                <p className="tm__p">
                  Subject to applicable law, users may have the right to:
                </p>
                <ul className="tm__list">
                  <li>Request access to their personal information.</li>
                  <li>Request correction of inaccurate information.</li>
                  <li>
                    Request deletion of personal information where legally permissible.
                  </li>
                  <li>
                    Withdraw consent where processing is based on consent.
                  </li>
                  <li>
                    Raise concerns regarding the processing of personal information.
                  </li>
                  <li>Submit privacy-related complaints or requests.</li>
                </ul>
                <p className="tm__p">
                  Requests can be submitted using the contact details provided below.
                </p>
                <p className="tm__p">
                  We may need to verify the identity of the person making a request
                  before processing it.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">10. Third-Party Websites</h3>
                <p className="tm__p">
                  Our website may contain links to third-party websites or services.
                </p>
                <p className="tm__p">
                  We are not responsible for the privacy practices, content or security
                  policies of external websites. Users are encouraged to review the
                  relevant third-party privacy policies before sharing information.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">11. Children&apos;s Privacy</h3>
                <p className="tm__p">
                  Our services are not specifically designed for children.
                </p>
                <p className="tm__p">
                  We do not knowingly collect personal information from children in
                  violation of applicable laws. If we become aware that personal
                  information has been collected unlawfully, we will take appropriate
                  steps to address the issue.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">12. Changes to This Privacy Policy</h3>
                <p className="tm__p">
                  We may update this Privacy Policy periodically to reflect changes in
                  our services, data practices or applicable laws.
                </p>
                <p className="tm__p">
                  Any updates will be published on this website with a revised effective
                  date.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">13. Contact and Grievance Redressal</h3>
                <p className="tm__p">
                  For privacy-related questions, requests or complaints, please contact:
                </p>
                <ul className="tm__list">
                  <li>Company: Zeen Digital Solutions LLP</li>
                  <li>
                    Email:{" "}
                    <a className="tm__link" href="mailto:reetesh.kumar@zeendigital.com">
                      reetesh.kumar@zeendigital.com
                    </a>
                  </li>
                  <li>
                    Contact No:{" "}
                    <a className="tm__link" href="tel:+918929836907">
                      +91 8929836907
                    </a>
                  </li>
                  <li>
                    Address: 418, 4th Floor SPAZE I Tech Park, Sohna Road, Sector 49,
                    Gurugram, Haryana, 122018
                  </li>
                </ul>
                <p className="tm__p">
                  We will review and respond to privacy-related requests within the
                  timelines prescribed by applicable law.
                </p>
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
