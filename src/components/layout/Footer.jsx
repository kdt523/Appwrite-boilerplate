import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center">
                                <span className="text-gray-900 font-bold text-sm">A</span>
                            </div>
                            <span className="text-xl font-bold">Your App</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Save time and money on development. Automated platform for development excellence.
                        </p>
                    </div>
                    
                    <div>
                        <h3 className="text-white font-semibold mb-4">Product</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="text-gray-400 hover:text-white">Features</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">Enterprise</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">Security</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">Pricing</Link></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h3 className="text-white font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="text-gray-400 hover:text-white">Documentation</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">API Reference</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">Blog</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">FAQ</Link></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="text-gray-400 hover:text-white">About</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">Careers</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">Contact</Link></li>
                            <li><Link to="/" className="text-gray-400 hover:text-white">Legal</Link></li>
                        </ul>
                    </div>
                </div>
                
                <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">
                        © 2024 Your App. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/" className="text-gray-400 hover:text-white text-sm">Privacy Policy</Link>
                        <Link to="/" className="text-gray-400 hover:text-white text-sm">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
