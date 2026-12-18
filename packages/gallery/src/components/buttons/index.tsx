import React, {
    type ComponentProps,
    type FC,
    forwardRef,
    type MutableRefObject,
    useContext,
} from 'react';
import cn from 'classnames';

import { IconButton, type IconButtonProps } from '@alfalab/core-components-icon-button';
import { useIsDesktop } from '@alfalab/core-components-mq';
import { TooltipDesktop } from '@alfalab/core-components-tooltip/desktop';
import { ArrowLeftMIcon } from '@alfalab/icons-glyph/ArrowLeftMIcon';
import { ArrowsInwardMIcon } from '@alfalab/icons-glyph/ArrowsInwardMIcon';
import { ArrowsOutwardMIcon } from '@alfalab/icons-glyph/ArrowsOutwardMIcon';
import { CrossMIcon } from '@alfalab/icons-glyph/CrossMIcon';
import { PauseCompactMIcon } from '@alfalab/icons-glyph/PauseCompactMIcon';
import { PlayCompactMIcon } from '@alfalab/icons-glyph/PlayCompactMIcon';
import { PointerDownMIcon } from '@alfalab/icons-glyph/PointerDownMIcon';
import { ShareMIcon } from '@alfalab/icons-glyph/ShareMIcon';
import { SoundCrossMIcon } from '@alfalab/icons-glyph/SoundCrossMIcon';
import { SoundMIcon } from '@alfalab/icons-glyph/SoundMIcon';

import { GalleryContext } from '../../context';
import { type GalleryCustomButton } from '../../types';
import { downloadFile, isVideo } from '../../utils';

import styles from './index.module.css';

export const GalleryIconButton = forwardRef<
    HTMLButtonElement,
    IconButtonProps & { navigation?: boolean }
>(({ className, navigation, ...props }, ref) => {
    const { view } = useContext(GalleryContext);

    return (
        <IconButton
            {...props}
            ref={ref}
            size={40}
            className={cn(
                styles.iconButton,
                { [styles.mobile]: view === 'mobile', [styles.navigation]: navigation },
                className,
            )}
        />
    );
});

GalleryIconButton.displayName = 'GalleryIconButton';

const GalleryTooltip: FC<ComponentProps<typeof TooltipDesktop>> = (props) => {
    const { inverted } = useContext(GalleryContext);

    return <TooltipDesktop {...props} colors={inverted ? 'default' : 'inverted'} />;
};

type Props = Omit<IconButtonProps, 'icon' | 'colors'> & {
    buttonRef?: MutableRefObject<HTMLButtonElement | null>;
    download?: string | boolean;
};

type CustomButtonProps = GalleryCustomButton & Props;

export const Fullscreen: FC<Props> = ({ buttonRef, ...restProps }) => {
    const isDesktop = useIsDesktop();

    const iconButton = (
        <GalleryIconButton
            {...restProps}
            ref={buttonRef}
            icon={ArrowsOutwardMIcon}
            aria-label='Открыть в полноэкранном режиме'
        />
    );

    return isDesktop ? (
        <GalleryTooltip
            view='hint'
            trigger='hover'
            position='bottom'
            content='Открыть в полноэкранном режиме'
            fallbackPlacements={['bottom-end']}
        >
            {iconButton}
        </GalleryTooltip>
    ) : (
        iconButton
    );
};

export const BackArrow: FC<Props> = ({ buttonRef, ...restProps }) => (
    <GalleryIconButton
        {...restProps}
        ref={buttonRef}
        icon={ArrowLeftMIcon}
        aria-label='Вернуться назад'
    />
);

export const Play: FC<Props> = ({ buttonRef, className, ...restProps }) => (
    <GalleryIconButton
        {...restProps}
        ref={buttonRef}
        icon={PlayCompactMIcon}
        aria-label='Проиграть видео'
        className={className}
    />
);

export const Pause: FC<Props> = ({ buttonRef, className, ...restProps }) => (
    <GalleryIconButton
        {...restProps}
        ref={buttonRef}
        icon={PauseCompactMIcon}
        aria-label='Поставить паузу на видео'
        className={className}
    />
);

export const ExitFullscreen: FC<Props> = ({ buttonRef, ...restProps }) => {
    const isDesktop = useIsDesktop();

    const iconButton = (
        <GalleryIconButton
            {...restProps}
            ref={buttonRef}
            icon={ArrowsInwardMIcon}
            aria-label='Выйти из полноэкранного режима'
        />
    );

    return isDesktop ? (
        <GalleryTooltip
            view='hint'
            trigger='hover'
            position='bottom'
            content='Выйти из полноэкранного режима'
            fallbackPlacements={['bottom-end']}
        >
            {iconButton}
        </GalleryTooltip>
    ) : (
        iconButton
    );
};

export const MuteVideo: FC<Props> = ({ buttonRef, className, ...restProps }) => {
    const isDesktop = useIsDesktop();

    const iconButton = (
        <GalleryIconButton
            {...restProps}
            ref={buttonRef}
            icon={SoundMIcon}
            aria-label='Выключить звук'
        />
    );

    return isDesktop ? (
        <GalleryTooltip
            view='hint'
            trigger='hover'
            position='bottom'
            content='Выключить звук'
            fallbackPlacements={['bottom-end']}
            targetClassName={className}
        >
            {iconButton}
        </GalleryTooltip>
    ) : (
        iconButton
    );
};

export const UnmuteVideo: FC<Props> = ({ buttonRef, className, ...restProps }) => {
    const isDesktop = useIsDesktop();

    const iconButton = (
        <GalleryIconButton
            {...restProps}
            ref={buttonRef}
            icon={SoundCrossMIcon}
            aria-label='Включить звук'
        />
    );

    return isDesktop ? (
        <GalleryTooltip
            view='hint'
            trigger='hover'
            position='bottom'
            content='Включить звук'
            fallbackPlacements={['bottom-end']}
            targetClassName={className}
        >
            {iconButton}
        </GalleryTooltip>
    ) : (
        iconButton
    );
};

export const Download: FC<Props & { href?: string }> = ({ href, ...props }) => {
    const isDesktop = useIsDesktop();

    const handleMobileVideoDownload = async (e: React.MouseEvent) => {
        e.preventDefault();

        if (!href) return;

        const fileName = props.download?.toString() || 'video';
        const fileType = isVideo(href) ? 'video/*' : undefined;

        await downloadFile({
            url: href,
            fileName,
            fileType,
        });
    };

    const iconButtonProps = {
        ...props,
        icon: PointerDownMIcon,
        'aria-label': 'Скачать' as const,
    };

    const iconButton =
        !isDesktop && isVideo(href) ? (
            <GalleryIconButton {...iconButtonProps} onClick={handleMobileVideoDownload} />
        ) : (
            <GalleryIconButton {...iconButtonProps} href={href} />
        );

    return isDesktop ? (
        <GalleryTooltip
            view='hint'
            trigger='hover'
            position='bottom'
            content='Скачать'
            fallbackPlacements={['bottom-end']}
        >
            {iconButton}
        </GalleryTooltip>
    ) : (
        iconButton
    );
};

export const Share: FC<Props> = (props) => {
    const isDesktop = useIsDesktop();

    const iconButton = <GalleryIconButton {...props} icon={ShareMIcon} aria-label='Поделиться' />;

    return isDesktop ? (
        <GalleryTooltip
            view='hint'
            trigger='hover'
            position='bottom'
            content='Поделиться'
            fallbackPlacements={['bottom-end']}
        >
            {iconButton}
        </GalleryTooltip>
    ) : (
        iconButton
    );
};

export const CustomButton: FC<CustomButtonProps> = ({ text, icon, ...restProps }) => {
    const isDesktop = useIsDesktop();

    const iconButton = <GalleryIconButton {...restProps} icon={icon} aria-label={text} />;

    return isDesktop ? (
        <TooltipDesktop
            trigger='hover'
            position='bottom'
            content={text}
            fallbackPlacements={['bottom-end']}
        >
            {iconButton}
        </TooltipDesktop>
    ) : (
        iconButton
    );
};

export const Exit: FC<Props> = (props) => (
    <GalleryIconButton {...props} icon={CrossMIcon} aria-label='Закрыть' />
);
