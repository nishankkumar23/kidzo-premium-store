import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent!', {
      description: 'We\'ll get back to you within 24 hours.'
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div data-testid="contact-page" className="min-h-screen py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-4">
            Get in Touch
          </p>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-lg text-[hsl(var(--foreground-secondary))] max-w-2xl mx-auto">
            Have a question or need assistance? We're here to help!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div data-testid="contact-form-section">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  data-testid="contact-name-input"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent-primary))]/50"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  data-testid="contact-email-input"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent-primary))]/50"
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  data-testid="contact-subject-input"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent-primary))]/50"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  data-testid="contact-message-input"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent-primary))]/50 resize-none"
                />
              </div>
              <Button
                data-testid="contact-submit-button"
                type="submit"
                size="lg"
                className="w-full rounded-full bg-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))]/90 text-white py-6"
              >
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div data-testid="contact-info-section">
            <div className="bg-[hsl(var(--background-secondary))] rounded-2xl p-8 space-y-8">
              <div>
                <h3 className="text-2xl font-serif font-semibold mb-6">
                  Get in Touch
                </h3>
                <p className="text-[hsl(var(--foreground-secondary))] leading-relaxed">
                  We're here to answer any questions you may have about our products or services. Reach out to us and we'll respond as soon as we can.
                </p>
              </div>

              <div data-testid="contact-email" className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[hsl(var(--accent-primary))]/20 flex items-center justify-center">
                  <Mail className="text-[hsl(var(--accent-primary))]" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <p className="text-[hsl(var(--foreground-secondary))]">hello@kidzo.club</p>
                </div>
              </div>

              <div data-testid="contact-phone" className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[hsl(var(--accent-primary))]/20 flex items-center justify-center">
                  <Phone className="text-[hsl(var(--accent-primary))]" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <p className="text-[hsl(var(--foreground-secondary))]">+1 (555) 123-4567</p>
                </div>
              </div>

              <div data-testid="contact-address" className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[hsl(var(--accent-primary))]/20 flex items-center justify-center">
                  <MapPin className="text-[hsl(var(--accent-primary))]" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Address</h4>
                  <p className="text-[hsl(var(--foreground-secondary))]">123 Premium Street, New York, NY 10001</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold mb-4">Business Hours</h4>
              <div className="space-y-2 text-[hsl(var(--foreground-secondary))]">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;