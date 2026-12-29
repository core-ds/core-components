import React, { type FC } from 'react';
import ReactMarkdown from 'react-markdown';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';

import { urlTransformer } from '../../helpers/url-transformer';
import { strikethroughRemarkPlugin } from '../../remark-plugins';
import { type BaseMarkdownProps } from '../../typings';

import { useOverrides } from './use-overrides';

import styles from './index.module.css';

export const BaseMarkdown: FC<BaseMarkdownProps> = (props) => {
    const {
        children,
        className,
        dataTestId,
        platform,
        font = 'system',
        overrides,
        remarkPlugins = [],
        rehypePlugins = [],
        transformLinkUri = true,
    } = normalizeTestId(props);
    const defaultOverrides = useOverrides(platform, font);

    return (
        <div className={cn(styles.component, className)} data-test-id={dataTestId}>
            <ReactMarkdown
                remarkPlugins={[strikethroughRemarkPlugin, ...remarkPlugins]}
                rehypePlugins={rehypePlugins}
                components={{ ...defaultOverrides, ...overrides }}
                urlTransform={urlTransformer(transformLinkUri)}
            >
                {children}
            </ReactMarkdown>
        </div>
    );
};
