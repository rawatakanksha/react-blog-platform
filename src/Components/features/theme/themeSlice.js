
import {createSlice} from '@reduxjs/toolkit'

const initialState={
        darkMode: true
    }

    // const toggleTheme = (state) => {
    //     console.log("stateee",state)
    //     state.darkMode = !state.darkMode;
    // };


    const themeSlice=createSlice({
        name:'theme',
        initialState,
        reducers:{
            toggleTheme:(state)=>{
                state.darkMode = !state.darkMode;
            },
        },
    });
   
   
export const { toggleTheme } = themeSlice.actions
    export default themeSlice.reducer;
// import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//     darkMode: true, // Initial state for theme
// };

// const themeSlice = createSlice({
//     name: 'theme',
//     initialState,
//     reducers: {
//         toggleTheme: (state) =>           
//             // console.log("stateee",state),
//             darkMode = !state // Toggle the darkMode value
        
//     },
// });

// export  { toggleTheme } ; // Export the action creator
// export default themeSlice.reducer; // Export the reducer

