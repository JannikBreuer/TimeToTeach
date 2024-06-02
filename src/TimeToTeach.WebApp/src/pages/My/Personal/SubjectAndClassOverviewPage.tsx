import { Box } from '@mui/material';

import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { SubjectOverview } from '../../../components/My/SubjectAndClassOverview/SubjectOverview';
import { ClassOverview } from '../../../components/My/SubjectAndClassOverview/ClassOverview';

const overviewColumns = {
  xs: `4fr 4fr`,
};

export const SubjectAndClassOverview = () => {
  return (
    <PersonalContainer title="Subjects & Classes">
      <Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: overviewColumns,
            gap: 2,
          }}
        >
          <SubjectOverview />
          <ClassOverview />
        </Box>
      </Box>
    </PersonalContainer>
  );
};
