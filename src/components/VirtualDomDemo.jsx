import React, { useState } from 'react';
import { Box, Typography, Button, Paper, Grid2 as Grid, Divider, Chip, Tooltip } from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import UpdateIcon from '@mui/icons-material/Update';

const VirtualDomDemo = () => {
    const [count, setCount] = useState(0);

    return (
        <Box sx={{ mt: 6, mb: 10 }}>
            <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mb: 4 }}>
                Demo: DOM Real vs Virtual
            </Typography>

            <Grid container spacing={4}>
                {/* Real DOM Side */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper 
                        elevation={6} 
                        sx={{ 
                            p: 3, 
                            height: '100%', 
                            borderRadius: 4, 
                            border: '1px solid rgba(255, 0, 0, 0.2)',
                            background: 'rgba(255, 0, 0, 0.05)'
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                            <UpdateIcon color="error" />
                            <Typography variant="h5" color="error" sx={{ fontWeight: 'bold' }}>
                                DOM Real
                            </Typography>
                        </Box>
                        <Typography variant="body1" paragraph>
                            En el DOM tradicional, cada actualización obliga al navegador a:
                        </Typography>
                        <Box sx={{ ml: 2, mb: 2 }}>
                            <Typography variant="body2">• Recalcular estilos (Recalculate Style)</Typography>
                            <Typography variant="body2">• Generar el diseño (Layout/Reflow)</Typography>
                            <Typography variant="body2">• Pintar los píxeles (Paint)</Typography>
                        </Box>
                        <Divider sx={{ my: 2 }} />
                        <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                            Nota: Actualizar el DOM real es costoso porque es un "árbol" pesado que el navegador debe procesar por completo.
                        </Typography>
                    </Paper>
                </Grid>

                {/* Virtual DOM Side */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper 
                        elevation={6} 
                        sx={{ 
                            p: 3, 
                            height: '100%', 
                            borderRadius: 4, 
                            border: '1px solid rgba(0, 255, 0, 0.2)',
                            background: 'rgba(0, 255, 0, 0.05)',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                            <SpeedIcon color="success" />
                            <Typography variant="h5" color="success" sx={{ fontWeight: 'bold' }}>
                                Virtual DOM (React)
                            </Typography>
                        </Box>
                        <Typography variant="body1" paragraph>
                            React usa una copia ligera (Virtual DOM) para:
                        </Typography>
                        <Box sx={{ ml: 2, mb: 3 }}>
                            <Typography variant="body2">• Detectar cambios (Diffing)</Typography>
                            <Typography variant="body2">• Batching (Agrupar actualizaciones)</Typography>
                            <Typography variant="body2">• Actualización mínima (Reconciliation)</Typography>
                        </Box>

                        <Box sx={{ mt: 'auto', textAlign: 'center', p: 3, bgcolor: 'background.paper', borderRadius: 4, border: '1px dashed' }}>
                            <Typography variant="h2" sx={{ fontWeight: 900, mb: 1 }}>{count}</Typography>
                            <Tooltip title="Esto usa useState de React" arrow>
                                <Button 
                                    variant="contained" 
                                    color="success" 
                                    startIcon={<AutorenewIcon />}
                                    onClick={() => setCount(count + 1)}
                                    sx={{ borderRadius: 10, px: 4 }}
                                >
                                    Interactuar
                                </Button>
                            </Tooltip>
                            <Box sx={{ mt: 2 }}>
                                <Chip label="React solo actualiza el número" color="primary" variant="outlined" size="small" />
                            </Box>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                    💡 <strong>Tip para el Profe:</strong> Cuando apretás el botón, React compara las versiones del 
                    Virtual DOM y decide que el único cambio es el nodo del número, evitando tocar el resto de la página.
                </Typography>
            </Box>
        </Box>
    );
};

export default VirtualDomDemo;
