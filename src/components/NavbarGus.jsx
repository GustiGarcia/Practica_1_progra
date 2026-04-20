import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

const NavbarGus = () => {
    return (
        <AppBar position="static" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                    Mi App React
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button color="inherit">Inicio</Button>
                    <Button color="inherit">Acerca de</Button>
                    <Button color="inherit">Contacto</Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default NavbarGus;