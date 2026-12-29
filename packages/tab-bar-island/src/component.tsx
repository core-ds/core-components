import React, { type FC, Fragment } from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';
import { TabBarIslandSkeleton } from '@alfalab/core-components-tab-bar-island/components/skeleton';
import { TabBarIslandTab } from '@alfalab/core-components-tab-bar-island/components/tab';
import { TabBarIslandTabList } from '@alfalab/core-components-tab-bar-island/components/tab-list';
import { type TabBarIslandProps } from '@alfalab/core-components-tab-bar-island/types';

import styles from './index.module.css';

export const TabBarIsland: FC<TabBarIslandProps> = (props) => {
    const {
        items = [],
        gap = -12,
        activeKey,
        defaultActiveKey,
        onActiveKeyChange,
        trailingAddon,
        className,
        iconAnimation = true,
        showSkeleton,
        dataTestId,
        gradient = true,
    } = normalizeTestId(props);

    return (
        <div
            data-test-id={dataTestId}
            className={cn(styles.component, className, {
                [styles.bypass]: items.length === 0,
                [styles.gradient]: gradient,
            })}
            data-items-count={items.length + (trailingAddon ? 1 : 0)}
        >
            {showSkeleton ? (
                <TabBarIslandSkeleton gap={gap} />
            ) : (
                <Fragment>
                    {items.length > 0 && (
                        <TabBarIslandTabList
                            activeKey={activeKey}
                            defaultActiveKey={defaultActiveKey}
                            Tab={TabBarIslandTab}
                            items={items}
                            gap={gap}
                            onActiveKeyChange={onActiveKeyChange}
                            content={items.length === 2 && trailingAddon ? 'fill' : 'fit'}
                            iconAnimation={iconAnimation}
                        />
                    )}
                    {trailingAddon}
                </Fragment>
            )}
        </div>
    );
};
