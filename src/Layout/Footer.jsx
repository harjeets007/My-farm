import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-linear-to-br from-amber-900 to-amber-800 text-white py-16 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Top Grid */}
                <div className="grid md:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div>
                        <h3
                            className="text-2xl font-bold mb-4"
                            style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                            Tera Farm
                        </h3>
                        <p className="text-amber-100 leading-relaxed">
                            Own your farm. Harvest your health.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#home" className="text-amber-100 hover:text-white transition-colors">Home</a></li>
                            <li><a href="#how-it-works" className="text-amber-100 hover:text-white transition-colors">How It Works</a></li>
                            <li><a href="#why-choose-us" className="text-amber-100 hover:text-white transition-colors">Why Choose Us</a></li>
                            <li><a href="#contact" className="text-amber-100 hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-amber-100 hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-amber-100 hover:text-white transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Follow Us</h4>
                        <div className="flex gap-4">

                            <a href="#" className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
                                <i className="ri-instagram-line text-xl"></i>
                            </a>

                            <a href="#" className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
                                <i className="ri-facebook-fill text-xl"></i>
                            </a>

                            <a href="#" className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
                                <i className="ri-youtube-fill text-xl"></i>
                            </a>

                            <a href="#" className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
                                <i className="ri-whatsapp-line text-xl"></i>
                            </a>

                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-amber-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-amber-100 text-sm">
                        © 2024 Tera Farm. All rights reserved.
                    </p>

                    <a
                        href="https://readdy.ai/?ref=logo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-100 hover:text-white text-sm transition-colors"
                    >
                        Powered by Readdy
                    </a>
                </div>

            </div>
        </footer>

    )
}

export default Footer