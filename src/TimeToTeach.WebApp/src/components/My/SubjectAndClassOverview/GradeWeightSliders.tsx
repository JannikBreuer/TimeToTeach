import { Box, Typography, Slider } from '@mui/material';
import { Control, Controller, UseFormWatch } from 'react-hook-form';
import { FunctionComponent } from 'react';

import { getEnumValues } from '../../../helpers/enumHelper';
import { GradeType } from '../../../types/my/grade/gradeType';
import { validateGradeWeights } from '../../../helpers/gradeWeightValidator';

import { CreateOrEditClassFormProps } from './CreateOrEditClassFormProps';

type GradeWeightSlidersProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<CreateOrEditClassFormProps, any>;
  watch: UseFormWatch<CreateOrEditClassFormProps>;
};

function getValueText(value: number) {
  return `${value * 100}%`;
}

export const GradeWeightSliders: FunctionComponent<GradeWeightSlidersProps> = ({
  control,
  watch,
}) => {
  return (
    <Box>
      <Typography>Gradeweights:</Typography>
      <Box sx={{ ml: 2, mt: 2 }}>
        {getEnumValues(GradeType).map((type, index) => {
          return (
            <Controller
              key={type}
              control={control}
              name={`weights.${index}`}
              render={({ field: { value, onChange } }) => (
                <>
                  <Typography>{GradeType[index]}</Typography>
                  <Slider
                    max={1.0}
                    step={0.1}
                    value={value}
                    valueLabelDisplay="on"
                    valueLabelFormat={getValueText}
                    onChange={onChange}
                  />
                </>
              )}
              rules={{
                validate: (_) =>
                  validateGradeWeights(watch) ||
                  'The total percentage must be 100%',
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
};
