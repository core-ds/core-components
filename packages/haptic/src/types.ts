import { type defaultPatterns } from 'web-haptics';

export interface HapticProps {
    /**
     * Отключить хаптик
     */
    disabled?: boolean;

    /**
     * Паттерн хаптика. Не поддерживается на iOS
     */
    pattern?: keyof typeof defaultPatterns;
}

export interface WithHaptic {
    /**
     * Настройки хаптика
     */
    haptic?: HapticProps;
}
