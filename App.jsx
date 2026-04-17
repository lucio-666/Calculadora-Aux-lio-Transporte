import { useState } from 'react';

export default function App() {
  const [vb, setVb] = useState('');
  const [dias, setDias] = useState('');
  const [despesa, setDespesa] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = (e) => {
    e.preventDefault();

    const vencimento = parseFloat(vb) || 0;
    const deslocamento = parseFloat(dias) || 0;
    const despesaDiaria = parseFloat(despesa) || 0;

    const despesaMensal = despesaDiaria * 22;
    const desconto = 0.06 * ((vencimento / 30) * 22);
    const diferenca = despesaMensal - desconto;
    const valorDiario = diferenca / 22;
    const total = valorDiario * deslocamento;

    setResultado({
      despesaMensal,
      desconto,
      diferenca,
      valorDiario,
      total,
    });
  };

  return <div>Calculadora Auxílio Transporte</div>;
}
