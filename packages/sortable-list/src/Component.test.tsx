import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { SortableList, SortableListProps } from '.';
import { getSortableListTestIds } from './utils';

const items = [{ id: 1 }];
const testId = 'sortable';
const containerTestId = `${testId}-container`;
const itemTestId = `${testId}-item`;

const SortableListWrapper = (props?: Partial<SortableListProps>) => {
    return (
        <SortableList
            {...props}
            dataTestId={testId}
            items={items}
            renderItem={(item) => <div>{item.id}</div>}
        />
    );
};

describe('ScrollableList', () => {
    describe('Display tests', () => {
        it('should display correctly', () => {
            const { container } = render(<SortableListWrapper />);

            expect(container).toMatchSnapshot();
        });
    });

    it('keeps explicit and default IDs tied to item data after insertion and reorder', () => {
        const list = (rows: SortableListProps['items']) => (
            <SortableList data-test-id='List' items={rows} renderItem={({ id }) => <b>{id}</b>} />
        );
        const first = { id: 'Ab', dataTestId: 'row-Ab' };
        const second = { id: 'AB', 'data-test-id': 'row-AB' };
        const { getByTestId, rerender } = render(list([first, second]));

        expect(getByTestId('List-container')).toContainElement(getByTestId('row-Ab'));
        expect(getByTestId('row-Ab')).toHaveTextContent('Ab');
        rerender(list([second, { id: 'C7' }, first]));
        expect(getByTestId('row-AB')).toHaveTextContent('AB');
        expect(getByTestId('row-Ab')).toHaveTextContent('Ab');
        expect(getByTestId('row-Ab')).toHaveAttribute('role', 'button');
        expect(getByTestId('List-item_c7')).toHaveTextContent('C7');
        expect(getSortableListTestIds('List', 'C7').item).toBe('List-item_c7');
    });

    describe('Props tests', () => {
        it('should set className on container', async () => {
            const containerClassName = 'container';
            const itemClassName = 'itemClassName';
            const { getByTestId } = render(
                <SortableListWrapper
                    className={containerClassName}
                    itemClassName={itemClassName}
                />,
            );

            const container = getByTestId(containerTestId);
            const item = getByTestId(itemTestId + '_1');

            expect(item).toHaveClass(itemClassName);
            expect(container).toHaveClass(containerClassName);
        });

        it('should set itemContentClassName on item content wrapper', async () => {
            const itemContentClassName = 'itemContentClassName';
            const { getByTestId } = render(
                <SortableListWrapper itemContentClassName={itemContentClassName} />,
            );

            const item = getByTestId(itemTestId + '_1');

            expect(item.firstElementChild).toHaveClass(itemContentClassName);
        });

        it('should set paddings as obj prop', async () => {
            const { getByTestId } = render(
                <SortableListWrapper padding={{ top: 2, right: 16, bottom: 4, left: 12 }} />,
            );

            const container = getByTestId(containerTestId);

            expect(container).toHaveClass(
                'padding-top-2',
                'padding-right-16',
                'padding-bottom-4',
                'padding-left-12',
            );
        });

        it('should set paddings as string prop', async () => {
            const { getByTestId } = render(<SortableListWrapper padding={16} />);

            const container = getByTestId(containerTestId);

            expect(container).toHaveClass(
                'padding-top-16',
                'padding-right-16',
                'padding-bottom-16',
                'padding-left-16',
            );
        });

        it('should set view', async () => {
            const { getByTestId } = render(<SortableListWrapper view='secondary' />);

            const container = getByTestId(containerTestId);
            const item = getByTestId(itemTestId + '_1');

            expect(container).toHaveClass('secondary');
            expect(item).toHaveClass('secondary');
        });

        it('should call onDragStart', async () => {
            const onDragStart = jest.fn();

            const { getByTestId } = render(<SortableListWrapper onDragStart={onDragStart} />);

            const item = getByTestId(itemTestId + '_1');

            await act(async () => {
                fireEvent.mouseDown(item);
            });

            expect(onDragStart).toHaveBeenCalledTimes(1);
        });

        it('should call onDragEnd', async () => {
            const onDragEnd = jest.fn();

            const { getByTestId } = render(<SortableListWrapper onDragEnd={onDragEnd} />);

            const item = getByTestId(itemTestId + '_1');

            await act(async () => {
                fireEvent.mouseDown(item);
            });

            await act(async () => {
                fireEvent.mouseUp(item);
            });

            expect(onDragEnd).toHaveBeenCalledTimes(1);
            expect(onDragEnd).toHaveBeenCalledWith(expect.anything(), items);
        });

        it('should set border-radius', async () => {
            const { getByTestId } = render(<SortableListWrapper borderRadius={8} />);

            const container = getByTestId(containerTestId);
            const item = getByTestId(itemTestId + '_1');

            expect(container).toHaveClass('border-radius-8');
            expect(item).toHaveClass('border-radius-8');
        });

        it('should set activator class', async () => {
            const { getByTestId } = render(<SortableListWrapper activatorNode='control' />);

            const item = getByTestId(itemTestId + '_1');

            expect(item).toHaveClass('activator-control');
        });

        it('should set control-padding-right class', () => {
            const { getByTestId } = render(<SortableListWrapper controlPadding={12} />);

            const item = getByTestId(itemTestId + '_1');
            const icon = item.childNodes[1];

            expect(icon).toHaveClass('control-right-padding-12');
        });

        it('should set control-padding-left class', () => {
            const { getByTestId } = render(
                <SortableListWrapper controlPadding={12} controlPosition='left' />,
            );

            const item = getByTestId(itemTestId + '_1');
            const icon = item.childNodes[0];

            expect(icon).toHaveClass('control-left-padding-12');
        });

        it('should have data-test-id', () => {
            const { getByTestId } = render(<SortableListWrapper />);

            const testIds = getSortableListTestIds(testId, 1);

            expect(getByTestId(testIds.sortableList)).toBeInTheDocument();
            expect(getByTestId(testIds.item)).toBeInTheDocument();
        });
    });

    describe('Render tests', () => {
        it('should unmount without errors', () => {
            const { unmount } = render(<SortableListWrapper />);

            expect(unmount).not.toThrow();
        });
    });
});
