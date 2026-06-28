import React, { useState } from 'react';
console.log('Faq component loaded');

const Faq= () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "What should I bring to the grocery store?",
            answer: "Bring reusable bags, a shopping list, and your payment method (cash or card).",
        },
        {
            question:" How can I save money on groceries?",
            answer: "Use coupons, buy sale items, choose store brands, and plan your meals ahead.",
        },
        {
            question:"How do I pick fresh fruits and vegetables?",
            answer:  "Choose items that are firm, brightly colored, and free from bruises or spots.",
        },
        {
            question:" Is it better to buy in bulk or smaller amounts?",
            answer: "Buy bulk for non-perishable staples, but smaller amounts for fresh items to avoid waste."
        },
    ];
    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    return (
        <div className="container my-5">
            <h2 className="text-center fw-bold mb-4">
                Things, you may wonder: <span className="text-primary">FAQs</span>
            </h2>
            {faqs.map((faq, index) => (
                <div className="card mb-3 shadow-sm" key={index}>
                    <div
                        className="card-header d-flex justify-content-between align-items-center"
                        onClick={() => toggle(index)}
                        style={{ cursor: 'pointer' }}
                    >
                        <b>{faq.question}</b>
                        <span>{openIndex === index ? '-' : '+'}</span>
                    </div>
                    {openIndex === index && (
                        <div className="card-body">
                            <p className="mb-0">{faq.answer}</p>
                        </div>
                    )}




                </div>
            ))}
        </div>
    );
};
export default Faq;