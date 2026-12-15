import { useState } from 'react';
import { ArrowRight, Check, ScanLine } from 'lucide-react';

// Illustrative demo data only — a fictional receipt showing the mechanism,
// not live business data (see PRODUCT.md "Evidence on Hand").
const LINES = [
  { product: 'Jasmine rice, 25 kg sack', qty: 12, unit: '₱1,120.00', amount: '₱13,440.00', inStock: 38 },
  { product: 'Cooking oil, 1 L bottle', qty: 48, unit: '₱96.50', amount: '₱4,632.00', inStock: 61 },
  { product: 'Sardines, canned', qty: 72, unit: '₱28.00', amount: '₱2,016.00', inStock: 84 },
  { product: 'Detergent powder, 500 g', qty: 36, unit: '₱74.00', amount: '₱2,664.00', inStock: 42 },
];

export default function ReceiptLedger() {
  const [active, setActive] = useState(0);
  const [matched, setMatched] = useState(() => new Set([0]));

  const select = (index) => {
    setActive(index);
    setMatched((prev) => new Set(prev).add(index));
  };

  return (
    <div className="rounded-[28px] bg-white p-5 shadow-dashboard sm:p-6">
      <p className="mb-4 flex flex-wrap items-center gap-2 text-sm font-bold text-ink">
        <ScanLine aria-hidden="true" size={17} className="text-violet" />
        Try it: pick a receipt line, watch it land in stock.
        <span className="ml-auto text-xs font-semibold text-muted tabular">
          {matched.size}/{LINES.length} matched
        </span>
      </p>

      <div className="grid items-start gap-4 sm:grid-cols-[minmax(0,5fr)_auto_minmax(0,6fr)] sm:gap-3">
        {/* Supplier receipt */}
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="border-b border-line bg-lilac px-4 py-3">
            <p className="text-[11px] font-bold tracking-[0.14em] text-violet">SUPPLIER RECEIPT</p>
            <p className="mt-1 text-[11px] text-muted">Demo · illustrative figures</p>
          </div>
          <ul className="divide-y divide-line">
            {LINES.map((line, i) => {
              const isActive = i === active;
              return (
                <li key={line.product}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-pressed={isActive}
                    className={`flex w-full items-baseline gap-2.5 px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet ${
                      isActive ? 'bg-lilac' : 'hover:bg-paper'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex size-5 shrink-0 translate-y-0.5 items-center justify-center rounded-full border ${
                        matched.has(i)
                          ? 'border-violet bg-violet text-white'
                          : 'border-line bg-white text-transparent'
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-bold leading-tight text-ink">
                        {line.product}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium text-muted tabular">
                        {line.qty} × {line.unit}
                      </span>
                    </span>
                    <span className="text-[12px] font-bold text-ink tabular">{line.amount}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between bg-paper px-4 py-3 text-[12px] font-bold text-ink tabular">
            <span>TOTAL</span>
            <span>₱22,752.00</span>
          </div>
        </div>

        <ArrowRight
          aria-hidden="true"
          className="mx-auto hidden text-violet sm:mt-20 sm:block"
          size={26}
          strokeWidth={2.5}
        />
        <ArrowRight
          aria-hidden="true"
          className="mx-auto rotate-90 text-violet sm:hidden"
          size={24}
          strokeWidth={2.5}
        />

        {/* Stock ledger it writes */}
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="flex items-baseline justify-between border-b border-line bg-paper px-4 py-3">
            <p className="text-[11px] font-bold tracking-[0.14em] text-ink">STOCK LEDGER</p>
            <p className="text-[11px] text-muted">Movement · source</p>
          </div>
          <ul className="divide-y divide-line" aria-live="polite">
            {LINES.map((line, i) => {
              const isActive = i === active;
              return (
                <li
                  key={line.product}
                  className={`px-4 py-3 transition-colors ${isActive ? 'bg-lilac' : ''}`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[13px] font-bold leading-tight text-ink">{line.product}</p>
                    {isActive && (
                      <span className="shrink-0 rounded-full bg-violet px-2 py-0.5 text-[10px] font-bold tracking-wide text-white tabular">
                        +{line.qty} IN
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-muted tabular">
                    Receipt line {i + 1} · now {line.inStock} in stock
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-line bg-paper px-4 py-3 text-[12px] font-medium leading-relaxed text-muted">
            No retyping. The quantities on the receipt become stock movements, each one traceable
            to its source line.
          </p>
        </div>
      </div>
    </div>
  );
}
