import { createContext, useContext, useReducer } from 'react';

const ElectionContext = createContext();

const electionReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ELECTIONS':
      return { ...state, elections: action.payload };
    case 'SET_SELECTED_ELECTION':
      return { ...state, selectedElection: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

const initialState = {
  elections: [],
  selectedElection: null,
  loading: false,
  error: null,
};

export const ElectionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(electionReducer, initialState);

  const setElections = (elections) => {
    dispatch({ type: 'SET_ELECTIONS', payload: elections });
  };

  const setSelectedElection = (election) => {
    dispatch({ type: 'SET_SELECTED_ELECTION', payload: election });
  };

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const value = {
    elections: state.elections,
    selectedElection: state.selectedElection,
    loading: state.loading,
    error: state.error,
    setElections,
    setSelectedElection,
    setLoading,
    setError,
  };

  return (
    <ElectionContext.Provider value={value}>
      {children}
    </ElectionContext.Provider>
  );
};

export const useElection = () => {
  const context = useContext(ElectionContext);
  if (!context) {
    throw new Error('useElection must be used within an ElectionProvider');
  }
  return context;
};
