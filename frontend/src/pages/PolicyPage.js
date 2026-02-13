import React from 'react';
import { useParams } from 'react-router-dom';

const PolicyPage = () => {
  const { type } = useParams();

  const policies = {
    shipping: {
      title: 'Shipping Policy',
      content: [
        {
          heading: 'Processing Time',
          text: 'All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays. If we are experiencing a high volume of orders, shipments may be delayed by a few days.'
        },
        {
          heading: 'Shipping Rates & Delivery Estimates',
          text: 'Shipping charges for your order will be calculated and displayed at checkout. We offer free standard shipping on orders over $75 within the US. International shipping rates vary by destination and will be calculated at checkout.'
        },
        {
          heading: 'Delivery Times',
          text: 'US Standard Shipping: 5-7 business days. US Express Shipping: 2-3 business days. International Shipping: 7-14 business days depending on destination.'
        },
        {
          heading: 'Shipment Confirmation & Tracking',
          text: 'You will receive a shipment confirmation email with your tracking number once your order has shipped. You can track your package using the tracking number provided.'
        },
        {
          heading: 'Customs, Duties and Taxes',
          text: 'Kidzo is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping are the responsibility of the customer (tariffs, taxes, etc.).'
        }
      ]
    },
    returns: {
      title: 'Returns & Exchanges',
      content: [
        {
          heading: 'Return Policy',
          text: 'We want you to be completely satisfied with your purchase. If you\'re not happy with your order, you can return it within 30 days of receipt for a full refund or exchange.'
        },
        {
          heading: 'Return Eligibility',
          text: 'To be eligible for a return, items must be unused, in their original packaging, and in the same condition as received. Products that have been opened, used, or damaged are not eligible for return unless defective.'
        },
        {
          heading: 'How to Return',
          text: 'Contact our customer service team at hello@kidzo.club with your order number and reason for return. We\'ll provide you with return instructions and a prepaid shipping label. Pack the item securely in its original packaging and ship it back to us using the provided label.'
        },
        {
          heading: 'Refund Processing',
          text: 'Once we receive your return, we\'ll inspect the item and process your refund within 5-7 business days. Refunds will be issued to your original payment method. Please allow 5-10 business days for the refund to appear in your account.'
        },
        {
          heading: 'Exchanges',
          text: 'We offer free exchanges for different sizes or colors. Contact us within 30 days of receiving your order to arrange an exchange. We\'ll ship the new item once we receive your return.'
        },
        {
          heading: 'Non-Returnable Items',
          text: 'Personalized or custom-made products cannot be returned unless defective. Sale or clearance items are final sale and cannot be returned.'
        }
      ]
    },
    privacy: {
      title: 'Privacy Policy',
      content: [
        {
          heading: 'Information We Collect',
          text: 'We collect information you provide directly to us, such as when you create an account, place an order, or contact us. This includes your name, email address, shipping address, payment information, and phone number.'
        },
        {
          heading: 'How We Use Your Information',
          text: 'We use the information we collect to process your orders, communicate with you about your orders, send you marketing communications (with your consent), improve our website and services, and prevent fraud.'
        },
        {
          heading: 'Information Sharing',
          text: 'We do not sell or rent your personal information to third parties. We may share your information with service providers who help us operate our business (e.g., payment processors, shipping companies), as required by law, or to protect our rights.'
        },
        {
          heading: 'Data Security',
          text: 'We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. All payment transactions are encrypted using SSL technology.'
        },
        {
          heading: 'Cookies',
          text: 'We use cookies and similar tracking technologies to improve your browsing experience, analyze site traffic, and personalize content. You can control cookies through your browser settings.'
        },
        {
          heading: 'Your Rights',
          text: 'You have the right to access, correct, or delete your personal information. You can unsubscribe from marketing emails at any time. Contact us at hello@kidzo.club for any privacy-related requests.'
        }
      ]
    },
    terms: {
      title: 'Terms of Service',
      content: [
        {
          heading: 'Agreement to Terms',
          text: 'By accessing and using this website, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.'
        },
        {
          heading: 'Use of Website',
          text: 'You may use this website for lawful purposes only. You agree not to use the website in any way that could damage, disable, or impair the website or interfere with any other party\'s use of the website.'
        },
        {
          heading: 'Product Information',
          text: 'We strive to provide accurate product descriptions and pricing. However, we do not warrant that product descriptions, pricing, or other content is accurate, complete, or error-free. We reserve the right to correct any errors and to change or update information at any time.'
        },
        {
          heading: 'Orders and Payments',
          text: 'By placing an order, you agree to provide current, complete, and accurate information. We reserve the right to refuse or cancel any order for any reason, including suspected fraud or unauthorized transactions.'
        },
        {
          heading: 'Intellectual Property',
          text: 'All content on this website, including text, graphics, logos, images, and software, is the property of Kidzo and protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our written permission.'
        },
        {
          heading: 'Limitation of Liability',
          text: 'Kidzo shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of the website or products purchased through the website.'
        },
        {
          heading: 'Changes to Terms',
          text: 'We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting. Your continued use of the website after changes are posted constitutes your acceptance of the modified terms.'
        }
      ]
    }
  };

  const policy = policies[type] || policies.shipping;

  return (
    <div data-testid="policy-page" className="min-h-screen py-24">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h1 data-testid="policy-title" className="text-5xl md:text-6xl font-serif font-bold mb-6">
            {policy.title}
          </h1>
          <p className="text-[hsl(var(--foreground-muted))]">Last updated: January 2026</p>
        </div>

        <div className="space-y-8">
          {policy.content.map((section, index) => (
            <div
              key={index}
              data-testid={`policy-section-${index}`}
              className="pb-8 border-b border-[hsl(var(--border))] last:border-0"
            >
              <h2 className="text-2xl font-serif font-semibold mb-4">
                {section.heading}
              </h2>
              <p className="text-[hsl(var(--foreground-secondary))] leading-relaxed">
                {section.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[hsl(var(--background-secondary))] rounded-2xl p-8">
          <h3 className="text-xl font-serif font-semibold mb-4">Questions?</h3>
          <p className="text-[hsl(var(--foreground-secondary))] mb-4">
            If you have any questions about our {policy.title.toLowerCase()}, please contact us.
          </p>
          <a
            href="/contact"
            data-testid="policy-contact-link"
            className="inline-block px-6 py-3 rounded-full bg-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))]/90 text-white font-semibold transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default PolicyPage;