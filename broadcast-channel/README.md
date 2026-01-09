# BroadcastChannel Demo

A simple demonstration of the BroadcastChannel API for cross-tab communication and theme synchronization.

## How to Run

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Start the development server:**

   ```bash
   pnpm start
   ```

3. **Open the application:**

   - The server will start and display a local URL (typically `http://localhost:3000` or similar)
   - Open this URL in **two or more browser tabs** to see the BroadcastChannel in action

4. **Test the features:**
   - Toggle the theme in one tab and watch it sync across all tabs
   - Send messages from one tab and see them appear in all other tabs

## What it does

This demo showcases:

- Cross-tab communication using the BroadcastChannel API
- Real-time theme synchronization across browser tabs
- Message broadcasting between tabs
