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
import { grey } from '@mui/material/colors';
import { Cancel } from '@mui/icons-material';
import { useForm } from 'react-hook-form';

import { useCreateOrUpdateGrade } from '../../../hooks/mutation/Grade/useCreateOrUpdateGrade';
import { GradeType } from '../../../types/my/grade/gradeType';
import { useDialog } from '../../../providers/DialogContext';
import { getGradePointsByGradeWithSign } from '../../../helpers/gradeFormatter';
import { useDeleteGrade } from '../../../hooks/mutation/Grade/useDeleteGrade';

type SelectedGrade = {
  relatedPerformanceId: string;
  relatedStudentId: string;
  currentGradeWithSign: string | null;
  gradeComment: string | null;
  gradeId: string | null;
  gradeType: GradeType;
  relatedCourseId: string;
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

  const { mutate: deleteGrade } = useDeleteGrade({
    onSuccessCallback: () => closeDialog(),
  });

  const { register, handleSubmit } = useForm<UpdateGradeCommentProps>();

  const [selectedGradeWithSign, setSelectedGradeWithSign] = useState<
    string | null
  >(selectedGrade.currentGradeWithSign);

  const { mutate: createOrUpdateGrade } = useCreateOrUpdateGrade();

  const handleDeleteGrade = () => {
    deleteGrade({
      relatedCourseId: selectedGrade.relatedCourseId,
      gradeId: selectedGrade.gradeId!,
      relatedPerformanceId: selectedGrade.relatedPerformanceId,
      gradeType: selectedGrade.gradeType,
      relatedStudentId: selectedGrade.relatedStudentId,
    });
  };

  const onSubmit = handleSubmit((data: UpdateGradeCommentProps) => {
    if (selectedGradeWithSign === null) {
      throw new Error('Cannot save the grade without selecting one!');
    }

    createOrUpdateGrade({
      relatedPerformanceId: selectedGrade.relatedPerformanceId,
      gradeType: selectedGrade.gradeType,
      gradePoints: getGradePointsByGradeWithSign(selectedGradeWithSign),
      relatedCourseId: selectedGrade.relatedCourseId,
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
          <IconButton color="error" sx={{ mr: 1 }} onClick={closeDialog}>
            <Cancel />
          </IconButton>
        </Box>
      </Box>
      <Box sx={{ mb: 1, mx: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns, gap: 1 }}>
          {buttons}
        </Box>
        <Box>
          <TextField
            {...register('newComment')}
            defaultValue={selectedGrade.gradeComment}
            placeholder="Grade notice"
            rows={4}
            sx={{ my: 1 }}
            fullWidth
            multiline
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              color="error"
              disabled={!selectedGrade.gradeId}
              type="submit"
              variant="contained"
              onClick={handleDeleteGrade}
            >
              Delete
            </Button>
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
      </Box>
    </Dialog>
  );
};
