import { Result } from '../types';
import { NUMBER_PROPERTIES } from '../constants';

/**
 * Generates a random result for the game round.
 * @returns A Result object containing the winning number, color, and size.
 */
export const generateResult = (): Result => {
  const number = Math.floor(Math.random() * 10);
  const { color, size } = NUMBER_PROPERTIES[number];
  
  return { number, color, size };
};
