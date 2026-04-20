import React, { useState } from 'react';
import { Box, Typography, Button, Paper, Grid, Divider, Chip, Tooltip, TextField } from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import UpdateIcon from '@mui/icons-material/Update';

const VirtualDomDemo = () => {
    const [vDomCount, setVDomCount] = useState(0);
    const [realDomCount, setRealDomCount] = useState(0);
    const [vDomInput, setVDomInput] = useState("");
    const [realDomInput, setRealDomInput] = useState("");
    const [isFlashing, setIsFlashing] = useState(false);

    const handleRealDomClick = () => {
        setIsFlashing(true);
        // Simulamos que al reconstruir todo el árbol (DOM Real),
        // se pierde el estado no gestionado por React de forma nativa
        // o que la operación es tan costosa que "limpia" la interacción actual.
        setRealDomCount(prev => prev + 1);
        setRealDomInput(""); // "Simulamos" pérdida de estado
        setTimeout(() => setIsFlashing(false), 300);
    };

    return (
        <Box sx={{ mt: 6, mb: 10 }}>
            <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mb: 4 }}>
                Demo: DOM Real vs Virtual
            </Typography>

            <Grid container spacing={4}>
                {/* Real DOM Side */}
                <Grid item xs={12} md={6}>
                    <Paper 
                        elevation={6} 
                        sx={{ 
                            p: 3, 
                            height: '100%', 
                            borderRadius: 4, 
                            border: '1px solid rgba(255, 0, 0, 0.2)',
                            background: isFlashing ? 'rgba(255, 0, 0, 0.2)' : 'rgba(255, 0, 0, 0.05)',
                            transition: 'background 0.3s ease',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                            <UpdateIcon color="error" />
                            <Typography variant="h5" color="error" sx={{ fontWeight: 'bold' }}>
                                DOM Real
                            </Typography>
                        </Box>
                        
                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Escribe algo abajo y clickea el botón para ver qué pasa:
                        </Typography>

                        <TextField 
                            fullWidth 
                            label="Escribe aquí..." 
                            variant="outlined" 
                            size="small" 
                            value={realDomInput}
                            onChange={(e) => setRealDomInput(e.target.value)}
                            sx={{ mb: 3 }}
                        />

                        <Box sx={{ mt: 'auto', textAlign: 'center', p: 3, bgcolor: 'rgba(0,0,0,0.2)', borderRadius: 4, border: '1px dashed' }}>
                            <Typography variant="h2" sx={{ fontWeight: 900, mb: 1, color: isFlashing ? 'error.main' : 'inherit' }}>
                                {realDomCount}
                            </Typography>
                            <Button 
                                variant="contained" 
                                color="error" 
                                startIcon={<AutorenewIcon />}
                                onClick={handleRealDomClick}
                                sx={{ borderRadius: 10, px: 4 }}
                            >
                                Re-renderizar Todo
                            </Button>
                            <Box sx={{ mt: 2 }}>
                                <Chip label="Se pierde el estado del input" color="error" variant="outlined" size="small" />
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                {/* Virtual DOM Side */}
                <Grid item xs={12} md={6}>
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

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Escribe aquí también y clickea el botón:
                        </Typography>

                        <TextField 
                            fullWidth 
                            label="Persistencia de estado" 
                            variant="outlined" 
                            size="small" 
                            value={vDomInput}
                            onChange={(e) => setVDomInput(e.target.value)}
                            sx={{ mb: 3 }}
                        />

                        <Box sx={{ mt: 'auto', textAlign: 'center', p: 3, bgcolor: 'background.paper', borderRadius: 4, border: '1px dashed' }}>
                            <Typography variant="h2" sx={{ fontWeight: 900, mb: 1 }}>{vDomCount}</Typography>
                            <Tooltip title="Esto usa Diffing de React" arrow>
                                <Button 
                                    variant="contained" 
                                    color="success" 
                                    startIcon={<SpeedIcon />}
                                    onClick={() => setVDomCount(vDomCount + 1)}
                                    sx={{ borderRadius: 10, px: 4 }}
                                >
                                    Actualizar Nodo
                                </Button>
                            </Tooltip>
                            <Box sx={{ mt: 2 }}>
                                <Chip label="El input NO se borra" color="success" variant="outlined" size="small" />
                            </Box>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                    💡 <strong>Conclusión:</strong> En el DOM Real (izquierda), simulamos que una actualización pesada borra el progreso. 
                    El Virtual DOM (derecha) preserva todo el estado de la UI y solo actualiza el número de forma quirúrgica.
                </Typography>
            </Box>
        </Box>
    );
};

export default VirtualDomDemo;

