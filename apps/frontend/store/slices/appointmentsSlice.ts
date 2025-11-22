import { createSlice } from "@reduxjs/toolkit";

const appointmentsSlice = createSlice({
  name: "appointments",
  initialState: {
    list: [],
  },
  reducers: {
    setAppointments(state, action) {
      state.list = action.payload;
    },
    addAppointment(state, action) {
      state.list.push(action.payload);
    },
  },
});

export const { setAppointments, addAppointment } = appointmentsSlice.actions;
export default appointmentsSlice.reducer;
