import { combineReducers } from 'redux';

// import slices
import masterSliceReducer from './slice/master.slice';
import userSliceReducer from './slice/user.slice';
import paymentSliceReducer from './slice/payment.slice';
import contactSliceReducer from './slice/contact.slice';

const rootReducer = combineReducers({
  masterReducer: masterSliceReducer,
  userReducer: userSliceReducer,
  paymentReducer: paymentSliceReducer,
  contactReducer: contactSliceReducer
});

export default rootReducer;