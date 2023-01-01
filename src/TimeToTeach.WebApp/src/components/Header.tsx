import { Box } from "@mui/material";
import { AppBar, Button, Toolbar, Typography } from "@mui/material";


export function Header() {

    return (
        <AppBar position="static">
            <Toolbar>
                <Box sx={{ flexGrow: 1, display: { sm: 'flex' } }}>
                    <Button>
                        TimeToTeach
                    </Button>
                </Box>
                <Box>
                    <Button>
                        Sign Up
                    </Button>
                    <Button>
                        Log In
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    )
}