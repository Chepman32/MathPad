import {create} from 'zustand';
import {immer} from 'zustand/middleware/immer';
import {Equation, Session, UserPreferences, Stroke} from '@/types';
import {MMKV} from 'react-native-mmkv';

const storage = new MMKV();

// Editor Store
interface EditorState {
  currentStrokes: Stroke[];
  isDrawing: boolean;
  canvasSize: {width: number; height: number};
  tool: 'pen' | 'eraser' | 'select';
  strokeWidth: number;
  strokeColor: string;
  addStroke: (stroke: Stroke) => void;
  updateStroke: (id: string, points: Stroke['points']) => void;
  removeStroke: (id: string) => void;
  clearStrokes: () => void;
  setIsDrawing: (drawing: boolean) => void;
  setTool: (tool: EditorState['tool']) => void;
  setStrokeWidth: (width: number) => void;
  setCanvasSize: (size: {width: number; height: number}) => void;
  undo: () => void;
  redo: () => void;
}

export const useEditorStore = create<EditorState>()(
  immer(set => ({
    currentStrokes: [],
    isDrawing: false,
    canvasSize: {width: 0, height: 0},
    tool: 'pen',
    strokeWidth: 2,
    strokeColor: '#000000',
    addStroke: stroke =>
      set(state => {
        state.currentStrokes.push(stroke);
      }),
    updateStroke: (id, points) =>
      set(state => {
        const stroke = state.currentStrokes.find(s => s.id === id);
        if (stroke) {
          stroke.points = points;
        }
      }),
    removeStroke: id =>
      set(state => {
        state.currentStrokes = state.currentStrokes.filter(s => s.id !== id);
      }),
    clearStrokes: () =>
      set(state => {
        state.currentStrokes = [];
      }),
    setIsDrawing: drawing =>
      set(state => {
        state.isDrawing = drawing;
      }),
    setTool: tool =>
      set(state => {
        state.tool = tool;
      }),
    setStrokeWidth: width =>
      set(state => {
        state.strokeWidth = width;
      }),
    setCanvasSize: size =>
      set(state => {
        state.canvasSize = size;
      }),
    undo: () => set(state => {
      if (state.currentStrokes.length > 0) {
        state.currentStrokes.pop();
      }
    }),
    redo: () => set(() => {}),
  })),
);

// Equations Store
interface EquationsState {
  equations: Equation[];
  currentEquationId: string | null;
  addEquation: (equation: Equation) => void;
  updateEquation: (id: string, updates: Partial<Equation>) => void;
  deleteEquation: (id: string) => void;
  setCurrentEquation: (id: string | null) => void;
  toggleFavorite: (id: string) => void;
}

export const useEquationsStore = create<EquationsState>()(
  immer(set => ({
    equations: [],
    currentEquationId: null,
    addEquation: equation =>
      set(state => {
        state.equations.push(equation);
      }),
    updateEquation: (id, updates) =>
      set(state => {
        const equation = state.equations.find(eq => eq.id === id);
        if (equation) {
          Object.assign(equation, updates);
        }
      }),
    deleteEquation: id =>
      set(state => {
        state.equations = state.equations.filter(eq => eq.id !== id);
      }),
    setCurrentEquation: id =>
      set(state => {
        state.currentEquationId = id;
      }),
    toggleFavorite: id =>
      set(state => {
        const equation = state.equations.find(eq => eq.id === id);
        if (equation) {
          equation.isFavorite = !equation.isFavorite;
        }
      }),
  })),
);

// Sessions Store
interface SessionsState {
  sessions: Session[];
  currentSessionId: string | null;
  addSession: (session: Session) => void;
  updateSession: (id: string, updates: Partial<Session>) => void;
  deleteSession: (id: string) => void;
  setCurrentSession: (id: string | null) => void;
}

export const useSessionsStore = create<SessionsState>()(
  immer(set => ({
    sessions: [],
    currentSessionId: null,
    addSession: session =>
      set(state => {
        state.sessions.push(session);
      }),
    updateSession: (id, updates) =>
      set(state => {
        const session = state.sessions.find(s => s.id === id);
        if (session) {
          Object.assign(session, updates);
        }
      }),
    deleteSession: id =>
      set(state => {
        state.sessions = state.sessions.filter(s => s.id !== id);
      }),
    setCurrentSession: id =>
      set(state => {
        state.currentSessionId = id;
      }),
  })),
);

// Preferences Store
interface PreferencesState extends UserPreferences {
  updatePreference: <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K],
  ) => void;
  resetPreferences: () => void;
}

const defaultPreferences: UserPreferences = {
  theme: 'light',
  hapticEnabled: true,
  soundEnabled: true,
  autoSolve: true,
  showSteps: true,
  recognitionSensitivity: 0.8,
  strokeWidth: 2,
  strokeColor: '#000000',
  gridEnabled: false,
  snapToGrid: false,
  notificationsEnabled: true,
  proUnlocked: false,
};

export const usePreferencesStore = create<PreferencesState>()(
  immer(set => ({
    ...defaultPreferences,
    updatePreference: (key, value) =>
      set(state => {
        (state as any)[key] = value;
        storage.set(`pref_${key}`, JSON.stringify(value));
      }),
    resetPreferences: () =>
      set(() => {
        Object.keys(defaultPreferences).forEach(key => {
          storage.delete(`pref_${key}`);
        });
        return defaultPreferences;
      }),
  })),
);

// App State Store
interface AppState {
  isOnboarded: boolean;
  isLoading: boolean;
  error: string | null;
  setOnboarded: (value: boolean) => void;
  setLoading: (value: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAppStore = create<AppState>()(
  immer(set => ({
    isOnboarded: storage.getBoolean('onboarded') ?? false,
    isLoading: false,
    error: null,
    setOnboarded: value =>
      set(state => {
        state.isOnboarded = value;
        storage.set('onboarded', value);
      }),
    setLoading: value =>
      set(state => {
        state.isLoading = value;
      }),
    setError: error =>
      set(state => {
        state.error = error;
      }),
  })),
);
