import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, searchUser } from '../redux/actions';
import { RootState } from '../types';
import { View, Text, TextInput, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

const UserList: React.FC = () => {
    const dispatch = useDispatch();
    const users = useSelector((state: RootState) => state.user.users);
    console.log('Users:', users); // Debugging line to check users state
    const loading = useSelector((state: RootState) => state.user.loading);
    const error = useSelector((state: RootState) => state.user.error);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    const id = Number(value);
    if (value === '') {
        dispatch(fetchUsers());
    } else if (!isNaN(id)) {
        dispatch(searchUser(id));
    }
};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>User List</Text>
            <TextInput
                style={styles.input}
                placeholder="Search by ID"
                value={searchTerm}
                onChangeText={handleSearchChange}
            />
            {loading && <ActivityIndicator size="large" color="#0000ff" />}
            {error && <Text style={styles.error}>{error}</Text>}
            <FlatList
                data={users}
                keyExtractor={(user) => user.name}
                renderItem={({ item }) => {
                    console.log('Rendering user:', item); // Debugging line to check each user item
                    return (
                        <Text key={item.id} style={styles.userItem}>{item.name} (ID: {item.id})</Text>
                    );
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f4f4f4',
    },
    title: {
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 20,
        color: '#333',
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 10,
        marginBottom: 20,
    },
    userItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        fontSize: 16,
        flex: 1,
        color: '#333',
        // backgroundColor: 'red',
    },
    error: {
        color: 'red',
        textAlign: 'center',
        marginVertical: 10,
    },
});

export default UserList;