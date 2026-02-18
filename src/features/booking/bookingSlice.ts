import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/* ---------------- Types ---------------- */

// export interface Flight {
//   id: string;
//   airline: string;
//   from: string;
//   to: string;
//   departure: string;
//   arrival: string;
//   price: number;
// }

export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
}

export interface Passenger {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
}

export interface BookingState {
  selectedFlight: Flight | null;
  passengers: Passenger[];
  seats: string[];
  addOns: AddOn[];
  totalPrice: number;
}

export interface AddOn {
  name: string;
  price: number;
}



/* ---------------- Initial State ---------------- */

const initialState: BookingState = {
  selectedFlight: null,
  passengers: [],
  seats: [],
  addOns: [],
  totalPrice: 0,
};

/* ---------------- Slice ---------------- */

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setFlight: (state, action: PayloadAction<Flight>) => {
      state.selectedFlight = action.payload;
      state.totalPrice = action.payload.price;
    },

    setPassengers: (state, action: PayloadAction<Passenger[]>) => {
      state.passengers = action.payload;
    },

    setSeats: (state, action: PayloadAction<string[]>) => {
      state.seats = action.payload;
    },

    setAddOns: (state, action: PayloadAction<AddOn[]>) => {
      state.addOns = action.payload;
    },

    updateTotalPrice: (state, action: PayloadAction<number>) => {
      state.totalPrice = action.payload;
    },

    resetBooking: () => initialState,
  },
});

/* ---------------- Exports ---------------- */

export const {
  setFlight,
  setPassengers,
  setSeats,
  setAddOns,
  updateTotalPrice,
  resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;


// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// export interface Flight {
//   id: string;
//   airline: string;
//   airlineCode: string;
//   flightNumber: string;
//   origin: string;
//   destination: string;
//   departureTime: string;
//   arrivalTime: string;
//   duration: string;
//   price: number;
// }

// export interface Passenger {
//   id: string;
//   firstName: string;
//   lastName: string;
//   gender: string;
//   email: string;
//   phone: string;
// }

// export interface AddOn {
//   name: string;
//   price: number;
// }

// interface BookingState {
//   selectedFlight: Flight | null;
//   passengers: Passenger[];
//   seats: string[];
//   addOns: AddOn[];
// }

// const initialState: BookingState = {
//   selectedFlight: null,
//   passengers: [],
//   seats: [],
//   addOns: [],
// };

// const bookingSlice = createSlice({
//   name: "booking",
//   initialState,
//   reducers: {
//     setFlight: (state, action: PayloadAction<Flight>) => {
//       state.selectedFlight = action.payload;
//     },

//     setPassengers: (state, action: PayloadAction<Passenger[]>) => {
//       state.passengers = action.payload;
//     },

//     setSeats: (state, action: PayloadAction<string[]>) => {
//       state.seats = action.payload;
//     },

//     setAddOns: (state, action: PayloadAction<AddOn[]>) => {
//       state.addOns = action.payload;
//     },

//     resetBooking: () => initialState,
//   },
// });

// export const {
//   setFlight,
//   setPassengers,
//   setSeats,
//   setAddOns,
//   resetBooking,
// } = bookingSlice.actions;

// export default bookingSlice.reducer;

