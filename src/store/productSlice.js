import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX679_.jpg",
      category: "Electronics",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Smartphone Case",
      price: 24.99,
      image: "https://m.media-amazon.com/images/I/71s8Y0Bq8DL._SX679_.jpg",
      category: "Accessories",
      rating: 4.2,
    },
    {
      id: 3,
      name: "Gaming Mouse",
      price: 49.99,
      image: "https://m.media-amazon.com/images/I/61mpMH5TzkL._SX679_.jpg",
      category: "Electronics",
      rating: 4.6,
    },
    {
      id: 4,
      name: "Mechanical Keyboard",
      price: 129.99,
      image: "https://m.media-amazon.com/images/I/71kr3WAj1FL._SX679_.jpg",
      category: "Electronics",
      rating: 4.8,
    },
    {
      id: 5,
      name: "Leather Wallet",
      price: 39.99,
      image: "https://m.media-amazon.com/images/I/71QKQ9mwV7L._SX679_.jpg",
      category: "Accessories",
      rating: 4.3,
    },
  ],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productSlice.reducer;
