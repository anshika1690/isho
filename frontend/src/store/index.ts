import { configureStore, Middleware } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { sequenceReducer, STORAGE_KEY } from "./sequenceSlice";

const persistMiddleware: Middleware = (storeApi) => (next) => (action) => {
  const result = next(action);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storeApi.getState().sequence));
  } catch {
    /* ignore quota errors */
  }
  return result;
};

export const store = configureStore({
  reducer: { sequence: sequenceReducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
