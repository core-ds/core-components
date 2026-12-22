import React from 'react';
import cn from 'classnames';

import { getDataTestId } from '@alfalab/core-components-shared';

import { type NavigationContentAppearance, type NavigationContentBaseProps } from './types';

import styles from './index.module.css';

type NavigationContentProps = NavigationContentBaseProps &
    NavigationContentAppearance & {
        align: 'left' | 'center';
    };

export const NavigationContent = ({
    align,
    children,
    contentClassName,
    dataTestId,
    extraClassName,
    hidden,
    style,
    subtitle,
    title,
    trim,
    wrapperRef,
}: NavigationContentProps) => (
    <div
        ref={wrapperRef}
        className={cn(styles.content, extraClassName, contentClassName, styles[align], {
            [styles.trim]: trim,
        })}
        style={{ ...style, visibility: hidden ? 'hidden' : 'visible' }}
        aria-hidden={hidden}
    >
        {children && <div className={styles.children}>{children}</div>}
        {title && (
            <div
                className={styles.title}
                data-test-id={hidden ? undefined : getDataTestId(dataTestId, 'title')}
            >
                <div className={styles.titleTextContent}>{title}</div>
            </div>
        )}
        {subtitle && (
            <div className={styles.subtitle} data-test-id={getDataTestId(dataTestId, 'subtitle')}>
                {subtitle}
            </div>
        )}
    </div>
);
