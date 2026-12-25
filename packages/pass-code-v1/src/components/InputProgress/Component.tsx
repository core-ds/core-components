/* eslint-disable react/no-array-index-key */
import React, { useRef } from 'react';
import { CSSTransition } from 'react-transition-group';
import cn from 'classnames';

import { getDataTestId, normalizeTestId } from '@alfalab/core-components-shared';

import styles from './index.module.css';
import transitions from './transitions.module.css';

export type InputProgressProps = {
    maxCodeLength: number;
    codeLength?: number;
    error: boolean;
    value?: string;
    dataTestId?: string;
};

const TRANSITION_DURATION = 150;

export const InputProgress: React.FC<InputProgressProps> = (props) => {
    const { value = '', maxCodeLength, codeLength, error, dataTestId } = normalizeTestId(props);
    const nodeRef = useRef<HTMLDivElement>(null);

    return (
        <div
            className={cn(styles.component, { [transitions.shake]: error })}
            data-test-id={getDataTestId(dataTestId, 'input-progress')}
        >
            {codeLength
                ? new Array(codeLength).fill(null).map((_, i) => {
                      const filled = Boolean(value[i]);

                      return (
                          <div
                              key={i}
                              className={cn(styles.dot, {
                                  [styles.error]: filled && error,
                                  [styles.filled]: filled,
                              })}
                          />
                      );
                  })
                : new Array(maxCodeLength).fill(null).map((_, i) => (
                      <CSSTransition
                          key={i}
                          in={Boolean(value[i])}
                          timeout={TRANSITION_DURATION}
                          classNames={transitions}
                          unmountOnExit={true}
                          nodeRef={nodeRef}
                      >
                          <div
                              ref={nodeRef}
                              className={cn(styles.dot, styles.filled, { [styles.error]: error })}
                          />
                      </CSSTransition>
                  ))}
        </div>
    );
};
