import { createContext, useReducer } from 'react';

//initial value of the context

const InitialValue = {
    theme: 'light',
    user: {
        name: 'John',
        loggedIn: false
    }
}


const reducer = (state, action) => {
    switch (action.type) {
        case 'TOGGLE_THEME':
            return {
                ...state, theme: state.theme === 'light' ? 'dark' : 'light'
            }

        case 'LOGIN':
            return {
                ...state, user: { name: state.user.name, loggedIn: true }
            }

        case 'LOGOUT':
            return {
                ...state, user: { name: state.user.name, loggedIn: false }
            }       
    }
}

// create context

export const AppContext = createContext();

// Provider component 

export const AppProvider  = ({children}) => {
    const [state, dispatch] = useReducer(reducer,InitialValue);
    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    )
}


