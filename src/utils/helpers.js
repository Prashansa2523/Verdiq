
export const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
};

export const getRiskLevel = (score) => {
    if (score < 30) return { label: 'Low', color: '#388E3C' };
    if (score < 70) return { label: 'Moderate', color: '#FBC02D' };
    return { label: 'High', color: '#D32F2F' };
};
