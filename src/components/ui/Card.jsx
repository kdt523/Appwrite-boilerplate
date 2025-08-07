const Card = ({ children, className = '', padding = 'md' }) => {
    const paddings = {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
        none: ''
    };

    return (
        <div className={`bg-white rounded-lg shadow-md border border-gray-200 ${paddings[padding]} ${className}`}>
            {children}
        </div>
    );
};

export default Card;
