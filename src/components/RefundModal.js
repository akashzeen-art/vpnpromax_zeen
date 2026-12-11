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

export default function RefundModal({ open, onClose }) {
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
            aria-labelledby="rp-title"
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
              <h2 id="rp-title" className="tm__title">
                Refund and Cancellation Policy
              </h2>

              <section className="tm__section">
                <h3 className="tm__heading">1. Introduction</h3>
                <p className="tm__p">
                  At Zeen Digital Solutions LLP, we provide subscription-based VPN
                  services designed to enhance online privacy and security.
                </p>
                <p className="tm__p">
                  This Refund and Cancellation Policy explains the conditions under
                  which customers may request cancellation, refunds or assistance
                  relating to payments and subscription activation.
                </p>
                <p className="tm__p">
                  By purchasing a subscription through our website, you acknowledge and
                  agree to this policy, subject to applicable consumer protection laws.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">2. Nature of Our Services</h3>
                <p className="tm__p">
                  All Zeen Digital Solutions LLP services covered by this policy are
                  digital subscription-based VPN products.
                </p>
                <ul className="tm__list">
                  <li>
                    <strong>VPN Service:</strong> Subscription-based internet privacy
                    and security services.
                  </li>
                </ul>
                <p className="tm__p">
                  Since these services involve digital access, software activation and
                  licence allocation, refund requests are assessed based on the
                  circumstances of each case.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">3. Refund Eligibility</h3>
                <p className="tm__p">
                  Customers may request a refund in the following circumstances:
                </p>

                <h4 className="tm__subheading">A. Duplicate Payment</h4>
                <p className="tm__p">
                  If a customer is charged more than once for the same subscription due
                  to a technical or payment-processing error, the duplicate amount may
                  be refunded after verification.
                </p>

                <h4 className="tm__subheading">B. Failed Payment but Amount Debited</h4>
                <p className="tm__p">
                  If the payment amount has been debited from the customer&apos;s
                  account but the subscription has not been activated, the customer may
                  contact our support team.
                </p>
                <p className="tm__p">
                  We will verify the transaction and either activate the subscription or
                  initiate an eligible refund.
                </p>

                <h4 className="tm__subheading">
                  C. Technical Issues Preventing Activation
                </h4>
                <p className="tm__p">
                  If a customer is unable to activate or access the purchased VPN
                  service due to a technical issue attributable to our platform, and the
                  issue cannot be resolved within a reasonable period, the customer may
                  be eligible for a refund.
                </p>

                <h4 className="tm__subheading">D. Incorrect Charges</h4>
                <p className="tm__p">
                  If an incorrect amount has been charged due to a billing or system
                  error, the excess amount may be refunded following verification.
                </p>

                <h4 className="tm__subheading">E. Other Legally Applicable Circumstances</h4>
                <p className="tm__p">
                  Refund requests will also be considered wherever a refund or remedy is
                  required under applicable consumer protection laws.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">4. Non-Refundable Circumstances</h3>
                <p className="tm__p">
                  Except where required by applicable law or expressly approved by us,
                  refunds will generally not be provided in the following circumstances:
                </p>
                <ul className="tm__list">
                  <li>
                    The subscription has been successfully activated and the customer
                    has accessed or used the service.
                  </li>
                  <li>
                    The customer changes their mind after successful activation.
                  </li>
                  <li>
                    The customer is unable to use the service due to an unsupported
                    device or operating system.
                  </li>
                  <li>
                    The issue arises from the customer&apos;s internet connection,
                    device configuration or third-party network.
                  </li>
                  <li>
                    The customer provides incorrect device or account information.
                  </li>
                  <li>The customer violates our Terms and Conditions.</li>
                  <li>
                    The customer fails to follow the installation or activation
                    instructions.
                  </li>
                </ul>
                <p className="tm__p">
                  However, every request will be assessed individually, and nothing in
                  this section limits any mandatory rights available to customers under
                  applicable law.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">5. Subscription Cancellation</h3>
                <p className="tm__p">
                  Customers may request cancellation of their subscription by contacting
                  our support team through the official contact details provided on the
                  website.
                </p>
                <p className="tm__p">
                  Where recurring billing or automatic renewal is enabled:
                </p>
                <ul className="tm__list">
                  <li>Customers may request cancellation of future renewals.</li>
                  <li>
                    Cancellation will prevent subsequent renewal charges once
                    successfully processed.
                  </li>
                  <li>
                    The current subscription will generally remain accessible until the
                    end of the already-paid subscription period, unless otherwise
                    stated.
                  </li>
                  <li>
                    Cancellation of a subscription does not automatically entitle the
                    customer to a refund for an amount already paid.
                  </li>
                </ul>
                <p className="tm__p">
                  Customers should submit cancellation requests before the next
                  scheduled billing date to avoid a subsequent renewal charge.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">6. Automatic Renewal and Recurring Payments</h3>
                <p className="tm__p">
                  Where an automatic renewal or recurring payment facility is offered,
                  the renewal terms, billing amount and frequency will be communicated
                  during checkout.
                </p>
                <p className="tm__p">
                  Customers authorise recurring charges only through the applicable
                  payment authorisation process.
                </p>
                <p className="tm__p">
                  If a customer wishes to discontinue recurring payments, they should
                  cancel the subscription through the available account facility or
                  contact our support team. Customers may also need to revoke an
                  applicable payment mandate through their bank or payment application.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">7. Refund Request Procedure</h3>
                <p className="tm__p">
                  To request a refund, customers should contact our support team with
                  the following information:
                </p>
                <ul className="tm__list">
                  <li>Registered name.</li>
                  <li>Registered email address or mobile number.</li>
                  <li>Transaction reference or payment ID.</li>
                  <li>Date of payment.</li>
                  <li>Subscription purchased.</li>
                  <li>Reason for requesting a refund.</li>
                  <li>
                    Relevant payment confirmation or supporting documents, if required.
                  </li>
                </ul>
                <p className="tm__p">
                  Our team may request additional information to verify the transaction
                  and assess the request.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">8. Refund Processing Time</h3>
                <p className="tm__p">
                  Once a refund request has been reviewed and approved:
                </p>
                <ul className="tm__list">
                  <li>
                    The refund will be initiated through the applicable payment channel.
                  </li>
                  <li>
                    The amount will generally be returned to the original payment
                    method.
                  </li>
                  <li>
                    The time taken for the refund to reflect in the customer&apos;s
                    account may depend on the payment gateway, bank or financial
                    institution.
                  </li>
                </ul>
                <p className="tm__p">
                  Customers will be informed once the refund has been initiated.
                </p>
                <p className="tm__p">
                  The actual credit timeline may vary depending on the payment
                  provider.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">9. Subscription Access After Refund</h3>
                <p className="tm__p">
                  Once a refund is approved and processed, we reserve the right to
                  deactivate the relevant subscription or software licence associated
                  with the refunded transaction.
                </p>
                <p className="tm__p">
                  For device-linked licences, access may be discontinued as part of the
                  refund process.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">10. Failed or Pending Transactions</h3>
                <p className="tm__p">
                  In certain cases, a payment may remain pending or show as processing
                  due to banking or payment gateway delays.
                </p>
                <p className="tm__p">
                  Customers are advised to check their transaction status before making
                  another payment.
                </p>
                <p className="tm__p">
                  If an amount has been debited but the subscription remains inactive,
                  customers should contact our support team with the transaction
                  reference.
                </p>
                <p className="tm__p">
                  We will investigate the issue and take the necessary action after
                  verification.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">11. Policy Updates</h3>
                <p className="tm__p">
                  Zeen Digital Solutions LLP reserves the right to revise this Refund
                  and Cancellation Policy from time to time.
                </p>
                <p className="tm__p">
                  Any changes will be published on this website with the updated
                  effective date.
                </p>
              </section>

              <section className="tm__section">
                <h3 className="tm__heading">12. Contact Information</h3>
                <p className="tm__p">
                  For refund, cancellation or payment-related assistance, please
                  contact:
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
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
