import React, { useState } from 'react';
import { type defaultPatterns } from 'web-haptics';

import { HapticButtonMobile } from '@alfalab/core-components-haptic';
import { isIOS } from '@alfalab/core-components-shared';

import styles from './examples.module.css';

type Pattern = keyof typeof defaultPatterns;

const groups = {
    light: 'Касание',
    medium: 'Касание',
    heavy: 'Касание',
    soft: 'Касание',
    rigid: 'Касание',
    selection: 'Выбор и внимание',
    nudge: 'Выбор и внимание',
    buzz: 'Выбор и внимание',
    success: 'Результат действия',
    warning: 'Результат действия',
    error: 'Результат действия',
} satisfies Record<Pattern, string>;

export const patternNames = Object.keys(groups) as Pattern[];
const groupNames = [...new Set(Object.values(groups))];

export function PatternButtons() {
    const [lastPressed, setLastPressed] = useState<Pattern>();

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
                Коротко нажмите buzz, чтобы почувствовать секундную вибрацию. Затем сравните с light
                (одно короткое касание) и error (три импульса). Близкие паттерны на одном телефоне
                могут ощущаться одинаково. В беззвучном режиме вибрация может быть отключена.
            </p>
            <div className={styles.groups}>
                {groupNames.map((group) => (
                    <fieldset key={group} className={styles.group}>
                        <legend className={styles.legend}>{group}</legend>
                        <div className={styles.patterns}>
                            {patternNames
                                .filter((name) => groups[name] === group)
                                .map((name) => (
                                    <HapticButtonMobile
                                        key={name}
                                        size={40}
                                        view={lastPressed === name ? 'primary' : 'secondary'}
                                        haptic={{ pattern: name }}
                                        onClick={() => setLastPressed(name)}
                                    >
                                        {name}
                                    </HapticButtonMobile>
                                ))}
                        </div>
                    </fieldset>
                ))}
            </div>
        </div>
    );
}
