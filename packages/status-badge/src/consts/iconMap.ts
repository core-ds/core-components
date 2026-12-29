import { CheckmarkCompactSIcon } from '@alfalab/icons-glyph/CheckmarkCompactSIcon';
import { ClockHandsCompactSIcon } from '@alfalab/icons-glyph/ClockHandsCompactSIcon';
import { CrossCompactSIcon } from '@alfalab/icons-glyph/CrossCompactSIcon';
import { ExclamationCompactSIcon } from '@alfalab/icons-glyph/ExclamationCompactSIcon';
import { InformationCompactSIcon } from '@alfalab/icons-glyph/InformationCompactSIcon';
import { StopBrickSIcon } from '@alfalab/icons-glyph/StopBrickSIcon';
import { CheckmarkDecLine20Icon } from '@alfalab/icons-glyph-26/CheckmarkDecLine20Icon';
import { CheckmarkDecLine24Icon } from '@alfalab/icons-glyph-26/CheckmarkDecLine24Icon';
import { ClockHandsLine20Icon } from '@alfalab/icons-glyph-26/ClockHandsLine20Icon';
import { ClockHandsLine24Icon } from '@alfalab/icons-glyph-26/ClockHandsLine24Icon';
import { CrossDecLine20Icon } from '@alfalab/icons-glyph-26/CrossDecLine20Icon';
import { CrossDecLine24Icon } from '@alfalab/icons-glyph-26/CrossDecLine24Icon';
import { ExclamationDecLine20Icon } from '@alfalab/icons-glyph-26/ExclamationDecLine20Icon';
import { ExclamationDecLine24Icon } from '@alfalab/icons-glyph-26/ExclamationDecLine24Icon';
import { InformationDecLine20Icon } from '@alfalab/icons-glyph-26/InformationDecLine20Icon';
import { InformationDecLine24Icon } from '@alfalab/icons-glyph-26/InformationDecLine24Icon';
import { StopBrickDecLine20Icon } from '@alfalab/icons-glyph-26/StopBrickDecLine20Icon';
import { StopBrickDecLine24Icon } from '@alfalab/icons-glyph-26/StopBrickDecLine24Icon';

import {
    type StatusBadgeIcon,
    type StatusBadgeSizes,
    type StatusBadgeViews,
} from '../types/statusBadgePropTypes';

export type IconMap = Record<
    StatusBadgeViews,
    Record<NonNullable<StatusBadgeSizes>, StatusBadgeIcon>
>;

export const ICON_MAP: IconMap = {
    'positive-checkmark': {
        16: CheckmarkCompactSIcon,
        20: CheckmarkDecLine20Icon,
        24: CheckmarkDecLine24Icon,
        32: CheckmarkDecLine24Icon,
        40: CheckmarkDecLine24Icon,
    },
    'negative-cross': {
        16: CrossCompactSIcon,
        20: CrossDecLine20Icon,
        24: CrossDecLine24Icon,
        32: CrossDecLine24Icon,
        40: CrossDecLine24Icon,
    },
    'negative-alert': {
        16: ExclamationCompactSIcon,
        20: ExclamationDecLine20Icon,
        24: ExclamationDecLine24Icon,
        32: ExclamationDecLine24Icon,
        40: ExclamationDecLine24Icon,
    },
    'negative-block': {
        16: StopBrickSIcon,
        20: StopBrickDecLine20Icon,
        24: StopBrickDecLine24Icon,
        32: StopBrickDecLine24Icon,
        40: StopBrickDecLine24Icon,
    },
    'attention-alert': {
        16: ExclamationCompactSIcon,
        20: ExclamationDecLine20Icon,
        24: ExclamationDecLine24Icon,
        32: ExclamationDecLine24Icon,
        40: ExclamationDecLine24Icon,
    },
    'neutral-information': {
        16: InformationCompactSIcon,
        20: InformationDecLine20Icon,
        24: InformationDecLine24Icon,
        32: InformationDecLine24Icon,
        40: InformationDecLine24Icon,
    },
    'neutral-operation': {
        16: ClockHandsCompactSIcon,
        20: ClockHandsLine20Icon,
        24: ClockHandsLine24Icon,
        32: ClockHandsLine24Icon,
        40: ClockHandsLine24Icon,
    },
    'neutral-cross': {
        16: CrossCompactSIcon,
        20: CrossDecLine20Icon,
        24: CrossDecLine24Icon,
        32: CrossDecLine24Icon,
        40: CrossDecLine24Icon,
    },
};
