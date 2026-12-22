import { createAsyncThunk } from '@reduxjs/toolkit';

import * as api from '../../utils/api.js';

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
