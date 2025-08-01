# Expo Observable App

This project is a mobile application built using Expo and React Native, leveraging Redux and Redux-Observable for state management and asynchronous actions. The application allows users to fetch and search for user data from an external API.

## Project Structure

```
expo-observable-app
├── src
│   ├── api
│   │   └── users.ts          # Functions to fetch user data from an API
│   ├── components
│   │   ├── App.tsx           # Main application component
│   │   └── UserList.tsx      # Component to display user list and search functionality
│   ├── redux
│   │   ├── actions.ts        # Action types and action creators
│   │   ├── epics.ts          # Redux-Observable epics for handling async actions
│   │   ├── reducers.ts       # Reducers for managing user state
│   │   └── store.ts          # Redux store configuration
│   ├── styles
│   │   └── App.ts            # Styles for the application
│   ├── types
│   │   └── index.ts          # TypeScript interfaces for the application
│   └── index.tsx             # Entry point of the application
├── app.json                  # Expo application configuration
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd expo-observable-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Running the Application

To start the application, use the following command:
```
npm start
```

This will open the Expo development tools in your browser. You can then run the app on an Android or iOS simulator, or on a physical device using the Expo Go app.

## Usage

- The application fetches a list of users from the API when it loads.
- You can search for a user by entering their ID in the search input field.
- The user list will update based on the search input.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.