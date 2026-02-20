import { createSlice } from '@reduxjs/toolkit';
import { getContactListThunk, addContactThunk, searchContactThunk } from '../thunks/contact.thunk';

/**
 * Contact Redux Slice
 * 
 * Note: Implementation details removed for demo version
 * This slice demonstrates the state structure and reducer patterns
 */

const initialState = {
    contactList: [],
    loading: false,
    error: null,
};

export const contactSlice = createSlice({
    name: 'contactSlice',
    initialState,
    reducers: {
        removeCardList: (state) => {
            state.contactList = [];
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getContactListThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getContactListThunk.fulfilled, (state, action) => {
                state.contactList = action.payload?.data || [];
                state.loading = false;
            })
            .addCase(getContactListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch contact';
            });

        builder.addCase(addContactThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(addContactThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Adds new contact to existing list
                state.contactList = [...state.contactList, action.payload?.data || {}];
                state.loading = false;
            })
            .addCase(addContactThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to add contact';
            });

        builder
            .addCase(searchContactThunk.pending, (state) => {
                state.loading = true;
                state.contactList = [];
                state.error = null;
            })
            .addCase(searchContactThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Handles search results with empty string check
                state.contactList = action.payload?.data && action.payload.data !== "" 
                    ? action.payload.data 
                    : [];
                state.loading = false;
            })
            .addCase(searchContactThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error?.message || 'Failed to fetch contacts';
            });

    },
});

export const { removeCardList } = contactSlice.actions;
export default contactSlice.reducer;
