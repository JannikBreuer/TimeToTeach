import {
  Alert,
  Backdrop,
  Box,
  CircularProgress,
  TextField,
} from '@mui/material';
import { useForm } from 'react-hook-form';

import { useAuthentication } from '../../../context/AuthenticationContext';
import { User } from '../../../types/user';
import { AuthenticationForm } from '../../../components/Form/AuthenticationForm';
import { routes } from '../../../routes';

export const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>();

  const { signUp, isLoading, hasError } = useAuthentication();

  const onSubmit = handleSubmit((data) => {
    signUp(data);
  });

  return (
    <Box>
      <AuthenticationForm
        errorText="The email address you have entered is already registered. Please enter a different email address."
        hasError={hasError}
        link={routes.public.signIn}
        linkDescriptionText="Already have an account?"
        linkText="Log In"
        submitButtonText="Sign Up"
        title="Create Your Account"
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
          sx={{ mb: 2 }}
          type="password"
          {...register('password', {
            required: 'Please enter your password.',
          })}
          fullWidth
        />
        {errors?.password && (
          <Alert severity="error">{errors.password.message}</Alert>
        )}
      </AuthenticationForm>
      <Backdrop open={isLoading}>
        <CircularProgress />
      </Backdrop>
    </Box>
  );
};
