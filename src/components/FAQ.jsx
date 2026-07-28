import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function FAQ() {
  const faqs = [
    {
      question: "How do I register for an event?",
      answer:
        "You can register by selecting an event and filling out the registration form. You'll receive a confirmation email after successful registration."
    },
    {
      question: "Can I get a refund?",
      answer:
        "Yes. Refunds are available up to 7 days before the event starts."
    },
    {
      question: "Is parking available at the venue?",
      answer:
        "Yes, free parking is available for all registered attendees."
    },
    {
      question: "What should I bring to the event?",
      answer:
        "Bring your registration confirmation, ID card, and a notebook."
    },
    {
      question: "Will the event be recorded?",
      answer:
        "Yes, selected sessions will be recorded and shared later."
    },
    {
      question: "Are group discounts available?",
      answer:
        "Yes, special discounts are available for groups of five or more."
    }
  ];

  const [open, setOpen] = useState(0);

  return (
    <section className="faq-section">

      <h1 className="faq-heading">
        Frequently Asked Questions
      </h1>

      <div className="faq-container">

        {faqs.map((item, index) => (

          <div className="faq-item" key={index}>

            <div
              className="faq-question"
              onClick={() => setOpen(open === index ? -1 : index)}
            >

              <h3>{item.question}</h3>

              {open === index ? <FaChevronUp /> : <FaChevronDown />}

            </div>

            {open === index && (

              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>

            )}

          </div>

        ))}

      </div>

    </section>
  );
}

export default FAQ;