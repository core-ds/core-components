import React from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';

import styles from './index.module.css';

export type LoaderProps = {
    /**
     * Дополнительный класс
     */
    className?: string;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;
};

/**
 * @deprecated Используйте Spinner
 */
export const Loader: React.FC<LoaderProps> = (props) => {
    const { className, dataTestId } = normalizeTestId(props);

    return (
        <div className={cn(styles.component, className)} data-test-id={dataTestId}>
            <div />
            <div />
            <div />
        </div>
    );
};
