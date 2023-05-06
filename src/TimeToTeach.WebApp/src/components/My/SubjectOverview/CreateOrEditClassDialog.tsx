import { Alert, TextField } from '@mui/material';
import { FunctionComponent, useMemo, useState } from 'react';
import { useForm, Controller  } from 'react-hook-form';

import { useUpdateClass } from '../../../hooks/mutation/Class/useUpdateClass';
import { useDialog } from '../../../providers/DialogContext';
import { StudentWithClassNames } from '../../../types/my/studentWithClassNames';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../Common/Autocomplete/MultiAutoComplete';
import { GradeWeight } from '../../../types/my/gradeWeight';
import { GradeWeightingType } from '../../../types/my/gradeWeightingType';
import { GradeWeightSlider } from './GradeWeightSlider';

type CreateOrEditClassModalProps = {
  currentClassName?: string;
  correspondingSubjectName: string;
  existingClassNames: string[];
  // Todo: Maybe it is better to get the students in the dialog so we dont force a reload
  // on the whole subjectItem component if we update the students of a class.
  existingStudents: StudentWithClassNames[];
};

export type CreateOrEditPros = {
  currentClassName?: string;
  newClassName: string;
  studentIds: string[];
  gradeWeights: GradeWeight[];
};

export const CreateOrEditClassDialog: FunctionComponent<
  CreateOrEditClassModalProps
> = ({ currentClassName, existingClassNames, existingStudents }) => {
  const isEditMode = currentClassName !== undefined;

  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
    setError,
    clearErrors,
  } = useForm<CreateOrEditPros>({
    mode: 'onChange',
  });

  const alreadyTakenClassNames = existingClassNames.filter(
    (c) => c != currentClassName,
  );

  // Does it really makes sense to cache this value since the component is thrown
  // away after the dialog is closed and the cache from useMemo should also
  // be cleared, or?
  const existingStudentOptions = useMemo<MultiAutoCompleteOption[]>(
    () =>
      existingStudents.map((s) => {
        return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
      }),
    [existingStudents],
  );

  const selectedStudentOptions = isEditMode
    ? existingStudents
        .filter((s) => s.classes.includes(currentClassName))
        .map((s) => {
          return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
        })
    : [];

  const [selectedStudents, setSelectedStudents] = useState<
    MultiAutoCompleteOption[]
  >(selectedStudentOptions);

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading, mutate: updateClass } = useUpdateClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data) => {
    data.currentClassName = currentClassName;
    data.studentIds = selectedStudents.map((x) => x.value);

    if (isEditMode) {
      updateClass({});
    }
  });

  return (
    <SimpleFormDialog
      dialogTitle="Edit class"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <TextField
        {...register('newClassName', {
          required: {
            value: true,
            message: 'Please enter a class name.',
          },
          maxLength: {
            value: 50,
            message:
              'Class name is too long. The max length for a class name is 50 characters.',
          },
          validate: {
            unique: (name) =>
              !alreadyTakenClassNames.some(
                (x) => x.toLowerCase() === name?.toLowerCase(),
              ) || 'A class with the same name already exists.',
          },
        })}
        defaultValue={currentClassName}
        label="New class name"
        margin="dense"
        variant="standard"
        autoFocus
        fullWidth
      />
      {errors.newClassName && (
        <Alert severity="error">{errors.newClassName.message}</Alert>
      )}
      {
        Object.keys(GradeWeightingType).map((type, index) => {
          return (<Controller key={type}    defaultValue={0} control={control} render={({ field: {value}}) => (
            <GradeWeightSlider control={control} index={index} initialPercent={value} type={GradeWeightingType[type as keyof typeof GradeWeightingType]}/>
          )}/>)
        })
      }
      <MultiAutoComplete
        items={existingStudentOptions}
        labelText="Students"
        placeholderText="Select students"
        selectedItems={selectedStudents}
        setSelectedItems={setSelectedStudents}
        sx={{ mt: 2 }}
      />
    </SimpleFormDialog>
  );
};
