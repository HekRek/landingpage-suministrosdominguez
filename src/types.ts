export interface Lead {
  id: string;
  name: string;
  workshopName: string;
  phone: string;
  email: string;
  city: string;
  annualSavings: number;
  monthlyOrders: string;
  painPoint: string;
  serviceType: string;
  timestamp: string;
}

export interface QuizOption {
  key: string;
  label: string;
  desc?: string;
  multiplier: number; // Used to estimate custom financial savings
}

export interface QuizQuestion {
  id: string;
  text: string;
  description: string;
  options: QuizOption[];
  icon: string; // Lucide icon identifier
}
