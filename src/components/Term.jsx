const GLOSSARY = {
  beta: 'How much a stock tends to move relative to the overall market. Above 1 means more volatile than the market; below 1 means less.',
  rare_earth: 'A group of 17 elements essential to magnets, electronics, and clean-energy tech — not actually rare, but costly and polluting to refine at scale.',
  etf: 'Exchange-traded fund — a basket of stocks that trades like a single stock, used here as a proxy for the whole sector.',
};

export default function Term({ term, children }) {
  const definition = GLOSSARY[term];
  if (!definition) return <>{children}</>;
  return (
    <span className="term" tabIndex={0}>
      {children}
      <span className="term-tooltip" role="tooltip">{definition}</span>
    </span>
  );
}
