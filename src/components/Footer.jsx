// src/components/Footer.jsx
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">E-Shop</h2>
                    <p className="text-sm leading-6">
                        Your one-stop destination for fashion, electronics, and home essentials.
                        Shop smart, live better!
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link to='/' className="hover:text-blue-400">Shop</Link>
                        </li>
                        <li>
                            <Link to='/about' className="hover:text-blue-400">About Us</Link>
                        </li>
                        <li>
                            <Link to='/contact' className="hover:text-blue-400">Contact Us</Link>
                        </li>
                        <li>
                            <Link to='/blog' className="hover:text-blue-400">Blogs</Link>
                        </li>
                    </ul>
                </div>

                {/* Customer Support */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Customer Support</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link to='/faq' className="hover:text-blue-400">FAQ</Link>
                        </li>
                        <li><a href="#" className="hover:text-blue-400">Shipping & Returns</a></li>
                        <li><a href="#" className="hover:text-blue-400">Order Tracking</a></li>
                        <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
                    <div className="flex gap-4">
                        <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-500 transition">
                            <FaFacebookF />
                        </a>
                        <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-700 hover:bg-pink-500 transition">
                            <FaInstagram />
                        </a>
                        <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-400 transition">
                            <FaTwitter />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-700 mt-8 py-4 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} <span className="text-blue-400 font-semibold">E-Shop</span>. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
