import { configureStore } from "@reduxjs/toolkit";
import { boardReducer, type BoardState } from "./features/board";
import {
  TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from "react-redux";

const PERSIST_KEY = "kanban-board-state";

function loadState():
  | {
      board: BoardState;
    }
  | undefined {
  if (typeof window === "undefined") return undefined;

  try {
    const raw = window.localStorage.getItem(PERSIST_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as { board: BoardState };
    if (!parsed || !parsed.board) return undefined;
    return parsed;
  } catch {
    return undefined;
  }
}

function saveState(state: { board: BoardState }) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(PERSIST_KEY, serialized);
  } catch {
    // ignore storage errors
  }
}

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    board: boardReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  const state = store.getState();
  saveState({ board: state.board });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
