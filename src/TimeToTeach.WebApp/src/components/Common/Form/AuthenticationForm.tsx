import { Box, Avatar, Typography, Button, Alert } from '@mui/material';
import { FunctionComponent, PropsWithChildren } from 'react';

import { ContentContainer } from '../Container/ContentContainer';
import { ContentLink } from '../Links/ContentLink';

type AuthenticationFormProps = {
  title: string;
  link: string;
  linkText: string;
  linkDescriptionText: string;
  submitButtonText: string;
  hasError: boolean;
  errorText: string | null;
  onSubmit: (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    e?: React.BaseSyntheticEvent<object, any, any> | undefined,
  ) => Promise<void>;
};

export const AuthenticationForm: FunctionComponent<
  PropsWithChildren<AuthenticationFormProps>
> = ({
  children,
  title,
  onSubmit,
  submitButtonText,
  linkText,
  link,
  linkDescriptionText,
  hasError,
  errorText,
}) => {
  return (
    <ContentContainer maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Avatar src="/LogoWithoutText.png" sx={{ width: 56, height: 56 }} />
        <Typography component="h1" variant="h5">
          {title}
        </Typography>
        {hasError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {errorText}
          </Alert>
        )}
        <Box component="form" sx={{ mt: 1, width: '100%' }} onSubmit={onSubmit}>
          {children}
          <Button sx={{ mt: 2 }} type="submit" variant="contained" fullWidth>
            {submitButtonText}
          </Button>
        </Box>

        <Box sx={{ display: 'flex', mt: 3 }}>
          <Typography sx={{ mr: 2 }}>{linkDescriptionText}</Typography>
          <ContentLink href={link}>{linkText}</ContentLink>
        </Box>
      </Box>
    </ContentContainer>
  );
};
