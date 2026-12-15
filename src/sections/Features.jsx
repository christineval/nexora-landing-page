import { useState } from 'react';
import {
  ArrowDown,
  Boxes,
  ChartNoAxesColumn,
  ClipboardList,
  ReceiptText,
  TrendingUp,
  Users,
} from 'lucide-react';
import { landingContent } from '../data/landingData';
import ReceiptLedger from '../components/ReceiptLedger';

const icons = { Boxes, TrendingUp, ClipboardList, Users, ReceiptText, ChartNoAxesColumn };
const labels = {
  inventory: 'Inventory',
  sales: 'Sales',
  purchasing: 'Purchasing',
  customers: 'Customers',
  finance: 'Finance',
  reports: 'Reports',
};
const contexts = {
  inventory: [
    'Products & opening balances',
    'Stock movements & their source',
    'Item availability',
  ],
  sales: ['Sales orders', 'Walk-in customers', 'Transaction history'],
  purchasing: [
    'Upload a supplier receipt',
    'Review & match products',
    'Update inventory',
  ],
  customers: [
    'Important customer details',
    'Organized records',
    'Available when you need them',
  ],
  finance: ['Ledger entries', 'Business operations', 'Clearer recordkeeping'],
  reports: ['Sales & purchases', 'Stock trends', 'Operational insights'],
};

export default function Features() {
  const features = landingContent.getFeatures();
  const [activeId, setActiveId] = useState('inventory');
  const active = features.find((feature) => feature.id === activeId);
  const ActiveIcon = icons[active.icon];

  return (
    <section id="product" className="atlas-product" aria-labelledby="product-title">
      <div className="atlas-shell">
        <div className="map-heading">
          <h2 id="product-title">
            Everything your business
            <br className="hidden sm:block" /> needs, connected.
          </h2>
          <p>
            Manage day-to-day operations without switching between spreadsheets and
            disconnected tools.
          </p>
        </div>
        <div className="operations-map">
          <div className="map-stations" aria-label="Explore Nexora capabilities">
            {features.map((feature) => {
              const Icon = icons[feature.icon];
              const selected = feature.id === activeId;
              return (
                <button
                  key={feature.id}
                  type="button"
                  className={`map-station ${selected ? 'is-active' : ''}`}
                  aria-pressed={selected}
                  aria-controls="operation-detail"
                  onClick={() => setActiveId(feature.id)}
                >
                  <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
                  <span>{labels[feature.id]}</span>
                  <span className="station-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <div className="map-junction" aria-hidden="true">
            <span>One connected workspace</span>
            <ArrowDown size={18} />
          </div>
        </div>
        <div
          id="operation-detail"
          className="operation-detail"
          role="region"
          aria-label="Selected capability"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="operation-copy">
            <ActiveIcon aria-hidden="true" size={27} strokeWidth={1.6} />
            <h3>{active.title}</h3>
            <p>{active.description}</p>
          </div>
          <ul className="operation-context">
            {contexts[activeId].map((context) => (
              <li key={context}>
                <span>{context}</span>
                <span className="context-dot" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
        <p className="map-hint">Choose an operation above to explore your workspace.</p>
        {activeId === 'purchasing' && (
          <div className="purchasing-proof">
            <ReceiptLedger />
            <figure>
              <h3>Watch a receipt become stock</h3>
              <p>
                The real flow, start to finish: scan a supplier receipt, review what OCR
                captured, match the products, and update inventory.
              </p>
              <video
                src="/video/nexora.mp4"
                muted
                playsInline
                controls
                preload="metadata"
                aria-label="Demo of scanning a supplier receipt with OCR, matching products and updating inventory"
              />
              <figcaption>
                Supplier receipt → OCR → Review &amp; match → Stock updated
              </figcaption>
            </figure>
          </div>
        )}
      </div>
    </section>
  );
}
