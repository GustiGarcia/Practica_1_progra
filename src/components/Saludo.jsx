import button from '@mui/material/Button';

function Saludo() {

    const manejarClick = () => {
        console.log("Hola");
    }

    return (
        <>
            <h2>Estoy aprendiendo React 😎</h2>
            <button variant="contained" onClick={manejarClick}>Click</button>
        </>
    )
}

export default Saludo