import { FunctionComponent, useState } from 'react';
import { Slider, Typography } from '@mui/material';

import { GradeWeightingType } from '../../../types/my/gradeWeightingType';
import { Control, useFieldArray } from 'react-hook-form';
import { CreateOrEditPros } from './CreateOrEditClassDialog';

type GradeWeightSliderProps = {
  initialPercent: number;
  type: GradeWeightingType;
  control: Control<CreateOrEditPros, any>;
  index: number;
};

export const GradeWeightSlider: FunctionComponent<GradeWeightSliderProps> = ({
  initialPercent,
  type,
  control,
  index
}) => {
  const { fields, update } = useFieldArray({ control, name: 'gradeWeights' });

  const handleChange = (event: Event, newValue: number | number[]) => {
    const field = fields.at(index)

    if(!field) {
      throw new Error(`Couldnt find field with the index ${index}.`);
    }

    update(index, { type: field.type, percent: newValue as number} );
  };

  return (
    <>
      <Typography>{type}</Typography>
      <Slider
        max={90}
        min={10}
        step={10}
        value={initialPercent}
        marks
        onChange={handleChange}
      />
    </>
  );
};
