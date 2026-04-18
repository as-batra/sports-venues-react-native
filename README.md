# Sports Venues – React Native Internship Task

A React Native (Expo) app to browse and book sports venues.

## Features

- 📋 List of sports venues with Name, Sport, Rating, and Price
- 🔍 Filter venues by sport (Football, Badminton, Tennis, etc.)
- 📅 "Book Now" button with an alert confirmation
- ⬆️ **Bonus:** Sort by Price (Low to High) or Rating (High to Low)

## Tech Stack

- React Native with Expo
- Functional components + hooks (`useState`, `useMemo`)
- `FlatList` for performant list rendering

## Getting Started

```bash
npm install
npx expo start
```

Then scan the QR code with the **Expo Go** app on your phone, or press `i` for iOS simulator / `a` for Android emulator.

## Project Structure

```
SportsVenues/
├── App.js
├── src/
│   ├── data/
│   │   └── venues.js          # Sample venue data
│   ├── components/
│   │   ├── VenueCard.js       # Individual venue card
│   │   ├── FilterBar.js       # Sport filter chips
│   │   └── SortBar.js         # Sort options (bonus)
│   └── screens/
│       └── BrowseVenuesScreen.js  # Main screen
```
