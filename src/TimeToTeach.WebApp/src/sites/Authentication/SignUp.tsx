import { Avatar, Box, Button, TextField, Typography } from '@mui/material';

import { ContentContainer } from '../../components/Container/ContentContainer';
import { ContentLink } from '../../components/Links/ContentLink';

function handleSubmit() {
  console.log('handle submit');
}

export const SignUp = () => {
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
          Create Your Account
        </Typography>
        <Box component="form" sx={{ mt: 1 }} noValidate onSubmit={handleSubmit}>
          <TextField
            autoComplete="email"
            id="email"
            label="Email Address"
            margin="normal"
            name="email"
            autoFocus
            fullWidth
            required
          />
          <TextField
            autoComplete="current-password"
            id="password"
            label="Password"
            margin="normal"
            name="password"
            sx={{ mb: 2 }}
            type="password"
            fullWidth
            required
          />
          <ContentLink>Forgot password?</ContentLink>
          <Button
            sx={{ mt: 3, mb: 2 }}
            type="submit"
            variant="contained"
            fullWidth
          >
            Sign In
          </Button>
          <Box sx={{ display: 'flex' }}>
            <Typography sx={{ mr: 2 }}>Already have an account?</Typography>
            <ContentLink href="#">Log In</ContentLink>
          </Box>
        </Box>
      </Box>
    </ContentContainer>
  );
};
