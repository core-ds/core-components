import React, { cloneElement } from 'react';

import { getDirectTestId, normalizeTestId } from '@alfalab/core-components-shared';

import { type TabsProps } from '../../typings';

export const Tabs = (props: Omit<TabsProps, 'view'>) => {
    const directId = getDirectTestId(props);
    const {
        dataTestId,
        TabList,
        className,
        containerClassName,
        scrollControlsContainerClassName,
        scrollControlsButtonClassName,
        size,
        children,
        selectedId,
        scrollable,
        collapsedTabsIds,
        fullWidthScroll = false,
        keepMounted = false,
        onChange,
        breakpoint,
        client,
        defaultMatchMediaValue,
        tagShape,
        tagView,
        showSkeleton = false,
        skeletonProps,
        textStyle,
        style,
        titleProps,
        ...restProps
    } = props;
    const tabsArray = React.Children.toArray(children) as TabsProps['children'];

    const titles = tabsArray.map(({ props: tabProps }) => {
        const {
            title,
            id,
            rightAddons,
            disabled,
            hidden,
            toggleClassName,
            dataTestId: toggleTestId,
            toggleRef,
        } = normalizeTestId(tabProps);

        return {
            title,
            id,
            disabled,
            rightAddons,
            hidden,
            toggleClassName,
            dataTestId: toggleTestId,
            toggleRef,
            ...titleProps,
        };
    });

    const tabs = tabsArray.filter(
        (tab) => tab.props.id === selectedId || tab.props.keepMounted || keepMounted,
    );

    return (
        <div className={className} data-test-id={directId} {...restProps}>
            <TabList
                containerClassName={containerClassName}
                scrollControlsContainerClassName={scrollControlsContainerClassName}
                scrollControlsButtonClassName={scrollControlsButtonClassName}
                size={size}
                titles={titles}
                selectedId={selectedId}
                scrollable={scrollable}
                collapsedTabsIds={collapsedTabsIds}
                onChange={onChange}
                dataTestId={dataTestId}
                defaultMatchMediaValue={defaultMatchMediaValue}
                breakpoint={breakpoint}
                client={client}
                fullWidthScroll={fullWidthScroll}
                tagShape={tagShape}
                tagView={tagView}
                textStyle={textStyle}
                inlineStyle={style}
                showSkeleton={showSkeleton}
                skeletonProps={skeletonProps}
            />

            {tabs.map((tab) => cloneElement(tab, { hidden: tab.props.id !== selectedId }))}
        </div>
    );
};
