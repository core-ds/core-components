import React, {
    type MouseEvent,
    type ReactEventHandler,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';
import cn from 'classnames';
import type Hls from 'hls.js';

import { Circle } from '@alfalab/core-components-icon-view/circle';
import PlayCompactMIcon from '@alfalab/icons-glyph/PlayCompactMIcon';

import { GalleryContext } from '../../../context';
import { BottomButton } from '../../bottom-button';
import { Subtitles } from '../../subtitles';

import styles from './index.module.css';

type Props = {
    url: string;
    index: number;
    isActive: boolean;
    className?: string;
};

export const Video = ({ url, index, className, isActive }: Props) => {
    const [videoLoaded, setVideoLoaded] = useState(false);
    const playerRef = useRef<HTMLVideoElement>(null);
    const timer = useRef<ReturnType<typeof setTimeout>>();
    const [hlsSupported, setHlsSupported] = useState<boolean>(true);
    const abortController = useRef(new AbortController());
    const [videoError, setVideoError] = useState(false);

    const {
        setImageMeta,
        mutedVideo,
        view,
        playingVideo,
        setPlayingVideo,
        setHideNavigation,
        getCurrentImage,
    } = useContext(GalleryContext);

    const isMobile = view === 'mobile';
    const isDesktop = view === 'desktop';
    const isHls = url.endsWith('.m3u8');
    const nativeSource = !isHls || !hlsSupported ? url : undefined;
    const canStartPlayback = Boolean(nativeSource) || videoLoaded;

    const image = getCurrentImage();

    useEffect(() => {
        setImageMeta({ player: playerRef }, index);
        /* eslint-disable-next-line react-hooks/exhaustive-deps */
    }, [index]);

    const loadHlsLibrary = useCallback(
        async (attempt = 1, maxAttempts = 3): Promise<typeof Hls | null> => {
            try {
                const { default: HlsLib } = await import(
                    /* webpackChunkName: "hls-js-gallery" */ 'hls.js'
                );

                return HlsLib;
            } catch {
                if (attempt < maxAttempts) {
                    /* Экспоненциальная задержка ретрая: 300ms, 600ms, 1200ms */
                    await new Promise<void>((resolve) => {
                        setTimeout(
                            () => {
                                resolve();
                            },
                            300 * 2 ** (attempt - 1),
                        );
                    });

                    return loadHlsLibrary(attempt + 1, maxAttempts);
                }

                setHlsSupported(false);
                setImageMeta({ player: { current: null }, broken: true }, index);

                return null;
            }
        },
        [setImageMeta, index],
    );

    useEffect(() => () => abortController.current.abort(), []);

    useEffect(() => {
        const video = playerRef.current;

        if (!video) {
            return;
        }

        const { signal } = abortController.current;

        const handleCanPlay = () => {
            setVideoLoaded(true);
            setVideoError(false);
            setImageMeta(
                {
                    player: playerRef,
                    width: video.videoWidth || 1920,
                    height: video.videoHeight || 1080,
                    loaded: true,
                },
                index,
            );
        };

        const handleError = () => {
            setVideoError(true);
            setVideoLoaded(false);
            setImageMeta({ player: { current: null }, broken: true, loaded: true }, index);
        };

        const handleLoadStart = () => {
            setVideoLoaded(false);
            setVideoError(false);
        };

        video.addEventListener('canplay', handleCanPlay, { signal });
        video.addEventListener('error', handleError, { signal });
        video.addEventListener('loadstart', handleLoadStart, { signal });
    }, [setImageMeta, index]);

    useEffect(() => {
        let hls: Hls | null = null;
        let cancelled = false;

        const initHls = async () => {
            try {
                const HlsLib = await loadHlsLibrary();

                if (cancelled || !HlsLib || !playerRef.current) {
                    return;
                }

                if (!HlsLib.isSupported()) {
                    setHlsSupported(false);

                    return;
                }

                hls = new HlsLib();

                hls.on(HlsLib.Events.ERROR, (_, data) => {
                    if (data.fatal && hls) {
                        switch (data.type) {
                            case HlsLib.ErrorTypes.MEDIA_ERROR:
                                hls.recoverMediaError();
                                break;
                            case HlsLib.ErrorTypes.NETWORK_ERROR:
                                setImageMeta({ player: { current: null }, broken: true }, index);
                                break;
                            default:
                                hls.destroy();
                                break;
                        }
                    }
                });

                hls.loadSource(url);

                if (playerRef.current) {
                    hls.attachMedia(playerRef.current);
                    hls.subtitleDisplay = false;
                }
            } catch {
                setHlsSupported(false);
                setImageMeta({ player: { current: null }, broken: true }, index);
            }
        };

        if (isHls) {
            initHls();
        }

        return () => {
            cancelled = true;
            if (hls) {
                hls.destroy();
            }
            if (timer.current) {
                clearTimeout(timer.current);
            }
        };
        /* eslint-disable-next-line react-hooks/exhaustive-deps */
    }, [url, index, isHls]);

    useEffect(() => {
        const player = playerRef.current;

        if (!player) {
            return undefined;
        }

        if (!isActive || !playingVideo) {
            player.pause();

            if (!isActive) {
                player.currentTime = 0;
            }

            return undefined;
        }

        if (!canStartPlayback) {
            return undefined;
        }

        let cancelled = false;

        player.play().catch(() => {
            if (!cancelled) {
                setPlayingVideo(false);
            }
        });

        return () => {
            cancelled = true;
        };
    }, [isActive, playingVideo, canStartPlayback, nativeSource, setPlayingVideo]);

    useEffect(() => {
        const { signal } = abortController.current;

        const handleSpacePress = (e: KeyboardEvent) => {
            const { target } = e;
            const isControl = target instanceof Element && target.closest('button, a[href]');

            if ((e.key === ' ' || e.code === 'Space') && isActive && !isControl) {
                e.preventDefault();
                e.stopPropagation();
                if (playingVideo) {
                    setPlayingVideo(false);
                } else {
                    setPlayingVideo(true);
                }
            }
        };

        document.addEventListener('keydown', handleSpacePress, { signal });
    }, [isActive, playingVideo, setPlayingVideo]);

    const handleWrapperClick = (e: MouseEvent) => {
        e.stopPropagation();

        if (isMobile) {
            setHideNavigation(false);

            if (playingVideo) {
                if (timer.current) {
                    clearTimeout(timer.current);
                }
                timer.current = setTimeout(() => {
                    setHideNavigation(true);
                }, 3000);
            }
        } else {
            setPlayingVideo(!playingVideo);
        }
    };

    const handleBottomButtonClick = useCallback(
        (e: MouseEvent) => {
            e.stopPropagation();
            if (image?.bottomButton) {
                image.bottomButton.onClick(e);
            }
        },
        [image?.bottomButton],
    );

    const onPlay: ReactEventHandler<HTMLVideoElement> = () => {
        image?.onPlay?.();

        if (timer.current) {
            clearTimeout(timer.current);
        }

        timer.current = setTimeout(() => {
            setHideNavigation(true);
        }, 3000);
    };

    const onPause: ReactEventHandler<HTMLVideoElement> = () => {
        image?.onPause?.();

        if (timer.current) {
            clearTimeout(timer.current);
            timer.current = undefined;
        }

        setHideNavigation(false);
    };

    return (
        <div
            aria-hidden={true}
            onClick={handleWrapperClick}
            data-content-area='true'
            className={cn(styles.videoWrapper, {
                [styles.loading]: !videoLoaded && !videoError,
                [styles.mobileWrapper]: isMobile,
            })}
        >
            <video
                onPlay={onPlay}
                onPause={onPause}
                ref={playerRef}
                playsInline={true}
                muted={mutedVideo}
                loop={true}
                preload={isActive ? 'auto' : 'metadata'}
                src={nativeSource}
                className={cn(styles.video, { [styles.mobile]: view === 'mobile' }, className)}
            >
                <track kind='captions' />
            </video>
            {isDesktop && !playingVideo && videoLoaded && (
                <div className={styles.videoButton}>
                    <Circle size={64} shapeClassName={styles.iconShape}>
                        <PlayCompactMIcon className={styles.icon} />
                    </Circle>
                </div>
            )}
            {isDesktop && <Subtitles />}
            {isDesktop && image?.bottomButton && videoLoaded && (
                <BottomButton
                    bottomButton={image.bottomButton}
                    onClick={handleBottomButtonClick}
                    className={styles.bottomButton}
                />
            )}
        </div>
    );
};
