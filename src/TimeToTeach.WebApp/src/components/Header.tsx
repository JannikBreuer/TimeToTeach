import { blue } from "@mui/material/colors";
import { Box, Link, AppBar, Toolbar } from "@mui/material";

export function Header() {
  return (
    <AppBar position="static" sx={{ backgroundColor: blue[900] }}>
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: { sm: "flex" } }}>
          <Link href="#">TimeToTeach</Link>
        </Box>
        <Box sx={{ display: "grid", gridAutoFlow: "column", gap: 5 }}>
          <Link href="#">Sign Up</Link>
          <Link href="#">Log In</Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
