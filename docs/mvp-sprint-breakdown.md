## Sprint 1: Foundation & Design System (Days 1-5)

**Goal:** Set up project infrastructure and implement the core design system so all future UI work follows the curved, organic aesthetic.

**Deliverables:**

1. **Project Setup**
    - Initialize React Native project (decide: Expo vs bare)
    - Configure TypeScript
    - Set up folder structure (components, screens, utils, types, styles)
    - Configure ESLint and Prettier
    - Set up Git repository with .gitignore
2. **Design System Implementation**
    - Create theme configuration file (colors, spacing, typography)
    - Implement `CurvedCard` component (24px border radius, shadows)
    - Implement `PillButton` component (primary, secondary, text variants)
    - Implement `RoundedInput` component (text input, picker)
    - Create curved background component (rolling hills + sky gradient)
    - Implement time-based sky color system (morning, afternoon, evening)
3. **Navigation Setup**
    - Install and configure React Navigation
    - Create bottom tab navigator structure (Home, Stats, Add)
    - Implement rounded tab bar with custom styling
    - Set up stack navigators for modal flows
4. **Typography System**
    - Configure SF Pro Display, SF Pro Text, SF Pro Rounded
    - Create text components with consistent styling
    - Define heading levels (H1, H2, H3) following design
    - Set up proper font weights and line heights
5. **Testing Infrastructure**
    - Set up React Native Testing Library
    - Configure Jest
    - Create first smoke test (app renders)
    - Document testing approach

**Success Criteria:**

- App launches with curved design components visible
- Background with rolling hills and sky gradient renders
- Navigation between tabs works smoothly
- All design system components render correctly in Storybook or test screen

---

## Sprint 2: Data Architecture & Local Storage (Days 6-10)

**Goal:** Build the data layer that powers habits, categories, and weekly tracking. Everything stays local.

**Deliverables:**

1. **Data Models (TypeScript types)**
    - `Category` type (id, name, emoji, createdAt)
    - `Habit` type (id, categoryId, name, frequency, reminderTime, createdAt)
    - `Completion` type (habitId, date, completed, skipped)
    - `BufferDayHistory` type (habitId, weekStart, daysEarned, daysUsed)
    - `WeeklyStats` type (habitId, weekStart, completions, target)
2. **AsyncStorage Wrapper**
    - Create StorageService class
    - Implement CRUD operations for Categories
    - Implement CRUD operations for Habits
    - Implement CRUD operations for Completions
    - Add data migration/versioning system for future updates
3. **Business Logic - Core Utils**
    - `getWeekRange(date)` - returns start/end of week
    - `getWeekNumber(habitCreatedDate, currentDate)` - calculates which week user is on
    - `calculateWeekProgress(habitId, weekStart)` - returns completions for week
    - `getCurrentBufferDays(habitId)` - calculates current buffer based on history
    - `shouldEarnBufferDays(completions, target)` - logic for earning buffer
4. **State Management Setup**
    - Choose state management (Context API or Zustand recommended)
    - Create HabitStore with actions (add, update, delete, complete, skip)
    - Create CategoryStore
    - Implement persistence (sync stores with AsyncStorage)
5. **Sample Data Generator**
    - Create script to generate test data
    - Sample categories and habits for development
    - Sample completion history for testing visualizations

**Success Criteria:**

- Can create/read/update/delete categories and habits
- Data persists after app restart
- Week calculation functions return correct values
- Buffer day calculation logic produces expected results for test cases

---

## Sprint 3: Category System & Home Screen Shell (Days 11-15)

**Goal:** Build the category selection and home screen structure where users see their habits grouped by purpose.

**Deliverables:**

1. **Category Selector Component**
    - Dropdown/picker showing all categories
    - Current category displayed in header
    - Smooth animation when switching categories
    - "+ New Category" option
2. **Category Card Component**
    - Displays category name + emoji
    - Shows "Week X Challenge" text
    - Displays overall rhythm % for category
    - Curved design with proper spacing
    - Empty state when no habits in category
3. **Home Screen Layout**
    - Background with rolling hills + sky gradient
    - Category selector in header
    - ScrollView for habit cards
    - Bottom tab navigation visible
    - Proper safe area handling (notch/home indicator)
4. **Category Management Screen**
    - List all categories
    - Edit category name/emoji
    - Delete category (with confirmation)
    - Reorder categories (drag-to-reorder)
    - Empty state: "Create your first category"
5. **Category Creation Flow**
    - Modal/bottom sheet for new category
    - Input for category name
    - Emoji picker component
    - Suggested categories (quick-add buttons)
    - Validation (name required)

**Success Criteria:**

- Can create new categories and they appear in selector
- Switching categories updates home screen
- Category cards render with proper curved styling
- Empty states display correctly
- Can edit/delete categories

---

## Sprint 4: Habit Creation & Basic Display (Days 16-20)

**Goal:** Users can create habits with flexible scheduling and see them listed on home screen.

**Deliverables:**

1. **Add Habit Flow (Modal/Bottom Sheet)**
    - "Add Habit" button on home screen (floating or in tab bar)
    - Modal slides up with rounded top corners
    - Input: Habit name (text field)
    - Picker: Select category (or create new)
    - Picker: Frequency selection
    - Time picker: Reminder time
    - "Create Habit" button
2. **Frequency Selection Component**
    - Options: Daily (7x), Most days (5-6x), Several times (3-4x), Weekly (1-2x)
    - Custom option: Select specific days (M T W Th F S Su checkboxes)
    - Display clearly which option is selected
    - Store target completions per week in habit model
3. **Habit Card Component (Basic Version)**
    - Display habit name + emoji (if set)
    - Show current week (Week X)
    - Placeholder for week progress (will build in Sprint 5)
    - Placeholder for buffer days display (will build in Sprint 6)
    - "Complete Today" button (disabled for now)
    - Curved card design matching mockups
4. **Habit List Rendering**
    - Display all habits in current category
    - Sort habits by creation date or custom order
    - Empty state: "Add your first habit to get started"
    - Smooth animations when adding new habit
    - Pull-to-refresh (optional nice-to-have)
5. **Habit Detail Screen (Basic)**
    - Navigate to detail when tapping habit card
    - Display habit name, category, frequency
    - Edit habit button (opens edit modal)
    - Delete habit button (with confirmation)
    - Back button to return to home

**Success Criteria:**

- Can create habits and they appear on home screen
- Frequency selection works for all types
- Habits are associated with correct categories
- Can edit habit name and settings
- Can delete habits with confirmation

---

## Sprint 5: Weekly Rhythm Tracking & Completion Logic (Days 21-25)

**Goal:** Implement the core weekly tracking system where users complete habits and see their progress.

**Deliverables:**

1. **Week Progress Indicator Component**
    - Display 7 symbols: M T W Th F S Su
    - States: ✓ (completed), ○ (missed), · (future)
    - Current day highlighted subtly
    - Past days show completion status
    - Future days show as dots
    - Responsive layout (fits in card width)
2. **Habit Completion Logic**
    - "Complete Today" button functionality
    - Create Completion record with today's date
    - Update habit card to show checkmark for today
    - Haptic feedback on completion (light impact)
    - Animation: Gentle sparkle/fade effect
    - Prevent double-completion same day
3. **Skip Habit Functionality**
    - Long-press or swipe gesture to skip
    - Mark day as "skipped" (different from missed)
    - Will be used with buffer days in Sprint 6
    - Visual indicator for skipped days
4. **Week Transition Logic**
    - Detect when week changes (Sunday → Monday)
    - Calculate buffer days earned from previous week
    - Reset weekly progress display
    - Increment week number for each habit
5. **Week History Display**
    - On habit detail screen, show past weeks
    - Format: "Week X: Y/Z ✅ Status"
    - Scrollable list of past weeks
    - Status: Strong, Good, Protected, or Broken
    - Tap to see detail of that week (optional nice-to-have)

**Success Criteria:**

- Can complete habits and see checkmark appear
- Week progress indicator updates in real-time
- Week transitions correctly on Sunday night/Monday morning
- Completion persists after app restart
- Past weeks display correctly with status

---

## Sprint 6: Buffer Days System (Days 26-30)

**Goal:** Implement the unique buffer days mechanic - earning, displaying, and using grace days.

**Deliverables:**

1. **Buffer Days Calculation Logic**
    - Function: `calculateBufferDaysEarned(completions, target)`
        - 7/7 or ≥target → +2 buffer days
        - 6/7 or target-1 → +1 buffer day
        - 5/7 or target-2 → 0 buffer days
        - <5 → -1 buffer day (if any remaining)
    - Max buffer days: 5 (cap enforcement)
    - Store buffer day history per habit per week
2. **Buffer Days Display Component**
    - Show 5 symbols: 🌊🌊🌊○○ (filled/empty)
    - Label: "Grace days" or "Buffer days"
    - Animate when buffer days change
    - Different visual state when 0 buffer days (warning color)
3. **Using Buffer Days Logic**
    - When user skips a day AND has buffer days:
        - Deduct 1 buffer day
        - Show notification: "Buffer day used 💚"
        - Don't break rhythm
    - When user skips without buffer days:
        - Break rhythm
        - Reset to Week 1
        - Show notification: "Rhythm broken - let's start fresh"
4. **Buffer Days Feedback UI**
    - Toast/notification after completing week
    - "Great week! You earned 2 grace days 🌊"
    - Visual: Buffer days animate filling up
    - When using buffer day: "You skipped today, but you're protected 💚"
    - When breaking rhythm: "22 weeks is amazing progress. Start fresh tomorrow 🌅"
5. **Buffer Days Info/Help**
    - Help icon on home screen or in settings
    - Modal explaining how buffer days work
    - Examples: "Complete 7/7 → Earn 2 grace days"
    - Reference during onboarding

**Success Criteria:**

- Buffer days earned correctly based on weekly performance
- Buffer days display updates in real-time
- Skipping with buffer protection works (doesn't break rhythm)
- Skipping without buffer breaks rhythm and resets week
- All messaging is encouraging, not punitive

---

## Sprint 7: Reminders & Notifications (Days 31-35)

**Goal:** Implement reliable notifications that remind users to complete habits at their chosen times.

**Deliverables:**

1. **Notification Setup**
    - Install and configure React Native Push Notifications or Notifee
    - Request notification permissions (iOS)
    - Handle permission states (granted, denied, not determined)
    - Set up notification channels (Android)
2. **Scheduling Logic**
    - Schedule notification for each habit at specified time
    - Respect frequency: Don't remind on off-days for custom schedules
    - Cancel old notifications when habit settings change
    - Reschedule notifications daily/weekly as needed
3. **Notification Content**
    - Title: Habit name "Time to meditate 🧘"
    - Body: Encouraging message, show current week/streak
    - Actions (iOS): "Complete" and "Skip" buttons
    - Tap notification → Open app to habit detail
    - Deep linking to specific habit
4. **Complete from Notification**
    - "Complete" action creates completion record
    - Updates app state even if app is closed
    - Show confirmation when user opens app
    - Background task handling (iOS/Android differences)
5. **Notification Settings**
    - Per-habit: Enable/disable reminders
    - Edit reminder time
    - Snooze functionality (from notification)
    - Global: Enable/disable all notifications
    - Test notification button in settings

**Success Criteria:**

- Notifications fire at correct times
- Can complete habit from notification
- Editing habit updates scheduled notifications
- Works reliably in background and when app is killed
- Respects user's notification preferences

---

## Sprint 8: Widgets (Days 36-40)

**Goal:** Create beautiful, functional home screen widgets that let users see and complete habits without opening the app.

**Deliverables:**

1. **Widget Infrastructure**
    - Set up react-native-widget-extension or similar
    - Configure iOS widget target
    - Set up Android widget (if supporting)
    - Shared data between app and widget (App Groups on iOS)
2. **Small Widget (2x2)**
    - Display category name
    - Show 3-4 habits from category
    - Display habit name + completion status (○ for incomplete)
    - "X/Y done today" counter
    - Rounded corners matching design language
    - Refresh on completion
3. **Medium Widget (4x2)**
    - Show more habits (6-7)
    - Include buffer days indicator for each habit
    - More visual space for better readability
    - Same rounded design
4. **Widget Interaction**
    - Tap habit → Complete habit (updates widget)
    - Tap widget → Open app to home screen
    - Widget updates in real-time when app is open
    - Background refresh every 15-30 minutes
5. **Widget Configuration**
    - Let user select which category to display in widget
    - Widget customization screen in app
    - Multiple widgets showing different categories
    - Preview widget before adding to home screen

**Success Criteria:**

- Widget appears on home screen with correct data
- Tapping habit in widget marks it complete
- Widget updates reliably throughout the day
- Design matches app's curved aesthetic
- No crashes when interacting with widget

---

## Sprint 9: Data Export, Settings & Polish (Days 41-45)

**Goal:** Complete essential utility features like data export, settings, and polish the overall experience.

**Deliverables:**

1. **Data Export**
    - "Export All Data" button in settings
    - Generate CSV with all habits, categories, completions
    - Format: Date, Category, Habit, Status, Buffer Days
    - Share sheet to save to Files/iCloud/email
    - Include metadata: Export date, app version
2. **Settings Screen**
    - Section: Account (show "No account needed 🔒")
    - Section: Preferences
        - Week starts on: Monday/Sunday picker
        - Day end time: Time picker (for late-night habits)
        - Notifications: Toggle on/off
    - Section: Data
        - Export all data button
        - Storage used: Calculate and display
        - Clear all data (with scary confirmation)
    - Section: About
        - App version
        - Support email link
        - Privacy policy link (basic text for now)
3. **Empty States**
    - No categories: Illustration + "Create your first category"
    - No habits in category: "Add a habit to start building rhythms"
    - No completions yet: "Complete your first habit today!"
    - Clean, encouraging copy for each state
4. **Error Handling**
    - Handle storage errors gracefully
    - Handle notification permission denied
    - Handle widget errors
    - Toast notifications for user-facing errors
    - Error boundary for crash prevention
5. **Performance Optimization**
    - Lazy load past week history (only load when scrolling)
    - Optimize re-renders (use React.memo where appropriate)
    - Reduce bundle size (analyze and remove unused deps)
    - Smooth animations (use Reanimated if needed)
    - Test on lower-end devices

**Success Criteria:**

- Can export data and open in spreadsheet app
- All settings persist correctly
- Empty states are clear and encouraging
- No crashes during normal usage
- App feels smooth and responsive

---

## Sprint 10: Onboarding & Launch Preparation (Days 46-50)

**Goal:** Create a welcoming onboarding experience and prepare the app for launch.

**Deliverables:**

1. **Onboarding Flow**
    - Screen 1: Welcome + value prop
        - "Track Rhythms, Not Streaks 🌊"
        - Beautiful illustration
        - "Get Started" button
    - Screen 2: Explain buffer days
        - Visual diagram of buffer system
        - Clear explanation of earning/using
        - "Next" button
    - Screen 3: Create first category
        - Suggested categories or custom
        - Quick setup
    - Screen 4: Add first habit
        - Simplified habit creation
        - Pre-filled reminder time
        - "Start Tracking" button
    - Skip option for returning users (don't show again)
2. **App Icon & Launch Screen**
    - Design app icon (following curved aesthetic)
    - Multiple sizes for iOS (1024x1024, etc.)
    - Launch screen with icon + loading state
    - Smooth transition to home screen
3. **App Store Preparation**
    - Write App Store description (emphasizing unique features)
    - Create screenshots (iPhone 14 Pro, iPhone SE, iPad if supporting)
    - Privacy policy page (simple Markdown → web view)
    - Support email setup
    - Prepare promotional text and keywords
4. **Final Testing & Bug Fixes**
    - Complete test coverage for critical paths
    - Test on multiple iOS versions (iOS 15, 16, 17)
    - Test on different screen sizes (SE, standard, Pro Max)
    - Fix all critical bugs
    - Polish animations and transitions
    - Verify all text for typos/clarity
5. **Documentation**
    - README with setup instructions
    - Document data models and architecture
    - Document any third-party services used
    - Create basic user guide (help docs)
    - Release notes for v1.0.0

**Success Criteria:**

- Onboarding is smooth and explains core concepts
- App icon looks professional and on-brand
- No critical bugs in happy path flows
- App Store listing is complete and compelling
- Ready to submit for App Store review

---

## Sprint Dependencies & Critical Path

**Parallel Work Opportunities:**

- Sprint 1-2 must be sequential (foundation required)
- Sprint 3-4 can partially overlap (category UI while data layer finishes)
- Sprint 5-6 must be sequential (buffer logic depends on completion)
- Sprint 7-8 can be parallel (notifications and widgets are independent)
- Sprint 9 can happen anytime after Sprint 6
- Sprint 10 must be last

**Risky/Complex Areas:**

- Widget reliability (Sprint 8) - allocate extra time if needed
- Notification background behavior (Sprint 7) - iOS/Android differences
- Buffer day edge cases (Sprint 6) - thorough testing needed

**Testing Strategy:**

- Unit tests for business logic (buffer calculations, week logic)
- Integration tests for data persistence
- E2E tests for critical flows (create habit → complete → earn buffer)
- Manual testing for UX and animations

---

## Post-Sprint 10: Pre-Launch Checklist

Before submitting to App Store:

- [ ]  TestFlight beta with 5-10 users
- [ ]  Fix any crashers or critical bugs
- [ ]  Verify analytics/crash reporting works (if added)
- [ ]  Final privacy policy review
- [ ]  App Store Connect setup complete
- [ ]  Screenshots and metadata finalized
- [ ]  Build signed for production
- [ ]  Submitted for review

---

**Each sprint should produce a working, testable increment.** By Sprint 5, you should be able to actually use the app to track habits. By Sprint 8, the core experience is complete. Sprints 9-10 are polish and prep.