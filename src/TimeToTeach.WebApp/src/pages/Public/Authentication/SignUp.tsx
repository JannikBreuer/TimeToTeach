import { Alert, Backdrop, CircularProgress, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';
import { Navigate } from 'react-router-dom';

import { User } from '../../../types/public/user';
import { AuthenticationForm } from '../../../components/Common/Form/AuthenticationForm';
import { routes } from '../../../routes';
import { useSignUp } from '../../../hooks/mutation/useSignUp';
import { useAuthentication } from '../../../providers/AuthenticationContext';
import { BackdropLoadingSpinner } from '../../../components/Common/Loading/BackdropLoadingSpinner';

export const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>();

  const { userProfile } = useAuthentication();
  const { mutate: signUp, isError, error, isLoading } = useSignUp();

  if (userProfile?.isAuthenticated) {
    return <Navigate to={routes.my.root} />;
  }

  const onSubmit = handleSubmit(async (data) => {
    await signUp(data);
  });

  return (
    <>
      <AuthenticationForm
        errorText={error}
        hasError={isError}
        link={`${routes.public.root}${routes.public.signIn}`}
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
      <BackdropLoadingSpinner isLoading={isLoading} />
    </>
  );
};
