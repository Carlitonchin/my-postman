// HTTP Methods
export type HTTPMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE'
  | 'HEAD'
  | 'OPTIONS';

// Body Types
export type BodyType = 'json' | 'form-data' | 'raw-text';

// Key-Value pair for headers, query params, form-data
export interface KeyValue {
  key: string;
  value: string;
}

// Stored Request - main data structure
export interface StoredRequest {
  id: string;
  name: string;
  url: string;
  method: HTTPMethod;
  headers: KeyValue[];
  queryParams: KeyValue[];
  authToken: string;
  bodyType: BodyType;
  bodyContent: string;
  lastResponse?: ResponseData;
  createdAt: number;
  updatedAt: number;
}

// Response Data
export interface ResponseData {
  status: number;
  statusText: string;
  body: string;
  headers: Record<string, string>;
  timeElapsed: number;
  timestamp: number;
}

// Request State for Context
export interface RequestState {
  requests: StoredRequest[];
  activeRequestId: string | null;
  isSending: boolean;
}

// Reducer Actions
export type RequestAction =
  | { type: 'LOAD_REQUESTS'; payload: StoredRequest[] }
  | { type: 'ADD_REQUEST'; payload: StoredRequest }
  | { type: 'UPDATE_REQUEST'; payload: { id: string; changes: Partial<StoredRequest> } }
  | { type: 'DELETE_REQUEST'; payload: string }
  | { type: 'SET_ACTIVE_REQUEST'; payload: string | null }
  | { type: 'SEND_REQUEST_START' }
  | { type: 'SEND_REQUEST_SUCCESS'; payload: { id: string; response: ResponseData } }
  | { type: 'SEND_REQUEST_ERROR'; payload: { id: string; error: string } };

// Context Value Interface
export interface RequestContextValue {
  state: RequestState;
  actions: {
    addRequest: () => void;
    updateRequest: (id: string, changes: Partial<StoredRequest>) => void;
    deleteRequest: (id: string) => void;
    setActiveRequest: (id: string | null) => void;
    sendRequest: (id: string) => Promise<void>;
  };
}
