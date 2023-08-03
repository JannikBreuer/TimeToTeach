import { Alert, Box, Divider, Stack, TextField } from '@mui/material';
import { FunctionComponent, useState } from 'react';
import { useForm, DefaultValues } from 'react-hook-form';

import { useUpdateClass } from '../../../../hooks/mutation/Class/useUpdateClass';
import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';
import { MultiAutoComplete } from '../../../Common/Autocomplete/MultiAutoComplete';
import { GradeWeightType } from '../../../../types/my/gradeWeightType';
import { GradeWeight } from '../../../../types/my/gradeWeight';
import { ClassDetail } from '../../../../types/my/class';
import { validateGradeWeights } from '../../../../helpers/gradeWeightValidator';
import { CreateOrEditClassFormProps } from '../CreateOrEditClassFormProps';
import { GradeWeightSliders } from '../GradeWeightSliders';
import { StudentWithClassNames } from '../../../../types/my/studentWithClassNames';
import { ClassGeneralInfo } from '../../../../types/my/classGeneralInfo';

type EditClassDialogProps = {
  editClass: ClassDetail;
  existingClasses: ClassGeneralInfo[];
  existingStudents: StudentWithClassNames[];
};

export const EditClassDialog: FunctionComponent<EditClassDialogProps> = ({
  editClass,
  existingClasses,
  existingStudents,
}) => {
  const defaultValues: DefaultValues<CreateOrEditClassFormProps> = {
    className: editClass.name,
    weights: editClass.gradeWeights.map((x) => x.percent),
    studentIds: [],
  };

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
    control,
  } = useForm<CreateOrEditClassFormProps>({
    mode: 'onChange',
    defaultValues,
  });

  const [selectedStudents, setSelectedStudents] = useState<
    StudentWithClassNames[]
  >(existingStudents?.filter((s) => s.classes.includes(editClass.name)));

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading, mutate: updateClass } = useUpdateClass({
    onSuccessCallback: onSuccess,
  });

  const alreadyTakenClassNames = existingClasses.filter(
    (c) => c.name != editClass.name,
  );

  const onSubmit = handleSubmit((data) => {
    const result = validateGradeWeights(data.weights);

    if (!result.isValid) {
      setError('weights', {
        type: 'manual',
        message: result.errorMessage!,
      });

      return;
    }

    data.studentIds = selectedStudents.map((x) => x.id);

    const gradeWeights: GradeWeight[] = data.weights.map((weight, index) => {
      return {
        type: GradeWeightType[
          GradeWeightType[index] as keyof typeof GradeWeightType
        ],
        percent: weight,
      };
    });

    updateClass({
      currentClassName: editClass.name!,
      studentIds: data.studentIds,
      newClassName: data.className,
      gradeWeights,
    });
  });

  return (
    <SimpleFormDialog
      dialogTitle="Edit class"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Stack divider={<Divider />} spacing={2}>
        <TextField
          {...register('className', {
            required: {
              value: true,
              message: 'Please enter a new class name.',
            },
            maxLength: {
              value: 50,
              message:
                'Class name is too long. The max length for a class name is 50 characters.',
            },
            validate: {
              unique: (name) =>
                !alreadyTakenClassNames.some(
                  (x) => x.name.toLowerCase() === name?.toLowerCase(),
                ) || 'A class with the same name already exists.',
            },
          })}
          label="New class name"
          margin="dense"
          variant="standard"
          autoFocus
          fullWidth
        />
        {errors.className && (
          <Alert severity="error">{errors.className.message}</Alert>
        )}

        <Box>
          <GradeWeightSliders control={control} />
        </Box>
        {errors.weights && (
          <Alert severity="error">{errors.weights.message}</Alert>
        )}

        <MultiAutoComplete
          getLabel={(s) => `${s.lastName}, ${s.firstName}`}
          items={existingStudents}
          labelText="Students"
          placeholderText="Select students"
          selectedItems={selectedStudents}
          setSelectedItems={setSelectedStudents}
          sx={{ mt: 2 }}
        />
      </Stack>
    </SimpleFormDialog>
  );
};
