import { srmToHex } from '../lib/color';
import { rangeLabel } from '../lib/catalog';
import { MAX_COMPARE, toggleCompare, useCompare } from '../lib/compare';
import type { BjcpStyle } from '../data/bjcp';

export function CompareButton({ styleId }: { styleId: string }) {
  const ids = useCompare();
  const selected = ids.includes(styleId);
  const full = ids.length >= MAX_COMPARE;
  return <button className={`compare-toggle ${selected ? 'on' : ''}`} onClick={() => toggleCompare(styleId)}
    disabled={!selected && full} aria-pressed={selected}
    aria-label={`${selected ? 'Rimuovi dal confronto' : 'Confronta'} ${styleId}`}
    title={!selected && full ? `Massimo ${MAX_COMPARE} stili: rimuovine uno dal confronto` : undefined}>
    {selected ? 'Nel confronto' : 'Confronta'}
  </button>;
}

export function StyleNumbers({ style: s }: { style: BjcpStyle }) {
  return <dl className="style-numbers">
    <div><dt>Gradazione</dt><dd>{rangeLabel(s.abv, '% vol')}</dd></div>
    <div><dt>Amarezza</dt><dd>{rangeLabel(s.ibu, ' IBU')}</dd></div>
    <div><dt>Colore</dt><dd>{rangeLabel(s.color, ' SRM')}</dd></div>
  </dl>;
}

export function ColorScale({ range }: { range: [number, number] | null }) {
  const samples = [0, 1, 3, 5, 7, 9, 12, 15, 18, 22, 27, 35, 45, 50];
  const position = (srm: number) => Math.max(0, Math.min(100, srm * 2));
  const gradient = `linear-gradient(to right, ${samples.map(n => `${srmToHex(n)} ${position(n)}%`).join(', ')})`;
  return <div className="color-scale">
    <div className="color-scale-head"><span>Colore nel bicchiere</span><span>{rangeLabel(range, ' SRM')}</span></div>
    <div className="color-spectrum" aria-hidden="true" style={{ background: gradient }}>
      {range && <span className="color-spectrum-range" style={{
        left: `${position(range[0])}%`, width: `${position(range[1]) - position(range[0])}%`,
      }} />}
    </div>
    <div className="color-scale-labels"><span>Chiaro</span><span>Scuro</span></div>
    {!range && <p className="caption">Il BJCP non dichiara un intervallo di colore per questo stile.</p>}
  </div>;
}
