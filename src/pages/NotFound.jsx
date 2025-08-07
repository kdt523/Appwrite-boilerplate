import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg w-full text-center space-y-8">
                <div className="space-y-4">
                    <div className="text-9xl font-bold text-gray-900 opacity-20">404</div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Page not found</h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Sorry, we couldn't find the page you're looking for. 
                        The page might have been moved or doesn't exist.
                    </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        as={Link}
                        to="/"
                        className="flex items-center justify-center gap-2 px-6 py-3"
                    >
                        <Home size={20} />
                        Go home
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2 px-6 py-3"
                    >
                        <ArrowLeft size={20} />
                        Go back
                    </Button>
                </div>
                
                <div className="pt-8 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                        Need help? <Link to="/contact" className="text-blue-600 hover:text-blue-500 font-medium">Contact support</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
