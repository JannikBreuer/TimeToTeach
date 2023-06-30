import { Box, Typography, Slider } from '@mui/material';
import { Control, Controller } from 'react-hook-form';
import { FunctionComponent } from 'react';

import { getEnumValues } from '../../../helpers/enumHelper';
import { GradeWeightType } from '../../../types/my/gradeWeightType';

import { CreateOrEditClassFormProps } from './CreateOrEditClassFormProps';

type GradeWeightSlidersProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<CreateOrEditClassFormProps, any>;
};

function getValueText(value: number) {
  return `${value * 100}%`;
}

export const GradeWeightSliders: FunctionComponent<GradeWeightSlidersProps> = ({
  control,
}) => {
  return (
    <Box>
      <Typography>Gradeweights:</Typography>
      <Box sx={{ ml: 2, mt: 2 }}>
        {getEnumValues(GradeWeightType).map((type, index) => {
          return (
            <Controller
              key={type}
              control={control}
              name={`weights.${index}`}
              render={({ field: { value, onChange } }) => (
                <>
                  <Typography>{GradeWeightType[index]}</Typography>
                  <Slider
                    max={0.9}
                    min={0.1}
                    step={0.1}
                    value={value}
                    valueLabelDisplay="on"
                    valueLabelFormat={getValueText}
                    onChange={onChange}
                  />
                </>
              )}
            />
          );
        })}
      </Box>
    </Box>
  );
};
