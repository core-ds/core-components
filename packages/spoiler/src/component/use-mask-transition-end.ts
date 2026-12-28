import { type RefObject, useRef } from 'react';

import { useLayoutEffect_SAFE_FOR_SSR } from '@alfalab/hooks';

import { DEFAULT_TRANSITION_MS } from '../particles/constants';
import { type ParticleEngine } from '../particles/engine';
import { type SpoilerProps } from '../types';

/** Ждём только собственные CSS-переходы двух слоёв, а не события вложенного контента. */
const afterCssTransition = (content: HTMLElement, canvas: HTMLCanvasElement, done: () => void) => {
    const view = content.ownerDocument.defaultView;
    const media = view?.matchMedia?.('(prefers-reduced-motion: reduce)');

    if (!view || media?.matches) {
        done();

        return undefined;
    }

    let active = true;
    let timeout: number | undefined;
    let stopListening: () => void;
    const cleanup = () => {
        active = false;
        view.clearTimeout(timeout);
        stopListening();
    };
    const finish = () => {
        if (!active) return;
        cleanup();
        done();
    };
    const onMotionChange = () => {
        if (media?.matches) finish();
    };

    if (media?.addEventListener) media.addEventListener('change', onMotionChange);
    else media?.addListener(onMotionChange);
    stopListening = () => {
        if (media?.removeEventListener) media.removeEventListener('change', onMotionChange);
        else media?.removeListener(onMotionChange);
    };

    if (content.getAnimations && canvas.getAnimations) {
        const transitions = [...content.getAnimations(), ...canvas.getAnimations()].filter(
            (animation) => 'transitionProperty' in animation,
        );

        if (transitions.length) {
            // При развороте CSS сокращает новый переход, а прежний finished отклоняется.
            Promise.all(transitions.map(({ finished }) => finished.catch(() => undefined))).then(
                finish,
            );
        } else {
            finish();
        }
    } else {
        timeout = view.setTimeout(finish, DEFAULT_TRANSITION_MS);
    }

    return cleanup;
};

/** Одно уведомление после завершения обоих слоёв; прерванный переход ничего не сообщает. */
export const useMaskTransitionEnd = (
    maskVisible: boolean,
    mode: SpoilerProps['mode'],
    onEnd: SpoilerProps['onTransitionEnd'],
    engineRef: RefObject<ParticleEngine | undefined>,
    contentRef: RefObject<HTMLElement>,
    canvasRef: RefObject<HTMLCanvasElement>,
) => {
    const callback = useRef(onEnd);
    const previous = useRef(maskVisible);
    const pending = useRef(false);

    useLayoutEffect_SAFE_FOR_SSR(() => {
        callback.current = onEnd;
    }, [onEnd]);

    useLayoutEffect_SAFE_FOR_SSR(() => {
        if (previous.current !== maskVisible) {
            previous.current = maskVisible;
            pending.current = Boolean(callback.current);
        }
        const content = contentRef.current;
        const canvas = canvasRef.current;

        if (!pending.current || !content || !canvas) return undefined;
        const engine = engineRef.current;
        let particlesDone = !engine;
        let cssDone = false;
        const notify = () => {
            if (particlesDone && cssDone && pending.current) {
                pending.current = false;
                callback.current?.(maskVisible);
            }
        };
        const stopParticles = engine?.whenSettled(() => {
            particlesDone = true;
            notify();
        });
        const stopCss = afterCssTransition(content, canvas, () => {
            cssDone = true;
            notify();
        });

        return () => {
            stopParticles?.();
            stopCss?.();
        };
    }, [maskVisible, mode, engineRef, contentRef, canvasRef]);
};
