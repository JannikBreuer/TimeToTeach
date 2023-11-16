import {
  Backdrop,
  Box,
  Button,
  Card,
  IconButton,
  MenuItem,
  Select,
  Stack,
  FormControl,
  InputLabel,
  Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { FunctionComponent } from 'react';
import { Controller, DefaultValues, useForm } from 'react-hook-form';

import { CourseScheduleDayEntry } from '../../../types/my/schedule/courseScheduleDayEntry';
import {
  CreateScheduleDayEntryProps,
  useCreateScheduleEntry,
} from '../../../hooks/mutation/Schedule/useCreateScheduleEntry';
import { useCourse } from '../../../providers/CourseContext';
import { useDeleteScheduleEntry } from '../../../hooks/mutation/Schedule/useDeleteScheduleEntry';
import { SchoolHours } from '../../../constants/SchoolHours';
import { DayOfWeek } from '../../../types/global/DayOfWeek';
import { getEnumKeys } from '../../../helpers/enumHelper';

type DayScheduleEntryProps = {
  courseScheduleEntry: CourseScheduleDayEntry | null;
  cancelEditModus: VoidFunction;
  alreadyTakenDays?: DayOfWeek[] | null;
  scheduleId: string;
};

export const DayScheduleEntry: FunctionComponent<DayScheduleEntryProps> = ({
  courseScheduleEntry,
  cancelEditModus,
  alreadyTakenDays,
  scheduleId,
}) => {
  const { isLoading: isCreatingScheduleEntry, mutate: createScheduleEntry } =
    useCreateScheduleEntry();

  const { isLoading: isDeletingScheduleEntry, mutate: deleteScheduleEntry } =
    useDeleteScheduleEntry();

  const alreadyTakenDayNames = alreadyTakenDays?.map((x) => x.toString());

  const { currentCourse } = useCourse();

  const isCreationMode = courseScheduleEntry === null;

  const allDayNames = getEnumKeys(DayOfWeek);

  const availableDayNames = alreadyTakenDayNames
    ? allDayNames.filter((x) => !alreadyTakenDayNames.includes(x))
    : allDayNames;

  const defaultValues: DefaultValues<CreateScheduleDayEntryProps> = {
    courseId: currentCourse.id,
    cycle: null,
    hours: courseScheduleEntry?.hours ?? [1],
    dayOfWeek: courseScheduleEntry?.dayOfWeek ?? availableDayNames[0],
    scheduleId,
  };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CreateScheduleDayEntryProps>({ defaultValues });

  const saveScheduleEntry = handleSubmit((data) => {
    createScheduleEntry(data);
    cancelEditModus();
  });

  return (
    <Box>
      <Card>
        <Box sx={{ m: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton
              color="error"
              disabled={isCreationMode}
              onClick={() =>
                deleteScheduleEntry({
                  courseId: currentCourse.id,
                  cycle: null,
                  dayOfWeek: courseScheduleEntry!.dayOfWeek,
                  scheduleId,
                  multiWeekSchedule: false,
                })
              }
            >
              <DeleteIcon />
            </IconButton>
          </Box>
          <Stack direction="column" spacing={2}>
            <FormControl>
              <InputLabel>Hours</InputLabel>
              <Controller
                control={control}
                name="hours"
                render={({ field: { value, onChange } }) => (
                  <Select
                    {...register('hours', {
                      required: {
                        value: true,
                        message: 'Select at least one hour.',
                      },
                    })}
                    disabled={!isCreationMode}
                    label="Hours"
                    value={value}
                    multiple
                    onChange={onChange}
                  >
                    {SchoolHours.map((x) => (
                      <MenuItem key={x} value={x}>
                        {x}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
            {errors.hours && (
              <Alert severity="error">{errors.hours.message}</Alert>
            )}
            <FormControl>
              <InputLabel>Day</InputLabel>
              <Controller
                control={control}
                name="dayOfWeek"
                render={({ field: { value, onChange } }) => (
                  <Select
                    {...register('dayOfWeek', {
                      required: {
                        value: true,
                        message: 'Select a day',
                      },
                    })}
                    disabled={!isCreationMode}
                    label="Day"
                    value={value}
                    onChange={onChange}
                  >
                    {availableDayNames.map((x) => (
                      <MenuItem key={x} value={x}>
                        {x}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
            {errors.dayOfWeek && (
              <Alert severity="error">{errors.dayOfWeek.message}</Alert>
            )}
          </Stack>
          <Box sx={{ display: 'flex', mt: 2, justifyContent: 'center' }}>
            <Stack direction="row" spacing={1}>
              <Button
                disabled={!isCreationMode}
                variant="contained"
                onClick={saveScheduleEntry}
              >
                Save
              </Button>

              {isCreationMode && (
                <Button
                  color="error"
                  variant="contained"
                  onClick={cancelEditModus}
                >
                  Cancel
                </Button>
              )}
            </Stack>
          </Box>
        </Box>
      </Card>
      <Backdrop open={isCreatingScheduleEntry || isDeletingScheduleEntry} />
    </Box>
  );
};
