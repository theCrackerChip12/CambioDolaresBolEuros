import { useRef, useState } from 'react';
import Resultado from './Resultado';
import '../estilos/Conversor.css';

function Conversor() {
  const dolaresRef = useRef(null);
  const bolivianosRef = useRef(null);
  const eurosRef = useRef(null);

  const [bolivianos, setBolivianos] = useState('0.00');
  const [euros, setEuros] = useState('0.00');

  function calcular(e) {
    e.preventDefault();

    const cantidadDolares = parseFloat(dolaresRef.current.value) || 0;
    const cantidadBolivianos = parseFloat(bolivianosRef.current.value);
    const cantidadEuros = parseFloat(eurosRef.current.value);

    setBolivianos((cantidadDolares * cantidadBolivianos).toFixed(2));
    setEuros((cantidadDolares * cantidadEuros).toFixed(2));
  }

  return (
    <main className="conversor-container">
      <h1>CALCULAR DOLARES A BOLIVIANOS Y EUROS</h1>

      <form className="conversor-form">
        <div className="campo-dolares">
          <label htmlFor="dolares">Introduzca la cantidad de dolares</label>
          <input id="dolares" type="number" step="any" min="0" ref={dolaresRef} />
        </div>

        <div className="campo-cambio">
          <label htmlFor="cambioBolivianos">Tipo de cambio en Bs.</label>
          <select id="cambioBolivianos" ref={bolivianosRef}>
            <option value="6.96">6.96</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
            <option value="11">11</option>
            <option value="12.5">12.5</option>
          </select>
        </div>

        <div className="campo-cambio">
          <label htmlFor="cambioEuros">Tipo de cambio en Euros.</label>
          <select id="cambioEuros" ref={eurosRef}>
            <option value="0.86">0.86</option>
            <option value="0.90">0.90</option>
            <option value="0.95">0.95</option>
            <option value="1">1</option>
          </select>
        </div>

        <button className="btn-aceptar" type="submit" onClick={calcular}>
          Aceptar
        </button>
      </form>

      <Resultado bolivianos={bolivianos} euros={euros} />
      <a id="enlace" href="https://github.com/theCrackerChip12/CambioDolaresBolEuros">Clickeame para ver el código</a>
    </main>
  );
}

export default Conversor;