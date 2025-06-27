// src/pages/Feedback/Feedback.jsx
import React, { useState, useEffect } from 'react';

const Feedback = () => {
  const [formData, setFormData] = useState({ name: '', email: '', rating: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Reset form data after submission (Optional)
    setFormData({ name: '', email: '', rating: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <title>feedback</title>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-800 mb-10">We value your Feedback</h2>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-xl rounded-xl p-8 space-y-6 border border-cyan-100"
          >
            <div>
              <label className="block text-cyan-800 font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full text-cyan-800 px-4 py-2 border border-cyan-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block text-cyan-800 font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full text-cyan-800 px-4 py-2 border border-cyan-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-cyan-800 font-medium mb-1">Rating</label>
              <select
                name="rating"
                required
                value={formData.rating}
                onChange={handleChange}
                className="w-full text-cyan-800 px-4 py-2 border border-cyan-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="">Select a rating</option>
                <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4">⭐⭐⭐⭐ Very Good</option>
                <option value="3">⭐⭐⭐ Good</option>
                <option value="2">⭐⭐ Fair</option>
                <option value="1">⭐ Poor</option>
              </select>
            </div>
            <div>
              <label className="block text-cyan-800 font-medium mb-1">Message</label>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full text-cyan-800 px-4 py-2 border border-cyan-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="Write your feedback..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-300"
            >
              Submit Feedback
            </button>
          </form>
        ) : (
          <div className="bg-white text-center p-10 rounded-xl shadow-xl border border-cyan-100 animate-fade-in">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-3xl font-bold text-cyan-800 mb-2">Thanks for your Feedback!</h3>
            <p className="text-gray-600">We truly appreciate your effort to help us improve. You're awesome! 💙</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 bg-cyan-100 text-cyan-800 font-semibold px-6 py-2 rounded-full hover:bg-cyan-200 transition"
            >
              Submit Another Feedback
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feedback;
