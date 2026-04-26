import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import bcrypt from "bcryptjs";

export const usersAction = createAsyncThunk(
  "users/getAllUsers",
  async () => {
    const res = await axios.get(`http://localhost:3000/users`);
    return res.data;
  }
);

export const addUserAction = createAsyncThunk(
  "users/addUser",
  async (newUser) => {
    const res = await axios.post(`http://localhost:3000/users`, newUser);
    return res.data;
  }
);

export const deleteUserAction = createAsyncThunk(
  "users/deleteUser",
  async (id) => {
    await axios.delete(`http://localhost:3000/users/${id}`);
    return id;
  }
);

export const updateUserAction = createAsyncThunk(
  "users/updateUser",
  async (updatedUser) => {
    const res = await axios.put(
      `http://localhost:3000/users/${updatedUser.id}`,
      updatedUser
    );
    return res.data;
  }
);

export const loginAction = createAsyncThunk(
  "users/login",
  async (user, { getState, rejectWithValue }) => {
    const { users } = getState().users;

    const foundUser = users.find(u => u.email === user.email);

    if (!foundUser) {
      return rejectWithValue("User not found");
    }

    const isMatch = await bcrypt.compare(
      user.password,
      foundUser.password
    );

    if (!isMatch) {
      return rejectWithValue("Wrong password");
    }

    return foundUser;
  }
);

export const loginOutAction = createAsyncThunk(
  "users/logout",
  async () => {
    return null;
  }
);

export const toggleFavourate = createAsyncThunk(
  "users/fav",
  async (movie, { getState }) => {
    const { currentUser } = getState().users;

    if (!currentUser) return;

    const favList = currentUser.fav || [];

    const exists = favList.find(f => f.id === movie.id);

    let updatedFav;

    if (exists) {
      updatedFav = favList.filter(f => f.id !== movie.id);
    } else {
      updatedFav = [...favList, movie];
    }

    const updatedUser = {
      ...currentUser,
      fav: updatedFav
    };

    const res = await axios.put(
      `http://localhost:3000/users/${currentUser.id}`,
      updatedUser
    );

    return res.data;
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    currentUser: null,
    error: null,
    isLoading: false
  },
  extraReducers: (builder) => {
    builder.addCase(usersAction.fulfilled, (state, action) => {
      state.users = action.payload;
      state.isLoading = false;
    });

    builder.addCase(usersAction.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(usersAction.rejected, (state) => {
      state.error = true;
      state.isLoading = false;
    });

    builder.addCase(addUserAction.fulfilled, (state, action) => {
      state.users.push(action.payload);
    });

    builder.addCase(deleteUserAction.fulfilled, (state, action) => {
      state.users = state.users.filter(u => u.id !== action.payload);
    });

    builder.addCase(updateUserAction.fulfilled, (state, action) => {
      state.users = state.users.map(u =>
        u.id === action.payload.id ? action.payload : u
      );
    });

    builder.addCase(loginAction.fulfilled, (state, action) => {
      state.currentUser = {...action.payload,loggedIn:true,}; // to show his status
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(loginAction.rejected, (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    });

    builder.addCase(loginAction.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(loginOutAction.fulfilled, (state) => {
      state.currentUser = null;
      state.isLoading = false;
    });

    builder.addCase(toggleFavourate.fulfilled, (state, action) => {
      state.currentUser = action.payload;

      state.users = state.users.map(user =>
        user.id === action.payload.id ? action.payload : user
      );
    });
  }
});

export default userSlice.reducer;