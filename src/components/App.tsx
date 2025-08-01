// filepath: /expo-observable-app/expo-observable-app/src/components/App.tsx
import React from 'react';
import { View, Text } from 'react-native';
import UserList from './UserList';

const App: React.FC = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f4f4' }}>
            <Text style={{ fontSize: 24, color: 'blue', marginBottom: 20 }}>User Search</Text>
            <UserList />
        </View>
    );
};

export default App;