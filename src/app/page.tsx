"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Calendar, MessageCircle } from "lucide-react";
import LocalSchema from "@/components/LocalSchema";

const TOURS = [
  { title: "Ram Mandir Full Day Tour", price: "₹1,100", icon: <MapPin /> },
  { title: "Saryu Aarti Evening Walk", price: "₹500", icon: <Calendar /> },
  { title: "Ayodhya-Varanasi 3 Day Trip", price: "Contact for Price", icon: <MapPin /> },
];

export default function Home() {
  const whatsappNumber = "91XXXXXXXXXX"; // Replace with your brother's number

  return (
    <main className="min-h-screen bg-gray-50">
      <LocalSchema />

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-orange-600 text-white overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Discover Ayodhya</h1>
          <p className="text-xl md:text-2xl mb-8">Personalized Local Tours with Expert Knowledge</p>
          <a href={`https://wa.me/${whatsappNumber}`} className="bg-white text-orange-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-all">
            Book a Tour
          </a>
        </motion.div>
      </section>

      {/* Tour Packages Grid */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Popular Tour Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TOURS.map((tour, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="text-orange-500 mb-4">{tour.icon}</div>
              <h3 className="text-xl font-bold mb-2">{tour.title}</h3>
              <p className="text-gray-600 mb-4">Experience the history and spirituality of the holy city.</p>
              <div className="text-lg font-bold text-orange-600">{tour.price}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${whatsappNumber}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl z-50 flex items-center gap-2"
      >
        <MessageCircle size={28} />
        <span className="font-bold hidden md:inline">Chat with Guide</span>
      </motion.a>

      {/* Simple Footer */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <p>© 2026 Ayodhya Heritage Tours - Approved Local Guide</p>
        <div className="flex justify-center gap-4 mt-4">
          <Phone size={20} /> <span>+91 {whatsappNumber.slice(2)}</span>
        </div>
      </footer>
    </main>
  );
}