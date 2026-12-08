import React, { type ComponentProps, type FC } from 'react';

import {
    PolymorphicInput,
    type PolymorphicInputProps,
} from '@alfalab/core-components-haptics/components/input';
import { isIOS } from '@alfalab/core-components-shared';

import styles from './index.module.css';

export interface HapticFallbackProps {
    disabled?: boolean;
    onLabelClick?: ComponentProps<'label'>['onClick'];
    onInputClick?: PolymorphicInputProps['onClick'];
}

export const HapticFallback: FC<HapticFallbackProps> = ({ disabled, onLabelClick, onInputClick }) =>
    isIOS() &&
    !disabled && (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/label-has-associated-control
        <label tabIndex={-1} className={styles.component} onClick={onLabelClick}>
            <PolymorphicInput
                tabIndex={-1}
                type='checkbox'
                className={styles.input}
                onClick={onInputClick}
            />
        </label>
    );
