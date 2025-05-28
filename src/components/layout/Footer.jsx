import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-5 sm:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">

        {/* Website Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">RecipeBookApp</h2>
          <p className="text-sm mb-2">© 2025 RecipeBookApp. All rights reserved.</p>
          <p className="text-sm">
            Crafted with ❤️ by Md Mahfuj Hossen
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <p className="text-sm mb-1">Email: <a href="mailto:support@recipebookapp.com" className="hover:underline">support@recipebookapp.com</a></p>
          <p className="text-sm mb-1">Phone: <a href="tel:+880123456789" className="hover:underline">+880 1234 56789</a></p>
          <p className="text-sm mb-1">Address: 123, Dhaka, Bangladesh</p>
        </div>

        {/* Social Media Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://twitter.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400"
              aria-label="Twitter"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4.4a9.03 9.03 0 01-2.88 1.1 4.52 4.52 0 00-7.69 4.13A12.84 12.84 0 013 4.15a4.5 4.5 0 001.39 6.03 4.48 4.48 0 01-2.05-.57v.06a4.52 4.52 0 003.63 4.44 4.5 4.5 0 01-2.04.08 4.52 4.52 0 004.21 3.13A9.04 9.04 0 012 19.54a12.74 12.74 0 006.92 2.03c8.31 0 12.85-6.89 12.85-12.85 0-.2 0-.42-.02-.62A9.22 9.22 0 0023 3z" />
              </svg>
            </a>
            <a
              href="https://facebook.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600"
              aria-label="Facebook"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M22 12a10 10 0 10-11.6 9.8v-6.9h-2v-2.9h2v-2.2c0-2 1.2-3.1 3-3.1.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.2v1.9h2.2l-.4 2.9h-1.8v6.9A10 10 0 0022 12z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500"
              aria-label="Instagram"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm0 2h10c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3zm5 2.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm0 2a2.5 2.5 0 110 5 2.5 2.5 0 010-5zm3.75-3.25a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z" />
              </svg>
            </a>
            <a
              href="https://github.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400"
              aria-label="GitHub"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M12 .5C5.649.5.5 5.649.5 12a11.5 11.5 0 008 10.954c.584.107.796-.253.796-.563 0-.278-.01-1.015-.015-1.995-3.25.71-3.938-1.566-3.938-1.566-.532-1.352-1.297-1.712-1.297-1.712-1.06-.724.08-.71.08-.71 1.172.082 1.788 1.203 1.788 1.203 1.042 1.786 2.734 1.27 3.4.972.106-.756.41-1.27.746-1.562-2.595-.29-5.322-1.297-5.322-5.77 0-1.275.456-2.316 1.204-3.133-.12-.292-.52-1.466.114-3.056 0 0 .98-.314 3.21 1.198a11.16 11.16 0 015.835 0c2.23-1.512 3.208-1.198 3.208-1.198.635 1.59.235 2.764.116 3.056.75.817 1.202 1.858 1.202 3.133 0 4.484-2.73 5.476-5.333 5.76.422.364.796 1.08.796 2.177 0 1.572-.015 2.838-.015 3.228 0 .313.21.678.8.56A11.5 11.5 0 0023.5 12c0-6.351-5.149-11.5-11.5-11.5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        Developed by Md Mahfuj Hossen | Powered by React & Vite
      </div>
    </footer>
  );
};

export default Footer;
