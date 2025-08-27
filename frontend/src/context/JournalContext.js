import { createContext, useReducer } from 'react'

export const JournalContext = createContext()

export const entriesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ENTRIES':
      return { 
        entries: action.payload 
      }
    case 'CREATE_ENTRIES':
      return { 
        entries: [action.payload, ...state.entries] 
      }   
    case 'UPDATE_ENTRIES': 
      return { 
        entries: state.entries.map(e => (e._id === action.payload._id ? action.payload : e))
      }
    case 'DELETE_ENTRIES': 
      return { 
        entries: state.entries.filter((e) => e._id !== action.payload._id)
      }
    default:
      return state
  }
}

export const JournalContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(entriesReducer, { 
    entries: null
  })
  
  return (
    <JournalContext.Provider value={{ ...state, dispatch }}>
      { children }
    </JournalContext.Provider>
  )
}