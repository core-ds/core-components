import React, { type FC, useContext } from 'react';

import { TypographyText, TypographyTitle } from '@alfalab/core-components-typography';

import { GalleryContext } from '../../context';
import { splitFilename } from '../../utils';

import styles from './index.module.css';

export type HeaderInfoBlockProps = {
    filename?: string;
    description?: string;
};

export const HeaderInfoBlock: FC<HeaderInfoBlockProps> = ({ filename, description }) => {
    const { inverted } = useContext(GalleryContext);
    const [head, tail] = splitFilename(filename ?? '');
    const titleColor = inverted ? 'static-primary-dark' : 'static-primary-light';

    return (
        <div className={styles.info}>
            {filename !== undefined && (
                <TypographyTitle
                    tag='h2'
                    className={styles.filenameContainer}
                    view='small'
                    font='system'
                    color={titleColor}
                    aria-label={filename}
                >
                    <span className={styles.filenameHead}>{head}</span>
                    <span className={styles.filenameTail}>{tail}</span>
                </TypographyTitle>
            )}

            {description ? (
                <TypographyText
                    className={styles.description}
                    tag='div'
                    view='primary-medium'
                    color={inverted ? 'static-secondary-dark' : 'static-secondary-light'}
                >
                    {description}
                </TypographyText>
            ) : null}
        </div>
    );
};
