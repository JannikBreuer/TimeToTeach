import {
  Alert,
  Backdrop,
  Box,
  CircularProgress,
  TextField,
} from '@mui/material';
import { useForm } from 'react-hook-form';

import { routes } from '../../../routes';
import { useAuthentication } from '../../../context/AuthenticationContext';
import { ContentLink } from '../../../components/Links/ContentLink';
import { User } from '../../../types/user';
import { AuthenticationForm } from '../../../components/Form/AuthenticationForm';

export const SignIn = () => {
  // const handleSubmit = () => {} useCallback(
  //   (event: React.FormEvent<HTMLFormElement>) => {
  //     event?.de;
  //   },
  // );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>();

  const { authenticate, isLoading, hasError } = useAuthentication();

  // Todo: Redirect if user is already logged in.

  const onSubmit = handleSubmit((data) => {
    authenticate(data);
  });

  return (
    <Box>
      <AuthenticationForm
        errorText="The entered email address or password is incorrect."
        hasError={hasError}
        link={routes.public.signUp}
        linkDescriptionText="Don't have an account?"
        linkText="Sign Up"
        submitButtonText="Sign In"
        title="Sign In"
        onSubmit={onSubmit}
      >
        <TextField
          autoComplete="email"
          label="Email Address"
          margin="normal"
          autoFocus
          fullWidth
          {...register('email', {
            required: 'Please enter your email address.',
          })}
        />
        {errors?.email && (
          <Alert severity="error">{errors.email.message}</Alert>
        )}
        <TextField
          autoComplete="current-password"
          label="Password"
          margin="normal"
          type="password"
          fullWidth
          {...register('password', {
            required: 'Please enter your password.',
          })}
        />
        {errors?.password && (
          <Alert severity="error">{errors.password.message}</Alert>
        )}
        <Box sx={{ mt: 1 }}>
          <ContentLink>Forgot password?</ContentLink>
        </Box>
      </AuthenticationForm>
      <Backdrop open={isLoading}>
        <CircularProgress />
      </Backdrop>
    </Box>
  );
};
