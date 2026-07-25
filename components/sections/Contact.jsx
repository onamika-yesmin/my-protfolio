import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import { useContext, useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import { NavigateContext } from "../NavigateProvider";
import { animationConfig } from "../../utils/animations";

const Contact = () => {
  const { contactRef } = useContext(NavigateContext);
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: "Email Me",
      value: "onamikaonu086@gmail.com",
      link: "mailto:onamikaonu086@gmail.com",
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "+880 1637-952407",
      link: "tel:+8801637952407",
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Location",
      value: "Rajshahi, Bangladesh",
      link: "https://www.google.com/maps/search/Rajshahi,+Bangladesh",
    },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Processing...",
      text: "Sending your message with care.",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
      background: "#0a0a0a",
      color: "#fff",
    });

    // 1. Send Notification to YOU (Owner)
    const sendToOwner = emailjs.sendForm(
      "service_48upolr", // Your Service ID
      "template_llgo81r", // Your Owner Template ID
      form.current,
      "O_KNMjs2MVnNwEPJZ", // Your Public Key
    );

    // 2. Send Auto-Reply to USER (Confirmation)
    const sendToUser = emailjs
      .sendForm(
        "service_48upolr",
        "template_auto_reply", // Confirm mail template ID
        form.current,
        "O_KNMjs2MVnNwEPJZ",
      )
      .catch((err) => {
        console.warn("Auto-reply template set kora hoyni hoyto:", err);
        return null;
      });

    Promise.all([sendToOwner, sendToUser])
      .then(([ownerRes, userRes]) => {
        setFormData({ name: "", email: "", subject: "", message: "" });
        Swal.fire({
          title: "Message Sent!",
          text: userRes
            ? "Thank you! I've received your message and sent a confirmation to your email."
            : "Thank you! I've received your message. I'll get back to you soon.",
          icon: "success",
          background: "#0a0a0a",
          color: "#fff",
          confirmButtonColor: "#3b82f6",
        });
      })
      .catch((error) => {
        console.error("FAILED:", error);
        Swal.fire({
          title: "Error!",
          text: "Message pathate problem hoyeche. Please abar try koren.",
          icon: "error",
          background: "#0a0a0a",
          color: "#fff",
        });
      });
  };

  return (
    <section
      ref={contactRef}
      id="contact"
      className="relative mx-auto max-w-7xl overflow-x-hidden px-4 py-24 sm:px-6 md:py-32 lg:py-40"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Header Area */}
      <motion.div
        initial={animationConfig.slideUp.initial}
        whileInView={animationConfig.slideUp.animate}
        transition={animationConfig.slideUp.transition}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={{ y: -4, transition: { duration: 0.25 } }}
        className="mb-12 rounded-[1.5rem] border border-transparent p-4 transition-colors duration-300 hover:border-white/10 hover:bg-white/[0.02] sm:mb-16 sm:rounded-[2rem] sm:p-6 md:mb-20"
      >
        <div className="section-eyebrow-row">
          <span className="section-eyebrow-line" />
          <span className="section-eyebrow-label">Contact Gateway</span>
        </div>
        <h2 className="section-display-title section-display-title--mixed mt-2">
          Let&apos;s{" "}
          <span className="section-display-title-accent">connect.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Contact Info cards */}
        <div className="lg:col-span-4 space-y-4">
          {contactInfo.map((info, idx) => (
            <motion.a
              key={idx}
              href={info.link}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex min-w-0 items-center gap-4 rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-blue-500/30 sm:gap-5 sm:rounded-[2rem] sm:p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-base text-blue-400 transition-all group-hover:bg-blue-500 group-hover:text-black sm:h-12 sm:w-12 sm:rounded-2xl sm:text-lg">
                {info.icon}
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                  {info.label}
                </p>
                <p className="break-words text-sm font-medium text-zinc-200">
                  {info.value}
                </p>
              </div>
            </motion.a>
          ))}

          {/* Socials */}
          <div className="flex flex-wrap gap-3 pt-6 px-2">
            {[
              {
                id: "github",
                Icon: FaGithub,
                href: "https://github.com/onamikaonu086-boop",
              },
              {
                id: "linkedin",
                Icon: FaLinkedin,
                href: "https://www.linkedin.com/in/ Anamika Yesmin /",
              },
              {
                id: "facebook",
                Icon: FaFacebook,
                href: "https://www.facebook.com/anamika. .en",
              },
              {
                id: "instagram",
                Icon: FaInstagram,
                href: "https://www.instagram.com/onamika_onu_en/",
              },
            ].map(({ id, Icon, href }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={id}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/5 bg-white/5 text-sm text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-blue-500 hover:bg-blue-500/15 hover:text-white sm:h-11 sm:w-11 sm:text-base"
              >
                <Icon className="h-[1.1em] w-[1.1em]" />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Premium Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-8"
        >
          <form
            ref={form}
            onSubmit={handleSubmit}
            className="space-y-6 rounded-[2rem] border border-white/[0.03] bg-zinc-900/10 p-6 backdrop-blur-2xl sm:p-10 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Input: Full Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-400 uppercase ml-1 tracking-[0.15em]">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder=" Anamika Yesmin    "
                  className="w-full rounded-xl border border-white/[0.05] bg-zinc-950/40 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-blue-500/40 focus:bg-zinc-950/60 focus:ring-4 focus:ring-blue-500/[0.03]"
                />
              </div>

              {/* Input: Email Address */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-400 uppercase ml-1 tracking-[0.15em]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="anamika@example.com"
                  className="w-full rounded-xl border border-white/[0.05] bg-zinc-950/40 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-blue-500/40 focus:bg-zinc-950/60 focus:ring-4 focus:ring-blue-500/[0.03]"
                />
              </div>
            </div>

            {/* Input: Subject */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-400 uppercase ml-1 tracking-[0.15em]">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What are we focusing on?"
                className="w-full rounded-xl border border-white/[0.05] bg-zinc-950/40 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-blue-500/40 focus:bg-zinc-950/60 focus:ring-4 focus:ring-blue-500/[0.03]"
              />
            </div>

            {/* Input: Message */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-400 uppercase ml-1 tracking-[0.15em]">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Briefly describe your project goals or inquiries..."
                rows="5"
                className="w-full rounded-xl border border-white/[0.05] bg-zinc-950/40 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-blue-500/40 focus:bg-zinc-950/60 focus:ring-4 focus:ring-blue-500/[0.03] resize-none h-36"
              ></textarea>
            </div>

            {/* Premium Solid State Button */}
            <div className="pt-2">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="group flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-white shadow-xl shadow-blue-600/10 transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-500/20"
              >
                <span>Send Message</span>
                <FaPaperPlane className="shrink-0 text-[10px] opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
