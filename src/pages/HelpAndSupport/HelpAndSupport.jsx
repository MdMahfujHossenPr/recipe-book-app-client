// src/pages/HelpAndSupport/HelpAndSupport.jsx
import React, { useState } from 'react';

const HelpAndSupport = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Normally you'd send this data to your server or email API
  };

  return (
    <div className="min-h-screen bg-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <title>help-and-support</title>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-800 mb-10">
          Help & Support
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* FAQ Section */}
          <div className="col-span-2 space-y-6">
            <h3 className="text-2xl font-semibold text-cyan-800">Frequently Asked Questions</h3>
            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <h4 className="text-lg font-semibold text-cyan-800 mb-2">How can I track my job applications?</h4>
              <p className="text-gray-600">Go to the "My Applications" tab in your dashboard to see the status of each job.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <h4 className="text-lg font-semibold text-cyan-800 mb-2">How long does it take to hear back?</h4>
              <p className="text-gray-600">It usually takes 3-5 business days for employers to respond after an application.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <h4 className="text-lg font-semibold text-cyan-800 mb-2">Can I edit my application?</h4>
              <p className="text-gray-600">You can edit your application within 24 hours of submitting it.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-cyan-100">
            <h3 className="text-xl font-semibold mb-4 text-cyan-800">Contact Support</h3>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-cyan-800">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 text-cyan-800 block w-full px-4 py-2 border border-cyan-200 rounded-lg shadow-sm focus:ring-cyan-500 focus:border-cyan-500"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyan-800">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1  text-cyan-800 block w-full px-4 py-2 border border-cyan-200 rounded-lg shadow-sm focus:ring-cyan-500 focus:border-cyan-500"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-cyan-800">Message</label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                    className="mt-1 block  text-cyan-800 w-full px-4 py-2 border border-cyan-200 rounded-lg shadow-sm focus:ring-cyan-500 focus:border-cyan-500"
                    placeholder="Describe your issue or question..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-300"
                >
                  Submit Request
                </button>
              </form>
            ) : (
              <div className="text-green-600 text-center font-semibold">
                ✅ Thanks! Your message has been sent.
              </div>
            )}
          </div>
        </div>

        {/* Support Info Section */}
        <div className="mt-16 text-center">
          <h4 className="text-xl font-semibold text-cyan-800 mb-2">Need urgent help?</h4>
          <p className="text-gray-600">📧 Email us: <a href="mailto:support@jobtracker.com" className="text-cyan-700 hover:underline">support@jobtracker.com</a></p>
          <p className="text-gray-600">📞 Call us: +880 19204-70-204</p>
        </div>
      </div>
    </div>
  );
};

export default HelpAndSupport;
