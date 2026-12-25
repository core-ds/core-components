import React from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';

import styles from './index.module.css';

export type DividerProps = {
    /**
     * Кастомный класс
     */
    className?: string;

    /**
     * Id компонента для тестов
     */
    dataTestId?: string;
};

export const Divider: React.FC<DividerProps> = (props) => {
    const { className, dataTestId } = normalizeTestId(props);

    return <hr className={cn(styles.component, className)} data-test-id={dataTestId} />;
};
