// filepath: /expo-observable-app/expo-observable-app/src/redux/reducers.ts
import { combineReducers } from 'redux';
import { UserState, SearchUserAction } from '../types';
import { FETCH_USER_SUCCESS } from './actions';

const initialUserState: UserState = {
    users: [],
    loading: false,
    error: null,
};

const userReducer = (state = initialUserState, action: SearchUserAction) => {
    switch (action.type) {
        case 'FETCH_USERS':
            return { ...state, loading: true, error: null };
        case 'FETCH_USERS_SUCCESS':
            return { ...state, loading: false, users: action.payload };
case 'FETCH_USER_SUCCESS':
  return {
    ...state,
    users: action.payload ? [action.payload] : [],
    loading: false,
    error: null,
  };
        case 'FETCH_USER_FAILURE':
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

const rootReducer = combineReducers({
    user: userReducer,
});

export default rootReducer;