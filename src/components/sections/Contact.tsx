"use client";
import React, { useState, useRef, FormEvent, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  SendIcon,
  CheckCircleIcon,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import Magnetic from "../Magnetic";

interface ContactProps {
  setActiveSection: (section: string) => void;
}

// ✅ Load env variables safely
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

const Contact: React.FC<ContactProps> = ({ setActiveSection }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection('contact');
        }
      });
    };

    const options = {
      threshold: 0.5,
      rootMargin: '-20% 0px -70% 0px'
    };

    const observer = new IntersectionObserver(observerCallback, options);
    
    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [setActiveSection]);

  // ✅ State setup
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // ✅ Create ref for form
  const formRef = useRef<HTMLFormElement>(null);

  // ✅ Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Submit handler
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      if (formRef.current) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitSuccess(false), 5000);
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitError("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const contactInfo = [
    {
      icon: <MailIcon className="text-cyan-400" size={24} />,
      title: "Email",
      value: "qurratnafees02@gmail.com",
      link: "mailto:qurratnafees02@gmail.com",
    },
    {
      icon: <PhoneIcon className="text-cyan-400" size={24} />,
      title: "Phone",
      value: "+92 330 2413208",
      link: "tel:+923302413208",
    },
    {
      icon: <MapPinIcon className="text-cyan-400" size={24} />,
      title: "Location",
      value: "Pakistan, Karachi",
      link: "#",
    },
  ];

  return (
    <div className="container mx-auto px-6" id="contact" ref={sectionRef}>
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <motion.div className="relative mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Contact <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400"></div>
          <p className="mt-4 text-gray-300 max-w-2xl">
            Have a project in mind or want to collaborate? Feel free to reach
            out and I'll get back to you as soon as possible.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => (
            <motion.a
              key={index}
              href={info.link}
              className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 flex flex-col items-center text-center group"
              variants={itemVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              <motion.div
                className="w-16 h-16 rounded-full bg-gray-700/50 flex items-center justify-center mb-4"
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "rgba(6, 182, 212, 0.2)",
                }}
              >
                {info.icon}
              </motion.div>
              <h3 className="text-lg font-medium mb-1">{info.title}</h3>
              <p className="text-gray-400 group-hover:text-cyan-400 transition-colors">
                {info.value}
              </p>
            </motion.a>
          ))}
        </div>

        {/* ✅ Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div variants={itemVariants}>
            <div className="relative h-full">
              <motion.div
                className="absolute -top-6 -left-6 w-30 h-32 bg-cyan-400/20 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ repeat: Infinity, duration: 5 }}
              />
              <div className="relative z-10 h-full">
                <img
                 src="images/contact.png"
                  alt="Contact"
                  className="w-full h-full object-cover rounded-xl border border-gray-700"
                />
              </div>
            </div>
          </motion.div>

          {/* ✅ Working Form */}
          <motion.div variants={itemVariants}>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-400"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-400"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-400"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-400 resize-none"
                  placeholder="I'd like to discuss a project..."
                ></textarea>
              </div>

              {submitError && (
                <div className="text-red-500 text-sm">{submitError}</div>
              )}

              <Magnetic>
                <motion.button
                  type="submit"
                  disabled={isSubmitting || submitSuccess}
                  className={`px-6 py-3 bg-cyan-500 text-black font-medium rounded-lg flex items-center justify-center gap-2 w-full hover:bg-cyan-400 transition ${
                    isSubmitting || submitSuccess
                      ? "opacity-70 cursor-not-allowed"
                      : ""
                  }`}
                  whileHover={{
                    scale: isSubmitting || submitSuccess ? 1 : 1.02,
                  }}
                  whileTap={{
                    scale: isSubmitting || submitSuccess ? 1 : 0.98,
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : submitSuccess ? (
                    <>
                      <CheckCircleIcon size={20} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <SendIcon size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </Magnetic>
            </form>

            {submitSuccess && (
              <motion.div
                className="mt-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Thank you for your message! I'll get back to you soon.
              </motion.div>
            )}
          </motion.div>
        </div>

        <motion.div
          className="mt-20 text-center text-gray-400 text-sm"
          variants={itemVariants}
        >
          <p>&copy; {new Date().getFullYear()} Syeda Qurrat. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Contact;