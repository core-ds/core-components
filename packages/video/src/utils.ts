export const formatVideoTime = (value: number): string => {
    if (!Number.isFinite(value) || value < 0) return '00:00:00';

    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    const seconds = Math.floor(value % 60);

    return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
};
