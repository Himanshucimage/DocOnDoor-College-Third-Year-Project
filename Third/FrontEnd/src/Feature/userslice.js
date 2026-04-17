
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { createSlice } from "@reduxjs/toolkit";

// Create the user slice
export const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    name:" ",
    email:" ",
    id:" ",
  },
  reducers: {
    login: (state, action) => {
      const { name, email } = action.payload;
      state.user = { name, email }; // store full user in one object
      state.name = name;
      state.email = email;
    },
    logout: (state) => {
      state.user = null;
      state.name = '';
      state.email = '';
      localStorage.removeItem('token'); 
       toast.error("Logout Sucessfull")
    },
  },
});

// Export actions
export const { login, logout } = userSlice.actions;

// Selector to access user
export const selectUser = (state) => state.user.user;

// Export reducer
export default userSlice.reducer;