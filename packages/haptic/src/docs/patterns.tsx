import React, { useState } from 'react';

import { HapticButtonMobile } from '@alfalab/core-components-haptic';
import { isIOS } from '@alfalab/core-components-shared';

import styles from './examples.module.css';

const groups = {
    Длительность: [
        { pattern: undefined, label: 'По умолчанию' },
        { pattern: 'buzz', label: 'Длинный (1 с)' },
    ],
    Ритм: [
        { pattern: 'warning', label: 'Два импульса' },
        { pattern: 'error', label: 'Три импульса' },
    ],
} as const;

export function PatternButtons() {
    const [lastPressed, setLastPressed] = useState<string>();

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
                Коротко нажмите «По умолчанию», чтобы почувствовать стандартный отклик (medium).
                Такой же отклик у баннера, свитча и чекбокса ниже. Перед следующим нажатием
                дождитесь конца вибрации. В беззвучном режиме отклик может быть отключён.
            </p>
            <div className={styles.groups}>
                {Object.entries(groups).map(([group, examples]) => (
                    <fieldset key={group} className={styles.group}>
                        <legend className={styles.legend}>{group}</legend>
                        <div className={styles.patterns}>
                            {examples.map(({ pattern, label }) => (
                                <HapticButtonMobile
                                    key={label}
                                    size={40}
                                    view={lastPressed === label ? 'primary' : 'secondary'}
                                    haptic={{ pattern }}
                                    onClick={() => setLastPressed(label)}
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
