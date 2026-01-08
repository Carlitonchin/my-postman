import { createContext, useContext, useReducer, useEffect } from 'react';
import type { StoredRequest, RequestState, RequestAction, RequestContextValue } from '../types/request.types';
import { generateId } from '../utils/uuid';
import { saveRequests, loadRequests } from '../utils/storage';
import { executeRequest } from '../utils/fetch';

const RequestContext = createContext<RequestContextValue | null>(null);

function requestReducer(state: RequestState, action: RequestAction): RequestState {
  switch (action.type) {
    case 'LOAD_REQUESTS':
      return { ...state, requests: action.payload };

    case 'ADD_REQUEST':
      return {
        ...state,
        requests: [...state.requests, action.payload],
        activeRequestId: action.payload.id,
      };

    case 'UPDATE_REQUEST':
      return {
        ...state,
        requests: state.requests.map(req =>
          req.id === action.payload.id
            ? { ...req, ...action.payload.changes, updatedAt: Date.now() }
            : req
        ),
      };

    case 'DELETE_REQUEST':
      const filteredRequests = state.requests.filter(req => req.id !== action.payload);
      return {
        ...state,
        requests: filteredRequests,
        activeRequestId:
          state.activeRequestId === action.payload
            ? filteredRequests.length > 0
              ? filteredRequests[0].id
              : null
            : state.activeRequestId,
      };

    case 'SET_ACTIVE_REQUEST':
      return { ...state, activeRequestId: action.payload };

    case 'SEND_REQUEST_START':
      return { ...state, isSending: true };

    case 'SEND_REQUEST_SUCCESS':
      return {
        ...state,
        isSending: false,
        requests: state.requests.map(req =>
          req.id === action.payload.id
            ? { ...req, lastResponse: action.payload.response, updatedAt: Date.now() }
            : req
        ),
      };

    case 'SEND_REQUEST_ERROR':
      return {
        ...state,
        isSending: false,
        requests: state.requests.map(req =>
          req.id === action.payload.id
            ? {
                ...req,
                lastResponse: {
                  status: 0,
                  statusText: 'Error',
                  body: action.payload.error,
                  headers: {},
                  timeElapsed: 0,
                  timestamp: Date.now(),
                },
                updatedAt: Date.now(),
              }
            : req
        ),
      };

    default:
      return state;
  }
}

function createDefaultRequest(): StoredRequest {
  const now = Date.now();
  return {
    id: generateId(),
    name: 'New Request',
    url: '',
    method: 'GET',
    headers: [],
    queryParams: [],
    authToken: '',
    bodyType: 'json',
    bodyContent: '',
    createdAt: now,
    updatedAt: now,
  };
}

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(requestReducer, {
    requests: [],
    activeRequestId: null,
    isSending: false,
  });

  // Load from localStorage on mount
  useEffect(() => {
    const stored = loadRequests();
    if (stored.length > 0) {
      dispatch({ type: 'LOAD_REQUESTS', payload: stored });
      dispatch({ type: 'SET_ACTIVE_REQUEST', payload: stored[0].id });
    } else {
      // Create default request on first load
      const defaultRequest = createDefaultRequest();
      dispatch({ type: 'ADD_REQUEST', payload: defaultRequest });
    }
  }, []);

  // Save to localStorage on every state change
  useEffect(() => {
    if (state.requests.length > 0) {
      saveRequests(state.requests);
    }
  }, [state.requests]);

  const actions = {
    addRequest: () => {
      const newRequest = createDefaultRequest();
      dispatch({ type: 'ADD_REQUEST', payload: newRequest });
    },

    updateRequest: (id: string, changes: Partial<StoredRequest>) => {
      dispatch({ type: 'UPDATE_REQUEST', payload: { id, changes } });
    },

    deleteRequest: (id: string) => {
      dispatch({ type: 'DELETE_REQUEST', payload: id });
    },

    setActiveRequest: (id: string | null) => {
      dispatch({ type: 'SET_ACTIVE_REQUEST', payload: id });
    },

    sendRequest: async (id: string) => {
      const request = state.requests.find(req => req.id === id);
      if (!request) return;

      dispatch({ type: 'SEND_REQUEST_START' });

      try {
        const response = await executeRequest(request);
        dispatch({ type: 'SEND_REQUEST_SUCCESS', payload: { id, response } });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        dispatch({ type: 'SEND_REQUEST_ERROR', payload: { id, error: errorMessage } });
      }
    },
  };

  const contextValue: RequestContextValue = {
    state,
    actions,
  };

  return <RequestContext.Provider value={contextValue}>{children}</RequestContext.Provider>;
}

export function useRequestContext(): RequestContextValue {
  const context = useContext(RequestContext);
  if (!context) {
    throw new Error('useRequestContext must be used within RequestProvider');
  }
  return context;
}
