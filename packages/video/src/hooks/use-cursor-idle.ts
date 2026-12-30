import { type FocusEvent, useEffect, useRef, useState } from 'react';

const DEFAULT_IDLE_TIMEOUT_MS = 3000;

export const useCursorIdle = (timeout: number = DEFAULT_IDLE_TIMEOUT_MS) => {
    const [activity, setActivity] = useState<'outside' | 'active' | 'idle'>('outside');
    const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

    const handleActivity = () => {
        clearTimeout(timeoutRef.current);
        setActivity('active');
        timeoutRef.current = setTimeout(() => setActivity('idle'), timeout);
    };

    const handleMouseLeave = () => {
        clearTimeout(timeoutRef.current);
        setActivity('outside');
    };

    const handleFocus = ({ target, currentTarget }: FocusEvent<HTMLDivElement>) => {
        if (!target.matches(':focus-visible')) return;

        if (target === currentTarget) {
            handleActivity();
        } else {
            setHasKeyboardFocus(true);
        }
    };

    const clearKeyboardFocus = () => setHasKeyboardFocus(false);

    useEffect(() => () => clearTimeout(timeoutRef.current), []);

    return {
        isIdle: activity === 'idle' && !hasKeyboardFocus,
        controlsVisible: activity === 'active' || hasKeyboardFocus,
        handleActivity,
        handleMouseLeave,
        handleFocus,
        clearKeyboardFocus,
    };
};
