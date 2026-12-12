import { useContext } from 'react';
import { UserContext } from '../context/createUserContext';

/**
 * Custom hook for clean access to UserContext across components.
 */
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used inside a UserProvider');
  }
  return context;
}
