import { Box } from "@mui/material";
import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import React from 'react';


export function Header() {

    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}>
                    TimeToTeach
                </Typography>
                <Box>
                    <Button sx={{ color: '#fff' }}>
                        Sign Up
                    </Button>
                    <Button sx={{ color: '#fff' }}>
                        Log In
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    )
}