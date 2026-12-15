import { Benefit, Feature, ProcessStep } from '../models/LandingContent';

export class LandingContentRepository {
  getFeatures() {
    return [
      { id: 'inventory', title: 'Inventory management', description: 'Track products, stock movements, opening balances and item availability.', icon: 'Boxes' },
      { id: 'sales', title: 'Sales & orders', description: 'Create sales orders, support walk-in customers and maintain transaction history.', icon: 'TrendingUp' },
      { id: 'purchasing', title: 'Supplier receipt scanning', description: 'Upload a supplier receipt and let OCR capture the supplier, products, quantities, and prices. Review the details, match or add products, then update inventory without retyping every line.', icon: 'ClipboardList' },
      { id: 'customers', title: 'Customer records', description: 'Keep important customer details organized when you need them.', icon: 'Users' },
      { id: 'finance', title: 'Finance & ledger', description: 'Maintain ledger entries tied to business operations for clearer recordkeeping.', icon: 'ReceiptText' },
      { id: 'reports', title: 'Reports & insights', description: 'Review sales, purchases, stock and operational trends in one workspace.', icon: 'ChartNoAxesColumn' },
    ].map((item) => new Feature(item));
  }

  getBenefits() {
    return [
      { number: '01', title: 'One source of truth', description: 'Keep important records together instead of updating multiple files.' },
      { number: '02', title: 'Faster daily operations', description: 'Reduce repetitive encoding and streamline purchasing and sales.' },
      { number: '03', title: 'Clearer stock visibility', description: 'See stock changes and their source through inventory movements.' },
      { number: '04', title: 'Better decisions', description: 'Use organized transaction data to understand business performance.' },
    ].map((item) => new Benefit(item));
  }

  getSteps() {
    return [
      { number: '01', title: 'Set up your workspace', description: 'Organize your products, customers and suppliers.' },
      { number: '02', title: 'Run daily operations', description: 'Create sales and purchases, manage stock and track transactions.' },
      { number: '03', title: 'Review your progress', description: 'Use reports and ledger records to stay informed.' },
    ].map((item) => new ProcessStep(item));
  }
}

export const landingContent = new LandingContentRepository();
