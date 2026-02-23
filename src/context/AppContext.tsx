import { createContext, useContext, useReducer, type ReactNode } from 'react';
import { QUESTION_MODES, GRANULARITY } from '../constants';
import type { QuestionMode, Granularity } from '../constants';
import type { Settings, Question, UserAnswer, ClockTime, ClockPhrasesState } from '../types';

export type Screen = 'settings' | 'practice';

interface AppState {
  screen: Screen;
  settings: Settings;
  currentQuestion: Question | null;
  userAnswer: UserAnswer;
  correctCount: number;
  clockPhrasesState: ClockPhrasesState;
}

type AppAction =
  | { type: 'SET_QUESTION_MODE'; payload: QuestionMode }
  | { type: 'SET_GRANULARITY'; payload: Granularity }
  | { type: 'START_PRACTICE' }
  | { type: 'SET_QUESTION'; payload: Question }
  | { type: 'UPDATE_ANSWER'; payload: Partial<UserAnswer> }
  | { type: 'RESET_ANSWER'; payload: ClockTime }
  | { type: 'INCREMENT_CORRECT' }
  | { type: 'RETURN_TO_SETTINGS' }
  | { type: 'SELECT_PHRASE_WORD'; payload: { word: string; isCorrect: boolean } }
  | { type: 'RESET_PHRASE_STATE' }
  | { type: 'CLEAR_WRONG_WORD_ANIMATION' };

const initialState: AppState = {
  screen: 'settings',
  settings: {
    questionMode: QUESTION_MODES.CURRENT_TIME,
    granularity: GRANULARITY.FIFTEEN,
  },
  currentQuestion: null,
  userAnswer: { hourTens: 0, hourOnes: 1, minuteTens: 0, minuteOnes: 0 },
  correctCount: 0,
  clockPhrasesState: {
    selectedWords: [],
    mistakesCount: 0,
    lastWrongWord: null,
  },
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_QUESTION_MODE':
      return {
        ...state,
        settings: { ...state.settings, questionMode: action.payload },
      };
    case 'SET_GRANULARITY':
      return {
        ...state,
        settings: { ...state.settings, granularity: action.payload },
      };
    case 'START_PRACTICE':
      return {
        ...state,
        screen: 'practice',
      };
    case 'SET_QUESTION':
      return {
        ...state,
        currentQuestion: action.payload,
      };
    case 'UPDATE_ANSWER':
      return {
        ...state,
        userAnswer: { ...state.userAnswer, ...action.payload },
      };
    case 'RESET_ANSWER': {
      const nextCorrect = action.payload;
      const isOneOClock = nextCorrect.hours === 1 && nextCorrect.minutes === 0;
      return {
        ...state,
        userAnswer: isOneOClock
          ? { hourTens: 1, hourOnes: 2, minuteTens: 0, minuteOnes: 0 }
          : { hourTens: 0, hourOnes: 1, minuteTens: 0, minuteOnes: 0 },
      };
    }
    case 'INCREMENT_CORRECT':
      return {
        ...state,
        correctCount: state.correctCount + 1,
      };
    case 'RETURN_TO_SETTINGS':
      return {
        ...state,
        screen: 'settings',
        currentQuestion: null,
        correctCount: 0,
        clockPhrasesState: {
          selectedWords: [],
          mistakesCount: 0,
          lastWrongWord: null,
        },
      };
    case 'SELECT_PHRASE_WORD':
      if (action.payload.isCorrect) {
        return {
          ...state,
          clockPhrasesState: {
            ...state.clockPhrasesState,
            selectedWords: [...state.clockPhrasesState.selectedWords, action.payload.word],
            lastWrongWord: null,
          },
        };
      } else {
        return {
          ...state,
          clockPhrasesState: {
            ...state.clockPhrasesState,
            mistakesCount: state.clockPhrasesState.mistakesCount + 1,
            lastWrongWord: action.payload.word,
          },
        };
      }
    case 'RESET_PHRASE_STATE':
      return {
        ...state,
        clockPhrasesState: {
          ...state.clockPhrasesState,
          selectedWords: [],
          lastWrongWord: null,
        },
      };
    case 'CLEAR_WRONG_WORD_ANIMATION':
      return {
        ...state,
        clockPhrasesState: {
          ...state.clockPhrasesState,
          lastWrongWord: null,
        },
      };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
