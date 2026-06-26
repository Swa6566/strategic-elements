const STAGES = [
  {
    name: 'Extraction',
    detail: 'Mining ore or brine',
    companies: ['MP Materials', 'Lithium Americas'],
  },
  {
    name: 'Refining',
    detail: 'Separating elements, producing chemicals',
    companies: ['MP Materials', 'Lynas', 'Albemarle', 'Energy Fuels'],
  },
  {
    name: 'Magnets & cells',
    detail: 'NdFeB magnets, battery-grade lithium compounds',
    companies: ['MP Materials (Fort Worth)', 'Albemarle'],
  },
  {
    name: 'End use',
    detail: 'EV motors, wind turbines, batteries, defense',
    companies: ['Automakers, OEMs, utilities'],
  },
];

export default function SupplyChain() {
  return (
    <section className="supply-chain" aria-label="Supply chain stages">
      <h2 className="section-title">Where each company sits in the chain</h2>
      <div className="supply-chain-row">
        {STAGES.map((s, i) => (
          <div className="supply-chain-stage" key={s.name}>
            <div className="supply-chain-card">
              <span className="supply-chain-stage-name">{s.name}</span>
              <span className="supply-chain-stage-detail">{s.detail}</span>
              <ul className="supply-chain-companies">
                {s.companies.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            {i < STAGES.length - 1 && <span className="supply-chain-arrow" aria-hidden="true">→</span>}
          </div>
        ))}
      </div>
    </section>
  );
}
