import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  IconButton,
  SxProps,
  TextField,
} from '@mui/material';
import { FunctionComponent, useState } from 'react';
import { grey, red } from '@mui/material/colors';
import { Cancel } from '@mui/icons-material';
import { useForm } from 'react-hook-form';

import { useCreateOrUpdateGrade } from '../../../hooks/mutation/Grade/useCreateOrUpdateGrade';
import { GradeType } from '../../../types/my/gradeType';
import { useDialog } from '../../../providers/DialogContext';
import { getGradePointsByGradeWithSign } from '../../../helpers/gradeFormatter';

type SelectedGrade = {
  relatedCourseGradeEntryId: string;
  relatedStudentId: string;
  currentGradeWithSign: string | null;
  gradeComment: string | null;
  gradeId: string | null;
  gradeType: GradeType;
  relatedClassId: string;
  relatedSubjectId: string;
};

type GradePickerProps = {
  selectedGrade: SelectedGrade;
};

type UpdateGradeCommentProps = {
  newComment: string;
};

export const GradePicker: FunctionComponent<GradePickerProps> = ({
  selectedGrade,
}) => {
  const { closeDialog } = useDialog();

  const { register, handleSubmit } = useForm<UpdateGradeCommentProps>();

  const [selectedGradeWithSign, setSelectedGradeWithSign] = useState<
    string | null
  >(selectedGrade.currentGradeWithSign);

  const { mutate: createOrUpdateGrade } = useCreateOrUpdateGrade();

  const onSubmit = handleSubmit((data: UpdateGradeCommentProps) => {
    if (selectedGradeWithSign === null) {
      throw new Error('Cannot save the grade without selecting one!');
    }

    createOrUpdateGrade({
      relatedCourseGradeEntryId: selectedGrade.relatedCourseGradeEntryId,
      gradeType: selectedGrade.gradeType,
      gradePoints: getGradePointsByGradeWithSign(selectedGradeWithSign),
      relatedClassId: selectedGrade.relatedClassId,
      relatedSubjectId: selectedGrade.relatedSubjectId,
      relatedStudentId: selectedGrade.relatedStudentId,
      comment: data.newComment,
    });

    closeDialog();
  });

  const selectedGradeStyles: SxProps = {
    backgroundColor: grey[400],
    '&:hover': {
      backgroundColor: grey[600],
    },
  };

  const numberButtonStyles: SxProps = {
    width: '120px',
  };

  const gridTemplateColumns = {
    xs: `auto auto auto`,
  };

  const handleClickGrade = (event: React.MouseEvent<HTMLButtonElement>) => {
    const gradeWithSign = event.currentTarget.innerText;

    setSelectedGradeWithSign(gradeWithSign);
  };

  const buttons = [];

  for (let i = 1; i < 6; i++) {
    ['+', '', '-'].forEach((sign) => {
      const value = `${i}${sign}`;

      buttons.push(
        <Button
          key={value}
          sx={{
            ...(selectedGradeWithSign === value ? selectedGradeStyles : {}),
            ...numberButtonStyles,
          }}
          variant="contained"
          onClick={handleClickGrade}
        >
          {value}
        </Button>,
      );
    });
  }

  // Since 6+ and 6- doesn't exist, we have to add the button manually.
  buttons.push(
    <Button
      key={6}
      sx={{
        ...(selectedGradeWithSign === '6' ? selectedGradeStyles : {}),
        ...numberButtonStyles,
      }}
      variant="contained"
      onClick={handleClickGrade}
    >
      6
    </Button>,
  );

  return (
    <Dialog open onClose={closeDialog}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <DialogTitle>Select a grade</DialogTitle>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <IconButton sx={{ mr: 1, color: red[300] }} onClick={closeDialog}>
            <Cancel />
          </IconButton>
        </Box>
      </Box>
      <Box sx={{ mb: 1, mx: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns, gap: 1 }}>
          {buttons}
        </Box>
        <Box component="form" sx={{ textAlign: 'right' }}>
          <TextField
            {...register('newComment')}
            defaultValue={selectedGrade.gradeComment}
            placeholder="Grade notice"
            rows={4}
            sx={{ my: 1 }}
            fullWidth
            multiline
          />
          <Button
            disabled={selectedGradeWithSign === null}
            type="submit"
            variant="contained"
            onClick={onSubmit}
          >
            Save
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};
