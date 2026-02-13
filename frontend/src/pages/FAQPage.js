import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const FAQPage = () => {
  const faqs = [
    {
      category: 'Orders & Shipping',
      questions: [
        {
          q: 'How long does shipping take?',
          a: 'We offer fast shipping worldwide. Orders are typically processed within 1-2 business days and delivered within 5-7 business days for US customers. International shipping may take 7-14 business days depending on the destination.'
        },
        {
          q: 'Do you ship internationally?',
          a: 'Yes! We ship to customers in the US, UK, Europe, and many other countries worldwide. Shipping costs and delivery times vary by location.'
        },
        {
          q: 'How can I track my order?',
          a: 'Once your order ships, you\'ll receive a tracking number via email. You can use this number to track your package on our website or the carrier\'s website.'
        }
      ]
    },
    {
      category: 'Returns & Exchanges',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We offer a 30-day money-back guarantee. If you\'re not completely satisfied with your purchase, you can return it within 30 days for a full refund. Items must be unused and in original packaging.'
        },
        {
          q: 'How do I initiate a return?',
          a: 'Contact our customer service team at hello@kidzo.club with your order number and reason for return. We\'ll provide you with return instructions and a prepaid shipping label.'
        },
        {
          q: 'Can I exchange an item?',
          a: 'Yes! We offer free exchanges for different sizes or colors. Contact us within 30 days of receiving your order to arrange an exchange.'
        }
      ]
    },
    {
      category: 'Product Information',
      questions: [
        {
          q: 'Are your products safe for pets and children?',
          a: 'Absolutely! Safety is our top priority. All products are tested and certified for child and pet safety. We only source from trusted brands that meet international safety standards.'
        },
        {
          q: 'Are your products organic/natural?',
          a: 'Many of our products are made with organic and natural ingredients. Each product page clearly indicates whether it\'s organic, natural, or contains specific certifications.'
        },
        {
          q: 'Do you test on animals?',
          a: 'No, we never test on animals. All our products are cruelty-free and we only work with brands that share this commitment.'
        }
      ]
    },
    {
      category: 'Payment & Pricing',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Shopify Payments. All transactions are secure and encrypted.'
        },
        {
          q: 'Do you offer discounts?',
          a: 'Yes! We regularly offer promotions and discounts. Subscribe to our newsletter to be the first to know about special offers and exclusive deals.'
        },
        {
          q: 'What currency are prices shown in?',
          a: 'Prices are displayed in USD by default, but we support multiple currencies for international customers. The currency will automatically adjust based on your location.'
        }
      ]
    }
  ];

  return (
    <div data-testid="faq-page" className="min-h-screen py-24">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-4">
            Help Center
          </p>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-[hsl(var(--foreground-secondary))]">
            Find answers to common questions about our products and services
          </p>
        </div>

        <div className="space-y-12">
          {faqs.map((category, index) => (
            <div key={index} data-testid={`faq-category-${index}`}>
              <h2 className="text-2xl font-serif font-semibold mb-6">
                {category.category}
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((faq, qIndex) => (
                  <AccordionItem key={qIndex} value={`item-${index}-${qIndex}`}>
                    <AccordionTrigger
                      data-testid={`faq-question-${index}-${qIndex}`}
                      className="text-left"
                    >
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent
                      data-testid={`faq-answer-${index}-${qIndex}`}
                      className="text-[hsl(var(--foreground-secondary))] leading-relaxed"
                    >
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[hsl(var(--background-secondary))] rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-serif font-semibold mb-4">
            Still have questions?
          </h3>
          <p className="text-[hsl(var(--foreground-secondary))] mb-6">
            Can't find the answer you're looking for? Our customer service team is here to help.
          </p>
          <a
            href="/contact"
            data-testid="faq-contact-link"
            className="inline-block px-8 py-4 rounded-full bg-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))]/90 text-white font-semibold transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;