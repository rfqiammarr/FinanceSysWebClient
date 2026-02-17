export interface CardStatProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  color?: 'primary' | 'success' | 'error' | 'info' | 'warning';
  progress?: number;
  onClick?: () => void;
}
