import { Box } from '@mui/material';

type GridNumberBoxProps = {
  text?: string;
};

export const GridBoxWithCenteredContent = (props: GridNumberBoxProps) => {
  return (
    <Box
      sx={{
        textAlign: 'Center',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {props.text}
    </Box>
  );
};
