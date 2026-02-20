/**
 * Demo Data Utility
 * 
 * This file contains mock/demo data for screens when running in demo mode.
 * Used to showcase UI/UX design without requiring backend API access.
 */

export const DEMO_MODE = true; // Set to true for demo version

// Demo User Data
export const demoUser = {
  full_name: 'John Doe',
  email: 'john.doe@example.com',
  phone_number: '+1 234 567 8900',
  profile_pic: null,
  dob: '1990-01-15',
  address: '123 Main Street',
  city: 'New York',
  state: 'NY',
  postal_code: '10001',
  country_id: 1,
};

// Demo Dashboard Data
export const demoDashboardData = {
  balance: '5,250.00',
  recieveAmount: '12,500.00',
  sendAmount: '7,250.00',
  transactionList: [
    {
      transaction_primary_id: 1,
      contact_name: 'Alice Johnson',
      con_full_name: 'Alice Johnson',
      user_full_name: 'John Doe',
      transfers_amount: '500.00',
      payment_type: 'debit',
      transaction_date: '2024-01-15T10:30:00Z',
      add_message: 'Payment for services',
      profile_pic: null,
      user_profile_pic: null,
    },
    {
      transaction_primary_id: 2,
      contact_name: 'Bob Smith',
      con_full_name: 'Bob Smith',
      user_full_name: 'John Doe',
      transfers_amount: '1,200.00',
      payment_type: 'credit',
      transaction_date: '2024-01-14T14:20:00Z',
      add_message: 'Invoice payment',
      profile_pic: null,
      user_profile_pic: null,
    },
    {
      transaction_primary_id: 3,
      contact_name: 'Carol Williams',
      con_full_name: 'Carol Williams',
      user_full_name: 'John Doe',
      transfers_amount: '750.00',
      payment_type: 'debit',
      transaction_date: '2024-01-13T09:15:00Z',
      add_message: 'Monthly subscription',
      profile_pic: null,
      user_profile_pic: null,
    },
    {
      transaction_primary_id: 4,
      contact_name: 'David Brown',
      con_full_name: 'David Brown',
      user_full_name: 'John Doe',
      transfers_amount: '300.00',
      payment_type: 'credit',
      transaction_date: '2024-01-12T16:45:00Z',
      add_message: 'Refund',
      profile_pic: null,
      user_profile_pic: null,
    },
    {
      transaction_primary_id: 5,
      contact_name: 'Emma Davis',
      con_full_name: 'Emma Davis',
      user_full_name: 'John Doe',
      transfers_amount: '950.00',
      payment_type: 'debit',
      transaction_date: '2024-01-11T11:30:00Z',
      add_message: 'Product purchase',
      profile_pic: null,
      user_profile_pic: null,
    },
  ],
};

// Demo Contact List
export const demoContacts = [
  {
    id: 1,
    full_name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    phone_number: '+1 234 567 8901',
    external_account: null,
  },
  {
    id: 2,
    full_name: 'Bob Smith',
    email: 'bob.smith@example.com',
    phone_number: '+1 234 567 8902',
    external_account: null,
  },
  {
    id: 3,
    full_name: 'Carol Williams',
    email: 'carol.williams@example.com',
    phone_number: '+1 234 567 8903',
    external_account: null,
  },
  {
    id: 4,
    full_name: 'David Brown',
    email: 'david.brown@example.com',
    phone_number: '+1 234 567 8904',
    external_account: null,
  },
  {
    id: 5,
    full_name: 'Emma Davis',
    email: 'emma.davis@example.com',
    phone_number: '+1 234 567 8905',
    external_account: null,
  },
  {
    id: 6,
    full_name: 'Frank Miller',
    email: 'frank.miller@example.com',
    phone_number: '+1 234 567 8906',
    external_account: null,
  },
];

// Demo Transaction List
export const demoTransactions = [
  {
    transactions_id: 1,
    transaction_primary_id: 1,
    contact_id: 1,
    contact_name: 'Alice Johnson',
    con_full_name: 'Alice Johnson',
    user_full_name: 'John Doe',
    transfers_amount: '500.00',
    payment_type: 'debit',
    transaction_date: '2024-01-15T10:30:00Z',
    add_message: 'Payment for services',
    profile_pic: null,
    user_profile_pic: null,
  },
  {
    transactions_id: 2,
    transaction_primary_id: 2,
    contact_id: 2,
    contact_name: 'Bob Smith',
    con_full_name: 'Bob Smith',
    user_full_name: 'John Doe',
    transfers_amount: '1,200.00',
    payment_type: 'credit',
    transaction_date: '2024-01-14T14:20:00Z',
    add_message: 'Invoice payment',
    profile_pic: null,
    user_profile_pic: null,
  },
  {
    transactions_id: 3,
    transaction_primary_id: 3,
    contact_id: 3,
    contact_name: 'Carol Williams',
    con_full_name: 'Carol Williams',
    user_full_name: 'John Doe',
    transfers_amount: '750.00',
    payment_type: 'debit',
    transaction_date: '2024-01-13T09:15:00Z',
    add_message: 'Monthly subscription',
    profile_pic: null,
    user_profile_pic: null,
  },
  {
    transactions_id: 4,
    transaction_primary_id: 4,
    contact_id: 4,
    contact_name: 'David Brown',
    con_full_name: 'David Brown',
    user_full_name: 'John Doe',
    transfers_amount: '300.00',
    payment_type: 'credit',
    transaction_date: '2024-01-12T16:45:00Z',
    add_message: 'Refund',
    profile_pic: null,
    user_profile_pic: null,
  },
  {
    transactions_id: 5,
    transaction_primary_id: 5,
    contact_id: 5,
    contact_name: 'Emma Davis',
    con_full_name: 'Emma Davis',
    user_full_name: 'John Doe',
    transfers_amount: '950.00',
    payment_type: 'debit',
    transaction_date: '2024-01-11T11:30:00Z',
    add_message: 'Product purchase',
    profile_pic: null,
    user_profile_pic: null,
  },
  {
    transactions_id: 6,
    transaction_primary_id: 6,
    contact_id: 6,
    contact_name: 'Frank Miller',
    con_full_name: 'Frank Miller',
    user_full_name: 'John Doe',
    transfers_amount: '600.00',
    payment_type: 'credit',
    transaction_date: '2024-01-10T13:20:00Z',
    add_message: 'Service payment',
    profile_pic: null,
    user_profile_pic: null,
  },
  {
    transactions_id: 7,
    transaction_primary_id: 7,
    contact_id: 1,
    contact_name: 'Alice Johnson',
    con_full_name: 'Alice Johnson',
    user_full_name: 'John Doe',
    transfers_amount: '350.00',
    payment_type: 'debit',
    transaction_date: '2024-01-09T08:45:00Z',
    add_message: 'Gift payment',
    profile_pic: null,
    user_profile_pic: null,
  },
  {
    transactions_id: 8,
    transaction_primary_id: 8,
    contact_id: 2,
    contact_name: 'Bob Smith',
    con_full_name: 'Bob Smith',
    user_full_name: 'John Doe',
    transfers_amount: '1,500.00',
    payment_type: 'credit',
    transaction_date: '2024-01-08T15:30:00Z',
    add_message: 'Project milestone',
    profile_pic: null,
    user_profile_pic: null,
  },
];

// Demo Cards
export const demoCards = [
  {
    id: 1,
    card_number: '**** **** **** 4242',
    expiry_date: '12/25',
    card_type: 'visa',
    is_default: true,
  },
  {
    id: 2,
    card_number: '**** **** **** 8888',
    expiry_date: '06/26',
    card_type: 'mastercard',
    is_default: false,
  },
];

// Demo Money Requests
export const demoMoneyRequests = [
  {
    id: 1,
    contact_id: 1,
    contact_name: 'Alice Johnson',
    transfers_amount: '250.00',
    transaction_status: 'pending',
    request_type: 'received',
    created_at: '2024-01-15T10:30:00Z',
    add_message: 'Request for lunch payment',
  },
  {
    id: 2,
    contact_id: 2,
    contact_name: 'Bob Smith',
    transfers_amount: '500.00',
    transaction_status: 'pending',
    request_type: 'sent',
    created_at: '2024-01-14T14:20:00Z',
    add_message: 'Request for project payment',
  },
  {
    id: 3,
    contact_id: 3,
    contact_name: 'Carol Williams',
    transfers_amount: '150.00',
    transaction_status: 'completed',
    request_type: 'received',
    created_at: '2024-01-13T09:15:00Z',
    add_message: 'Request for shared expenses',
  },
];

// Helper function to get demo data based on screen
export const getDemoData = (dataType) => {
  if (!DEMO_MODE) return null;

  switch (dataType) {
    case 'user':
      return demoUser;
    case 'dashboard':
      return demoDashboardData;
    case 'contacts':
      return demoContacts;
    case 'transactions':
      return demoTransactions;
    case 'cards':
      return demoCards;
    case 'requests':
      return demoMoneyRequests;
    default:
      return null;
  }
};

// Helper to check if we should use demo data
export const shouldUseDemoData = () => {
  return DEMO_MODE;
};
