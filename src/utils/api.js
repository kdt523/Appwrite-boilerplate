// Helper functions for API calls and data formatting

export const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
};

export const handleApiError = (error) => {
    console.error('API Error:', error);
    return error.message || 'An unexpected error occurred';
};

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
