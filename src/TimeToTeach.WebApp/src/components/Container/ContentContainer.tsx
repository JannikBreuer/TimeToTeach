import { Container, ContainerProps } from '@mui/material';
import { FunctionComponent, PropsWithChildren } from 'react';

export const ContentContainer: FunctionComponent<
  PropsWithChildren<ContainerProps>
> = ({ children, sx, ...props }) => {
  return (
    <Container {...props} sx={{ mt: 5, mb: 5, ...sx }}>
      {children}
    </Container>
  );
};
