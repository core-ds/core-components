import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { object, boolean, number, select, text } from '@storybook/addon-knobs';
import { Button } from '@alfalab/core-components-button';
import { ButtonDesktop } from '@alfalab/core-components-button/desktop';
import { ButtonMobile } from '@alfalab/core-components-button/mobile';

import { UniversalModalDesktop } from '../desktop';
import { HeaderMobileNext, UniversalModalMobile } from '../mobile';
import { UniversalModal } from '../responsive';
import DiamondsMIcon from '@alfalab/icons-glyph/DiamondsMIcon';

const meta: Meta<typeof UniversalModal> = {
    title: 'Components/UniversalModal',
    component: UniversalModal,
    id: 'UniversalModal',
};

type Story = StoryObj<typeof UniversalModal>;

const Text = () => (
    <p style={{ margin: '0 0 16px' }}>
        Сейчас много говорят об отказах банков в проведении операций, блокировках интернет-банка.
        Это связано с тем, что Центральный банк РФ обязывает банки выявлять операции своих клиентов,
        потенциально нарушающие требования Федерального закона «О противодействии легализации
        (отмыванию) доходов, полученных преступным путем, и финансированию терроризма» — 115-ФЗ
    </p>
);

const Content = () => {
    const [showMore, setShowMore] = React.useState(false);
    return (
        <>
            <Text />
            {(showMore || boolean('showMore')) && (
                <>
                    <Text />
                    <Text />
                    <Text />
                    <Text />
                    <Text />
                </>
            )}
            <Button
                className='showMoreButton'
                size={40}
                type='Button'
                onClick={() => setShowMore(!showMore)}
            >
                {showMore ? 'Скрыть' : 'Показать еще'}
            </Button>
        </>
    );
};

export const modal: Story = {
    name: 'Modal',
    render: () => {
        const [isOpen, setOpen] = useState(false);

        const verticalAlign = select('verticalAlign', ['top', 'center', 'bottom'], 'center');

        // Ширина может быть Number и String
        const _width = text('width', '500');
        const width = isNaN(parseInt(_width)) ? _width : Number(_width);

        // Высота может быть Number и String
        const _height = text('height', '500');
        const height = isNaN(parseInt(_height)) ? _height : Number(_height);

        const overlay = boolean('overlay', true);
        const header = boolean('header', true);
        const headerTitle = text('header.title', '');
        const headerAlign = select('header.align', ['left', 'center'], 'left');
        const stickyHeader = boolean('header.sticky', false);
        const stickyFooter = boolean('footer.sticky', false);
        const footerLayout = select(
            'footer.layout',
            ['start', 'center', 'space-between', 'column'],
            'start',
        );
        const bigTitle = boolean('bigTitle', false);
        const withMargin = boolean('withMargin', true);
        const margin = withMargin ? object('margin', {}) : undefined;
        const open = boolean('open', false);
        const trim = boolean('trim', true);
        const bottomAddons = text('header.bottomAddons', '');

        return (
            <div style={{ display: 'inline-block', background: 'transparent' }}>
                <Button type='button' size={40} onClick={() => setOpen(true)}>
                    Открыть
                </Button>
                <UniversalModalDesktop
                    open={isOpen || open}
                    horizontalAlign='center'
                    verticalAlign={verticalAlign}
                    width={width}
                    height={height}
                    overlay={overlay}
                    margin={margin}
                    onClose={() => setOpen(false)}
                >
                    {header && (
                        <UniversalModalDesktop.Header
                            sticky={stickyHeader}
                            title={headerTitle}
                            align={headerAlign}
                            bigTitle={bigTitle}
                            trim={trim}
                            bottomAddons={bottomAddons}
                        />
                    )}
                    <UniversalModalDesktop.Content>
                        <Content />
                    </UniversalModalDesktop.Content>

                    {stickyFooter && (
                        <UniversalModalDesktop.Footer sticky={stickyFooter} layout={footerLayout}>
                            <ButtonDesktop size={48} view='primary'>
                                Сохранить
                            </ButtonDesktop>
                            <ButtonDesktop size={48} view='secondary'>
                                Отмена
                            </ButtonDesktop>
                        </UniversalModalDesktop.Footer>
                    )}
                </UniversalModalDesktop>
            </div>
        );
    },
};

export const side_panel: Story = {
    name: 'SidePanel',
    render: () => {
        const [isOpen, setOpen] = useState(false);

        const horizontalAlign = select('horizontalAlign', ['start', 'end'], 'start');
        const verticalAlign = select('verticalAlign', ['top', 'center', 'bottom'], 'center');

        // Ширина может быть Number и String
        const _width = text('width', '500');
        const width = isNaN(parseInt(_width)) ? _width : Number(_width);

        // Высота может быть Number и String
        const _height = text('height', '500');
        const height = isNaN(parseInt(_height)) ? _height : Number(_height);

        const overlay = boolean('overlay', true);
        const header = boolean('header', true);
        const headerTitle = text('header.title', '');
        const headerAlign = select('header.align', ['left', 'center'], 'left');
        const stickyHeader = boolean('header.sticky', false);
        const stickyFooter = boolean('footer.sticky', false);
        const footerLayout = select(
            'footer.layout',
            ['start', 'center', 'space-between', 'column'],
            'start',
        );
        const bigTitle = boolean('bigTitle', false);
        const withMargin = boolean('withMargin', true);
        const margin = withMargin ? object('margin', {}) : undefined;
        const open = boolean('open', false);
        const trim = boolean('trim', true);
        const bottomAddons = text('header.bottomAddons', '');

        return (
            <div style={{ display: 'inline-block', background: 'transparent' }}>
                <Button type='button' size={40} onClick={() => setOpen(true)}>
                    Открыть
                </Button>
                <UniversalModalDesktop
                    open={isOpen || open}
                    horizontalAlign={horizontalAlign}
                    verticalAlign={verticalAlign}
                    width={width}
                    height={height}
                    overlay={overlay}
                    margin={margin}
                    onClose={() => setOpen(false)}
                >
                    {header && (
                        <UniversalModalDesktop.Header
                            sticky={stickyHeader}
                            title={headerTitle}
                            align={headerAlign}
                            bigTitle={bigTitle}
                            trim={trim}
                            bottomAddons={bottomAddons}
                        />
                    )}
                    <UniversalModalDesktop.Content>
                        <Content />
                    </UniversalModalDesktop.Content>

                    {stickyFooter && (
                        <UniversalModalDesktop.Footer sticky={stickyFooter} layout={footerLayout}>
                            <ButtonDesktop size={48} view='primary'>
                                Сохранить
                            </ButtonDesktop>
                            <ButtonDesktop size={48} view='secondary'>
                                Отмена
                            </ButtonDesktop>
                        </UniversalModalDesktop.Footer>
                    )}
                </UniversalModalDesktop>
            </div>
        );
    },
};

export const mobile: Story = {
    name: 'Mobile',
    render: () => {
        const [isOpen, setOpen] = useState(false);

        const header = boolean('header', false);
        const headerTitle = text('header.title', 'Заголовок');
        const titleSize = select('titleSize', ['default', 'compact'], 'default');
        const headerAlign = select('header.align', ['left', 'center'], 'left');
        const stickyHeader = boolean('header.sticky', false);
        const stickyFooter = boolean('footer.sticky', false);
        const footerLayout = select(
            'footer.layout',
            ['start', 'center', 'space-between', 'column'],
            'start',
        );
        const open = boolean('open', false);
        const appearance = select('appearance', ['bottom', 'right'], 'bottom');
        const hasCloser = boolean('header.hasCloser', false);
        const hasBackButton = boolean('header.hasBackButton', false);
        const trim = boolean('trim', true);
        const bottomAddons = text('header.bottomAddons', '');

        return (
            <div style={{ display: 'inline-block', background: 'transparent' }}>
                <Button type='button' size={40} onClick={() => setOpen(true)}>
                    Открыть
                </Button>
                <UniversalModalMobile
                    open={isOpen || open}
                    appearance={appearance}
                    onClose={() => setOpen(false)}
                >
                    {header && (
                        <UniversalModalMobile.Header
                            sticky={stickyHeader}
                            title={headerTitle}
                            {...(titleSize === 'compact' && {
                                subtitle: text('header.subtitle', ''),
                            })}
                            titleSize={titleSize}
                            align={headerAlign}
                            hasCloser={hasCloser}
                            hasBackButton={hasBackButton}
                            trim={trim}
                            bottomAddons={bottomAddons}
                        />
                    )}
                    <UniversalModalMobile.Content>
                        <Content />
                    </UniversalModalMobile.Content>

                    {stickyFooter && (
                        <UniversalModalMobile.Footer sticky={stickyFooter} layout={footerLayout}>
                            <ButtonMobile size={56} view='primary'>
                                Сохранить
                            </ButtonMobile>
                            <ButtonMobile size={56} view='secondary'>
                                Отмена
                            </ButtonMobile>
                        </UniversalModalMobile.Footer>
                    )}
                </UniversalModalMobile>
            </div>
        );
    },
};

export const mobile_next: Story = {
    name: 'MobileNext',
    render: () => {
        const [isOpen, setOpen] = useState(false);

        const open = boolean('open', false);
        const header = boolean('header', false);
        const headerTitle = text('header.title', '');
        const headerChildren = text('header.children', '');
        const headerMode = select('header.headerMode', ['left', 'relative', 'absolute'], 'left');
        const hasHeaderImage = boolean('header.image', false);
        const stickyFooter = boolean('footer.sticky', false);
        const footerLayout = select(
            'footer.layout',
            ['start', 'center', 'space-between', 'column'],
            'start',
        );
        const appearance = select('appearance', ['bottom', 'right'], 'bottom');
        const hasCloser = boolean('header.hasCloser', false);
        const hasBackButton = boolean('header.hasBackButton', false);
        const trim = boolean('trim', true);
        const bottomAddons = text('header.bottomAddons', '');
        const headerLeftAddons = boolean('header.leftAddons', false);
        const headerRightAddons = boolean('header.rightAddons', false);

        return (
            <div style={{ display: 'inline-block', background: 'transparent' }}>
                <Button type='button' size={40} onClick={() => setOpen(true)}>
                    Открыть
                </Button>
                <UniversalModalMobile
                    open={isOpen || open}
                    appearance={appearance}
                    onClose={() => setOpen(false)}
                >
                    {header && (
                        <HeaderMobileNext
                            title={headerTitle}
                            subtitle={text('header.subtitle', '')}
                            headerMode={headerMode}
                            image={
                                hasHeaderImage
                                    ? {
                                          src: './images/universal-modal_header-image.png',
                                          aspectRatio: number(
                                              'header.image.aspectRatio',
                                              360 / 180,
                                          ),
                                          contentPlacement: select(
                                              'header.image.contentPlacement',
                                              ['over', 'under'],
                                              'over',
                                          ),
                                      }
                                    : undefined
                            }
                            hasCloser={hasCloser}
                            hasBackButton={hasBackButton}
                            trim={trim}
                            bottomAddons={bottomAddons}
                            {...(headerLeftAddons && {
                                leftAddons: (
                                    <ButtonMobile
                                        leftAddons={<DiamondsMIcon />}
                                        size={48}
                                        view='secondary'
                                    />
                                ),
                            })}
                            {...(headerRightAddons && {
                                rightAddons: (
                                    <ButtonMobile
                                        leftAddons={<DiamondsMIcon />}
                                        size={48}
                                        view='secondary'
                                    />
                                ),
                            })}
                        >
                            {headerChildren}
                        </HeaderMobileNext>
                    )}
                    <UniversalModalMobile.Content>
                        <Content />
                    </UniversalModalMobile.Content>

                    {stickyFooter && (
                        <UniversalModalMobile.Footer sticky={stickyFooter} layout={footerLayout}>
                            <ButtonMobile size={56} view='primary'>
                                Сохранить
                            </ButtonMobile>
                            <ButtonMobile size={56} view='secondary'>
                                Отмена
                            </ButtonMobile>
                        </UniversalModalMobile.Footer>
                    )}
                </UniversalModalMobile>
            </div>
        );
    },
};

export default meta;
