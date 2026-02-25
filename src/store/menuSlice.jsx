import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Simulated API call for premium menu items
export const fetchMenu = createAsyncThunk("menu/fetchMenu", async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, name: 'Truffle Glazed Burger', price: 250, category: "Gourmet", rating: 4.8, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80" },
                { id: 2, name: 'Artisan Cold Brew', price: 180, category: "Beverages", rating: 4.9, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80" },
                { id: 3, name: 'Crispy Masala Dosa', price: 210, category: "Fusion", rating: 4.7, img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&auto=format&fit=crop&q=80" },
                { id: 4, name: 'Avocado Toast', price: 190, category: "Healthy", rating: 4.6, img: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&auto=format&fit=crop&q=80" },
                { id: 5, name: 'Hot Chocolate', price: 150, category: "Beverages", rating: 4.9, img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&auto=format&fit=crop&q=80" },
                { id: 6, name: 'Quinoa Buddha Bowl', price: 320, category: "Healthy", rating: 4.5, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80" },
                { id: 7, name: 'Spicy Ramen Bowl', price: 280, category: "Fusion", rating: 4.8, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80" },
                { id: 8, name: 'Blueberry Cheesecake', price: 220, category: "Desserts", rating: 5.0, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop&q=80" }
            ])
        }, 1500)
    })
})

const menuSlice = createSlice({
    name: "menu",
    initialState: {
        items: [],
        status: 'idle',
        filter: "All",
        categories: ["All", "Gourmet", "Healthy", "Fusion", "Beverages", "Desserts"]
    },
    reducers: {
        setFilter: (state, action) => {
            state.filter = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMenu.pending, (state) => {
                state.status = "loading"
            })
            .addCase(fetchMenu.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload
            })
            .addCase(fetchMenu.rejected, (state) => {
                state.status = "failed";
            })
    },
});

export const { setFilter } = menuSlice.actions;
export default menuSlice.reducer;