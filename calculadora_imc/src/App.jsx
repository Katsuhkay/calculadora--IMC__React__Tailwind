import { useState } from "react";

export default function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [resultado, setResultado] = useState("");

  function calcularIMC() {
    const alturaEmMetros = parseFloat(altura) / 100;
    const pesoNum = parseFloat(peso);

    if (!alturaEmMetros || !pesoNum) {
      setResultado("Preencha altura e peso corretamente!");
      return;
    }

    const imc = pesoNum / (alturaEmMetros * alturaEmMetros);
    let categoria = "";

    if (imc < 18.5) categoria = "Abaixo do peso";
    else if (imc < 25) categoria = "Peso normal";
    else if (imc < 30) categoria = "Sobrepeso";
    else categoria = "Obesidade";

    setResultado(`Seu IMC é ${imc.toFixed(1)} (${categoria})`);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500 p-4">
      <div className="bg-white p-8 rounded-lg shadow-2xl max-w-5xl w-full text-center overflow-x-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Calculadora IMC
        </h1>
        <p className="text-gray-700 mb-4">
          Para que serve o cálculo de IMC?
        </p>
        <p className="text-gray-700 mb-4">
          O Índice de Massa Corporal (IMC) é uma medida que relaciona o peso e a altura de uma pessoa, ajudando a identificar se ela está dentro de uma faixa de peso saudável. É amplamente utilizado como um indicador inicial para avaliar o estado nutricional e os riscos à saúde associados ao peso corporal.
        </p>

        <p className="text-gray-700 mb-8">
          A seguir, você encontrará uma tabela com as classificações do IMC, os valores correspondentes e o que cada faixa representa em termos de saúde e riscos associados.
        </p>

        {/* Container da tabela com rolagem horizontal */}
        <div className="overflow-x-auto mb-8">
          <table className="table-auto w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-4 py-2">Classificação</th>
                <th className="border border-gray-300 px-4 py-2">IMC (kg/m²)</th>
                <th className="border border-gray-300 px-4 py-2">O que representa</th>
                <th className="border border-gray-300 px-4 py-2">Riscos à saúde</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Baixo peso muito grave</td>
                <td className="border border-gray-300 px-4 py-2">Abaixo de 16</td>
                <td className="border border-gray-300 px-4 py-2">Magreza extrema</td>
                <td className="border border-gray-300 px-4 py-2">
                  Alto risco de desnutrição, problemas ósseos, imunidade muito baixa.
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Baixo peso grave</td>
                <td className="border border-gray-300 px-4 py-2">16 a 16,9</td>
                <td className="border border-gray-300 px-4 py-2">Magreza acentuada</td>
                <td className="border border-gray-300 px-4 py-2">
                  Risco elevado de complicações de saúde, fadiga, stress.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Baixo peso</td>
                <td className="border border-gray-300 px-4 py-2">17 a 18,4</td>
                <td className="border border-gray-300 px-4 py-2">Abaixo do peso ideal</td>
                <td className="border border-gray-300 px-4 py-2">
                  Maior susceptibilidade a doenças, cansaço, amenorreia (em mulheres).
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Peso normal</td>
                <td className="border border-gray-300 px-4 py-2">18,5 a 24,9</td>
                <td className="border border-gray-300 px-4 py-2">Peso considerado saudável</td>
                <td className="border border-gray-300 px-4 py-2">
                  Risco menor para doenças cardiovasculares e metabólicas.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Sobrepeso</td>
                <td className="border border-gray-300 px-4 py-2">25 a 29,9</td>
                <td className="border border-gray-300 px-4 py-2">Acima do peso ideal</td>
                <td className="border border-gray-300 px-4 py-2">
                  Risco aumentado para diabetes, hipertensão, infarto.
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Obesidade Grau I</td>
                <td className="border border-gray-300 px-4 py-2">30 a 34,9</td>
                <td className="border border-gray-300 px-4 py-2">Obesidade leve</td>
                <td className="border border-gray-300 px-4 py-2">
                  Risco alto para diabetes, apneia do sono, angina.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Obesidade Grau II</td>
                <td className="border border-gray-300 px-4 py-2">35 a 39,9</td>
                <td className="border border-gray-300 px-4 py-2">Obesidade severa</td>
                <td className="border border-gray-300 px-4 py-2">
                  Risco muito alto para doenças cardíacas, AVC, alguns cânceres.
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Obesidade Grau III</td>
                <td className="border border-gray-300 px-4 py-2">40 ou mais</td>
                <td className="border border-gray-300 px-4 py-2">Obesidade mórbida</td>
                <td className="border border-gray-300 px-4 py-2">
                  Risco extremamente alto e grave para diversas comorbidades.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Inputs e botão */}
        <p className="text-gray-700 mb-2">Para começar, coloque sua altura:</p>
        <input
          className="border-2 rounded p-2 mt-2 mb-4"
          type="number"
          name="altura"
          placeholder="Altura (em cm)"
          id="altura"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
        />

        <p className="text-gray-700 mb-2">Agora, coloque seu peso:</p>
        <input
          type="number"
          name="peso"
          placeholder="Peso (em kg)"
          id="peso"
          className="border-2 rounded p-2 mt-2 mb-4"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
        />

        <button
          onClick={calcularIMC}
          className="bg-purple-500 block mx-auto text-center text-white px-4 py-2 rounded hover:bg-purple-600 transition"
        >
          Calcular IMC
        </button>

        <div id="resultado" className="mt-4 text-gray-800 font-semibold">
          {resultado || "Seu IMC aparecerá aqui."}
        </div>
      </div>
    </div>
  );
}
