import React, { FunctionComponent, useCallback } from 'react';
import { Box, IconButton, Stack, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

import { HomeworkFile } from '../../../../types/my/homework/homeworkFile';
import { UpdatedPlannedHomework } from '../../../../types/my/homework/updatedPlannedHomework';
import { ContentLink } from '../../../Common/Links/ContentLink';

type EditableHomeworkFileListProps = {
  plannedHomework: UpdatedPlannedHomework;

  handlePlannedHomeworkChanged: (
    plannedHomework: UpdatedPlannedHomework,
  ) => void;
};

export const EditableHomeworkFileList: FunctionComponent<
  EditableHomeworkFileListProps
> = ({ plannedHomework, handlePlannedHomeworkChanged }) => {
  const handleDeleteFile = useCallback(
    (file: HomeworkFile) => {
      const updatedPlannedHomework = plannedHomework;

      updatedPlannedHomework.files = updatedPlannedHomework.files.filter(
        (x) => x.id != file.id,
      );

      handlePlannedHomeworkChanged(updatedPlannedHomework);
    },
    [handlePlannedHomeworkChanged, plannedHomework],
  );

  const handleDeleteNewFile = useCallback(
    (file: File) => {
      const updatedPlannedHomework = plannedHomework;

      updatedPlannedHomework.newFiles = updatedPlannedHomework.newFiles.filter(
        (x) => x.name != file.name,
      );

      handlePlannedHomeworkChanged(updatedPlannedHomework);
    },
    [handlePlannedHomeworkChanged, plannedHomework],
  );

  return (
    <Box sx={{ ml: 3, mt: 1 }}>
      <Typography variant="h6">Uploaded Files:</Typography>
      {plannedHomework.files.length > 0 ? (
        <Stack direction="row" sx={{ ml: 3 }}>
          {plannedHomework.files.map((f) => (
            <Stack key={f.id} alignItems="center" direction="row" spacing={3}>
              <ContentLink href={f.fileUrl}>{f.fileName}</ContentLink>
              <IconButton onClick={() => handleDeleteFile(f)}>
                <DeleteIcon />
              </IconButton>
            </Stack>
          ))}
        </Stack>
      ) : (
        <Box sx={{ my: 3 }}>
          <Typography sx={{ textAlign: 'center' }} variant="subtitle2">
            No files uploaded
          </Typography>
        </Box>
      )}
      {plannedHomework.newFiles.length > 0 && (
        <Box>
          <Typography variant="h6">Unsaved Files:</Typography>
          <Stack direction="row" sx={{ ml: 3 }}>
            {plannedHomework.newFiles.map((f) => (
              <Stack
                key={f.name}
                alignItems="center"
                direction="row"
                spacing={3}
              >
                <Typography>{f.name}</Typography>
                <IconButton onClick={() => handleDeleteNewFile(f)}>
                  <DeleteIcon />
                </IconButton>
              </Stack>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
};
