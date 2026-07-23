import React from 'react'
import { Provider } from 'react-redux'
import { useSelector } from 'react-redux'

function ThemeProvider({children}) {
    const theme=useSelector((state)=>state.theme);
  return (
    <Provider store={store}>
        <div theme={theme}>{children}</div>
    </Provider>
  )
}

export default ThemeProvider;