import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import contactBg from "../assets/images/contact.jpg";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      alert("Thank you for your message!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Navbar />

        {/* HERO WITH BACKGROUND IMAGE */}
        <section className="relative pt-20 h-[26rem] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${contactBg})` }}
          />

          {/* Blue Overlay */}
          {/* <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/70" /> */}

          {/* Text */}
          <div className="relative z-10 text-center text-blue-400 px-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Contact Us
            </h1>
            <p className="text-lg md:text-xl text-blue-100">
              Get in touch with our real estate experts anytime
            </p>
          </div>
        </section>

        {/* CONTENT */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-14 items-start">

            {/* CONTACT FORM */}
            <div className="bg-white/90 backdrop-blur rounded-3xl shadow-2xl p-10 max-w-xl w-full mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-gray-800">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl flex justify-center items-center font-semibold"
                >
                  {isSubmitting ? "Sending..." : <>
                    <Send className="mr-2" size={18} /> Send Message
                  </>}
                </button>
              </form>
            </div>

            {/* INFO + MAP */}
            <div className="space-y-8">

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow flex items-start gap-4">
                  <MapPin className="text-blue-600" />
                  <span>Nagpur, Maharashtra, India</span>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow flex items-start gap-4">
                  <Phone className="text-blue-600" />
                  <span>+91 98765 43210</span>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow flex items-start gap-4">
                  <Mail className="text-blue-600" />
                  <span>info@dreamhomes.com</span>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow flex items-start gap-4">
                  <Clock className="text-blue-600" />
                  <span>Mon–Fri: 9 AM – 8 PM</span>
                </div>
              </div>

              {/* MAP */}
              {/* GOOGLE MAP */}
{/* GOOGLE MAP – NAGPUR */}
<div className="mt-10 w-full h-[360px] rounded-3xl overflow-hidden shadow-2xl border border-blue-100">
  <iframe
    title="Nagpur Office Location"
    src="https://www.google.com/maps?q=Nagpur%20Maharashtra%20India&output=embed"
    className="w-full h-full border-0"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>



            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
