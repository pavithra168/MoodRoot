
export type UserProfile = {
  uid: string;
  email?: string;
  displayName?: string;
  farmName?: string;
  expoPushToken?: string;
  createdAt?: any;
  updatedAt?: any;
};

export type ChatMessage = {
  id?: string;
  uid: string;
  text: string;
  role?: 'user' | 'bot' | 'system';
  meta?: Record<string, any>;
  createdAt?: any;
};

export type CropItem = {
  id?: string;
  name: string;
  description?: string;
  imageUrl?: string;
  createdAt?: any;
};