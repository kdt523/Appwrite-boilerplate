import { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

const Toast = ({ type = 'success', message, isVisible, onClose, duration = 5000 }) => {
    useEffect(() => {
        if (isVisible && duration > 0) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [isVisible, duration, onClose]);

    if (!isVisible) return null;

    const types = {
        success: {
            icon: CheckCircle,
            bgColor: 'bg-green-50',
            textColor: 'text-green-800',
            iconColor: 'text-green-400'
        },
        error: {
            icon: XCircle,
            bgColor: 'bg-red-50',
            textColor: 'text-red-800',
            iconColor: 'text-red-400'
        },
        warning: {
            icon: AlertCircle,
            bgColor: 'bg-yellow-50',
            textColor: 'text-yellow-800',
            iconColor: 'text-yellow-400'
        }
    };

    const { icon: Icon, bgColor, textColor, iconColor } = types[type];

    return (
        <div className="fixed top-4 right-4 z-50">
            <div className={`${bgColor} ${textColor} p-4 rounded-md shadow-lg flex items-center space-x-3 max-w-sm`}>
                <Icon className={`${iconColor} flex-shrink-0`} size={20} />
                <p className="text-sm font-medium flex-grow">{message}</p>
                <button
                    onClick={onClose}
                    className={`${textColor} hover:opacity-70 flex-shrink-0`}
                >
                    <X size={16} />
                </button>
            </div>
        </div>
    );
};

export default Toast;
