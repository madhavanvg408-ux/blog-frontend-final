import React, { useState } from "react";

function HireMeModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Website Development",
    message: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendRequest = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all required fields");
      return;
    }

    const whatsappMessage = `
Hi Gnana 👋
I'm ${formData.name}
Email: ${formData.email}
Service: ${formData.service}

Message:
${formData.message}
    `;

    const encodedMessage = encodeURIComponent(whatsappMessage);

    window.open(
      `https://wa.me/919566312993?text=${encodedMessage}`,
      "_blank"
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl w-[90%] sm:w-[420px] p-6 shadow-2xl relative animate-fadeIn">
        
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center mb-1">
          Hire <span className="text-orange-400">Me</span>
        </h2>

        <p className="text-center text-gray-500 mb-4 text-sm">
          I usually respond within 24 hours 🚀
        </p>

        <div className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400"
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400"
          >
            <option>Website Development</option>
            <option>React Application</option>
            <option>Portfolio Website</option>
            <option>Bug Fixing</option>
          </select>

          <textarea
            name="message"
            rows="3"
            placeholder="Tell me about your project"
            value={formData.message}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400"
          />

          <button
            onClick={handleSendRequest}
            className="w-full bg-orange-400 text-white py-2 rounded-md font-semibold hover:bg-orange-500 transition"
          >
            Send Request
          </button>
        </div>
      </div>
    </div>
  );
}

export default HireMeModal;
