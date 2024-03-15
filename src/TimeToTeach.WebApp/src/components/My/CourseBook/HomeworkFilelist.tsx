import { FunctionComponent } from 'react';

import { HomeworkFile } from '../../../types/my/homework/homeworkFile';

type HomeworkFileListProps = {
  uploadedHomeworkFiles: HomeworkFile[];
  newHomeworkFiles: File[] | undefined;
};

export const HomeworkFileList: FunctionComponent<
  HomeworkFileListProps
> = ({uploadedHomeworkFiles}) => {
  return (<Box>{uploadedHomeworkFiles.map(x => )}</Box>
  );
};
