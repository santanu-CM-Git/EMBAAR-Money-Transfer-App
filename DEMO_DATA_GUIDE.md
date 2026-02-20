# Demo Data Guide

## Overview

This demo version includes mock/demo data that displays in screens when the backend API is not available. This allows viewers to see the UI/UX design and layout without requiring a working backend.

## How It Works

### Demo Mode Toggle

The demo mode is controlled by the `DEMO_MODE` constant in `app/utils/demoData.util.js`:

```javascript
export const DEMO_MODE = true; // Set to true for demo version
```

When `DEMO_MODE` is `true`:
- Screens automatically use demo data when API calls fail
- Error messages are suppressed for demo data fallback
- UI displays with realistic sample data

### Demo Data Structure

Demo data is defined in `app/utils/demoData.util.js` and includes:

1. **User Data** (`demoUser`)
   - Full name, email, phone number
   - Profile information
   - Address details

2. **Dashboard Data** (`demoDashboardData`)
   - Balance information
   - Credit/Debit amounts
   - Recent transactions list

3. **Contacts** (`demoContacts`)
   - List of sample contacts
   - Contact details (name, email, phone)

4. **Transactions** (`demoTransactions`)
   - Transaction history
   - Payment details
   - Transaction status

5. **Cards** (`demoCards`)
   - Saved payment cards
   - Card details (masked numbers, expiry)

6. **Money Requests** (`demoMoneyRequests`)
   - Incoming/outgoing requests
   - Request status

## Screens with Demo Data

The following screens have been updated to use demo data:

1. **HomeScreen** (`app/screens/HomeScreen/index.js`)
   - Shows demo user name
   - Displays demo balance amounts
   - Shows demo transaction list

2. **ContactScreen** (`app/screens/ContactScreen/index.js`)
   - Displays demo contact list
   - Search functionality works with demo data

3. **TransactionScreen** (`app/screens/TransactionScreen/index.js`)
   - Shows demo transaction history
   - Filtering and sorting work with demo data

4. **CardScreen** (`app/screens/CardScreen/index.js`)
   - Displays demo saved cards

5. **ProfileScreen** (`app/screens/ProfileScreen/index.js`)
   - Shows demo balance amounts

## Implementation Pattern

Screens use this pattern to fallback to demo data:

```javascript
import { getDemoData, shouldUseDemoData } from '../../utils/demoData.util';

// Get data from Redux or use demo data
const dataFromRedux = useSelector(state => state.reducer.data);
const data = dataFromRedux && dataFromRedux.length > 0 
    ? dataFromRedux 
    : (shouldUseDemoData() ? getDemoData('dataType') : []);

// Error handling - suppress errors in demo mode
catch (error) {
    // In demo mode, silently use demo data instead of showing error
    if (!shouldUseDemoData()) {
        errorMessage('Error', error?.message || 'Failed to fetch data.');
    }
}
```

## Benefits

1. **UI/UX Showcase**: Viewers can see how screens look with real data
2. **Design Validation**: Designers can verify layouts and components
3. **Portfolio Display**: Demonstrates app capabilities without backend
4. **No Backend Required**: Screens work independently for demonstration

## Customizing Demo Data

To customize demo data:

1. Open `app/utils/demoData.util.js`
2. Modify the demo data objects (e.g., `demoUser`, `demoContacts`)
3. Ensure data structure matches what screens expect
4. Update `DEMO_MODE` to `true` for demo version

## Notes

- Demo data is static and doesn't update
- Navigation still works between screens
- Forms and inputs work but don't submit (API removed)
- Demo data structure matches expected API response format
- Error messages are suppressed when using demo data

## Disabling Demo Mode

To disable demo mode and show real errors:

1. Set `DEMO_MODE = false` in `app/utils/demoData.util.js`
2. Screens will show error messages when APIs fail
3. No demo data will be displayed

---

**This demo data system allows the app to showcase its UI/UX design while protecting the actual implementation code.**
