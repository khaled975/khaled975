import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import toast from "react-hot-toast";
import { contactInfo } from "../data.js";

const variants = {
  initial: { y: 500, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.5, staggerChildren: 0.1 } },
};

const phonePaths = [
  "M439.709,78.277C393.092,31.658,331.111,5.986,265.184,5.986S137.275,31.658,90.658,78.277c-46.617,46.617-72.291,108.598-72.291,174.525c0,46.897,13.126,92.268,38.02,131.66L1.319,489.191c-2.205,4.195-1.606,9.315,1.508,12.887c2.223,2.549,5.399,3.935,8.655,3.935c1.309,0,2.63-0.224,3.908-0.686l119.089-43.14c39.175,24.509,84.236,37.431,130.705,37.431c65.927,0,127.908-25.674,174.525-72.291C486.326,380.71,512,318.728,512,252.802S486.326,124.894,439.709,78.277z M265.184,476.659c-43.91,0-86.432-12.72-122.964-36.785c-1.899-1.251-4.098-1.893-6.315-1.893c-1.317,0-2.639,0.226-3.909,0.687l-96.563,34.979l44.412-84.463c1.963-3.732,1.721-8.241-0.63-11.743c-24.787-36.906-37.888-80.005-37.888-124.639c0-123.434,100.422-223.857,223.857-223.857S489.04,129.368,489.04,252.802S388.618,476.659,265.184,476.659z",
  "M376.224,282.849c-9.804-9.805-25.757-9.804-35.562,0l-18.748,18.748L216.387,196.07l18.749-18.748c9.805-9.805,9.805-25.757,0-35.562l-45.613-45.613c-9.806-9.804-25.758-9.804-35.561,0l-33.823,33.822c-12.235,12.235-18.974,28.503-18.974,45.807s6.739,33.57,18.974,45.806l176.263,176.263c12.629,12.629,29.217,18.943,45.807,18.943c16.588,0,33.177-6.314,45.806-18.943l33.823-33.822c9.805-9.805,9.805-25.757,0-35.562L376.224,282.849z M405.602,347.79l-33.823,33.822c-7.898,7.899-18.4,12.249-29.571,12.249c-11.17,0-21.672-4.35-29.571-12.249L136.373,205.348c-7.898-7.898-12.248-18.4-12.248-29.571s4.35-21.673,12.249-29.571l33.823-33.823c0.426-0.426,0.985-0.639,1.545-0.639c0.56,0,1.119,0.214,1.546,0.639l45.613,45.613c0.853,0.852,0.853,2.24,0,3.092l-26.865,26.865c-2.152,2.152-3.362,5.073-3.362,8.117s1.21,5.965,3.362,8.117l121.762,121.762c2.152,2.152,5.073,3.362,8.117,3.362c3.044,0,5.965-1.21,8.117-3.362l26.865-26.865c0.852-0.853,2.239-0.854,3.091,0l45.613,45.613C406.455,345.55,406.455,346.938,405.602,347.79z",
  "M447.709,200.7c5.98-2.105,9.121-8.66,7.015-14.64C426.469,105.818,350.3,51.905,265.184,51.905c-6.34,0-11.48,5.14-11.48,11.48c0,6.34,5.14,11.48,11.48,11.48c75.391,0,142.859,47.75,167.884,118.82c1.661,4.719,6.094,7.671,10.828,7.671C445.161,201.355,446.448,201.144,447.709,200.7z",
  "M465.721,240.692c-0.378-6.329-5.818-11.151-12.143-10.776c-6.329,0.378-11.154,5.813-10.776,12.143c0.212,3.548,0.319,7.163,0.319,10.743c0,6.34,5.139,11.48,11.48,11.48s11.48-5.14,11.48-11.48C466.08,248.768,465.96,244.694,465.721,240.692z",
  "M265.184,430.739c-75.597,0-143.125-47.922-168.035-119.248c-2.091-5.986-8.637-9.144-14.623-7.053c-5.986,2.09-9.143,8.637-7.053,14.623c28.126,80.531,104.364,134.638,189.711,134.638c6.34,0,11.48-5.14,11.48-11.48C276.663,435.879,271.524,430.739,265.184,430.739z",
  "M76.97,277.158c6.327-0.426,11.109-5.899,10.683-12.225c-0.27-4.011-0.406-8.092-0.406-12.131c0-6.34-5.14-11.48-11.48-11.48c-6.34,0-11.48,5.14-11.48,11.48c0,4.552,0.154,9.152,0.458,13.674c0.408,6.064,5.453,10.71,11.443,10.71C76.446,277.184,76.708,277.175,76.97,277.158z",
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-100px" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      toast.success("Message sent successfully, I'll contact you soon 🥰");
      form.reset();
    } catch (err) {
      console.error(err);
      toast.error("Oops! Something went wrong 🤷‍♀️, please try again 😀");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container" style={{ height: "100%" }}>
      <motion.div
        ref={ref}
        className="contact"
        variants={variants}
        initial="initial"
        whileInView="animate"
      >
        <motion.div className="contact-text" variants={variants}>
          <motion.h1 className="contact-title" variants={variants}>
            Let's work together
          </motion.h1>
          {contactInfo.map((info) => (
            <motion.div key={info.label} variants={variants}>
              <h5>{info.label}</h5>
              <p>{info.href ? <a href={info.href}>{info.value}</a> : info.value}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="contact-form-wrap" variants={variants}>
          <motion.div
            className="phone-svg"
            initial={{ opacity: 1 }}
            animate={isInView ? { opacity: 0 } : undefined}
            transition={{ delay: 3, duration: 1 }}
            aria-hidden="true"
          >
            <svg stroke="orange" fill="none" viewBox="0 0 512 512" strokeWidth={2.8}>
              {phonePaths.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : undefined}
                  transition={{ duration: 3 }}
                />
              ))}
            </svg>
          </motion.div>

          <motion.form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : undefined}
            transition={{ delay: 4, duration: 1 }}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Don't fill this out: <input name="bot-field" />
              </label>
            </p>
            <input type="text" name="name" placeholder="Name" aria-label="Name" required />
            <input type="text" name="phone" placeholder="Phone" aria-label="Phone" required />
            <input type="email" name="email" placeholder="Email" aria-label="Email" required />
            <textarea name="message" placeholder="Message" aria-label="Message" rows={8} required />
            <button type="submit" disabled={sending}>
              {sending ? "Sending..." : "Submit"}
            </button>
          </motion.form>
        </motion.div>
      </motion.div>
    </div>
  );
}
