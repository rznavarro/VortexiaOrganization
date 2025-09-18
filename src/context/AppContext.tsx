import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Types
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  team?: string;
}

interface Metrics {
  contacts: number;
  initialMessages: number;
  responses: number;
  meetings: number;
  billing: number;
  profits: number;
  expenses: number;
  sales: number;
}

interface Report {
  id: string;
  contacts: number;
  initialMessages: number;
  responses: number;
  meetings: number;
  createdAt: string;
  createdBy: string;
}

interface Deal {
  id: string;
  billing: number;
  profits: number;
  expenses: number;
  sales: number;
  createdAt: string;
  createdBy: string;
}

interface SalesGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  type: 'sales' | 'billing' | 'contacts' | 'meetings';
  deadline: string;
  assignedTo: string;
  status: 'progress' | 'completed' | 'overdue';
}

interface AppState {
  user: User | null;
  metrics: Metrics;
  reports: Report[];
  deals: Deal[];
  salesGoals: SalesGoal[];
  isLoading: boolean;
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'ADD_REPORT'; payload: Report }
  | { type: 'DELETE_REPORT'; payload: string }
  | { type: 'ADD_DEAL'; payload: Deal }
  | { type: 'DELETE_DEAL'; payload: string }
  | { type: 'ADD_SALES_GOAL'; payload: SalesGoal }
  | { type: 'UPDATE_SALES_GOAL'; payload: SalesGoal }
  | { type: 'DELETE_SALES_GOAL'; payload: string }
  | { type: 'LOAD_DATA'; payload: Partial<AppState> };

const initialState: AppState = {
  user: null,
  metrics: {
    contacts: 0,
    initialMessages: 0,
    responses: 0,
    meetings: 0,
    billing: 0,
    profits: 0,
    expenses: 0,
    sales: 0,
  },
  reports: [],
  deals: [],
  salesGoals: [],
  isLoading: false,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  login: (userCode: string) => Promise<boolean>;
  logout: () => void;
  calculateMetrics: () => void;
}>({
  state: initialState,
  dispatch: () => null,
  login: async () => false,
  logout: () => null,
  calculateMetrics: () => null,
});

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'ADD_REPORT':
      return { ...state, reports: [...state.reports, action.payload] };
    case 'DELETE_REPORT':
      return {
        ...state,
        reports: state.reports.filter(r => r.id !== action.payload),
      };
    case 'ADD_DEAL':
      return { ...state, deals: [...state.deals, action.payload] };
    case 'DELETE_DEAL':
      return {
        ...state,
        deals: state.deals.filter(d => d.id !== action.payload),
      };
    case 'ADD_SALES_GOAL':
      return { ...state, salesGoals: [...state.salesGoals, action.payload] };
    case 'UPDATE_SALES_GOAL':
      return {
        ...state,
        salesGoals: state.salesGoals.map(goal =>
          goal.id === action.payload.id ? action.payload : goal
        ),
      };
    case 'DELETE_SALES_GOAL':
      return {
        ...state,
        salesGoals: state.salesGoals.filter(g => g.id !== action.payload),
      };
    case 'LOAD_DATA':
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const users: Record<string, User> = {
    VX001: { id: 'VX001', name: 'Joaquín Navarro', email: 'joaquin.navarro@vortexia.com', role: 'CEO', team: 'CEO2024' },
    VX002: { id: 'VX002', name: 'Javier Pino', email: 'javier.pino@vortexia.com', role: 'Supervisor de Ventas', team: 'PINO2024' },
    VX003: { id: 'VX003', name: 'Joaquín Lizana', email: 'joaquin.lizana@vortexia.com', role: 'Supervisor de Ventas', team: 'LIZANA2024' },
    VX004: { id: 'VX004', name: 'Vicente Sáez', email: 'vicente.saez@vortexia.com', role: 'Vendedor Senior', team: 'PINO2024' },
    VX005: { id: 'VX005', name: 'Vicente Henríquez', email: 'vicente.henriquez@vortexia.com', role: 'Vendedor Senior', team: 'PINO2024' },
    VX006: { id: 'VX006', name: 'Ignacio', email: 'ignacio@vortexia.com', role: 'Vendedor', team: 'LIZANA2024' },
    VX007: { id: 'VX007', name: 'Martín Paredes', email: 'martin.paredes@vortexia.com', role: 'Vendedor', team: 'LIZANA2024' },
    VX008: { id: 'VX008', name: 'Lucas Arredondo', email: 'lucas.arredondo@vortexia.com', role: 'Vendedor Independiente' },
    VX009: { id: 'VX009', name: 'Jorge Chacón Vázquez', email: 'jorge.chacon@vortexia.com', role: 'Vendedor Independiente' },
    VX010: { id: 'VX010', name: 'Agustín Millacura', email: 'agustin.millacura@vortexia.com', role: 'Vendedor Independiente' },
    VX011: { id: 'VX011', name: 'Sebastián Moreno', email: 'sebastian.moreno@vortexia.com', role: 'Vendedor Independiente' },
    VX012: { id: 'VX012', name: 'Álvaro Arroyo', email: 'alvaro.arroyo@vortexia.com', role: 'Vendedor Independiente' },
    VX013: { id: 'VX013', name: 'Santiago Soto', email: 'santiago.soto@vortexia.com', role: 'Vendedor Independiente' },
    VX014: { id: 'VX014', name: 'Alex Bravo', email: 'alex.bravo@vortexia.com', role: 'Vendedor Independiente' },
    VX015: { id: 'VX015', name: 'Andrés', email: 'Andres@vortexia.com', role: 'Vendedor Independiente' },
    VX016: { id: 'VX016', name: 'Roberto Mendoza', email: 'roberto.mendoza@vortexia.com', role: 'Vendedor Independiente' },
  };

  const login = async (userCode: string): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = users[userCode.toUpperCase()];
      if (user) {
        dispatch({ type: 'SET_USER', payload: user });
        localStorage.setItem('vortexia_user', JSON.stringify(user));
        return true;
      }
      return false;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const logout = () => {
    dispatch({ type: 'SET_USER', payload: null });
    localStorage.removeItem('vortexia_user');
    localStorage.removeItem('vortexia_data');
  };

  const calculateMetrics = () => {
    const reportMetrics = state.reports.reduce(
      (acc, report) => ({
        contacts: acc.contacts + report.contacts,
        initialMessages: acc.initialMessages + report.initialMessages,
        responses: acc.responses + report.responses,
        meetings: acc.meetings + report.meetings,
      }),
      { contacts: 0, initialMessages: 0, responses: 0, meetings: 0 }
    );

    const dealMetrics = state.deals.reduce(
      (acc, deal) => ({
        billing: acc.billing + deal.billing,
        profits: acc.profits + deal.profits,
        expenses: acc.expenses + deal.expenses,
        sales: acc.sales + deal.sales,
      }),
      { billing: 0, profits: 0, expenses: 0, sales: 0 }
    );

    const newMetrics: Metrics = {
      ...reportMetrics,
      ...dealMetrics,
    };

    dispatch({
      type: 'LOAD_DATA',
      payload: { metrics: newMetrics },
    });
  };

  // Load saved data on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('vortexia_user');
    const savedData = localStorage.getItem('vortexia_data');

    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: 'SET_USER', payload: user });
      } catch (error) {
        console.error('Error loading user:', error);
      }
    }

    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        dispatch({ type: 'LOAD_DATA', payload: data });
      } catch (error) {
        console.error('Error loading data:', error);
      }
    }
  }, []);

  // Save data when state changes
  useEffect(() => {
    if (state.user) {
      const dataToSave = {
        reports: state.reports,
        deals: state.deals,
        salesGoals: state.salesGoals,
        metrics: state.metrics,
      };
      localStorage.setItem('vortexia_data', JSON.stringify(dataToSave));
    }
  }, [state.reports, state.deals, state.salesGoals, state.metrics, state.user]);

  // Recalculate metrics when reports or deals change
  useEffect(() => {
    calculateMetrics();
  }, [state.reports, state.deals]);

  return (
    <AppContext.Provider value={{ state, dispatch, login, logout, calculateMetrics }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};