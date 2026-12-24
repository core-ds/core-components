import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { boolean, number } from '@storybook/addon-knobs';
import { Button } from '@alfalab/core-components-button';
import { Gallery } from '@alfalab/core-components-gallery';
import { useIsDesktop } from '@alfalab/core-components-mq';
import { Diamonds20Icon } from '@alfalab/icons-glyph-26/Diamonds20Icon';
import {
    stylesStringToObj,
    getQueryParam,
} from '@alfalab/core-components-screenshot-utils/screenshots-story/utils';

const meta: Meta<typeof Gallery> = {
    title: 'Components/Gallery',
    component: Gallery,
    id: 'Gallery',
};

type Story = StoryObj<typeof Gallery>;

const colorSchemes = [
    { inverted: false, label: 'Чёрный' },
    { inverted: true, label: 'Белый' },
] as const;

export const gallery: Story = {
    name: 'Gallery',
    render: () => {
        const [openMultiple, setOpenMultiple] = React.useState(false);
        const [open, setOpen] = React.useState(false);
        const [inverted, setInverted] = React.useState(false);
        const [transparent, setTransparent] = React.useState(false);
        const [showTitle, setShowTitle] = React.useState(true);
        const [showCounter, setShowCounter] = React.useState(true);
        const isDesktop = useIsDesktop();

        const galleryOptions = { inverted, transparent, showTitle, showCounter };

        const timeout = number('timeout video button', 2);

        const images = [
            {
                src: './images/gallery_1.jpg',
            },
            {
                src: './images/gallery_2.jpg',
            },
            {
                src: './images/gallery_3.jpg',
            },
        ];
        const previewStyles = stylesStringToObj(getQueryParam('wrapperStyles'));
        const isPreview = Object.keys(previewStyles).length > 0;
        return isPreview ? (
            <div style={previewStyles}>
                {images.map((image, index) => (
                    <div
                        key={image.src}
                        style={{
                            width: '190px',
                            height: '190px',
                            backgroundSize: 'cover',
                            backgroundImage: `url(${image.src})`,
                            marginRight: index !== 2 ? 'var(--gap-8)' : undefined,
                            borderRadius: '12px',
                        }}
                    />
                ))}
            </div>
        ) : (
            <div style={{ width: '100%', height: 'calc(100vh - 50px)' }}>
                <div style={{ margin: '24px' }}>
                    <Button
                        view='primary'
                        onClick={() => {
                            setOpenMultiple(true);
                        }}
                        id='open-gallery-button'
                    >
                        Открыть галерею
                    </Button>
                </div>

                <div
                    role='group'
                    aria-label='Фон галереи'
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 'var(--gap-8)',
                        margin: 'var(--gap-24)',
                    }}
                >
                    {colorSchemes.map(({ inverted: value, label }) => (
                        <Button
                            key={label}
                            size={40}
                            view={inverted === value ? 'primary' : 'secondary'}
                            aria-pressed={inverted === value}
                            onClick={() => setInverted(value)}
                        >
                            {label}
                        </Button>
                    ))}
                </div>
                <div
                    role='group'
                    aria-label='Настройки галереи'
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 'var(--gap-8)',
                        margin: 'var(--gap-24)',
                    }}
                >
                    <Button
                        size={40}
                        view={isDesktop && transparent ? 'primary' : 'secondary'}
                        aria-pressed={isDesktop && transparent}
                        disabled={!isDesktop}
                        onClick={() => setTransparent(!transparent)}
                    >
                        Прозрачность
                    </Button>
                    <Button
                        size={40}
                        view={showTitle ? 'primary' : 'secondary'}
                        aria-pressed={showTitle}
                        onClick={() => setShowTitle(!showTitle)}
                    >
                        Заголовок
                    </Button>
                    <Button
                        size={40}
                        view={showCounter ? 'primary' : 'secondary'}
                        aria-pressed={showCounter}
                        onClick={() => setShowCounter(!showCounter)}
                    >
                        Счётчик
                    </Button>
                </div>
                <div style={{ margin: '24px' }}>
                    <Button
                        view='primary'
                        onClick={() => {
                            setOpen(true);
                        }}
                        id='open-single-gallery-button'
                    >
                        Открыть галерею с одним изображением
                    </Button>
                </div>
                <Gallery
                    open={openMultiple}
                    {...galleryOptions}
                    customButton={{
                        text: 'Показать сообщение',
                        icon: Diamonds20Icon,
                        onClick: () => {},
                    }}
                    onClose={() => {
                        setOpenMultiple(false);
                    }}
                    images={[
                        {
                            name: 'Горизонтальное изображение.jpg',
                            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI1MDAiIHZpZXdCb3g9IjAgMCAxMDAwIDUwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEwMDAiIGhlaWdodD0iNTAwIiBmaWxsPSIjNDU0Nzc4Ii8+Cjwvc3ZnPgo=',
                        },
                        {
                            name: 'Вертикальное изображение.jpg',
                            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCA1MDAgMTAwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjUwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjNDU0Nzc4Ii8+Cjwvc3ZnPgo=',
                        },
                        {
                            name: 'Маленькое изображение.jpg',
                            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjNDU0Nzc4Ii8+Cjwvc3ZnPgo=',
                        },
                        {
                            name: 'Photo.jpg',
                            src: 'https://pixabay.com/images/download/people-2944065_640.jpg?attachment',
                        },
                        {
                            name: 'Alfa promo.m3u8',
                            src: 'https://alfavideo.servicecdn.ru/videos/101064_31s0hnwZaamhbwE/master.m3u8',
                            bottomButton: {
                                text: `Кнопка с задержкой ${timeout} сек`,
                                onClick: () => {},
                                timeout,
                            },
                        },
                        {
                            name: 'Битое изображение.jpg',
                            src: 'data:image/svg+xml;base64,',
                        },
                    ]}
                    loop={boolean('loop', true)}
                />
                <Gallery
                    open={open}
                    {...galleryOptions}
                    onClose={() => {
                        setOpen(false);
                    }}
                    images={[
                        {
                            name: 'Вертикальное изображение.jpg',
                            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCA1MDAgMTAwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjUwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjNDU0Nzc4Ii8+Cjwvc3ZnPgo=',
                        },
                    ]}
                    loop={boolean('loop', true)}
                />
            </div>
        );
    },
};

export default meta;
