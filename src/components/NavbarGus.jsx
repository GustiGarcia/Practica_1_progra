import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import ContactPageIcon from '@mui/icons-material/ContactPage';

const NavbarGus = () => {
    return (
        <AppBar position="sticky" elevation={4} sx={{ background: 'linear-gradient(90deg, #0a1929 0%, #112233 100%)', borderBottom: '1px solid rgba(255, 255, 255, 0.12)' }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography
                        variant="h5"
                        noWrap
                        component="div"
                        sx={{ 
                            flexGrow: 1, 
                            fontWeight: 800, 
                            letterSpacing: '.2rem', 
                            color: 'primary.main',
                            textTransform: 'uppercase'
                        }}
                    >
                        React Lab
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button 
                            color="inherit" 
                            startIcon={<HomeIcon />}
                            sx={{ '&:hover': { color: 'primary.light', transform: 'translateY(-2px)' }, transition: 'all 0.3s' }}
                        >
                            Inicio
                        </Button>
                        <Button 
                            color="inherit" 
                            startIcon={<InfoIcon />}
                            sx={{ '&:hover': { color: 'primary.light', transform: 'translateY(-2px)' }, transition: 'all 0.3s' }}
                        >
                            Acerca de
                        </Button>
                        <Button 
                            color="inherit" 
                            startIcon={<ContactPageIcon />}
                            sx={{ '&:hover': { color: 'primary.light', transform: 'translateY(-2px)' }, transition: 'all 0.3s' }}
                        >
                            Contacto
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default NavbarGus;
