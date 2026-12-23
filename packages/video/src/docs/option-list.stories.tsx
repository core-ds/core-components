import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { OptionList } from '@alfalab/core-components-video/components/controls/option-list';
import { CommentWithTextLineMIcon } from '@alfalab/icons-glyph/CommentWithTextLineMIcon';
import { SettingsLineMIcon } from '@alfalab/icons-glyph/SettingsLineMIcon';
import { SpeedMIcon } from '@alfalab/icons-glyph/SpeedMIcon';
import { SettingRow } from '@alfalab/core-components-video/components/controls/option-list/setting-row';
import { RadioOption } from '@alfalab/core-components-video/components/controls/option-list/radio-option';
import { useId } from '@alfalab/hooks';

const settings = [
    {
        id: 'subtitles',
        label: 'Субтитры',
        leftAddon: <CommentWithTextLineMIcon />,
        values: ['Выкл', 'Русские', 'Английские'],
    },
    {
        id: 'speed',
        label: 'Скорость',
        leftAddon: <SpeedMIcon />,
        values: ['0.5x', '1x', '1.5x', '2x'],
    },
    {
        id: 'quality',
        label: 'Качество',
        leftAddon: <SettingsLineMIcon />,
        values: ['480p', '720p', '1080p'],
    },
];

const Example = () => {
    const groupName = useId();
    const [selected, setSelected] = useState(0);
    const [values, setValues] = useState([0, 1, 2]);

    const changeValue = (index: number, step: number) => {
        setValues((previous) => previous.map((value, i) => (i === index ? value + step : value)));
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 288px)', gap: 24 }}>
            <OptionList aria-label='Выбор варианта'>
                {[0, 1, 2].map((id) => (
                    <RadioOption
                        key={id}
                        name={groupName}
                        value={id}
                        label={`Вариант ${id + 1}`}
                        checked={selected === id}
                        onChange={() => setSelected(id)}
                    />
                ))}
            </OptionList>

            <OptionList aria-label='Настройки видео'>
                {settings.map((setting, index) => {
                    const valueIndex = values[index];

                    return (
                        <SettingRow
                            key={setting.id}
                            label={setting.label}
                            leftAddon={setting.leftAddon}
                            value={setting.values[valueIndex]}
                            onPrevious={valueIndex > 0 ? () => changeValue(index, -1) : undefined}
                            onNext={
                                valueIndex < setting.values.length - 1
                                    ? () => changeValue(index, 1)
                                    : undefined
                            }
                        />
                    );
                })}
            </OptionList>
        </div>
    );
};

const meta: Meta<typeof OptionList> = {
    title: 'Components/Video/OptionList',
    component: OptionList,
};

export const optionList: StoryObj<typeof OptionList> = {
    name: 'OptionList',
    render: () => <Example />,
};

export default meta;
