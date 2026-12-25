import React, { type FC } from 'react';
import cn from 'classnames';

import { getDataTestId, normalizeTestId } from '@alfalab/core-components-shared';

import { ImageCard, Overlay, Text } from '../components';
import { WIDTH_TO_SIZE } from '../consts';
import { type SingleCommonProps } from '../typings';

import styles from './index.module.css';

export const Single: FC<SingleCommonProps> = (props) => {
    const {
        size = 164,
        icon: Icon,
        cardId,
        layers,
        baseUrl,
        imageProps,
        shadow,
        iconColor,
        backgroundColor,
        borderColor,
        textColor,
        overlayProps = { colors: 'default', visible: false },
        eyeButton,
        cardholderNameUppercase,
        cardholderName,
        numberOfСards,
        numberOfCards = numberOfСards,
        align,
        cardNumber,
        className,
        contentAddons,
        contentAddonsProps,
        onEyeIconClick,
        dataTestId,
        stateType = false,
    } = normalizeTestId(props);
    const hasContent = Boolean(cardNumber || cardholderName || numberOfCards);
    const showContent = hasContent && size !== 16 && !contentAddons;

    return (
        <div
            className={cn(
                styles.component,
                styles[`size-${size}`],
                stateType && styles[stateType],
                className,
            )}
            style={{
                width: WIDTH_TO_SIZE[size],
                height: size,
                boxShadow: shadow,
                backgroundColor,
            }}
            data-test-id={dataTestId}
        >
            {Icon && <Icon color={iconColor} className={styles.icon} />}
            <Overlay colors={overlayProps.colors} visible={overlayProps.visible} />

            {borderColor && (
                <div
                    className={cn(styles.border)}
                    style={{ boxShadow: `inset 0 0 0 1px ${borderColor}` }}
                />
            )}

            <ImageCard
                width={WIDTH_TO_SIZE[size]}
                height={size}
                cardId={cardId}
                layers={layers}
                baseUrl={baseUrl}
                imageProps={imageProps}
                numberOfCards={numberOfCards}
            />

            {showContent && (
                <Text
                    cardNumber={cardNumber}
                    eyeButton={eyeButton}
                    cardholderNameUppercase={cardholderNameUppercase}
                    cardholderName={cardholderName}
                    numberOfCards={numberOfCards}
                    align={align}
                    size={size}
                    onEyeIconClick={onEyeIconClick}
                    dataTestId={getDataTestId(dataTestId, 'user-info')}
                    textColor={textColor}
                />
            )}

            {contentAddons && (
                <div
                    {...contentAddonsProps}
                    className={cn(styles.contentAddons, contentAddonsProps?.className)}
                >
                    {contentAddons}
                </div>
            )}
            {stateType && <div className={cn(styles.state, styles.hover)} />}
            {stateType && <div className={cn(styles.state, styles.active)} />}
        </div>
    );
};
