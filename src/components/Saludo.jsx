import React from 'react';
import { Button, Typography, Box } from '@mui/material';

function Saludo() {
    const manejarClick = () => {
        console.log("¡Hola desde Material UI!");
    };

    return (
        <Box sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" gutterBottom>
                Estoy aprendiendo React 😎
            </Typography>
            <Button variant="contained" size="large" onClick={manejarClick} sx={{ borderRadius: 2 }}>
                Saludar en consola
            </Button>
        </Box>
    );
}

export default Saludo;