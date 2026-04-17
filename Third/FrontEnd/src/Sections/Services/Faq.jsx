import React, { useState } from "react";

const faqs = [
  {
    question: "How do I book a medical checkup?",
    answer: "You can book a checkup by selecting a service, choosing a time slot, and confirming the appointment online.",
  },
  {
    question: "Are the doctors certified?",
    answer: "Yes, all our doctors and healthcare professionals are verified and certified by the medical council.",
  },
  {
    question: "What areas do you provide service in?",
    answer: "Currently, we operate in major metropolitan areas. Check our website for availability in your location.",
  },
  {
    question: "Can I cancel or reschedule my appointment?",
    answer: "Yes, you can reschedule or cancel your appointment up to 24 hours before the scheduled time.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-[80%] mx-auto my-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-semibold text-center text-blue-600 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-200 cursor-pointer transition duration-300 hover:bg-gray-100 rounded-lg"
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex justify-between items-center p-4">
              <h3 className="text-lg font-medium">{faq.question}</h3>
              <span className="text-xl">{openIndex === index ? "−" : "+"}</span>
            </div>
            {openIndex === index && (
              <p className="px-4 pb-4 text-gray-600 transition-opacity duration-300">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq
