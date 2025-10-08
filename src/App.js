import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {Futbolsala} from './deportes/Futbol.jsx';
import { NavBarComp } from './deportes/NavBar.jsx';
import {Baloncesto}  from './deportes/Baloncesto.jsx';
import {Golf} from './deportes/Golf.jsx';
import {Natacion} from './deportes/Natacion.jsx';
import {Vaquitas} from './deportes/Vaquitas.jsx'
import CrearAnimal from './deportes/CrearAnimal';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
                      <Routes>
                                <Route path='/' element={ <NavBarComp />} >
                                  <Route path='/futbol' element={ <Futbolsala />} />  
                                  <Route path='/baloncesto' element={ <Baloncesto />} /> 
                                  <Route path='/Golf' element={ <Golf />} /> 
                                  <Route path='/natacion' element={ <Natacion />} />
                                  <Route path='/vaquitas' element={ <Vaquitas />} /> 
                                  <Route path='/crear' element={ <CrearAnimal />} />              
                                </Route>
                      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
