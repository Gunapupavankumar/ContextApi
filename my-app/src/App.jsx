import './App.css'
import { useContext } from 'react';
import { AppContext } from './AppContext';

//  This is change 
function App() {
  const { state, dispatch } = useContext(AppContext);

  return (
    <>
      <div style={{
        background: state.theme === "light" ? "#fff" : "#333",
        color: state.theme === "light" ? "#000" : "#fff",
        height: "100vh"
      }}>
        <h1>Hello, {state.user.name}!</h1>
        <p>Status: {state.user.loggedIn ? "Logged In ✅" : "Logged Out ❌"}</p>

        <button onClick={() => dispatch({ type: "LOGIN" })}>Login</button>
        <button onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
        <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>Toggle Theme</button>
      </div>
 
    </>
  )
}

export default App
