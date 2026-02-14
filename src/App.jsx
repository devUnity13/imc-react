import { useState } from "react";
import "./App.css";

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [imc, setImc] = useState(null);
  const [pesoCalculado, setPesoCalculado] = useState("");
  const [alturaCalculada, setAlturaCalculada] = useState("");
  const [classificacao, setClassificacao] = useState("");
  const [loading, setLoading] = useState(false);


  const formatarAltura = (valor) => {
    let numeros = valor.replace(/\D/g, "");
    if (!numeros) return "";
    return numeros.replace(/(\d)(\d{2})$/, "$1,$2");
  };

  const calcularAltura = (e) => {
    setAltura(formatarAltura(e.target.value));
  };

  const calcularPeso = (e) => {
    setPeso(e.target.value);
  };

  const classificarImc = (valor) => {
    if (valor < 18.5) return "Magreza";
    if (valor < 25) return "Normal";
    if (valor < 30) return "Sobrepeso";
    if (valor < 35) return "Obesidade Grau I";
    if (valor < 40) return "Obesidade Grau II";
    return "Obesidade Grau III";
  };

  const calculaImc = () => {
    if (!altura || !peso) return;

    setLoading(true);
    setImc(null);

    const alturaNumero = parseFloat(altura.replace(",", "."));
    const pesoNumero = parseFloat(peso);

    setTimeout(() => {
      const resultado = pesoNumero / (alturaNumero * alturaNumero);

      setImc(resultado.toFixed(2));
      setClassificacao(classificarImc(resultado));
      setPesoCalculado(peso);
      setAlturaCalculada(altura);

      setAltura("");
      setPeso("");
      setLoading(false);
    }, 3000);
  };


  return (
    <div className="container">
      <h1>EBAC IMC!</h1>

      <form>
        <input
          type="text"
          placeholder="Altura (ex: 1,70)"
          value={altura}
          onChange={calcularAltura}
        />

        <input
          type="text"
          placeholder="Peso"
          value={peso}
          onChange={calcularPeso}
        />

        <button type="button" onClick={calculaImc}>
          Calcule o IMC
        </button>
      </form>
      <br />
      {loading && <p className="loading">Calculando...</p>}

      {!loading && imc && (
        <>
          <p>Altura: {alturaCalculada}</p>
          <p>Peso: {pesoCalculado}</p>
          <p>
            Seu IMC: <strong>{imc}</strong>
          </p>
          <p>
            Classificação: <strong>{classificacao}</strong>
          </p>
        </>
      )}

    </div>
  );
}

export default App;
