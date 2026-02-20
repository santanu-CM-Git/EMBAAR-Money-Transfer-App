import { createSlice } from '@reduxjs/toolkit';
import { getCountryListThunk, getSecurityQuestionListOneThunk, getSecurityQuestionListTwoThunk, getDocumentTypeListThunk, getBannerThunk } from '../thunks/master.thunk';

/**
 * Master Data Redux Slice
 * 
 * Note: Data transformation logic removed for demo version
 * This slice demonstrates the state structure and reducer patterns
 */

const initialState = {
    countryList: [],
    questionListOne: [],
    questionListTwo: [],
    documentTypeList: [],
    bannerList: [],
    loading: false,
    error: null,
};

export const masterSlice = createSlice({
    name: 'masterSlice',
    initialState,
    reducers: {
        removeCountryList: (state) => {
            state.countryList = [];
        },
        removeQuestionListOneList: (state) => {
            state.questionListOne = [];
        },
        removeQuestionListTwoList: (state) => {
            state.questionListTwo = [];
        },
        removeDocumentTypeList: (state) => {
            state.documentTypeList = [];
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(getCountryListThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getCountryListThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Transforms API response data to match UI requirements
                // Maps country data to { label, value } format
                state.countryList = action.payload?.data || [];
                state.loading = false;
            })
            .addCase(getCountryListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch countries';
            });

        builder.addCase(getSecurityQuestionListOneThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getSecurityQuestionListOneThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Transforms security questions to { label, value } format
                state.questionListOne = action.payload?.data || [];
                state.loading = false;
            })
            .addCase(getSecurityQuestionListOneThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch Security Question One';
            });

        builder.addCase(getSecurityQuestionListTwoThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getSecurityQuestionListTwoThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Transforms security questions to { label, value } format
                state.questionListTwo = action.payload?.data || [];
                state.loading = false;
            })
            .addCase(getSecurityQuestionListTwoThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch Security Question Two';
            });

        builder.addCase(getDocumentTypeListThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getDocumentTypeListThunk.fulfilled, (state, action) => {
                // Implementation removed for demo version
                // Transforms document types to { label, value } format
                state.documentTypeList = action.payload?.data || [];
                state.loading = false;
            })
            .addCase(getDocumentTypeListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch Document Types';
            });

        builder.addCase(getBannerThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getBannerThunk.fulfilled, (state, action) => {
                state.bannerList = action.payload?.data || [];
                state.loading = false;
            })
            .addCase(getBannerThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch Banners';
            });
    },
});

export const { removeCountryList, removeQuestionListOneList, removeQuestionListTwoList, removeDocumentTypeList } = masterSlice.actions;
export default masterSlice.reducer;
