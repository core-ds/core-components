import React, { type FC, isValidElement } from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';

import { type OptionProps } from '../../typings';
import { BaseCheckmark } from '../base-checkmark';

import styles from './index.module.css';

export const BaseOption: FC<OptionProps> = (props) => {
    const {
        className,
        option,
        children,
        selected,
        highlighted,
        disabled,
        multiple,
        Checkmark = BaseCheckmark,
        checkmarkPosition = multiple ? 'before' : 'after',
        align = 'center',
        innerProps,
        dataTestId,
        mobile = false,
        size,
        optionsListWidth = 'content',
    } = normalizeTestId(props);
    const content = children || option.content || option.key;
    const { showCheckMark = true } = option;
    const isTextContent = !isValidElement(content);
    const showCheckmark = Checkmark && showCheckMark;

    const renderCheckmark = (position: 'before' | 'after') =>
        showCheckmark && (
            <Checkmark
                disabled={disabled}
                selected={selected}
                multiple={multiple}
                align={align}
                position={position}
            />
        );

    return (
        <div
            {...innerProps}
            className={cn(styles.option, size && styles[`size-${size}`], className, {
                [styles.highlighted]: !mobile && highlighted,
                [styles.selected]: selected,
                [styles.disabled]: disabled,
                [styles.textContent]: isTextContent,
                [styles.mobile]: mobile,
                [styles.checkmarkAfter]:
                    showCheckmark && !isTextContent && checkmarkPosition === 'after',
                [styles.checkmarkBefore]:
                    showCheckmark && !isTextContent && checkmarkPosition === 'before',
            })}
            data-test-id={dataTestId}
            aria-label={option?.value?.name}
        >
            {checkmarkPosition === 'before' && renderCheckmark('before')}

            <div
                className={cn(styles.content, {
                    [styles.textNoWrap]: !mobile && optionsListWidth === 'content',
                })}
            >
                {content}
            </div>

            {checkmarkPosition === 'after' && renderCheckmark('after')}
        </div>
    );
};
