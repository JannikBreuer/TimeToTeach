import React, { FunctionComponent } from 'react';
import { Box } from '@mui/material';

import { HomeworkFile } from '../../../types/my/homework/homeworkFile';

type HomeworkFileListProps = {
  uploadedHomeworkFiles: HomeworkFile[];
  newHomeworkFiles: File[] | undefined;
};

export const HomeworkFileList: FunctionComponent<HomeworkFileListProps> = ({
  uploadedHomeworkFiles,
}) => {
  return <Box />;
};
