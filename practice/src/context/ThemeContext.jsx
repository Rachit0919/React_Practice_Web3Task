import React, {createContext, useContext, useState} from "react";

// step 1: Create a context
const ThemeContext = createContext();

// Step2 : create provider component

export function ThemeProvider({children}) {
    const [theme,setTheme] = useState('light')

    const toggleTheme = () =>{
        setTheme((prev) => (prev === "light"? "dark" : "light"))
    }

    return(
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export function UseTheme(){
    return useContext(ThemeContext)
}