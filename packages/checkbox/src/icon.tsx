import React, { type FC, type SVGProps } from 'react';

import { useId } from '@alfalab/hooks';

import styles from './styles/index.module.css';

interface Props extends SVGProps<SVGSVGElement> {
    withMask: boolean;
}

export const CheckIcon: FC<Props> = ({ withMask, ...props }) => {
    const maskId = useId();

    return (
        <svg
            width='10'
            height='8'
            fill='currentColor'
            xmlns='http://www.w3.org/2000/svg'
            {...props}
        >
            {withMask && (
                <defs>
                    <mask
                        id={maskId}
                        maskUnits='userSpaceOnUse'
                        x='-2'
                        y='-2'
                        width='14'
                        height='12'
                    >
                        <path
                            className={styles.maskEntering}
                            d='M0 3l3.5 3.5L10 0'
                            fill='none'
                            stroke='white'
                            strokeWidth='4'
                            pathLength='1'
                        />
                    </mask>
                </defs>
            )}
            <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M10 1.5 3.5 8 0 4.5 1.5 3l2 2 5-5L10 1.5Z'
                fillOpacity='.94'
                mask={withMask ? `url(#${maskId})` : undefined}
            />
        </svg>
    );
};
