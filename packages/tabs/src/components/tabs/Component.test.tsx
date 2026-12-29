/* eslint-disable multiline-comment-style */
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';

import { Tabs } from './Component';
import { TabsDesktop } from './Component.desktop';
import { TabsMobile } from './Component.mobile';
import { TabsResponsive } from './Component.responsive';
import { Tab } from '../tab';
import { TabListProps, TabsProps } from '../../typings';
import { DiamondsMIcon } from '@alfalab/icons-glyph/DiamondsMIcon';

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query) => {
        return {
            matches: true,
            media: query,
            addListener: jest.fn(),
            removeListener: jest.fn(),
        };
    }),
});

global.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
}));

const tabVariants: Array<
    [typeof TabsMobile | typeof TabsDesktop | typeof TabsResponsive, TabsProps['view']]
> = [
    [TabsDesktop, 'primary'],
    [TabsDesktop, 'secondary'],
    [TabsMobile, 'primary'],
    [TabsMobile, 'secondary'],
    [TabsResponsive, 'primary'],
    [TabsResponsive, 'secondary'],
];

const renderTabs = (
    Component: typeof TabsMobile | typeof TabsDesktop | typeof TabsResponsive,
    props = {},
    tabProps = {},
) =>
    render(
        <Component selectedId='tab-2' {...props}>
            <Tab title='Таб 1' id='tab-1' rightAddons='addon' {...tabProps}>
                Таб 1
            </Tab>
            <Tab title='Таб 2' id='tab-2' {...tabProps}>
                Таб 2
            </Tab>
            <Tab title='Таб 3' id='tab-3' {...tabProps}>
                Таб 3
            </Tab>
            <Tab title='Таб 4' id='tab-4' {...tabProps}>
                Таб 4
            </Tab>
            <Tab title='Таб 5' id='tab-5' {...tabProps}>
                Таб 5
            </Tab>
        </Component>,
    );

describe('Tabs', () => {
    it.each(tabVariants)('keeps wrapper and tablist IDs separate', (Component, view) => {
        const { getByTestId, getByRole } = render(
            <Component selectedId='A' view={view} dataTestId='List' data-test-id='Wrapper'>
                <Tab id='A' title='A' data-test-id='Panel'>
                    A
                </Tab>
                <Tab id='B' title='B'>
                    B
                </Tab>
            </Component>,
        );

        expect(getByTestId('Wrapper')).toContainElement(getByTestId('List'));
        expect(getByTestId('List')).toBe(getByRole('tablist'));
        expect(getByTestId('Panel')).toBe(getByRole('tabpanel'));
        expect(getByTestId('Panel-toggle')).toBe(getByRole('tab', { name: 'A' }));
    });

    describe('Snapshots tests', () => {
        it.each(tabVariants)('should match snapshot', (Component, view) => {
            const { container } = renderTabs(Component, { view });
            expect(container).toMatchSnapshot();
        });
    });

    it('should match snapshot with icon as title', () => {
        const { container } = render(
            <TabsDesktop selectedId='tab-2'>
                <Tab title={<DiamondsMIcon />} id='tab-1' />
                <Tab title={<DiamondsMIcon />} id='tab-2' />
            </TabsDesktop>,
        );
        expect(container).toMatchSnapshot();
    });

    describe('Classes tests', () => {
        it.each(tabVariants)('should set custom class', (Component, view) => {
            const className = 'custom-class';
            const { container } = renderTabs(Component, { view, className });

            expect(container.firstElementChild).toHaveClass(className);
        });

        it.each([tabVariants[0]])('should set custom container class', (Component, view) => {
            const containerClassName = 'custom-container-class';
            const { getByTestId } = renderTabs(Component, {
                view,
                containerClassName,
                dataTestId: 'tabs-test',
            });
            const container = getByTestId('tabs-test').parentElement as HTMLElement;
            expect(container).toHaveClass(containerClassName);
        });

        it('should forward `scrollControlsContainerClassName` to TabList', () => {
            const className = 'test-class';
            const TabList = ({ scrollControlsContainerClassName }: TabListProps) => (
                <div data-test-id='tab-list' className={scrollControlsContainerClassName} />
            );

            const { getByTestId } = render(
                <Tabs TabList={TabList} scrollControlsContainerClassName={className}>
                    <Tab title='Таб 1' id='tab-1' />
                    <Tab title='Таб 2' id='tab-2' />
                </Tabs>,
            );

            expect(getByTestId('tab-list')).toHaveClass(className);
        });

        it('should forward `scrollControlsButtonClassName` to TabList', () => {
            const className = 'test-class';
            const TabList = ({ scrollControlsButtonClassName }: TabListProps) => (
                <div data-test-id='tab-list' className={scrollControlsButtonClassName} />
            );

            const { getByTestId } = render(
                <Tabs TabList={TabList} scrollControlsButtonClassName={className}>
                    <Tab title='Таб 1' id='tab-1' />
                    <Tab title='Таб 2' id='tab-2' />
                </Tabs>,
            );

            expect(getByTestId('tab-list')).toHaveClass(className);
        });
    });

    describe('Attributes tests', () => {
        it.each(tabVariants)('should set `data-test-id` attribute', (Component, view) => {
            const dataTestId = 'test-id';
            const toggleTestId = 'tab';
            const { getByTestId, getAllByTestId } = renderTabs(
                Component,
                { view, dataTestId },
                { dataTestId: 'tab' },
            );

            const tabs = getAllByTestId(toggleTestId + '-toggle');

            expect(getByTestId(dataTestId).getAttribute('role')).toBe('tablist');
            expect(tabs[1].textContent).toBe('Таб 2');
            expect(tabs[2].textContent).toBe('Таб 3');
        });

        it.each(tabVariants)('should set custom style', (Component, view) => {
            const style = { padding: 20 };
            const { container } = renderTabs(Component, { view, style });

            const firstElement = container.firstChild?.firstChild;

            expect(firstElement).toHaveStyle('padding: 20px');
        });
    });

    describe('Render tests', () => {
        it.each(tabVariants)(
            'should render only selected tabpanel by default',
            (Component, view) => {
                const { getAllByRole } = renderTabs(Component, { view });
                const tabpanels = getAllByRole('tabpanel');

                expect(tabpanels.length).toEqual(1);
            },
        );

        it.each(tabVariants)(
            'should render only one visible tabpanel if keepMounted=`true`',
            (Component, view) => {
                const { getAllByRole } = renderTabs(Component, { view, keepMounted: true });
                const hidden = getAllByRole('tabpanel', { hidden: true });
                const visible = getAllByRole('tabpanel', { hidden: false });

                expect(hidden.length).toBeGreaterThan(1);
                expect(visible.length).toEqual(1);
            },
        );

        it.each(tabVariants)('should render corresponding tabpanel', (Component, view) => {
            const { getByRole } = renderTabs(Component, { view });
            const selectedTab = getByRole('tab', { selected: true });
            const tabpanel = getByRole('tabpanel', { hidden: false });

            expect(tabpanel.textContent).toEqual(selectedTab.textContent);
        });

        it.each(tabVariants)('should unmount without errors', (Component, view) => {
            const { unmount } = renderTabs(Component, { view });

            expect(unmount).not.toThrow();
        });

        it('should not render empty tabs', () => {
            const { queryAllByRole } = render(
                <TabsDesktop selectedId='tab-2' keepMounted={true}>
                    <Tab title='Таб 1' id='tab-1' />
                    <Tab title='Таб 2' id='tab-2' />
                    <Tab title='Таб 3' id='tab-3'>
                        Таб 3
                    </Tab>
                </TabsDesktop>,
            );

            expect(queryAllByRole('tabpanel', { hidden: true })).toHaveLength(1);
            expect(queryAllByRole('tabpanel', { hidden: false })).toHaveLength(0);
        });
    });

    describe('Interaction tests', () => {
        it.each(tabVariants)('should call `onChange`', (Component, view) => {
            const cb = jest.fn();
            const { getAllByRole } = renderTabs(Component, { view, onChange: cb });
            const tab = getAllByRole('tab', { selected: false });

            if (tab.length > 0) {
                fireEvent.click(tab[0]);
            }

            expect(cb).toHaveBeenCalledTimes(1);
        });

        it.each(tabVariants)('should not call `onChange` for selected tab', (Component, view) => {
            const cb = jest.fn();
            const { getByRole } = renderTabs(Component, { view, onChange: cb });
            const tab = getByRole('tab', { selected: true });

            if (tab) {
                fireEvent.click(tab);
            }

            expect(cb).not.toHaveBeenCalled();
        });
    });

    describe('Aria and data attributes', () => {
        it('should pass aria and data attributes through titleProps', () => {
            const { container } = renderTabs(TabsDesktop, {
                titleProps: {
                    'aria-describedby': 'description-id',
                    'data-custom-title': 'custom-title-value',
                },
            });

            const allButtons = container.querySelectorAll('button[role="tab"]');
            expect(allButtons.length).toBeGreaterThan(0);

            const ariaButton = Array.from(allButtons).find(
                (button) => button.getAttribute('aria-describedby') === 'description-id',
            );
            expect(ariaButton).toBeInTheDocument();

            const dataButton = Array.from(allButtons).find(
                (button) => button.getAttribute('data-custom-title') === 'custom-title-value',
            );
            expect(dataButton).toBeInTheDocument();
        });

        it('should prioritize dataTestId prop over data-test-id attribute', () => {
            const { container } = renderTabs(
                TabsDesktop,
                {},
                {
                    'data-test-id': 'attribute-test-id',
                    dataTestId: 'prop-test-id',
                },
            );

            const allButtons = container.querySelectorAll('button[role="tab"]');
            expect(allButtons.length).toBeGreaterThan(0);

            const tabButton = Array.from(allButtons).find(
                (button) => button.getAttribute('data-test-id') === 'prop-test-id-toggle',
            );
            expect(tabButton).toBeInTheDocument();
        });

        it('<Tab> should render aria attributes', () => {
            render(
                <Tab
                    dataTestId='tab'
                    title='Таб 1'
                    id='tab-1'
                    rightAddons='addon'
                    aria-label='test-aria-label'
                    aria-selected={true}
                >
                    Таб 1
                </Tab>,
            );

            const tabElement = screen.getByTestId('tab');

            expect(tabElement).toHaveAttribute('aria-label', 'test-aria-label');
            expect(tabElement).toHaveAttribute('aria-selected', 'true');
        });

        describe('should not render useless attributes', () => {
            const renderTab = () => {
                render(
                    <Tab
                        dataTestId='tab'
                        title='Таб 1'
                        id='tab-1'
                        rightAddons='addon'
                        aria-label='test-aria-label'
                        aria-selected={true}
                    >
                        Таб 1
                    </Tab>,
                );

                return screen.getByTestId('tab');
            };

            it('<Tab> should not render "title" attributes', () => {
                const tabElement = renderTab();
                expect(tabElement.hasAttribute('title')).toBe(false);
            });

            it('<Tab> should not render "rightAddons" attributes', () => {
                const tabElement = renderTab();
                expect(tabElement.hasAttribute('rightAddons')).toBe(false);
            });

            it('<Tab> should not render "id" attributes', () => {
                const tabElement = renderTab();
                expect(tabElement.hasAttribute('id')).toBe(false);
            });
        });
    });
});
