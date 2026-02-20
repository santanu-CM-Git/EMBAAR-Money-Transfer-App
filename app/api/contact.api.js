import { endPoints } from '../constants/endPoints.const';
import { getApiCall, postApiCall } from '../services/crud.service';

/**
 * Contact API Functions
 * 
 * Note: Implementation details removed for demo version
 * These functions demonstrate the API structure and expected parameters
 */

async function getContactApi() {
  // Implementation removed for demo version
  // Fetches user's contact list
  // Returns: { status, data: { contacts: [] } }
  throw new Error('Demo version - Implementation not available');
}

async function addContactApi(full_name, email, phone_number, external_account) {
  // Implementation removed for demo version
  // Adds a new contact
  // Parameters:
  //   - full_name: Contact full name
  //   - email: Contact email
  //   - phone_number: Contact phone number
  //   - external_account: External account identifier (optional)
  // Returns: { status, data: { contact_id, contact } }
  throw new Error('Demo version - Implementation not available');
}

async function searchContactApi(search) {
  // Implementation removed for demo version
  // Searches contacts by name, email, or phone
  // Returns: { status, data: { contacts: [] } }
  throw new Error('Demo version - Implementation not available');
}

export const contactApis = {
    getContactApi,
    addContactApi,
    searchContactApi,
};
