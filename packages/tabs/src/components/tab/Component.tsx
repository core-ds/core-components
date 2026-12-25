import React, { type AriaAttributes, type FC } from 'react';
import cn from 'classnames';

import { getDirectTestId, normalizeTestId } from '@alfalab/core-components-shared';

import { type TabProps } from '../../typings';

import styles from './index.module.css';

export const Tab: FC<TabProps> = (props) => {
    const directId = getDirectTestId(props);
    const {
        children,
        hidden,
        className,
        disabled,
        dataTestId,
        // useless props
        id,
        title,
        rightAddons,
        ...restProps
    } = normalizeTestId(props);

    return children ? (
        <div
            className={cn(
                styles.component,
                {
                    [styles.hidden]: hidden,
                },
                className,
            )}
            hidden={hidden}
            role='tabpanel'
            tabIndex={disabled ? -1 : 0}
            data-test-id={directId ?? dataTestId}
            {...(restProps as AriaAttributes)}
        >
            {children}
        </div>
    ) : null;
};
