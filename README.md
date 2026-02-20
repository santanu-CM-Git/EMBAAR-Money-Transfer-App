# EMBAAR - Money Transfer App (Demo Version)

> **⚠️ DEMO VERSION NOTICE:** This is a demo/portfolio version of the EMBAAR application. The code structure is visible for demonstration purposes, but sensitive implementation details have been removed. This repository is for showcasing project architecture and capabilities only. The application will not run fully without the complete implementation code and backend API access.

---

## Project Overview

EMBAAR is a comprehensive cross-platform mobile money transfer application built with React Native. It enables users to send and receive money, manage contacts, track transactions, handle payment requests, and manage their financial portfolio through a secure and user-friendly interface.

### Key Capabilities
- **Secure Money Transfers**: Send money between accounts with Stripe payment integration
- **Request Money**: Request payments from contacts with status tracking
- **Contact Management**: Create, search, and manage payment contacts
- **Transaction History**: Comprehensive transaction tracking with search and filtering
- **Card Management**: Add and manage payment cards securely
- **User Profile**: Manage personal information, address, and profile picture
- **Document Verification**: Upload and manage identity verification documents
- **Real-time Notifications**: Push notifications via Firebase Cloud Messaging
- **Offline Support**: Network status monitoring with graceful offline handling

---

## Architecture & Tech Stack

### Core Technologies
- **React Native** (0.76.3) - Cross-platform mobile framework
- **React** (18.3.1) - UI library
- **TypeScript** (5.0.4) - Type safety
- **Redux Toolkit** (2.3.0) - State management
- **React Navigation** (7.x) - Navigation library

### Key Libraries
- **Stripe React Native** (0.40.0) - Payment processing
- **Firebase** (21.6.1) - Push notifications and cloud messaging
- **Axios** (1.7.8) - HTTP client with interceptors
- **AsyncStorage** (2.1.0) - Local storage
- **React Native Reanimated** (3.17.5) - Animations

---

## Project Structure

```
embaar/
├── app/                          # Main application code
│   ├── api/                      # API service layer
│   │   ├── contact.api.js        # Contact API endpoints
│   │   ├── master.api.js         # Master data API endpoints
│   │   ├── payment.api.js        # Payment API endpoints
│   │   └── user.api.js           # User authentication & profile API
│   ├── components/               # Reusable UI components
│   │   ├── CheckoutCard.js       # Payment checkout card component
│   │   ├── ContactCard.js        # Contact display card
│   │   ├── GlobalLoading.js     # Global loading indicator
│   │   ├── HeaderBar.js         # Custom header component
│   │   ├── HomeTabBar.js        # Bottom tab bar component
│   │   ├── ImportantLinkCard.js # Settings link cards
│   │   ├── NoInternet.js        # Offline indicator component
│   │   ├── PayCard.js           # Payment card display
│   │   ├── ProfileSheet.js      # Profile bottom sheet
│   │   ├── RequestCard.js       # Money request card
│   │   ├── SelectDatePicker.js  # Date picker component
│   │   ├── SelectDropdown.js    # Dropdown selector
│   │   └── TransactionCard.js   # Transaction list item
│   ├── constants/                # Application constants
│   │   ├── apiError.const.js    # API error codes and messages
│   │   ├── endPoints.const.js   # API endpoint definitions
│   │   ├── localStorageError.const.js # Storage error constants
│   │   └── storageKeys.const.js # AsyncStorage key constants
│   ├── customClass/              # Custom classes
│   │   └── CustomError.class.js # Custom error handling class
│   ├── navigation/               # Navigation configuration
│   │   ├── AuthNavigation.js    # Authentication flow navigation
│   │   ├── HomeTabNavigation.js # Main tab navigation
│   │   ├── UserNavigation.js    # Authenticated user navigation
│   │   └── index.js             # Root navigation controller
│   ├── notificationController/   # Push notification handling
│   │   └── index.js             # Notification setup and handlers
│   ├── redux/                    # State management
│   │   ├── rootReducer.js       # Combined reducers
│   │   ├── store.js             # Redux store configuration
│   │   ├── slice/               # Redux slices
│   │   │   ├── contact.slice.js # Contact state management
│   │   │   ├── master.slice.js  # Master data state
│   │   │   ├── payment.slice.js # Payment state management
│   │   │   └── user.slice.js    # User authentication state
│   │   └── thunks/               # Async action creators
│   │       ├── contact.thunk.js # Contact async actions
│   │       ├── master.thunk.js  # Master data async actions
│   │       ├── payment.thunk.js  # Payment async actions
│   │       └── user.thunk.js    # User async actions
│   ├── screens/                  # Application screens
│   │   ├── CardScreen/          # Card management screens
│   │   ├── ContactScreen/       # Contact management screens
│   │   ├── DocumentSrceen/      # Document upload screens
│   │   ├── ForgotPasswordScreen/ # Password recovery
│   │   ├── HomeScreen/           # Main dashboard
│   │   ├── LoginScreen/          # User login
│   │   ├── PaymentScreen/        # Payment flow screens
│   │   ├── ProfileScreen/        # User profile screens
│   │   ├── SettingScreen/        # App settings screens
│   │   ├── SigninScreen/         # Sign in screen
│   │   ├── SignupScreen/         # User registration
│   │   ├── SplashScreen/         # App launch and intro
│   │   └── TransactionScreen/    # Transaction history
│   ├── services/                 # Service layer
│   │   ├── api.service.js       # Axios instance with interceptors
│   │   ├── crud.service.js      # CRUD operation wrappers
│   │   ├── localStorage.service.js # Local storage utilities
│   │   └── toast.service.js     # Toast notification service
│   ├── storage/                  # Local storage utilities
│   │   └── user.storage.js      # User data storage helpers
│   ├── theme/                    # Theming
│   │   ├── fonts.theme.js       # Font configuration
│   │   └── images.theme.js      # Image asset configuration
│   ├── utils/                    # Utility functions
│   │   └── logout.util.js       # Logout utility functions
│   └── index.js                  # App entry point
├── android/                      # Android native code
├── ios/                          # iOS native code
└── assets/                       # Static assets (images, fonts)
```

---

## Navigation Routes

### Authentication Flow (`AuthNavigation`)
- **IntroScreen** - App introduction and onboarding
- **SigninScreen** - Sign in/registration selection
- **SignupScreen** - User registration with document upload
- **SuccessScreen** - Registration success confirmation
- **LoginScreen** - User login with phone/password
- **ForgotPasswordScreen** - Password recovery flow

### Main Tab Navigation (`HomeTabNavigation`)
- **HomeScreen** - Main dashboard with balance, recent transactions, quick actions
- **ContactScreen** - Contact list and management
- **SettingScreen** - App settings and information
- **ProfileScreen** - User profile overview

### User Navigation (`UserNavigation`)
- **PaymentScreen** - Send money flow
- **PaymentSuccessScreen** - Payment confirmation
- **RequestMoneyScreen** - Request money from contacts
- **ManageRequestScreen** - Manage incoming/outgoing money requests
- **CreateContactScreen** - Add new contact
- **ContactListPage** - Full contact list view
- **TransactionScreen** - Transaction history with filters
- **TransactionDetailsScreen** - Detailed transaction view
- **MyCardScreen** - Saved payment cards list
- **AddCardScreen** - Add new payment card
- **CheckoutScreen** - Payment checkout with Stripe
- **DocumentSrceen** - Document upload and management
- **PersonalInfoScreen** - Edit personal information
- **UpdateAddressScreen** - Update address details
- **AboutUsScreen** - About us information
- **PrivacyPolicyScreen** - Privacy policy display
- **TermsConditionScreen** - Terms and conditions
- **PortfolioScreen** - Portfolio information
- **OtherServicesScreen** - Additional services information
- **ExchangesRateScreen** - Exchange rates display

---

## API Endpoints

### Base URL
```
{API_BASE_URL}/api/
```

### Authentication Endpoints

#### User Authentication
- **POST** `/login` - User login
  - Parameters: `phone_number`, `password`, `firebase_token`
  - Returns: User token and profile data

- **POST** `/registration` - User registration
  - Parameters: `full_name`, `email`, `phone_number`, `password`, `conform_password`, `dob`, `country_id`, `address`, `city`, `state`, `postal_code`, `security_question_one_id`, `answer_one`, `security_question_two_id`, `answer_two`, `document_type_id`, `document_image`, `country_issue`, `country_residence`, `issue_date`, `expiration_date`, `document_number`, `firebase_token`
  - Returns: Registration confirmation

- **GET** `/users/check_login` - Check login status
- **POST** `/user/logout` - User logout
- **GET** `/user/delete-user-account` - Delete user account

#### Password Management
- **POST** `/forget-password` - Request password reset
  - Parameters: `email`
- **POST** `/users/forgetPassword` - Reset password with OTP
  - Parameters: `user_id`, `password`, `otp_code`
- **POST** `/users/resetpassword` - Change password
  - Parameters: `password`, `new_password`

### User Profile Endpoints

- **GET** `/user/get-user-information` - Get user details
- **POST** `/user/update-personal-information` - Update personal info
  - Parameters: `full_name`, `dob`
- **POST** `/user/update-user-address` - Update address
  - Parameters: `address`, `city`, `state`, `postal_code`, `country_id`
- **POST** `/user/update-user-profile-image` - Update profile picture
  - Parameters: `profile_pic` (multipart/form-data)
- **POST** `/users/remove_profile_image` - Remove profile picture
- **GET** `/user/home-page-details` - Get dashboard data
  - Parameters: `page`, `limit` (query params)

### Payment Endpoints

#### Cards
- **GET** `/user/user-cards` - Get user's saved cards
- **POST** `/user/user-cards` - Add new card
  - Parameters: `card_number`, `expiry_date`, `cvc_number`

#### Transactions
- **GET** `/user/transaction-list` - Get transaction list
  - Parameters: `page`, `limit`, `search`, `filter` (query params)
- **POST** `/user/search-transaction` - Search transactions
  - Parameters: `search`, `skip`, `take`, `filter`
- **GET** `/user/transaction-details/{id}` - Get transaction details

#### Money Transfer
- **POST** `/user/send-money` - Send money to contact
  - Parameters: `contact_id`, `transfers_amount`, `add_message`
- **POST** `/user/request-money` - Request money from contact
  - Parameters: `contact_id`, `transfers_amount`, `add_message`
- **GET** `/user/request-money-list` - Get money request list
  - Parameters: `page`, `limit`, `search`, `filter` (query params)
- **POST** `/user/transaction` - Update transaction status
  - Parameters: `contact_id`, `transaction_id`, `transaction_status`, `trans_contact_data_id`, `payment_intent_id`

### Contact Endpoints

- **GET** `/user/user-contacts` - Get user's contacts
- **POST** `/user/user-contacts` - Add new contact
  - Parameters: `full_name`, `email`, `phone_number`, `external_account`
- **POST** `/user/search-contact` - Search contacts
  - Parameters: `search`

### Master Data Endpoints

- **GET** `/get-country-list` - Get country list
- **GET** `/get-security-question-one-list` - Get security questions (set 1)
- **GET** `/get-security-question-two-list` - Get security questions (set 2)
- **GET** `/get-document-type-list` - Get document types
- **GET** `/about-us-list` - Get about us content
- **GET** `/privacy-policy-list` - Get privacy policy content
- **GET** `/trems-condition-list` - Get terms and conditions
- **GET** `/portfolio-list` - Get portfolio information
- **GET** `/banners/` - Get banner images

---

## Major Functions & Features

### Authentication System
- **Token-based Authentication**: JWT token stored securely in AsyncStorage
- **Auto-login**: Automatic token validation on app launch
- **Session Management**: Token refresh and expiration handling
- **Secure Logout**: Token cleanup and state reset

### Payment Processing
- **Stripe Integration**: Secure payment processing via Stripe React Native SDK
- **Card Management**: Add, view, and manage payment cards
- **Transaction Flow**: Complete send money flow with confirmation
- **Request Money**: Request payments with status tracking
- **Payment Intent**: Stripe payment intent creation and confirmation

### State Management (Redux)
- **User State**: Authentication status, user profile, token management
- **Payment State**: Cards, transactions, requests, payment status
- **Contact State**: Contact list, search results, selected contact
- **Master Data State**: Countries, security questions, document types, content pages

### API Service Layer
- **Axios Instance**: Configured with base URL and interceptors
- **Request Interceptor**: Automatic token injection in headers
- **Response Interceptor**: Error handling and auto-logout on 401/403
- **Error Handling**: Custom error classes with user-friendly messages
- **Network Monitoring**: Internet connectivity checks before API calls

### Local Storage
- **Token Storage**: Secure token persistence
- **User Data**: Cached user profile information
- **Offline Support**: Data persistence for offline access

### Push Notifications
- **Firebase Cloud Messaging**: Real-time push notifications
- **Notification Handling**: Foreground and background notification handling
- **Token Management**: Firebase token registration and updates

### UI Components
- **Custom Components**: Reusable UI components for cards, forms, and displays
- **Loading States**: Global loading indicators
- **Error Handling**: Toast notifications and error displays
- **Offline Indicator**: Network status display

### Security Features
- **Secure Storage**: Encrypted local storage for sensitive data
- **Token Expiration**: Automatic logout on token expiration
- **Permission Handling**: Runtime permission requests for contacts, camera, etc.
- **Document Verification**: Secure document upload and verification

---

## Installation & Setup

### Prerequisites
- Node.js (>= 18.0.0)
- npm or yarn
- React Native CLI
- Android Studio (for Android)
- Xcode (for iOS, macOS only)
- Java Development Kit (JDK)
- CocoaPods (for iOS, macOS only)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd embaar
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Environment Configuration**
   - Create `.env` file with required environment variables:
     ```
     BASE_URL=your_api_base_url
     STRIPE_PUBLISHABLE_KEY=your_stripe_key
     ```
   - Configure Firebase:
     - Android: `android/app/google-services.json`
     - iOS: `ios/GoogleService-Info.plist`

### Running the App

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

---

## Demo Version Limitations

This demo version includes:
- Complete project structure
- Navigation configuration
- Component structure
- Redux store setup
- API endpoint definitions
- Screen layouts and routing

This demo version does NOT include:
- Complete API implementation logic
- Backend API credentials
- Firebase configuration files
- Stripe API keys
- Sensitive business logic
- Complete service implementations

---

## Code Structure Notes

### API Layer (`app/api/`)
- API functions are structured but implementation details are removed
- Endpoint constants are preserved for reference
- Function signatures show expected parameters and return types

### Service Layer (`app/services/`)
- Service structure is visible
- Core implementation logic is removed
- Error handling patterns are documented

### Redux Layer (`app/redux/`)
- Store configuration is preserved
- Slice structures show state shape
- Thunk patterns are documented but implementations are removed

### Components (`app/components/`)
- Component structure is visible
- Props interfaces are documented
- UI logic may be simplified

---

## Security Considerations

- API tokens are stored securely using AsyncStorage
- Network requests use HTTPS
- Sensitive data is encrypted before storage
- Token expiration is handled automatically
- Auto-logout on unauthorized access

---

## Platform Support

- **Android**: Minimum SDK version per React Native 0.76.3 requirements
- **iOS**: iOS 13.0 and above

---

## Testing

```bash
npm test
```

---

## License

This project is private and proprietary. This demo version is for portfolio/display purposes only.

---

## Contact

For inquiries about the full implementation or licensing, please contact the development team.

---

## Version

**Demo Version**: 0.0.1

---

**Built with React Native**

*This is a demo version showcasing project architecture and capabilities. Full implementation details are proprietary.*
