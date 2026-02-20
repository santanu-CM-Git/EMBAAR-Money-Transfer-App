import { createAsyncThunk } from '@reduxjs/toolkit';
import { contactApis } from '../../api/contact.api';

/**
 * Contact Redux Thunks
 * 
 * Note: Implementation details removed for demo version
 * These thunks demonstrate the Redux async action structure
 */

export const getContactListThunk = createAsyncThunk(
  'contact/getContactList',
  async () => {
    // Implementation removed for demo version
    // Fetches user's contact list
    return await contactApis.getContactApi();
  }
);

export const addContactThunk = createAsyncThunk(
  'contact/addContact',
  async ({ full_name, email, phone_number, external_account }) => {
    // Implementation removed for demo version
    // Adds new contact
    return await contactApis.addContactApi(full_name, email, phone_number, external_account);
  }
);

export const searchContactThunk = createAsyncThunk(
  'contact/searchContact',
  async ({ search }) => {
    // Implementation removed for demo version
    // Searches contacts by name, email, or phone
    return await contactApis.searchContactApi(search);
  }
);
