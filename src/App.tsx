import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { appTheme } from './theme';
import { financeTheme } from './theme/trackerTheme';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Masterdata from './pages/Masterdata';
import TrackerLayout from './components/FinanceTracker/TrackerLayout';
import TrackerDashboardPage from './pages/FinanceTracker/TrackerDashboardPage';
import TransactionsPage from './pages/FinanceTracker/TransactionsPage';
import CategoriesPage from './pages/FinanceTracker/CategoriesPage';
import SavingsPage from './pages/FinanceTracker/SavingsPage';
import './App.css';

function App() {
  return (
    <MantineProvider theme={appTheme} defaultColorScheme="light">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/masterdata" element={<Masterdata />} />
          <Route
            path="/tracker"
            element={
              <ThemeProvider theme={financeTheme}>
                <CssBaseline />
                <TrackerLayout />
              </ThemeProvider>
            }
          >
            <Route index element={<TrackerDashboardPage />} />
            <Route path="transactions" element={<TransactionsPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="savings" element={<SavingsPage />} />
          </Route>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </MantineProvider>
  );
}

export default App;
