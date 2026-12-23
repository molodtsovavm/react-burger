import { createAsyncThunk } from '@reduxjs/toolkit';

import * as api from '../../utils/api.js';
import { isTokenExists } from '../../utils/tokens.js';
import { setUser, setIsAuthChecked } from './slice.js';

export const register = createAsyncThunk('user/register', async (data) => {
  const result = await api.register(data);

  return result.user;
});

export const login = createAsyncThunk('user/login', async (data) => {
  const result = await api.login(data);

  return result.user;
});

export const logout = createAsyncThunk('user/logout', async () => {
  await api.logout();
});

export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (_, { dispatch }) => {
    try {
      if (isTokenExists()) {
        const response = await api.getUser();

        dispatch(setUser(response.user));
      }
    } finally {
      dispatch(setIsAuthChecked(true));
    }
  }
);

export const updateUser = createAsyncThunk('user/updateUser', async (data) => {
  const result = await api.updateUser(data);

  return result.user;
});
