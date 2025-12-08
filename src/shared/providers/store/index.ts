import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { habitsReducer } from "../../../entities/habit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

const rootReducer = combineReducers({
  habits: habitsReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["habits"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const index = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(index);

export type RootState = ReturnType<typeof index.getState>;
export type AppDispatch = typeof index.dispatch;
