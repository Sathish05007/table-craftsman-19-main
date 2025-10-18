/**
 * Redux store configuration with Redux Persist
 * Persists column visibility and theme preferences to localStorage
 */

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // localStorage
import tableReducer from './slices/tableSlice';
import themeReducer from './slices/themeSlice';

// Configure which parts of the state to persist
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['table', 'theme'], // Only persist table and theme state
};

const rootReducer = combineReducers({
  table: tableReducer,
  theme: themeReducer,
});

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure the Redux store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist actions
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

// Create persistor for redux-persist
export const persistor = persistStore(store);

// Export types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
