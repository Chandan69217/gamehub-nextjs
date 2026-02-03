# GameHub - Multi-Game Platform

A premium dark-themed gaming platform built with Next.js, React, and Tailwind CSS. Features multiple games including Color Prediction and Andar Bahar with complete authentication, wallet management, and dark/light mode support.

## Features

### Core Features
- **User Authentication**: Secure login and password reset flow
- **Multi-Game Support**: Color Prediction and Andar Bahar games
- **Wallet Management**: Balance tracking, Add Money, and Withdraw functionality
- **Bet History**: Complete transaction history with win/loss tracking
- **Dark/Light Mode Toggle**: Switch between themes with persistent user preference

### Color Prediction Game
- 30-second countdown timer with pulsing animation
- Three color selection: Red, Green, Violet
- Preset bet amounts (₹10, 50, 100, 500) and custom input
- Real-time result animation with win/loss feedback
- Bet multiplier calculation (up to 2x)
- Live bet history tracking

### Andar Bahar Card Game
- Classic Indian card game interface
- Joker card display with dealing animations
- Andar/Bahar side selection
- Animated result reveal
- Balance updates based on wins/losses

### Design Features
- **Light & Dark Modes**: Fully responsive theme switching with persistent user preference
- **Professional Logo**: Custom GameHub branding with high-quality images
- **Game Icons**: Unique generated icons for each game type
- **Smooth Animations**: Pulsing timers, spinning results, slide-in modals
- **Mobile-Optimized**: Bottom navigation and responsive grid layouts
- **High-Contrast Colors**: Red (#dc2626/#ef4444), Green (#16a34a/#22c55e), Violet (#7c3aed/#8b5cf6)
- **Recent Games Display**: Dashboard shows recently played games with win/loss tracking
- **Responsive Design**: 4-column grid on desktop, 2 columns on tablet, 1 column on mobile

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: React Hooks
- **Authentication**: localStorage-based (production: use httpOnly cookies)
- **Icons**: Lucide React

## Latest Updates

### Featured Games Quick Access (Dashboard)
- Three featured game cards: Color Prediction, Andar Bahar, Teen Patti
- Each card displays game icon, description, key features, and play button
- Status badges showing game features: "2x Multiplier", "High Odds", "Coming Soon"
- "Explore All" button in games section header for quick navigation
- "Discover More Games" CTA section with gradient background
- Responsive grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Hover effects and smooth transitions for better UX

### Recently Played Games Section (Dashboard)
- Displays 5 most recent games played
- Shows game name, result (win/loss), amount, and timestamp
- Color-coded badges: Green for wins, Red for losses
- Quick "View Full History" link to betting history page
- Responsive grid layout (1 column mobile, 2 columns tablet+)
- Dynamic win/loss amounts with visual feedback

### Fixed Dark Mode Implementation
- Fixed theme context to properly apply dark class on mount
- Added colorScheme property for consistent system theme
- Updated layout.tsx with dark class and proper body styling
- **Fixed Color Prediction game page** - removed hardcoded dark class string
- Theme persistence across page navigation
- Light and dark mode now work consistently across all pages:
  - Login & Forgot Password pages
  - Dashboard & Games Selection
  - All game pages (Color Prediction, Andar Bahar)
  - Profile, Wallet, History pages
- Theme toggle button functional on all pages with instant visual updates

## New Features (Previous Update)

### User Profile Page (/profile)
- Complete user information display with avatar
- Comprehensive statistics: Total Bets, Wins, Win Rate, Total Profit
- Account settings options:
  - Change Password
  - Two-Factor Authentication
  - Responsible Gaming limits
  - Privacy Settings
- Transaction history showing recent deposits and withdrawals
- Personal dashboard with member ID and join date

### Betting History Page (/history)
- Detailed bet tracking with filtering options
- Filter by: Result (wins/losses/all) and Game (Color Pred/Andar Bahar/all)
- Comprehensive statistics:
  - Total Bets, Wins, Losses, Win Rate percentage
  - Total Win Amount and Loss Amount
  - Net Profit/Loss calculation
- Detailed bet information:
  - Game type and prediction
  - Result and actual outcome
  - Bet amount and winnings
  - Date and time of each bet
- Pagination support for multiple pages

### Improved Navigation
- Profile button in game header links to user profile
- History button in dashboard header for quick access
- Navigation links added to color prediction game page
- Profile link available from dashboard

### Fixed Issues
- Resolved syntax error in Andar Bahar game logic
- Fixed variable scope issue for winner determination
- Improved navigation flow between game pages

## Latest Update - Games Selection Page & Complete Profile Settings

### Games Selection Page (/games)
- Browse all available games in one interface
- Interactive game cards with detailed information display
- Game selection with click-to-highlight functionality
- Detailed game information panel showing features
- Min/Max bet information for each game
- Four games available: Color Prediction, Andar Bahar, Teen Patti, Lucky Wheel
- Quick "Play Now" buttons from game details
- Responsive grid layout (1 column mobile, 4 columns desktop)
- Back navigation to dashboard from any game

### Complete Working Profile Settings (/profile)

**Change Password Modal:**
- Current password verification field
- New password input with confirmation field
- Password validation (minimum 6 characters)
- Match validation between new passwords
- Secure password update with localStorage persistence
- Success/error alerts for user feedback

**Two-Factor Authentication Modal:**
- Enable/Disable toggle checkbox
- Multiple verification methods: SMS, Email, Authenticator App
- Method selection dropdown (visible when enabled)
- Visual status indicator (checkmark when enabled)
- Security information box explaining benefits
- Saves 2FA preference to localStorage

**Responsible Gaming Limits Modal:**
- Daily betting limit input (₹)
- Weekly betting limit input (₹)
- Session timeout configuration (minutes)
- Real-time validation for positive amounts
- Persists limits to localStorage
- Educational messaging about responsible gaming
- Color-coded information box for visibility

**Privacy Settings Modal:**
- "Show My Profile" toggle control
- "Share Statistics" toggle control
- "Allow Messages" toggle control
- Four toggle switches for easy on/off control
- Privacy policy information display
- All settings saved to localStorage
- Color-coded information box for clarity

### Navigation Updates
- Dashboard now links to games selection page (/games) instead of directly to color prediction
- Color Prediction game back button links to games page
- Andar Bahar game back button links to games page
- Bottom navigation Games tab points to /games
- Seamless navigation flow through games selection to individual games

## Latest Update - Complete Dashboard & Profile Management

### Enhanced Dashboard (/dashboard)

**Integrated Wallet Management:**
- Add Money button with working modal
  - Select payment method (UPI, Card, Bank Transfer)
  - Quick preset amounts (₹100, ₹500, ₹1000, ₹5000)
  - Custom amount input with validation
  - Real-time balance updates
  - Success confirmation alerts
  
- Withdraw button with working modal
  - Balance validation to prevent overdrawing
  - Multiple withdrawal methods
  - Smart preset buttons filtered by available balance
  - Processing animation during transaction
  - Instant balance deduction

- View Wallet button for comprehensive wallet management

**Performance Statistics Section:**
- **Total Wins**: Trophy-badged counter showing victories
- **Win Rate**: Percentage display with animated progress bar
- **Net Profit**: Total profit with weekly trend indicator
- **Win Streak**: Fire-badged consecutive wins tracker
- Color-coded stat cards with hover effects
- Quick performance overview at a glance

**Game Selection:**
- Color Prediction game card with features
- Andar Bahar card game with description
- Responsive grid layout (mobile: 1 col, desktop: 2 col)
- Game icons and gradient backgrounds
- Quick "Play Now" buttons for both games

### Edit Profile Feature (/profile)

**Working Profile Editor:**
- Click "Edit Profile" button to open modal
- Edit fields: Full Name, Email, Phone Number
- Real-time form input validation
- Cancel or Save Changes buttons
- Data persists to localStorage
- Success confirmation message
- Form pre-fills with current user data

**Complete Profile Information:**
- User avatar with gradient background
- Full name, email, phone display
- Member ID and join date
- Comprehensive statistics cards
- Account settings with options:
  - Change Password (UI ready)
  - Two-Factor Authentication setup
  - Responsible Gaming limits
  - Privacy Settings controls
- Transaction history with status badges

### Comprehensive Wallet System (/wallet)
- **Balance Management**: Display and manage user balance with gradient card design
- **Add Money Feature**:
  - Multiple payment methods: UPI, Credit/Debit Card, Bank Transfer
  - Quick add preset amounts: ₹100, ₹500, ₹1000, ₹5000
  - Custom amount input with validation
  - Processing animation and success feedback
  
- **Withdrawal Feature**:
  - Maximum balance validation
  - Multiple withdrawal methods: Bank Transfer, UPI, Wallet
  - Quick withdrawal presets based on available balance
  - Confirmation modal with transaction details
  - Processing state with loading indicator

- **Transaction History**:
  - Detailed transaction list with scrollable interface
  - Shows transaction type (deposit/withdrawal), amount, method, timestamp, and status
  - Color-coded status indicators: green (completed), yellow (pending), red (failed)
  - Persistent storage using localStorage
  - Maximum 6 visible transactions with overflow scroll

### Working Bottom Navigation
- **Five-Tab Navigation**: Home, Games, Wallet, History, Profile
- **Active Tab Highlighting**: Current page shows in primary color
- **Links on Every Page**:
  - Dashboard: Home tab active
  - Games: Games tab active
  - Wallet: Wallet tab active
  - History: History tab active
  - Profile: Profile tab active
- **Smooth Transitions**: Hover effects with color transitions
- **Mobile-Optimized**: Fixed bottom positioning, touch-friendly buttons
- **Consistent Across All Pages**: Navigation available on every route

### State Persistence & Data Management
- Balance updates saved to localStorage automatically
- Transaction history maintained across page refreshes
- User profile data persists after edits
- User preferences for payment methods remembered
- All data survives page reloads and browser restarts

## File Structure

```
/app
  /login              - Login page with email/password
  /forgot-password    - Password reset flow (3-step OTP)
  /dashboard          - Main dashboard with wallet and stats
  /wallet             - Wallet management with add/withdraw features
  /profile            - User profile with settings modals
  /history            - Betting history with filtering
  /games              - Games selection page with all games
  /games
    /color-prediction - Color Prediction game with bottom nav
    /andar-bahar      - Andar Bahar card game
  page.tsx            - Home redirect to login
  layout.tsx          - Root layout with providers
  globals.css         - Theme colors and global styles

/components
  header.tsx                    - App header with logo and theme toggle
  theme-toggle.tsx              - Dark/light mode toggle button
  betting-interface.tsx          - Color selection and bet placement
  countdown-timer.tsx            - Game timer with animations
  result-display.tsx             - Animated result reveal
  bet-history.tsx                - Transaction history
  bottom-navigation.tsx          - Mobile navigation
  andar-bahar-game.tsx           - Card game logic and UI
  notification-center.tsx        - Toast notifications

/lib
  auth-context.tsx              - Authentication context and hooks
  theme-context.tsx             - Theme management context

/public
  logo.jpg                       - App logo
  hero-image.jpg                 - Dashboard background
  color-prediction-icon.jpg      - Game icon
  andar-bahar-icon.jpg           - Game icon
```

## Theme Colors

### Light Mode
- Background: `#ffffff`
- Foreground: `#1a1a1a`
- Primary: `#7c3aed` (Violet)
- Cards: `#f5f5f5`
- Red: `#dc2626`
- Green: `#16a34a`

### Dark Mode (Default)
- Background: `#0a0a0a`
- Foreground: `#f5f5f5`
- Primary: `#8b5cf6` (Violet)
- Cards: `#1a1a1a`
- Red: `#ef4444`
- Green: `#22c55e`

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gamehub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - You'll be redirected to the login page

### Demo Credentials
- **Email**: Any email address
- **Password**: Any password (minimum validation)
- **OTP**: Use any 6-digit code (for testing)

## Usage Guide

### 1. Login
- Enter email and password
- Click "Login" to proceed to dashboard
- Use "Forgot Password?" to reset your password

### 2. Game Selection
- View all available games on the dashboard
- Click "Play Now" on any game card
- Check your wallet balance before playing

### 3. Playing Color Prediction
- Select a color (Red, Green, or Violet)
- Choose bet amount using preset chips or custom input
- Click "Bet" and confirm in the modal
- Watch the countdown timer (30 seconds)
- Result is automatically determined and displayed
- Check bet history to see all past bets

### 4. Playing Andar Bahar
- Choose Andar or Bahar side
- Enter your bet amount
- Dealer reveals a Joker and cards
- First matching card determines the winner
- View results and balance updates instantly

### 5. Wallet Management
- View current balance in header
- Click "Add Money" to deposit funds (demo)
- Click "Withdraw" to cash out (demo)
- Check transaction history

### 6. Theme Switching
- Click the sun/moon icon in header
- Toggle between dark and light modes
- Preference is saved automatically

## Component Details

### Header Component
- Displays GameHub logo
- Shows current wallet balance
- Current game period ID
- Theme toggle button
- Profile menu

### Theme Toggle
- Uses Lucide React icons (Sun/Moon)
- Saves preference to localStorage
- Instantly updates entire app theme
- Light icon shows in dark mode, dark icon in light mode

### Betting Interface
- Color selection cards with borders and animations
- Preset bet chips with quick selection
- Custom amount input field
- Confirmation modal with win calculation
- Real-time balance validation

### Game Results
- Spinning/flipping animation
- Color highlight and glow effect
- Win/loss amount display
- Instant balance update
- Play again button

## Authentication Flow

### Login
1. User enters email and password
2. Data validated client-side
3. Token stored in localStorage
4. User redirected to dashboard

### Forgot Password
1. **Step 1**: Enter email address
2. **Step 2**: Enter OTP (6-digit code)
3. **Step 3**: Create new password
4. Redirected to login page

### Logout
- Clears authentication token
- Removes user data from localStorage
- Redirects to login page

## Performance Optimization

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Route-based code splitting
- **CSS-in-JS**: Tailwind CSS for optimized styles
- **Caching**: Browser caching for static assets
- **Animations**: GPU-accelerated CSS transitions

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

- Backend API integration for real authentication
- Database for persistent user data
- Payment gateway integration
- Live multiplayer games
- Real-time notifications
- User profiles and statistics
- Referral system
- VIP levels and rewards

## Deployment

### Deploy to Vercel
```bash
vercel
```

### Deploy to Other Platforms
1. Build production bundle: `npm run build`
2. Start server: `npm start`
3. Set environment variables as needed

## Security Notes

⚠️ **Production Considerations:**
- Replace localStorage with secure httpOnly cookies
- Implement proper backend authentication
- Add CSRF protection
- Use HTTPS only
- Implement rate limiting
- Add input validation and sanitization
- Store sensitive data securely

## License

MIT License - Feel free to use this project for personal and commercial purposes.

## Support

For issues, bugs, or feature requests, please create an issue in the repository.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Made with ❤️ using Next.js and Tailwind CSS**
