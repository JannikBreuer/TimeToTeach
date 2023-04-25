import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  SxProps,
  TextField,
} from '@mui/material';
import { FunctionComponent, useState } from 'react';
import { grey } from '@mui/material/colors';

import { useCreateOrUpdateGrade } from '../../../hooks/mutation/Grade/useCreateOrUpdateGrade';
import { GradeType } from '../../../types/my/gradeType';
import { useDialog } from '../../../providers/DialogContext';

type SelectedGrade = {
  gradeFieldId: string;
  relatedStudentId: string;
  currentGradeWithSign: string | null;
  gradeType: GradeType;
  relatedClassId: string;
  relatedSubjectId: string;
};

type GradePickerProps = {
  selectedGrade: SelectedGrade;
};

export const GradePicker: FunctionComponent<GradePickerProps> = ({
  selectedGrade,
}) => {
  const { closeDialog } = useDialog();

  const [selectedGradeWithSign, setSelectedGradeWithSign] = useState<
    string | null
  >(selectedGrade.currentGradeWithSign);

  const { mutate: createOrUpdateGrade } = useCreateOrUpdateGrade();

  const selectedGradeStyles: SxProps = {
    backgroundColor: grey[400],
    '&:hover': {
      backgroundColor: grey[600],
    },
  };

  const gridTemplateColumns = {
    xs: `auto auto auto`,
  };

  const handleClickGrade = (event: React.MouseEvent<HTMLButtonElement>) => {
    const gradeWithSign = event.currentTarget.innerText;

    createOrUpdateGrade({
      gradeFieldId: selectedGrade.gradeFieldId,
      gradeType: selectedGrade.gradeType,
      gradeWithSign,
      relatedClassId: selectedGrade.relatedClassId,
      relatedSubjectId: selectedGrade.relatedSubjectId,
      relatedStudentId: selectedGrade.relatedStudentId,
    });

    setSelectedGradeWithSign(gradeWithSign);
  };

  const buttons = [];

  for (let i = 1; i < 6; i++) {
    ['+', '', '-'].forEach((sign) => {
      const value = `${i}${sign}`;

      buttons.push(
        <Button
          key={value}
          sx={selectedGradeWithSign === value ? selectedGradeStyles : {}}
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
      sx={selectedGradeWithSign === '6' ? selectedGradeStyles : {}}
      variant="contained"
      onClick={handleClickGrade}
    >
      6
    </Button>,
  );

  return (
    <Dialog fullWidth open onClose={closeDialog}>
      <DialogTitle>Select a grade</DialogTitle>
      <Box sx={{ mb: 1, mx: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns, gap: 1 }}>
          {buttons}
        </Box>
        <TextField
          maxRows={4}
          placeholder="Grade notice"
          rows={4}
          sx={{ mt: 1 }}
          fullWidth
          multiline
        />
      </Box>
    </Dialog>
  );
};
