'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageCircle, Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';
import { showToast } from '@/components/ui/toast';

export default function SupportPage() {
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    if (!formData.subject || !formData.message) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    setSending(true);
    
    // Simulate sending support request
    setTimeout(() => {
      showToast('Support request sent successfully! We will get back to you soon.', 'success');
      setFormData({
        subject: '',
        message: '',
        priority: 'medium'
      });
      setSending(false);
    }, 1500);
  }

  const faqs = [
    {
      question: 'How do I place an order?',
      answer: 'Navigate to the Menu page, select your preferred meal type (Mars 100 or Titan 130), and click "Order Now" on your desired meal.'
    },
    {
      question: 'When will my order be delivered?',
      answer: 'Orders placed before 10 AM will be delivered on the same day during lunch hours (12 PM - 2 PM). Orders placed after 10 AM will be delivered the next business day.'
    },
    {
      question: 'How is billing calculated?',
      answer: 'Each meal costs GH₵37.00. Your monthly bill is calculated based on the total number of meals ordered during the month. You can view your billing details on the Billing page.'
    },
    {
      question: 'What are order points?',
      answer: 'Each meal you order earns you 1 point. Points help you track your ordering frequency and may be used for rewards in the future.'
    },
    {
      question: 'Can I cancel an order?',
      answer: 'Yes, orders can be cancelled up to 2 hours before the scheduled delivery time. Contact support immediately for order cancellations.'
    },
    {
      question: 'How do I update my profile?',
      answer: 'Go to the Profile page from the navigation menu. You can update your personal information, contact details, and notification preferences.'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Support & Help</h1>
        <p className="text-gray-600">Get assistance and find answers to common questions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Contact Information */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-blue-600" />
              <span>Contact Us</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-medium text-gray-900">Email</h4>
                <a href="mailto:support@genserfoodhub.com" className="text-blue-600 hover:underline text-sm">
                  support@genserfoodhub.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-medium text-gray-900">Phone</h4>
                <a href="tel:+233302123456" className="text-blue-600 hover:underline text-sm">
                  +233 30 212 3456
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-medium text-gray-900">Office</h4>
                <p className="text-sm text-gray-600">
                  GENSER ENERGY Ghana<br />
                  Accra, Ghana
                </p>
              </div>
            </div>
            <div className="pt-4 border-t">
              <h4 className="font-medium text-gray-900 mb-2">Business Hours</h4>
              <p className="text-sm text-gray-600">
                Monday - Friday: 8:00 AM - 5:00 PM<br />
                Saturday - Sunday: Closed
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Support Request Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Send className="w-5 h-5 text-blue-600" />
              <span>Send Support Request</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <Input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Brief description of your issue"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low - General inquiry</option>
                  <option value="medium">Medium - Issue affecting use</option>
                  <option value="high">High - Urgent issue</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your issue or question in detail..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={6}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                <span>{sending ? 'Sending...' : 'Send Request'}</span>
              </button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <span>Frequently Asked Questions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
