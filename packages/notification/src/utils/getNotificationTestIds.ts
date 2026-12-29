import { getDataTestId } from '@alfalab/core-components-shared';

export function getNotificationTestIds(dataTestId: string) {
    return {
        container: dataTestId,
        badge: getDataTestId(dataTestId, 'badge'),
        component: getDataTestId(dataTestId, 'component'),
    };
}
