# Life Log

## Product

Life Log is a personal mobile application combining:

- Habit tracking
- Daily journal
- Daily photo diary
- Calendar-based life history

Core idea:

"A visual record of the person you're becoming."

## Tech Stack

- React Native
- Expo
- TypeScript
- Supabase
- PostgreSQL
- Supabase Auth
- Supabase Storage

Do NOT introduce NestJS unless explicitly requested.

## Core Navigation

- Today
- Calendar
- Capture
- Journal
- Profile

## MVP Order

1. Project foundation
2. Authentication
3. Habits
4. Habit logs
5. Calendar
6. Journal
7. Camera/photos
8. Statistics
9. Notifications
10. Testing

## Development Rule

Do not add new features unless requested.

Build the smallest working vertical slice first:

Login
→ Today
→ Create Habit
→ Complete Habit
→ Save to Supabase
→ Calendar
→ Daily Detail

## UI Direction

Minimal mobile UI.

Primary visual characteristics:

- warm off-white background
- green primary accent
- rounded cards
- clean typography
- minimal icons
- generous whitespace
- optional dark mode

Avoid overly colorful or gamified UI.

## Important

Before making large architectural changes:
1. Explain the proposed change.
2. Explain why it is necessary.
3. Wait for approval.

Prefer simple solutions suitable for a solo developer.