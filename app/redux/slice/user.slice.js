import { createSlice } from '@reduxjs/toolkit';
import {
  checkUserCredentialsThunk,
  checkUserTokenThunk,
  getUserAuthTokenFromLSThunk,
  updatePersonalDetailsThunk,
  updateAddressDetailsThunk,
  getDashboardDetailsThunk,
  changePictureThunk
} from '../thunks/user.thunk';
import { userLocalStorage } from '../../storage/user.storage';
import {
  errorMessage,
  hideMessage,
  loadingMessage,
  successMessage
} from '../../services/toast.service';

/**
 * User Redux Slice
 * 
 * Note: Implementation details removed for demo version
 * This slice demonstrates the state structure and reducer patterns
 */

const initialState = {
  userAuthStatus: 'PENDING',
  userDetailsUpdating: 'IDEL',
  userTokenLoadingFromLS: 'IDEL',
  userLoginLoading: 'IDEL',
  userDetails: {},
  token: '',
  userTokenError: '',
  userLoginError: '',
  otp: null,
  userId: null,
  documentStatus: 0,
  transactionList: [],
  recieveAmount: 0,
  sendAmount: 0,
};

export const userSlice = createSlice({
  name: 'userSlice',
  initialState,
  reducers: {
    setUserDetails: (state, action) => {
      state.userDetails = action.payload;
    },
    setUserAuthStatus: (state, action) => {
      state.userAuthStatus = action.payload;
    },
    resetUserSlice: () => ({
      ...initialState,
      userAuthStatus: 'UN_AUTHORIZED',
    }),
  },

  extraReducers: builder => {

    builder.addCase(checkUserTokenThunk.pending, state => {
      state.userAuthStatus = 'PENDING';
    });
    builder.addCase(checkUserTokenThunk.fulfilled, (state, action) => {
      // Implementation removed for demo version
      // Validates token and updates user state
      state.userAuthStatus = 'AUTHORIZED';
      state.userDetails = action.payload?.data || {};
    });
    builder.addCase(checkUserTokenThunk.rejected, state => {
      state.userAuthStatus = 'UN_AUTHORIZED';
    });

    builder.addCase(getUserAuthTokenFromLSThunk.pending, state => {
      state.userTokenLoadingFromLS = 'PENDING';
    });
    builder.addCase(getUserAuthTokenFromLSThunk.fulfilled, (state, action) => {
      state.userTokenLoadingFromLS = 'SUCCESS';
      state.token = action.payload || '';
    });
    builder.addCase(getUserAuthTokenFromLSThunk.rejected, state => {
      state.userTokenLoadingFromLS = 'ERROR';
    });

    builder.addCase(checkUserCredentialsThunk.pending, state => {
      state.userLoginLoading = 'PENDING';
      state.userLoginError = '';
    });
    builder.addCase(checkUserCredentialsThunk.fulfilled, (state, action) => {
      // Implementation removed for demo version
      // Handles successful login: saves token, updates user details
      state.userDetails = action.payload?.data || {};
      state.token = action.payload?.token || '';
      // Token storage logic removed for demo version
      if (action.payload?.token) {
        userLocalStorage.saveUserTokenToLocalStorage(action.payload.token);
      }
      state.userAuthStatus = 'AUTHORIZED';
      state.userLoginLoading = 'SUCCESS';
    });
    builder.addCase(checkUserCredentialsThunk.rejected, (state, action) => {
      state.userLoginLoading = 'ERROR';
      state.userLoginError = action.error.message || 'Login failed';
      state.userAuthStatus = 'UN_AUTHORIZED';
      if (!action.error.message?.includes('Demo version')) {
        errorMessage('Error', action.error.message);
      }
    });

    builder.addCase(updatePersonalDetailsThunk.pending, (state) => {
      state.userDetailsUpdating = 'PENDING';
    });

    builder.addCase(updatePersonalDetailsThunk.fulfilled, (state, action) => {
      state.userDetails = action.payload?.data || state.userDetails;
      state.userDetailsUpdating = 'SUCCESS';
    });

    builder.addCase(updatePersonalDetailsThunk.rejected, (state, action) => {
      state.userDetailsUpdating = 'ERROR';
      state.userTokenError = action.error?.message || 'Update failed';
    });

    builder.addCase(updateAddressDetailsThunk.pending, (state) => {
      state.userDetailsUpdating = 'PENDING';
    });

    builder.addCase(updateAddressDetailsThunk.fulfilled, (state, action) => {
      state.userDetails = action.payload?.data || state.userDetails;
      state.userDetailsUpdating = 'SUCCESS';
    });

    builder.addCase(updateAddressDetailsThunk.rejected, (state, action) => {
      state.userDetailsUpdating = 'ERROR';
      state.userTokenError = action.error?.message || 'Update failed';
    });

    builder.addCase(getDashboardDetailsThunk.pending, (state) => {
      // Loading state handled
    });

    builder.addCase(getDashboardDetailsThunk.fulfilled, (state, action) => {
      // Implementation removed for demo version
      // Extracts transaction list and balance amounts from API response
      state.transactionList = action.payload?.data?.transtion_list || [];
      state.recieveAmount = action.payload?.data?.total_recieve_amount || 0;
      state.sendAmount = action.payload?.data?.total_sent_amount || 0;
      state.documentStatus = action.payload?.data?.status || 0;
    });

    builder.addCase(getDashboardDetailsThunk.rejected, (state, action) => {
      // Error handling removed for demo version
    });

    builder
      .addCase(changePictureThunk.pending, (state) => {
        // Loading state handled
      })
      .addCase(changePictureThunk.fulfilled, (state, action) => {
        // Implementation removed for demo version
        // Updates user profile picture in state
        state.userDetails = { 
          ...state.userDetails, 
          profile_pic: action.payload?.data || state.userDetails.profile_pic 
        };
      })
      .addCase(changePictureThunk.rejected, (state, action) => {
        // Error handling removed for demo version
      });

  },
});

export const { setUserDetails, setUserAuthStatus, resetUserSlice } = userSlice.actions;

export default userSlice.reducer;
