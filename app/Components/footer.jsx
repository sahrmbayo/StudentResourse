import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
return (
    <footer className="bg-gray-900 text-gray-300 py-2">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 md:gap-2 gap-4 text-center md:text-left">
            
            {/* Logo & About */}
            <div>
                <h2 className="text-xl font-bold text-white">Student Union</h2>
                <p className="mt-1 text-sm">Empowering students with resources to succeed.</p>
            </div>

            {/* Quick Links */}
            <div>
                <h3 className="text-md font-semibold text-white">Quick Links</h3>
                <ul className="mt-1 space-y-1">
                    <li><a href="#" className="hover:text-blue-400">About Us</a></li>
                    <li><a href="#" className="hover:text-blue-400">Resources</a></li>
                    <li><a href="#" className="hover:text-blue-400">Campus Hub</a></li>
                    <li><a href="#" className="hover:text-blue-400">Contact</a></li>
                </ul>
            </div>

            {/* Social Media */}
            <div>
                <h3 className="text-md font-semibold text-white">Follow Us</h3>
                <div className="flex justify-center md:justify-start mt-1 space-x-3">
                    <a href="#" className="hover:text-blue-400"><Facebook className="w-4 h-4" /></a>
                    <a href="#" className="hover:text-blue-400"><Twitter className="w-4 h-4" /></a>
                    <a href="#" className="hover:text-blue-400"><Linkedin className="w-4 h-4" /></a>
                    <a href="#" className="hover:text-blue-400"><Instagram className="w-4 h-4" /></a>
                </div>
            </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs mt-4 border-t border-gray-700 pt-2">
            © {new Date().getFullYear()} Student Union. All rights reserved.
        </div>
    </footer>
);
}
