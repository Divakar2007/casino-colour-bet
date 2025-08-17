export type BetOption = 'Red' | 'Green' | 'Small' | 'Big';

export interface Bet {
  option: BetOption;
  amount: number;
}

export interface Result {
  number: number;
  color: 'Red' | 'Green' | 'Violet';
  size: 'Small' | 'Big';
}

export enum GamePhase {
  Betting,
  Drawing,
  Result,
}
