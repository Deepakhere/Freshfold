export interface ClothingItem {
  name: string;
  quantity: number;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  pickup_date: string;
  pickup_time: string;
  clothes: Record<string, number>;
  accessories: Record<string, number>;
  special_instructions: string;
}

export interface Booking extends BookingFormData {
  id: string;
  status: string;
  total_items: number;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export interface PricingPlan {
  name: string;
  price: string;
  unit: string;
  features: string[];
  popular?: boolean;
}
