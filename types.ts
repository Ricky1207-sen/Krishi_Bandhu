
export enum Role {
  USER = 'user',
  ASSISTANT = 'assistant',
}

export interface User {
  name: string;
  email: string;
  picture: string;
}

export interface Message {
  id: number;
  role: Role;
  content: string;
  image?: {
    mimeType: string;
    data: string;
  };
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  countryCode: 'GB' | 'IN';
}

export enum View {
  LANDING,
  LOGIN,
  LANGUAGE_SELECTOR,
  DASHBOARD,
  CHAT,
  IMAGE_UPLOAD,
  MARKET_FINDER,
}

export interface Advisory {
  title: string;
  description: string;
  type: 'irrigation' | 'fertilizer' | 'harvesting' | 'general';
}

export interface Alert {
  icon: 'frost' | 'wheatRust' | 'riceBlast' | 'systemAlert' | 'general';
  title: string;
  level: string;
  description: string;
}

export interface MarketData {
  summary: string;
  location: string;
  crop: string;
  currentPrice: string;
  avgPrice: string;
  priceTrend: 'up' | 'down' | 'stable';
  changeAmount: string;
  chartData: { label: string; value: number }[];
  marketArrivals: string;
  qualityGrade: string;
  nearbyMarkets: {
    name: string;
    price: string;
    distance: string;
  }[];
  lastUpdated: string;
}
