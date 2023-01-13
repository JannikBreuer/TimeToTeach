import { Typography } from '@mui/material';

type FooterHeadlineProps = {
  text: string;
};

export const FooterHeadLine = (props: FooterHeadlineProps) => {
  return (
    <Typography
      color="white"
      sx={{ fontWeight: 'bold' }}
      textTransform="uppercase"
    >
      {props.text}
    </Typography>
  );
};
