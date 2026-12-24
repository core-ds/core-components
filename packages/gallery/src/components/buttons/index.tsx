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
import { PauseCompactMIcon } from '@alfalab/icons-glyph/PauseCompactMIcon';
import { PlayCompactMIcon } from '@alfalab/icons-glyph/PlayCompactMIcon';
import { ArrowDownLineDownLine20Icon } from '@alfalab/icons-glyph-26/ArrowDownLineDownLine20Icon';
import { ArrowLeftLine24Icon } from '@alfalab/icons-glyph-26/ArrowLeftLine24Icon';
import { ArrowsInLine20Icon } from '@alfalab/icons-glyph-26/ArrowsInLine20Icon';
import { ArrowsOutLine20Icon } from '@alfalab/icons-glyph-26/ArrowsOutLine20Icon';
import { CrossIncLine20Icon } from '@alfalab/icons-glyph-26/CrossIncLine20Icon';
import { ShareLine20Icon } from '@alfalab/icons-glyph-26/ShareLine20Icon';
import { SoundCrossLine20Icon } from '@alfalab/icons-glyph-26/SoundCrossLine20Icon';
import { SoundLine20Icon } from '@alfalab/icons-glyph-26/SoundLine20Icon';

import { GalleryContext } from '../../context';
import { type GalleryCustomButton } from '../../types';
import { downloadFile, isVideo } from '../../utils';

import styles from './index.module.css';

export const GalleryIconButton = forwardRef<
    HTMLButtonElement,
    IconButtonProps & { navigation?: boolean }
>(({ className, navigation, ...props }, ref) => (
    <IconButton
        {...props}
        ref={ref}
        size={40}
        className={cn(styles.iconButton, { [styles.navigation]: navigation }, className)}
    />
));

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
            icon={ArrowsOutLine20Icon}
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

export const BackArrow: FC<Props> = ({ buttonRef, className, ...restProps }) => (
    <GalleryIconButton
        {...restProps}
        ref={buttonRef}
        icon={ArrowLeftLine24Icon}
        className={cn(styles.backArrow, className)}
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
            icon={ArrowsInLine20Icon}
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
            icon={SoundLine20Icon}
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
            icon={SoundCrossLine20Icon}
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
        icon: ArrowDownLineDownLine20Icon,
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

    const iconButton = (
        <GalleryIconButton {...props} icon={ShareLine20Icon} aria-label='Поделиться' />
    );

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
    <GalleryIconButton {...props} icon={CrossIncLine20Icon} aria-label='Закрыть' />
);
