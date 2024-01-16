import { TableCell } from '@mui/material';
import { FunctionComponent } from 'react';

type CenteredTextTableCellProps = {
  textContent: string | number;
};

export const CenteredTextTableCell: FunctionComponent<
  CenteredTextTableCellProps
> = ({ textContent }) => {
  return <TableCell sx={{ textAlign: 'center' }}>{textContent}</TableCell>;
};
