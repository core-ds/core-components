/* eslint-disable no-shadow */
import React, { useState } from 'react';
import { fireEvent, render, RenderResult, waitFor } from '@testing-library/react';
import { BubbleArrowRightMIcon } from '@alfalab/icons-glyph/BubbleArrowRightMIcon';
import { Gallery, TestIds } from '.';

const mockMatchMedia = (matches: boolean, query: string) => {
    window.matchMedia = jest.fn().mockImplementation((q) => {
        return {
            matches: q === query ? matches : !matches,
            media: q,
            onchange: null,
            addListener: jest.fn(), // Deprecated
            removeListener: jest.fn(), // Deprecated
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
            dispatchEvent: jest.fn(),
        };
    });
};

const images = [
    {
        name: 'Горизонтальное изображение.jpg',
        src: 'https://unsplash.com/photos/ywiAen4L4qA/download?force=true',
    },
    {
        name: 'Вертикальное изображение.jpg',
        src: 'https://unsplash.com/photos/J3WbMATCz8I/download?force=true',
    },
    {
        name: 'Маленькое изображение.jpg',
        src: 'https://picsum.photos/100/100',
    },
    {
        name: 'Битое изображение.jpg',
        src: 'https://picsum.photos',
    },
];

const getImageIndex = (src: string): number => images.findIndex((image) => image.src === src);

const GalleryWrapper = () => {
    const [open, setOpen] = useState(true);

    return <Gallery open={open} images={images} onClose={() => setOpen(false)} />;
};

const waitForActiveImage = async (getByTestId: RenderResult['getByTestId'], imageIndex: number) => {
    await waitFor(() => {
        const activeImage = getByTestId(TestIds.ACTIVE_IMAGE);
        const activeImageSrc = activeImage.getAttribute('src') || '';

        return expect(getImageIndex(activeImageSrc)).toBe(imageIndex);
    });
};

const waitForFullscreen = async (baseElement: HTMLElement) => {
    await waitFor(() => {
        const swiper = baseElement.querySelector('.swiper');

        return expect(swiper).toHaveClass('hidden');
    });
};

const waitForExitFullscreen = async (baseElement: HTMLElement) => {
    await waitFor(() => {
        const swiper = baseElement.querySelector('.swiper');

        return expect(swiper).not.toHaveClass('hidden');
    });
};

describe('Gallery desktop', () => {
    beforeEach(() => mockMatchMedia(true, '(min-width: 1024px)'));

    it('should keep the active slide, if the color scheme or transparency changes', async () => {
        const props = { open: true, images, onClose: () => null };
        const { baseElement, getByTestId, rerender } = render(<Gallery {...props} />);
        const content = baseElement.querySelector('[data-content-area]');

        expect(content).not.toHaveAttribute('data-gallery-inverted', 'true');
        expect(content).not.toHaveAttribute('data-gallery-transparent', 'true');
        expect(baseElement.querySelector('.transparentBackdrop')).toBeNull();

        fireEvent.click(getByTestId(TestIds.NEXT_SLIDE_BUTTON));
        await waitForActiveImage(getByTestId, 1);

        rerender(<Gallery {...props} inverted={true} transparent={true} />);
        expect(content).toHaveAttribute('data-gallery-inverted', 'true');
        expect(content).toHaveAttribute('data-gallery-transparent', 'true');
        const backdrop = baseElement.querySelector('.transparentBackdrop');

        expect(backdrop).toBeInTheDocument();
        expect(backdrop).toHaveClass('invertedBackdrop');
        expect(backdrop?.nextElementSibling).toBe(content?.closest('[role="dialog"]'));

        rerender(<Gallery {...props} transparent={true} />);
        expect(content).not.toHaveAttribute('data-gallery-inverted', 'true');
        expect(content).toHaveAttribute('data-gallery-transparent', 'true');
        expect(baseElement.querySelector('.transparentBackdrop')).toBeInTheDocument();
        expect(baseElement.querySelector('.transparentBackdrop')).not.toHaveClass(
            'invertedBackdrop',
        );
        await waitForActiveImage(getByTestId, 1);
    });

    it('should hide the title and counter independently', () => {
        const props = { open: true, images, onClose: () => null };
        const { baseElement, getByText, queryByText, rerender } = render(<Gallery {...props} />);
        const counter = `1 из ${images.length}`;

        expect(baseElement.querySelector('.filenameContainer')).toHaveTextContent(images[0].name);
        expect(getByText(counter)).toBeInTheDocument();

        rerender(<Gallery {...props} showTitle={false} />);
        expect(baseElement.querySelector('.filenameContainer')).toBeNull();
        expect(getByText(counter)).toBeInTheDocument();

        rerender(<Gallery {...props} showCounter={false} />);
        expect(baseElement.querySelector('.filenameContainer')).toHaveTextContent(images[0].name);
        expect(queryByText(counter)).toBeNull();
    });

    describe('Switch images tests', () => {
        it('should show next image, if clicked on button next', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const nextSildeButton = getByTestId(TestIds.NEXT_SLIDE_BUTTON);
            expect(nextSildeButton).toHaveClass('navigation');
            const activeImage = getByTestId(TestIds.ACTIVE_IMAGE);
            const activeImageSrc = activeImage.getAttribute('src') || '';

            expect(getImageIndex(activeImageSrc)).toBe(0);

            fireEvent.click(nextSildeButton);

            await waitForActiveImage(getByTestId, 1);

            fireEvent.click(nextSildeButton);

            await waitForActiveImage(getByTestId, 2);
        });

        // broken in swiper@12
        xit('should show prev image, if clicked on button prev', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} initialSlide={2} />,
            );

            const prevSildeButton = getByTestId(TestIds.PREV_SLIDE_BUTTON);
            const activeImage = getByTestId(TestIds.ACTIVE_IMAGE);
            const activeImageSrc = activeImage.getAttribute('src') || '';

            expect(getImageIndex(activeImageSrc)).toBe(2);

            fireEvent.click(prevSildeButton);

            await waitForActiveImage(getByTestId, 1);

            fireEvent.click(prevSildeButton);

            await waitForActiveImage(getByTestId, 0);
        });

        it('should loop slides by default', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} initialSlide={0} />,
            );

            const nextSildeButton = getByTestId(TestIds.NEXT_SLIDE_BUTTON);

            fireEvent.click(nextSildeButton);
            fireEvent.click(nextSildeButton);
            fireEvent.click(nextSildeButton);
            fireEvent.click(nextSildeButton);

            await waitForActiveImage(getByTestId, 0);
        });

        it('should dont loop slides, if pass loop=false', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} loop={false} />,
            );

            const nextSildeButton = getByTestId(TestIds.NEXT_SLIDE_BUTTON);

            fireEvent.click(nextSildeButton);
            fireEvent.click(nextSildeButton);
            fireEvent.click(nextSildeButton);
            fireEvent.click(nextSildeButton);

            await waitForActiveImage(getByTestId, 3);
        });

        it('should switch image, if press left/right arrow key', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            fireEvent.keyDown(window.document, { key: 'ArrowRight', code: 'ArrowRight' });

            await waitForActiveImage(getByTestId, 1);

            fireEvent.keyDown(window.document, { key: 'ArrowLeft', code: 'ArrowLeft' });

            await waitForActiveImage(getByTestId, 0);
        });
    });

    describe('Closing tests', () => {
        it('should close if clicked on close button', async () => {
            const { getByTestId, getByRole } = render(<GalleryWrapper />);

            const closeButton = getByTestId(TestIds.CLOSE_BUTTON);
            const modal = getByRole('dialog');

            fireEvent.click(closeButton);

            await waitFor(() => expect(modal).not.toBeInTheDocument());
        });

        it('should close if pressed Escape key', async () => {
            const { getByRole } = render(<GalleryWrapper />);

            const modal = getByRole('dialog');

            fireEvent.keyDown(modal, { key: 'Escape', code: 'Escape' });

            await waitFor(() => expect(modal).not.toBeInTheDocument());
        });

        it('should close only by downward swipe', () => {
            const onClose = jest.fn();

            render(<Gallery open={true} images={images} onClose={onClose} />);

            fireEvent.touchStart(document, {
                touches: [{ clientX: 0, clientY: 300 }],
            });
            fireEvent.touchMove(document, {
                touches: [{ clientX: 0, clientY: 0 }],
            });
            fireEvent.touchEnd(document);

            expect(onClose).not.toHaveBeenCalled();

            fireEvent.touchStart(document, {
                touches: [{ clientX: 0, clientY: 0 }],
            });
            fireEvent.touchMove(document, {
                touches: [{ clientX: 0, clientY: 300 }],
            });

            expect(onClose).toHaveBeenCalledTimes(1);
        });

        it('should reset swipe offset after close', () => {
            const { baseElement, rerender } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const container = baseElement.querySelector('[data-content-area="true"]');

            fireEvent.touchStart(document, {
                touches: [{ clientX: 0, clientY: 0 }],
            });
            fireEvent.touchMove(document, {
                touches: [{ clientX: 0, clientY: 100 }],
            });

            expect(container).toHaveStyle({ transform: 'translateY(100px)' });

            rerender(<Gallery open={false} images={images} onClose={() => null} />);

            expect(container).toHaveStyle({ transform: 'translateY(0px)' });

            rerender(<Gallery open={true} images={images} onClose={() => null} />);

            expect(baseElement.querySelector('[data-content-area="true"]')).toHaveStyle({
                transform: 'translateY(0px)',
            });
        });
    });

    describe('Fullscreen tests', () => {
        it('should open fullscreen mode', async () => {
            const { getByTestId, baseElement } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const fullscreenButton = getByTestId(TestIds.FULLSCREEN_BUTTON);

            fireEvent.click(fullscreenButton);

            await waitForFullscreen(baseElement);
        });

        it('should close fullscreen mode, if clicked on exit-fullscreen button', async () => {
            const { getByTestId, baseElement } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const fullscreenButton = getByTestId(TestIds.FULLSCREEN_BUTTON);

            fireEvent.click(fullscreenButton);

            await waitForFullscreen(baseElement);

            const exitFullscreenButton = getByTestId(TestIds.EXIT_FULLSCREEN_BUTTON);

            fireEvent.click(exitFullscreenButton);

            await waitForExitFullscreen(baseElement);
        });

        it('should close fullscreen mode, if pressed Escape key', async () => {
            const { getByTestId, baseElement, getByRole } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const fullscreenButton = getByTestId(TestIds.FULLSCREEN_BUTTON);

            fireEvent.click(fullscreenButton);

            await waitForFullscreen(baseElement);

            const modal = getByRole('dialog');

            fireEvent.keyDown(modal, { key: 'Escape', code: 'Escape' });

            await waitForExitFullscreen(baseElement);
        });

        it('should ignore arrows keydown, if open fullscreen', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const fullscreenButton = getByTestId(TestIds.FULLSCREEN_BUTTON);

            fireEvent.click(fullscreenButton);

            fireEvent.keyDown(window.document, { key: 'ArrowRight', code: 'ArrowRight' });

            await waitForActiveImage(getByTestId, 0);
        });
    });

    describe('Header tests', () => {
        it('should handle custom button click and show its tooltip', async () => {
            const handleCustomButtonClick = jest.fn();
            const customButtonText = 'Показать сообщение';
            const { getByTestId, getByText } = render(
                <Gallery
                    open={true}
                    images={images}
                    onClose={() => null}
                    customButton={{
                        text: customButtonText,
                        icon: BubbleArrowRightMIcon,
                        onClick: handleCustomButtonClick,
                    }}
                />,
            );

            const customButton = getByTestId(TestIds.CUSTOM_BUTTON);

            fireEvent.click(customButton);
            fireEvent.mouseOver(customButton);

            expect(handleCustomButtonClick).toHaveBeenCalledTimes(1);
            await waitFor(() => expect(getByText(customButtonText)).toBeInTheDocument());
        });

        // broken in swiper@12
        xit('should display active image name and active index', () => {
            const initialSlide = 1;

            const { baseElement } = render(
                <Gallery
                    open={true}
                    images={images}
                    onClose={() => null}
                    initialSlide={initialSlide}
                />,
            );

            const headerComponent = baseElement.querySelector('.header') as HTMLElement;

            const filenameContainer = headerComponent.querySelector(
                '.filenameContainer',
            ) as HTMLElement;

            expect(filenameContainer.textContent).toBe(images[initialSlide].name);

            const description = headerComponent.querySelector('.description') as HTMLElement;

            expect(description.textContent).toBe(`${initialSlide + 1} из ${images.length}`);
        });

        it('should open tooltip, if hover on buttons', async () => {
            const { getByTestId, getByText } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const fullscreenButton = getByTestId(TestIds.FULLSCREEN_BUTTON);
            const downloadButton = getByTestId(TestIds.DOWNLOAD_BUTTON);

            fireEvent.mouseOver(fullscreenButton);

            await waitFor(
                () => expect(getByText('Открыть в полноэкранном режиме')).toBeInTheDocument(),
                { timeout: 4000 },
            );

            fireEvent.mouseOver(downloadButton);

            await waitFor(() => expect(getByText('Скачать')).toBeInTheDocument(), {
                timeout: 2000,
            });
        });
    });

    describe('Navigation bar tests', () => {
        it('should go to clicked image', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const navigationBar = getByTestId(TestIds.NAVIGATION_BAR);

            const previewButtons = navigationBar.querySelectorAll('div[role="button"]');

            fireEvent.click(previewButtons[1]);

            await waitForActiveImage(getByTestId, 1);

            fireEvent.click(previewButtons[2]);

            await waitForActiveImage(getByTestId, 2);
        });

        it('should stop dragging after mouseup outside navigation bar', () => {
            const { getByTestId } = render(
                <Gallery open={true} images={images} onClose={() => null} />,
            );

            const navigationBar = getByTestId(TestIds.NAVIGATION_BAR);

            navigationBar.scrollLeft = 100;

            fireEvent.mouseDown(navigationBar, { button: 0, clientX: 200 });
            fireEvent.mouseMove(document, { clientX: 150 });

            expect(navigationBar.scrollLeft).toBe(150);

            fireEvent.mouseUp(document);
            fireEvent.mouseMove(document, { clientX: 100 });

            expect(navigationBar.scrollLeft).toBe(150);
        });
    });

    describe('Single image view tests', () => {
        it('should don`t display arrows and navigation bar ', async () => {
            const { queryByTestId } = render(
                <Gallery open={true} images={[images[0]]} onClose={() => null} />,
            );

            expect(queryByTestId(TestIds.NAVIGATION_BAR)).not.toBeInTheDocument();
            expect(queryByTestId(TestIds.PREV_SLIDE_BUTTON)).not.toBeInTheDocument();
            expect(queryByTestId(TestIds.NEXT_SLIDE_BUTTON)).not.toBeInTheDocument();
        });

        it('should show image after exit fullscreen mode', async () => {
            const { getByTestId } = render(
                <Gallery open={true} images={[images[0]]} onClose={() => null} />,
            );

            const activeImage = getByTestId(TestIds.ACTIVE_IMAGE);

            Object.defineProperties(activeImage, {
                naturalWidth: { value: 1000, configurable: true },
                naturalHeight: { value: 500, configurable: true },
            });

            fireEvent.load(activeImage);

            const fullscreenButton = getByTestId(TestIds.FULLSCREEN_BUTTON);

            fireEvent.click(fullscreenButton);

            const exitFullscreenButton = getByTestId(TestIds.EXIT_FULLSCREEN_BUTTON);

            fireEvent.click(exitFullscreenButton);

            await waitFor(() => {
                expect(getByTestId(TestIds.ACTIVE_IMAGE)).not.toHaveStyle({ maxHeight: '0px' });
            });
        });
    });

    it('should unmount without errors', () => {
        const { unmount } = render(<Gallery open={true} images={images} onClose={() => null} />);

        expect(unmount).not.toThrow();
    });
});

describe('Gallery mobile', () => {
    const nativeScroll = HTMLElement.prototype.scroll;

    beforeEach(() => {
        mockMatchMedia(false, '(min-width: 1024px)');
        HTMLElement.prototype.scroll = jest.fn();
    });

    afterEach(() => {
        HTMLElement.prototype.scroll = nativeScroll;
    });

    it.each([false, true])(
        'should render the transparent backdrop, if transparent=true and inverted=%s',
        (inverted) => {
            const { baseElement } = render(
                <Gallery
                    open={true}
                    images={images}
                    onClose={() => null}
                    inverted={inverted}
                    transparent={true}
                />,
            );
            const content = baseElement.querySelector('[data-content-area]');

            expect(content).toHaveClass('mobile');
            expect(content).toHaveAttribute('data-gallery-transparent', 'true');
            expect(baseElement.querySelector('.transparentBackdrop')).toBeInTheDocument();
        },
    );

    it('should hide the media title and counter independently', () => {
        const props = { open: true, images, onClose: () => null };
        const { getByText, queryByText, rerender } = render(<Gallery {...props} />);
        const counter = `1 из ${images.length}`;

        expect(getByText(images[0].name)).toBeInTheDocument();
        expect(getByText(counter)).toBeInTheDocument();

        rerender(<Gallery {...props} showTitle={false} />);
        expect(queryByText(images[0].name)).toBeNull();
        expect(getByText(counter)).toBeInTheDocument();

        rerender(<Gallery {...props} showCounter={false} />);
        expect(getByText(images[0].name)).toBeInTheDocument();
        expect(queryByText(counter)).toBeNull();
    });
});
