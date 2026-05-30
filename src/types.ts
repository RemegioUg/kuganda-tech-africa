export type Language = 'en' | 'lg' | 'sw';

export interface User {
  id: string;
  phoneNumber: string;
  name: string;
  role: 'farmer' | 'admin';
  language: Language;
  createdAt: string;
}

export interface Farmer {
  id: string; // matches user.id
  userId: string;
  farmSizeAcres: number;
  primaryCrop: string;
  district: string;
  country: 'Uganda' | 'Kenya' | 'Rwanda';
  harvestHistoryAvgUgx: number;
  nationalId: string;
  creditScore: number; // 300 - 850
}

export interface Loan {
  id: string;
  farmerId: string;
  farmerName: string;
  phoneNumber: string;
  amountUgx: number;
  repaymentPeriodMonths: number;
  purpose: 'Seeds' | 'Fertilizer' | 'Labor' | 'Livestock' | 'Equipment';
  cropType: string;
  farmSize: number;
  repaymentAmountUgx: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Paid' | 'Overdue';
  appliedDate: string;
  approvedDate?: string;
  dueDate: string;
  syncedOffline: boolean;
}

export interface Repayment {
  id: string;
  loanId: string;
  farmerId: string;
  amountPaidUgx: number;
  paymentMethod: 'Mobile Money (MTN)' | 'Airtel Money' | 'M-Pesa';
  paymentDate: string;
  transactionReference: string;
  statusString: 'Verified' | 'Pending Verification';
}

export interface Crop {
  id: string;
  name: string;
  expectedHarvestMonths: number;
  averageYieldPerAcreKg: number;
  currentMarketPricePerKg: number;
}

export interface WeatherAlert {
  id: string;
  region: string;
  alertType: string; // "Heavy Rain" | "Drought" | "Pest Alert"
  severity: 'Low' | 'Moderate' | 'High';
  message: string;
  farmingTip: string;
  date: string;
}

export interface MarketplaceProduct {
  id: string;
  name: string;
  category: 'Seeds' | 'Fertilizer' | 'Equipment';
  supplierName: string;
  priceUgx: number;
  unit: string; // e.g., "2kg", "50kg bag", "Unit"
  imageSrc: string;
  description: string;
  verified: boolean;
}

export interface Order {
  id: string;
  farmerId: string;
  farmerName: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    priceUgx: number;
  }[];
  totalPriceUgx: number;
  deliveryAddress: string;
  paymentMethod: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  orderDate: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  type: 'loan' | 'weather' | 'order' | 'system';
  createdAt: string;
}
