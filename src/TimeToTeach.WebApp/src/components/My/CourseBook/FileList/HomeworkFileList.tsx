import { Box, Typography, Stack } from '@mui/material';
import { FunctionComponent } from 'react';

import { HomeworkFile } from '../../../../types/my/homework/homeworkFile';
import { ContentLink } from '../../../Common/Links/ContentLink';

type HomeworkFileListProps = {
  files: HomeworkFile[];
};

export const HomeworkFileList: FunctionComponent<HomeworkFileListProps> = ({
  files,
}) => {
  return (
    <Box sx={{ ml: 3, mt: 1 }}>
      {files.length > 0 && (
        <Box>
          <Typography variant="h6">Uploaded Files:</Typography>
          <Stack direction="row" sx={{ ml: 3 }}>
            {files.map((f) => (
              <Box key={f.id}>
                <ContentLink href={f.fileUrl}>{f.fileName}</ContentLink>
              </Box>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
};
