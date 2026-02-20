import { createSlice } from '@reduxjs/toolkit';
import { addMyCardThunk, getMyCardListThunk, getTransactionDetailsThunk, getTransactionsListThunk, searchTransactionsListThunk, getRequestMoneyListThunk, searchRequestMoneysListThunk } from '../thunks/payment.thunk';

/**
 * Payment Redux Slice
 * 
 * Note: Implementation details removed for demo version
 * This slice demonstrates the state structure and reducer patterns
 */

const initialState = {
    cardList: [],
    transactionList: [],
    transactionDetails: null,
    totalRecord: 0,
    requestList: [],
    totalRequestRecord: 0,
    loading: false,
    error: null,
};

export const paymentSlice = createSlice({
    name: 'paymentSlice',
    initialState,
    reducers: {
        removeCardList: (state) => {
            state.cardList = [];
        },
        removeTransactionList: (state) => {
            state.transactionList = [];
            state.totalRecord = 0;
        },
        removeRequestList: (state) => {
            state.requestList = [];
            state.totalRequestRecord = 0;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(getMyCardListThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getMyCardListThunk.fulfilled, (state, action) => {
                state.cardList = action.payload?.data || [];
                state.loading = false;
            })
            .addCase(getMyCardListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch card';
            });

        builder.addCase(addMyCardThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(addMyCardThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Adds new card to existing list
                state.cardList = [...state.cardList, action.payload?.data || {}];
                state.loading = false;
            })
            .addCase(addMyCardThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to add card';
            });

        builder.addCase(getTransactionsListThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getTransactionsListThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Handles paginated transaction list with array normalization
                const newData = Array.isArray(action.payload?.data) 
                    ? action.payload.data 
                    : (action.payload?.data ? [action.payload.data] : []);
                state.transactionList = newData;
                state.totalRecord = action.payload?.total_list || 0;
                state.loading = false;
            })
            .addCase(getTransactionsListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch transactions';
            });

        builder.addCase(searchTransactionsListThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(searchTransactionsListThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Handles search results with array normalization
                const newData = Array.isArray(action.payload?.data) 
                    ? action.payload.data 
                    : (action.payload?.data ? [action.payload.data] : []);
                state.transactionList = newData;
                state.totalRecord = action.payload?.total_list || 0;
                state.loading = false;
            })
            .addCase(searchTransactionsListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to search transactions';
            });

        builder.addCase(getTransactionDetailsThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getTransactionDetailsThunk.fulfilled, (state, action) => {
                state.transactionDetails = action.payload?.data || null;
                state.loading = false;
            })
            .addCase(getTransactionDetailsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch transaction details';
            });

        builder.addCase(getRequestMoneyListThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getRequestMoneyListThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Handles paginated request list with array normalization
                const newData = Array.isArray(action.payload?.data) 
                    ? action.payload.data 
                    : (action.payload?.data ? [action.payload.data] : []);
                state.requestList = newData;
                state.totalRequestRecord = action.payload?.total_list || 0;
                state.loading = false;
            })
            .addCase(getRequestMoneyListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch requests';
            });

        builder.addCase(searchRequestMoneysListThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(searchRequestMoneysListThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Handles search results with array normalization
                const newData = Array.isArray(action.payload?.data) 
                    ? action.payload.data 
                    : (action.payload?.data ? [action.payload.data] : []);
                state.requestList = newData;
                state.totalRequestRecord = action.payload?.total_list || 0;
                state.loading = false;
            })
            .addCase(searchRequestMoneysListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to search requests';
            });

    },
});

export const { removeCardList, removeTransactionList, removeRequestList } = paymentSlice.actions;
export default paymentSlice.reducer;
