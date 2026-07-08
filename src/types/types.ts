export type ScreenType = 'Login' | 'Dashboard' | 'BuildDetails';

export interface BuildLog {
  id: string;
  step: string;
  status: 'success' | 'failed' | 'running';
  timestamp: string;
}