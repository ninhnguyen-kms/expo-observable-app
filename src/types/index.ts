export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

export interface RootState { 
    user: UserState;
}

export interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
}

export interface SearchUserAction {
    type: string;
    payload: string;
}

export interface FetchUsersAction {
    type: string;
}

export interface FetchUserSuccessAction {
    type: string;
    payload: User;
}

export interface FetchUserFailureAction {
    type: string;
    payload: string;
}