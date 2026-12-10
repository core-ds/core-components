import React, { useState } from 'react';
import { type defaultPatterns } from 'web-haptics';

import { HapticButtonMobile } from '@alfalab/core-components-haptic';
import { isIOS } from '@alfalab/core-components-shared';

import styles from './examples.module.css';

const groups = {
    Длительность: [
        { pattern: 'heavy', label: 'Короткий (35 мс)' },
        { pattern: 'buzz', label: 'Длинный (1 с)' },
    ],
    Ритм: [
        { pattern: 'warning', label: 'Два импульса' },
        { pattern: 'error', label: 'Три импульса' },
    ],
} as const;

export function PatternButtons() {
    const [lastPressed, setLastPressed] = useState<keyof typeof defaultPatterns>();

    if (isIOS()) {
        return (
            <div className='sb-unstyled'>
                <HapticButtonMobile view='primary'>Попробовать отклик</HapticButtonMobile>
            </div>
        );
    }

    return (
        <div className='sb-unstyled'>
            <p className={styles.intro}>
                Нажимайте кнопки коротким касанием. Дождитесь конца вибрации перед следующим
                нажатием. В беззвучном режиме отклик может быть отключён.
            </p>
            <div className={styles.groups}>
                {Object.entries(groups).map(([group, examples]) => (
                    <fieldset key={group} className={styles.group}>
                        <legend className={styles.legend}>{group}</legend>
                        <div className={styles.patterns}>
                            {examples.map(({ pattern, label }) => (
                                <HapticButtonMobile
                                    key={pattern}
                                    size={40}
                                    view={lastPressed === pattern ? 'primary' : 'secondary'}
                                    haptic={{ pattern }}
                                    onClick={() => setLastPressed(pattern)}
                                >
                                    {label}
                                </HapticButtonMobile>
                            ))}
                        </div>
                    </fieldset>
                ))}
            </div>
        </div>
    );
}
