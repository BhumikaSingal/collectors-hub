export type Condition = 'New' | 'Like New' | 'Good' | 'Fair' | 'Poor';

export interface Seller {
  id: string;
  name: string;
  location?: string;
}

export interface Item {
  id: string;
  title: string;
  category: string;
  condition: Condition;
  price: number;
  seller: Seller;
  location?: string;
  images: string[];
  description?: string;
  createdAt: string;
}

export type CollectionName = 'owned' | 'wishlist' | 'selling';

export interface CollectionItem extends Item {
  dateAdded: string;
  estimatedValue: number;
}

export interface Post {
  id: string;
  user: { id: string; name: string; avatar?: string };
  image?: string;
  caption?: string;
  likes: number;
  comments: number;
  category?: string;
  createdAt: string;
}
