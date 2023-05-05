import { FunctionComponent, useState } from 'react';
import { Slider, Typography } from '@mui/material';

import { GradeWeightingType } from '../../../types/my/gradeWeightingType';

type GradeWeightSliderProps = {
  initialPercent: number;
  type: GradeWeightingType;
};

export const GradeWeightSlider: FunctionComponent<GradeWeightSliderProps> = ({
  initialPercent,
  type,
}) => {
  const [value, setValue] = useState(initialPercent);

  const handleChange = (event: Event, value: number | number[]) => {
    setValue(value as number);
  };

  return (
    <>
      <Typography>{type}</Typography>
      <Slider
        max={90}
        min={10}
        step={10}
        value={value}
        marks
        onChange={handleChange}
      />
    </>
  );
};
