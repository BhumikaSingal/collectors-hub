import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CollectionItem, CollectionName, Item } from '../types';

interface CollectionsState {
  owned: CollectionItem[];
  wishlist: CollectionItem[];
  selling: CollectionItem[];
}

interface CollectionsContextValue {
  collections: CollectionsState;
  addToCollection: (collection: CollectionName, item: Item | CollectionItem) => { ok: boolean; message?: string };
  removeFromCollection: (collection: CollectionName, itemId: string) => CollectionItem | undefined;
  moveItem: (from: CollectionName, to: CollectionName, itemId: string) => { ok: boolean; message?: string; movedItem?: CollectionItem; originalItem?: CollectionItem };
}

const STORAGE_KEY = 'collectors_hub_collections_v1';

const CollectionsContext = createContext<CollectionsContextValue | undefined>(undefined);

const defaultState: CollectionsState = {
  owned: [],
  wishlist: [],
  selling: [],
};

function mapItemToCollectionItem(item: Item): CollectionItem {
  return {
    ...item,
    dateAdded: new Date().toISOString(),
    estimatedValue: Math.round(item.price * (1 + Math.random() * 0.5)),
  };
}

export const CollectionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collections, setCollections] = useState<CollectionsState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CollectionsState) : defaultState;
    } catch (e) {
      console.error('Failed to read collections from storage', e);
      return defaultState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collections));
    } catch (e) {
      console.error('Failed to write collections to storage', e);
    }
  }, [collections]);

  const addToCollection = (collection: CollectionName, item: Item | CollectionItem) => {
    let result = { ok: true } as { ok: boolean; message?: string };
    setCollections((prev) => {
      const exists = prev[collection].some((i) => i.id === item.id);
      if (exists) {
        result = { ok: false, message: 'Item already in collection' };
        return prev;
      }
      const newItem: CollectionItem = 'dateAdded' in item ? (item as CollectionItem) : mapItemToCollectionItem(item as Item);
      return { ...prev, [collection]: [newItem, ...prev[collection]] };
    });
    return result;
  };

  const removeFromCollection = (collection: CollectionName, itemId: string): CollectionItem | undefined => {
    let removed: CollectionItem | undefined;
    setCollections((prev) => {
      const list = prev[collection];
      const filtered = list.filter((i) => {
        const match = i.id === itemId;
        if (match) removed = i;
        return !match;
      });
      return { ...prev, [collection]: filtered };
    });
    return removed;
  };

  const moveItem = (from: CollectionName, to: CollectionName, itemId: string) => {
    let result = { ok: false, message: 'Item not found' } as { ok: boolean; message?: string; movedItem?: CollectionItem; originalItem?: CollectionItem };
    setCollections((prev) => {
      const fromList = prev[from];
      const item = fromList.find((i) => i.id === itemId);
      if (!item) {
        result = { ok: false, message: 'Item not found in source collection' };
        return prev;
      }
      const toExists = prev[to].some((i) => i.id === itemId);
      if (toExists) {
        result = { ok: false, message: 'Item already exists in destination' };
        return prev;
      }
      const movedItem = { ...item, dateAdded: new Date().toISOString() };
      const originalItem = { ...item };
      result = { ok: true, movedItem, originalItem };
      return {
        ...prev,
        [from]: prev[from].filter((i) => i.id !== itemId),
        [to]: [movedItem, ...prev[to]],
      };
    });
    return result;
  };

  return (
    <CollectionsContext.Provider value={{ collections, addToCollection, removeFromCollection, moveItem }}>
      {children}
    </CollectionsContext.Provider>
  );
};

export const useCollections = () => {
  const ctx = useContext(CollectionsContext);
  if (!ctx) throw new Error('useCollections must be used within CollectionsProvider');
  return ctx;
};
