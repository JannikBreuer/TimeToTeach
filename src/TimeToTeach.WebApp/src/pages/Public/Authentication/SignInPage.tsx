import { Alert, Box, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';
import { Navigate } from 'react-router-dom';

import { routes } from '../../../routes';
import { ContentLink } from '../../../components/Common/Links/ContentLink';
import { User } from '../../../types/public/user';
import { AuthenticationForm } from '../../../components/Common/Form/AuthenticationForm';
import { useSignIn } from '../../../hooks/mutation/useSignIn';
import { useAuthentication } from '../../../providers/AuthenticationContext';
import { BackdropLoadingSpinner } from '../../../components/Common/Loading/BackdropLoadingSpinner';

export const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>();

  const { userProfile } = useAuthentication();
  const { mutate: signIn, isPending, isError, error } = useSignIn();

  if (userProfile?.isAuthenticated) {
    return <Navigate to={routes.my.root} />;
  }

  const onSubmit = handleSubmit((data) => {
    signIn(data);
  });

  return (
    <>
      <AuthenticationForm
        errorText={error}
        hasError={isError}
        link={`${routes.public.root}${routes.public.signUp}`}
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
      <BackdropLoadingSpinner isLoading={isPending} />
    </>
  );
};
