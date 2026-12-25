import React, { type FC, type ReactEventHandler, useEffect, useRef, useState } from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';

import styles from './index.module.css';

export const ASPECT_RATIO = 0.63;
export const DEFAULT_WIDTH = 280;
export const DEFAULT_BASE_URL = process.env.CORE_COMPONENTS_CARD_IMAGE_BASE_URL;

export type CardImageProps = {
    /**
     * Идентификатор карты
     * (например: ER, GQ, SU)
     */
    cardId?: string;

    /**
     * Какие слои показывать, через запятую без пробелов
     * (полный набор: BACKGROUND,CARD_NUMBER,CARD_HOLDER,
     * PAY_PASS,CHIP,LOGO,PAYMENT_SYSTEM,RESERVED_1,RESERVED_2,VALID_DATE)
     */
    layers?: string;

    /**
     * Ширина изображения
     */
    width?: number;

    /**
     * Скругление углов
     */
    rounded?: boolean;

    /**
     * Базовый URL сервиса с изображениями
     */
    baseUrl?: string;

    /**
     * Колбек, вызываемый при загрузке изображения
     */
    onLoad?: () => void;

    /**
     * Колбек, вызываемый при ошибке загрузки изображения
     */
    onError?: ReactEventHandler<HTMLImageElement>;

    /**
     * Дополнительный класс
     */
    className?: string;

    /**
     * Текстовое описание изображения
     */
    alt?: string;

    /**
     * Уникальный идентификатор блока
     */
    id?: string;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;
};

export const CardImage: FC<CardImageProps> = (props) => {
    const {
        cardId,
        layers = 'BACKGROUND,CARD_NUMBER,CARD_HOLDER,PAY_PASS,CHIP,LOGO,PAYMENT_SYSTEM,RESERVED_1,RESERVED_2,VALID_DATE',
        width = DEFAULT_WIDTH,
        baseUrl = DEFAULT_BASE_URL,
        rounded = true,
        alt,
        id,
        dataTestId,
        onLoad,
        onError,
        className,
    } = normalizeTestId(props);
    const [loaded, setLoaded] = useState(false);
    const image = useRef<HTMLImageElement>(null);
    const height = width * ASPECT_RATIO;

    useEffect(() => {
        setLoaded((prevLoaded) => {
            if (!prevLoaded && image.current?.complete) {
                onLoad?.();

                return true;
            }

            return prevLoaded;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleLoadedImage = () => {
        setLoaded((prevLoaded) => {
            if (!prevLoaded) {
                onLoad?.();

                return true;
            }

            return prevLoaded;
        });
    };

    const cardImageUrl = `${baseUrl}${cardId}/images?layers=${layers}&width=${width}`;
    const cardImageUrl2x = `${baseUrl}${cardId}/images?layers=${layers}&width=${width * 2}`;

    return (
        <div
            className={cn(
                styles.cardImage,
                rounded && styles.rounded,
                loaded && styles.loaded,
                className,
            )}
            style={{
                width,
                height,
            }}
            id={id}
            data-test-id={dataTestId}
        >
            {cardId && (
                <img
                    ref={image}
                    className={styles.image}
                    width={width}
                    height={height}
                    src={cardImageUrl}
                    srcSet={`${cardImageUrl2x} 2x`}
                    alt={alt}
                    role='presentation'
                    onLoad={handleLoadedImage}
                    onError={onError}
                />
            )}
        </div>
    );
};
