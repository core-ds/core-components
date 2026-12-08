import React, { type FC, type ReactElement } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import cn from 'classnames';

import { type usePeriodTransition } from '../period-slider/usePeriodTransition';

import styles from './index.module.css';

type Props = {
    transitionKey: string;
    nodeRef: ReturnType<typeof usePeriodTransition>['nodeRef'];
    exitClassName?: string;
    children: ReactElement;
};

export const Transition: FC<Props> = (props) => {
    const { transitionKey, nodeRef, exitClassName, children } = props;

    return (
        <TransitionGroup component={null}>
            <CSSTransition
                key={transitionKey}
                timeout={300}
                classNames={{
                    enter: styles.enter,
                    enterActive: styles.enterActive,
                    exit: cn(styles.exit, exitClassName),
                    exitActive: styles.exitActive,
                }}
                nodeRef={nodeRef}
            >
                {children}
            </CSSTransition>
        </TransitionGroup>
    );
};
