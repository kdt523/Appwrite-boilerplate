import useAuth from '../context/useAuth';
import Button from '../components/ui/Button';
import { ArrowRight, Shield, Zap, Globe, BarChart3 } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 py-20 px-4 sm:px-6 lg:px-8">
                <div className="absolute inset-0 bg-black opacity-10"></div>
                <div className="relative max-w-7xl mx-auto">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Welcome to the Future
                        </h1>
                        <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                            Build amazing applications with our powerful platform. 
                            Secure, scalable, and ready for anything you can imagine.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 text-lg font-semibold flex items-center gap-2">
                                Get Started <ArrowRight size={20} />
                            </Button>
                            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg font-semibold">
                                Learn More
                            </Button>
                        </div>
                        {user && (
                            <div className="mt-8 text-blue-100">
                                <p>Welcome back, <span className="font-semibold">{user.name}</span>!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Why Choose Our Platform?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Everything you need to build, deploy, and scale your applications with confidence.
                        </p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Shield className="text-white" size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Secure by Default</h3>
                            <p className="text-gray-600">
                                Enterprise-grade security with built-in authentication, encryption, and compliance features.
                            </p>
                        </div>
                        
                        <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Zap className="text-white" size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
                            <p className="text-gray-600">
                                Optimized performance with global CDN, caching, and real-time capabilities.
                            </p>
                        </div>
                        
                        <div className="text-center p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Globe className="text-white" size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Scale</h3>
                            <p className="text-gray-600">
                                Deploy worldwide with automatic scaling and 99.9% uptime guarantee.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Trusted by Developers Worldwide
                        </h2>
                        <p className="text-xl text-gray-600">
                            Join thousands of developers building the next generation of applications.
                        </p>
                    </div>
                    
                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        <div className="p-6">
                            <div className="text-4xl font-bold text-blue-600 mb-2">100K+</div>
                            <div className="text-gray-600 font-medium">Active Developers</div>
                        </div>
                        <div className="p-6">
                            <div className="text-4xl font-bold text-purple-600 mb-2">1M+</div>
                            <div className="text-gray-600 font-medium">Applications Built</div>
                        </div>
                        <div className="p-6">
                            <div className="text-4xl font-bold text-green-600 mb-2">99.9%</div>
                            <div className="text-gray-600 font-medium">Uptime</div>
                        </div>
                        <div className="p-6">
                            <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
                            <div className="text-gray-600 font-medium">Support</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Build Something Amazing?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Start your project today with our comprehensive platform and developer tools.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 text-lg font-semibold">
                            Start Building Now
                        </Button>
                        <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg font-semibold">
                            View Documentation
                        </Button>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-white font-bold text-lg">A</span>
                            </div>
                            <p className="text-gray-400">
                                Building the future of application development with secure, scalable solutions.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-white font-semibold mb-4">Product</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white">Features</a></li>
                                <li><a href="#" className="hover:text-white">Pricing</a></li>
                                <li><a href="#" className="hover:text-white">Documentation</a></li>
                                <li><a href="#" className="hover:text-white">API Reference</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-white font-semibold mb-4">Company</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white">About</a></li>
                                <li><a href="#" className="hover:text-white">Blog</a></li>
                                <li><a href="#" className="hover:text-white">Careers</a></li>
                                <li><a href="#" className="hover:text-white">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-white font-semibold mb-4">Support</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white">Help Center</a></li>
                                <li><a href="#" className="hover:text-white">Community</a></li>
                                <li><a href="#" className="hover:text-white">Status</a></li>
                                <li><a href="#" className="hover:text-white">Security</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                        <p className="text-gray-400">
                            © 2024 Your Company. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Dashboard;
