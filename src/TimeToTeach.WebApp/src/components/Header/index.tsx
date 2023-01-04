import { blue } from '@mui/material/colors';
import { Box, Link, AppBar, Toolbar } from '@mui/material';

export const Header = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: blue[900] }}>
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: { sm: 'flex' } }}>
          <Link href="/" sx={{ fontWeight: 'bold' }}>
            Time2Teach
          </Link>
        </Box>
        <Box sx={{ display: 'grid', gridAutoFlow: 'column', gap: 5 }}>
          <Link href="/SignUp">Sign Up</Link>
          <Link href="/Login">Log In</Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
