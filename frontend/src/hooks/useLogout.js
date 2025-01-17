import { useAuthContext } from './useAuthContext'
import { useJournalContext } from './useJournalContext'

export const useLogout = () => {
  const { dispatch } = useAuthContext()
  const { dispatch: dispatchJournal } = useJournalContext()

  const logout = () => {
    // remove user from storage
    localStorage.removeItem('user')

    // dispatch logout action
    dispatch({ type: 'LOGOUT' })
    dispatchJournal({ type: 'SET_WORKOUTS', payload: null })
  }

  return { logout }
}