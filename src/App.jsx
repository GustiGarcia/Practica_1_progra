import Saludo from "./components/Saludo";
import NavbarGus from "./components/navbarGus";
import button from '@mui/material/Button';

function App() {
  return (
    <>
      <NavbarGus />
      <div>
        <h1>¡Hola, mundo!</h1>
        <Saludo />
      </div>
    </>);
}

export default App;