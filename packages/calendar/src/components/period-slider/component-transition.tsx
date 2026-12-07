import React, { type FC, type ReactElement } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

import { type usePeriodTransition } from './usePeriodTransition';

import styles from './component-transition.module.css';

type Props = {
    transitionKey: string;
    nodeRef: ReturnType<typeof usePeriodTransition>['nodeRef'];
    children: ReactElement;
};

export const ComponentTransition: FC<Props> = (props) => {
    const { transitionKey, nodeRef, children } = props;

    return (
        <TransitionGroup component={null}>
            <CSSTransition
                key={transitionKey}
                timeout={300}
                classNames={{
                    enter: styles.daysEnter,
                    enterActive: styles.daysEnterActive,
                    exit: styles.daysExit,
                    exitActive: styles.daysExitActive,
                }}
                nodeRef={nodeRef}
            >
                {children}
            </CSSTransition>
        </TransitionGroup>
    );
};
