const rates = [
  { name: 'USD MOEX', value: '63,52', change: '+0,09' },
  { name: 'EUR MOEX', value: '70,86', change: '+0,14' },
  { name: 'НЕФТЬ', value: '64,90', change: '+1,63%' },
];

/** Выводит демонстрационные котировки под списком новостей. */
function CurrencyRates() {
  return (
    <div className="currency-rates" aria-label="Курсы и котировки">
      {rates.map((rate) => (
        <div className="currency-rate" key={rate.name}>
          <strong>{rate.name}</strong>
          <span>{rate.value}</span>
          <span className="muted">{rate.change}</span>
        </div>
      ))}
    </div>
  );
}

export default CurrencyRates;
