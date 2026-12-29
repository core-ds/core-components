import React, { type ComponentProps, forwardRef } from 'react';
import mergeRefs from 'react-merge-refs';
import cn from 'classnames';

import {
    type AnchorProps,
    type ButtonProps,
} from '@alfalab/core-components-button/shared/base-button/pure-types';
import { type NoStyleButtonProps } from '@alfalab/core-components-button/shared/base-button/types';
import {
    passCustomProps,
    PolymorphicA,
    PolymorphicButton,
} from '@alfalab/core-components-polymorphic';
import { getDirectTestId, normalizeTestId } from '@alfalab/core-components-shared';

function isAnchorProps(props: NoStyleButtonProps): props is AnchorProps {
    return Boolean(props.href);
}

export const NoStyleButton = forwardRef<HTMLElement, NoStyleButtonProps>((props, ref) => {
    const directId = getDirectTestId(props);
    const {
        customProps,
        as: PolymorphicComponent,
        Component = props.href ? 'a' : 'button',
        dataTestId,
        disabled,
        PComponent,
        ...restProps
    } = normalizeTestId(props);
    const RenderComponent =
        PolymorphicComponent ??
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
        (Component as Extract<typeof Component, typeof PolymorphicComponent>);
    const sharedProps = { 'data-test-id': directId ?? dataTestId };

    if (isAnchorProps(restProps)) {
        const {
            target,
            rel = target === '_blank' ? 'noreferrer noopener' : undefined,
            onClick,
            className,
            disabledClassName,
            href,
            ...restAnchorProps
        } = restProps;
        const handleClick: typeof onClick = (event) => {
            if (disabled) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                onClick?.(event);
            }
        };
        const hrefProps =
            RenderComponent === PolymorphicComponent || typeof Component === 'string'
                ? { href }
                : { to: href };

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
        const Anchor = (PComponent as typeof PolymorphicA) ?? PolymorphicA;

        return (
            <Anchor
                {...sharedProps}
                {...restAnchorProps}
                {...hrefProps}
                {...passCustomProps(customProps)}
                as={
                    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
                    RenderComponent as Extract<
                        typeof RenderComponent,
                        ComponentProps<typeof Anchor>['as']
                    >
                }
                ref={mergeRefs([ref])}
                className={cn(className, disabled && disabledClassName)}
                aria-disabled={disabled}
                target={target}
                rel={rel}
                onClick={handleClick}
            />
        );
    }
    const buttonProps = restProps as ButtonProps;
    const { type = 'button', onClick, disabledClassName, ...restButtonProps } = buttonProps;
    const handleClick: typeof onClick = (event) => {
        if (disabled) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            onClick?.(event);
        }
    };

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
    const Button = (PComponent as typeof PolymorphicButton) ?? PolymorphicButton;

    return (
        <Button
            {...sharedProps}
            {...restButtonProps}
            {...passCustomProps(customProps)}
            as={
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
                RenderComponent as Extract<
                    typeof RenderComponent,
                    ComponentProps<typeof Button>['as']
                >
            }
            ref={mergeRefs([ref])}
            disabled={disabled}
            type={type}
            onClick={handleClick}
        />
    );
});
