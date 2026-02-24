export const confidenceColor = (score) => {
    if (score >= 0.85) return '#22c55e';
    if (score >= 0.6) return '#f59e0b';
    return '#ef4444';
};