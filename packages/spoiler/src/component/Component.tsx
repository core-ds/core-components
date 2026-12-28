import React, { forwardRef, useMemo } from 'react';
import mergeRefs from 'react-merge-refs';
import cn from 'classnames';

import { useLayoutEffect_SAFE_FOR_SSR } from '@alfalab/hooks';

import { useParticles } from '../particles/use-particles';
import { type SpoilerProps } from '../types';

import { useMaskTransitionEnd } from './use-mask-transition-end';

import defaultColors from '../styles/default.module.css';
import styles from '../styles/index.module.css';
import invertedColors from '../styles/inverted.module.css';

const colorStyles = { default: defaultColors, inverted: invertedColors };

/** Накладывает маску, не меняя размеров содержимого и не управляя взаимодействием с ним. */
export const Spoiler = forwardRef<HTMLElement, SpoilerProps>(
    (
        {
            children,
            in: maskVisible,
            onTransitionEnd,
            mode = 'text',
            expandOnHover = true,
            repelParticlesOnHover = true,
            colors = 'default',
            className,
            dataTestId,
            ...restProps
        },
        ref,
    ) => {
        const Container = mode === 'element' ? 'div' : 'span';
        const { rootRef, contentRef, anchorRef, canvasRef, engineRef, ready } = useParticles({
            mode,
            open: !maskVisible,
            colors,
            expandOnHover,
            repelParticlesOnHover,
        });
        const mergedRef = useMemo(() => mergeRefs([rootRef, ref]), [rootRef, ref]);

        useLayoutEffect_SAFE_FOR_SSR(() => {
            // React 16–19 по-разному обрабатывают inert, поэтому устанавливаем атрибут в DOM.
            const content = contentRef.current;

            content?.toggleAttribute('inert', maskVisible);
            content?.toggleAttribute('data-native-inert', 'inert' in content);
        }, [maskVisible, mode, contentRef]);

        useMaskTransitionEnd(maskVisible, mode, onTransitionEnd, engineRef, contentRef, canvasRef);

        const canvas = (
            <canvas
                ref={canvasRef}
                className={cn(styles.canvas, colorStyles[colors].canvas)}
                data-spoiler-canvas=''
                aria-hidden='true'
            />
        );

        return (
            <Container
                {...restProps}
                ref={mergedRef}
                className={cn(styles.component, colorStyles[colors].fallback, className, {
                    [styles.element]: mode === 'element',
                })}
                data-ready={ready}
                data-colors={colors}
                data-test-id={dataTestId}
                data-state={maskVisible ? 'hidden' : 'revealed'}
            >
                <Container
                    // В обоих режимах ref указывает на фактический узел содержимого.
                    ref={contentRef as React.RefObject<HTMLDivElement>}
                    className={styles.content}
                    data-spoiler-content=''
                    aria-hidden={maskVisible || undefined}
                >
                    {children}
                </Container>
                {mode === 'text' ? (
                    <span
                        ref={anchorRef}
                        className={styles.anchor}
                        data-spoiler-anchor=''
                        aria-hidden='true'
                    >
                        {canvas}
                    </span>
                ) : (
                    canvas
                )}
            </Container>
        );
    },
);

Spoiler.displayName = 'Spoiler';
