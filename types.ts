
export type BetType = 'MERON' | 'WALA' | 'DRAW';

export interface BetHistory {
  id: string;
  winner: BetType;
  fightNumber: number;
}

export interface UserStats {
  pointsBalance: number;
  commissionBalance: number;
  username: string;
}

export enum ViewMode {
  DASHBOARD = 'Dashboard',
  POINTS_WALLET = 'Points Wallet Station',
  COMMISSION_WALLET = 'Commission Wallet Station',
  ACCOUNTS = 'Accounts',
  BALANCE_SHEET = 'Balance Sheet',
  COMMISSION = 'Commission',
  GUARANTORS = 'Guarantors',
  LOGS = 'Logs',
  ARCHIVE_SITES = 'Archive Sites',
  CHANGE_PASSWORD = 'Change Password'
}
