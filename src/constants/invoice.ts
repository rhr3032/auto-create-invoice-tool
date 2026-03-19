import { InvoiceData, EmailData, Currency, PaymentMethod } from '../types/invoice';

export const DEFAULT_CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', exchangeRate: 1.0, serviceFee: 0, serviceFeeType: 'fixed' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', exchangeRate: 1.35, serviceFee: 2.5, serviceFeeType: 'percentage' }
];

export const AVAILABLE_CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', exchangeRate: 1.0, serviceFee: 0, serviceFeeType: 'fixed' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', exchangeRate: 1.35, serviceFee: 2.5, serviceFeeType: 'percentage' },
  { code: 'EUR', name: 'Euro', symbol: '€', exchangeRate: 0.85, serviceFee: 25, serviceFeeType: 'fixed' },
  { code: 'GBP', name: 'British Pound', symbol: '£', exchangeRate: 0.75, serviceFee: 3.0, serviceFeeType: 'percentage' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', exchangeRate: 110.0, serviceFee: 15, serviceFeeType: 'fixed' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', exchangeRate: 1.45, serviceFee: 2.0, serviceFeeType: 'percentage' }
];

export const DEFAULT_PAYMENT_METHODS: PaymentMethod[] = [
  { id: '1', name: 'Bank Transfer', enabled: true, processingFee: 0, processingFeeType: 'fixed', terms: 'Preferred method. No additional fees. Please include invoice number in payment reference.' },
  { id: '2', name: 'PayPal', enabled: true, processingFee: 2.9, processingFeeType: 'percentage', terms: 'Instant processing. 2.9% + $0.30 fee applies. Send to: payments@yourcompany.com' }
];

export const AVAILABLE_PAYMENT_METHODS: PaymentMethod[] = [
  { id: '1', name: 'Bank Transfer', enabled: true, processingFee: 0, processingFeeType: 'fixed', terms: 'Preferred method. No additional fees. Please include invoice number in payment reference.' },
  { id: '2', name: 'PayPal', enabled: true, processingFee: 2.9, processingFeeType: 'percentage', terms: 'Instant processing. 2.9% + $0.30 fee applies. Send to: payments@yourcompany.com' },
  { id: '3', name: 'Credit Card', enabled: true, processingFee: 3.5, processingFeeType: 'percentage', terms: 'Visa, MasterCard, Amex accepted. 3.5% processing fee. Secure online payment portal available.' },
  { id: '4', name: 'Check', enabled: false, processingFee: 0, processingFeeType: 'fixed', terms: 'Allow 5-7 business days for processing. Make payable to: Your Company Name' },
  { id: '5', name: 'Cryptocurrency', enabled: false, processingFee: 1.5, processingFeeType: 'percentage', terms: 'Bitcoin, Ethereum accepted. 1.5% network fee. Contact us for wallet address.' },
  { id: '6', name: 'Wire Transfer', enabled: false, processingFee: 25, processingFeeType: 'fixed', terms: 'For large transactions. $25 processing fee. Allow 1-3 business days for international transfers.' },
  { id: '7', name: 'Apple Pay', enabled: false, processingFee: 2.9, processingFeeType: 'percentage', terms: 'Mobile payments via Apple Pay. 2.9% processing fee applies.' },
  { id: '8', name: 'Google Pay', enabled: false, processingFee: 2.9, processingFeeType: 'percentage', terms: 'Mobile payments via Google Pay. 2.9% processing fee applies.' }
];

export const INITIAL_INVOICE_DATA: InvoiceData = {
  invoiceNumber: '',
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  clientName: '',
  clientEmail: '',
  clientAddress: '',
  projectName: '',
  projectDescription: '',
  showProjectInfo: true,
  lineItems: [
    { id: '1', description: '', quantity: 1, rate: 0, amount: 0 }
  ],
  subtotal: 0,
  taxRate: 0,
  taxAmount: 0,
  total: 0,
  notes: '',
  companyName: '',
  companyAddress: '',
  companyEmail: '',
  paymentInstructions: 'Payment is due within 30 days of invoice date. Please include invoice number with payment.',
  businessId1Label: '',
  businessId1Value: '',
  businessId2Label: '',
  businessId2Value: '',
  paymentScheduleType: 'one-time',
  paymentSchedule: [
    { 
      id: '1', 
      percentage: 50, 
      dueDate: new Date().toISOString().split('T')[0], 
      amount: 0, 
      description: 'Initial payment' 
    },
    { 
      id: '2', 
      percentage: 50, 
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], 
      amount: 0, 
      description: 'Final payment' 
    }
  ],
  baseCurrency: 'USD',
  acceptedCurrencies: DEFAULT_CURRENCIES,
  showAcceptedCurrencies: true,
  paymentMethods: DEFAULT_PAYMENT_METHODS,
  showPaymentMethods: true, // Default to showing payment methods
  exchangeRatePolicy: 'Exchange rates are updated daily and locked at time of invoice generation. Rates may vary for payments made after 30 days from invoice date.',
  showExchangeRatePolicy: false,
  generalServiceFee: 0,
  generalServiceFeeType: 'fixed',
  currencySpecificTerms: 'Currency conversion fees may apply for international payments. All fees are clearly disclosed before processing. Contact us for current rates and terms for large transactions.',
  showCurrencySpecificTerms: false
};

export const SAMPLE_INVOICE_DATA: InvoiceData = {
  invoiceNumber: '00001',
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  clientName: 'Acme Corporation',
  clientEmail: 'billing@acme.com',
  clientAddress: '123 Business Ave\nNew York, NY 10001\nPhone: (555) 123-4567',
  projectName: 'Website Redesign',
  projectDescription: 'Complete website redesign including UX/UI design, frontend development, and responsive implementation',
  showProjectInfo: true,
  lineItems: [
    { id: '1', description: 'UX/UI Design', quantity: 1, rate: 2500, amount: 2500 },
    { id: '2', description: 'Frontend Development', quantity: 40, rate: 125, amount: 5000 },
    { id: '3', description: 'Responsive Implementation', quantity: 1, rate: 1200, amount: 1200 }
  ],
  subtotal: 0,
  taxRate: 8.25,
  taxAmount: 0,
  total: 0,
  notes: 'Thank you for your business! Payment is due within 30 days.',
  companyName: 'Your Design Studio LLC',
  companyAddress: '456 Creative Street\nDesign City, DC 20001\nPhone: (555) 987-6543',
  companyEmail: 'hello@yourdesignstudio.com',
  paymentInstructions: 'Payment is due within 30 days of invoice date. Please include invoice number with payment. We accept multiple currencies and payment methods as outlined below.',
  businessId1Label: 'Tax ID',
  businessId1Value: '12-3456789',
  businessId2Label: 'Business License',
  businessId2Value: 'BL-2024-001234',
  paymentScheduleType: 'one-time',
  paymentSchedule: [
    { 
      id: '1', 
      percentage: 50, 
      dueDate: new Date().toISOString().split('T')[0], 
      amount: 0, 
      description: 'Initial payment' 
    },
    { 
      id: '2', 
      percentage: 50, 
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], 
      amount: 0, 
      description: 'Final payment' 
    }
  ],
  baseCurrency: 'USD',
  acceptedCurrencies: [
    { code: 'USD', name: 'US Dollar', symbol: '$', exchangeRate: 1.0, serviceFee: 0, serviceFeeType: 'fixed' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', exchangeRate: 1.35, serviceFee: 2.5, serviceFeeType: 'percentage' }
  ],
  showAcceptedCurrencies: true,
  paymentMethods: [
    { id: '1', name: 'Bank Transfer', enabled: true, processingFee: 0, processingFeeType: 'fixed', terms: 'Preferred method. No additional fees. Please include invoice number in payment reference.' },
    { id: '2', name: 'PayPal', enabled: true, processingFee: 2.9, processingFeeType: 'percentage', terms: 'Instant processing. 2.9% + $0.30 fee applies. Send to: payments@yourdesignstudio.com' }
  ],
  showPaymentMethods: true, // Default to showing payment methods
  exchangeRatePolicy: 'Exchange rates are updated daily and locked at time of invoice generation. Rates may vary for payments made after 30 days from invoice date.',
  showExchangeRatePolicy: false,
  generalServiceFee: 0,
  generalServiceFeeType: 'fixed',
  currencySpecificTerms: 'Currency conversion fees may apply for international payments. All fees are clearly disclosed before processing. Contact us for current rates and terms for large transactions.',
  showCurrencySpecificTerms: false
};

export const INITIAL_EMAIL_DATA: EmailData = {
  to: '',
  cc: '',
  bcc: '',
  subject: '',
  body: '',
  attachInvoice: true,
  priority: 'normal'
};

export const MOCK_EXTRACTED_DATA = {
  company: {
    name: 'TechCorp Solutions Inc.',
    email: 'billing@techcorp.com',
    address: '789 Innovation Drive\nSan Francisco, CA 94105\nPhone: (415) 555-0123',
    businessId1Label: 'Federal Tax ID',
    businessId1Value: '12-3456789',
    businessId2Label: 'State License',
    businessId2Value: 'CA-2024-567890'
  },
  client: {
    name: 'Global Enterprises Ltd.',
    email: 'accounts@globalent.com',
    address: '456 Commerce Plaza\nNew York, NY 10001\nPhone: (212) 555-0456'
  }
};