import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getNotifications } from "../../api/notificationApi";

export const fetchNotifications = createAsyncThunk("notification/fetch", async () => {
    return await getNotifications();
  }
);

const notificationSlice = createSlice({
  name: "notification",
  initialState: {
    items: [],
  },
  reducers: {
    addNotification: (state, action) => {
      state.items.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchNotifications.fulfilled, (state, action) => {
      state.items = action.payload.notifications;
    });
  },
});

export const { addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;