import { useEffect, useState } from 'react';

export const useDelayedLoading = (loading: boolean) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!loading) {
            setVisible(false);

            return undefined;
        }

        const timeout = setTimeout(() => {
            setVisible(true);
        }, 300);

        return () => {
            clearTimeout(timeout);
        };
    }, [loading]);

    return loading && visible;
};
