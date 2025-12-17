// src/redux/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: localStorage ? JSON.parse(localStorage.getItem("cart")) || [] : [], // [{ id, title, price, imageUrl }]
  },

  reducers: {
    addToCart: (state, action) => {
      const book = action.payload;

      const itemExists = state.items.find((item) => item.id === book.id);

      if (itemExists) {
        toast.info("This book is already in your cart.", { autoClose: 1500 })
        return;
      }

      state.items.push(book);
      localStorage.setItem("cart", JSON.stringify(state.items));
      toast.success('Book added to cart!', { autoClose: 1500 })
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
      localStorage.setItem("cart", JSON.stringify(state.items));
      toast.info('Item removed from cart', { autoClose: 1500 })
    },

    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem("cart");
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
