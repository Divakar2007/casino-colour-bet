export const BETTING_TIME = 20; // seconds
export const DRAWING_TIME = 5; // seconds
export const RESULT_TIME = 5; // seconds

export const INITIAL_BALANCE = 1000;
export const MIN_BET = 10;
export const MAX_BET = 500;

export const PAYOUT_MULTIPLIER = 1.95;

// Defines the properties for each possible number outcome
export const NUMBER_PROPERTIES: { [key: number]: { color: 'Red' | 'Green' | 'Violet'; size: 'Small' | 'Big' } } = {
  0: { color: 'Violet', size: 'Small' },
  1: { color: 'Green',  size: 'Small' },
  2: { color: 'Red',    size: 'Small' },
  3: { color: 'Green',  size: 'Small' },
  4: { color: 'Red',    size: 'Small' },
  5: { color: 'Violet', size: 'Big' },
  6: { color: 'Red',    size: 'Big' },
  7: { color: 'Green',  size: 'Big' },
  8: { color: 'Red',    size: 'Big' },
  9: { color: 'Green',  size: 'Big' },
};
