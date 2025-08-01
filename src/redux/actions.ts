import { User } from "../types";

export const FETCH_USERS = 'FETCH_USERS';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';
export const SEARCH_USER = 'SEARCH_USER';

export const fetchUsers = () => ({
    type: FETCH_USERS,
});

export const fetchUsersSuccess = (users: User[]) => ({
    type: FETCH_USERS_SUCCESS,
    payload: users,
});

export const fetchUserSuccess = (user: User) => ({
    type: FETCH_USER_SUCCESS,
    payload: user,
});

export const fetchUserFailure = (error: any) => ({
    type: FETCH_USER_FAILURE,
    payload: error,
});

export const searchUser = (id: number) => ({
    type: SEARCH_USER,
    payload: id,
});