// filepath: /expo-observable-app/expo-observable-app/src/redux/epics.ts
import { combineEpics, Epic, ofType } from 'redux-observable';
import { debounceTime, switchMap, catchError, map, filter } from 'rxjs/operators';
import { ajax } from 'rxjs/ajax';
import { FETCH_USERS, SEARCH_USER, fetchUserFailure } from './actions';
import { of } from 'rxjs';
import { User } from '../types';
import { Action } from 'redux';

// Epic to handle user search
import { fetchUsersSuccess, fetchUserSuccess } from './actions';

// Epic fetch all users
export const fetchUsersEpic: Epic = (action$) => 
  action$.pipe(
    ofType(FETCH_USERS),
    switchMap(() => 
      ajax.getJSON('https://jsonplaceholder.typicode.com/users').pipe(
        map((response) => fetchUsersSuccess(response as User[])),
        catchError(error => of(fetchUserFailure(error.message)))
      )
    )
  );

// Epic search one user
export const searchUserEpic: Epic = (action$) => 
  action$.pipe(
    ofType(SEARCH_USER),
    debounceTime(500),
    filter((action: { type: string; payload: any }) => !!action.payload && !isNaN(Number(action.payload))),
    switchMap((action: { type: string; payload: any }) =>  
      ajax.getJSON(`https://jsonplaceholder.typicode.com/users/${action.payload}`).pipe(
        map((response) => fetchUserSuccess(response as User)),
        catchError(error => of(fetchUserFailure(error.message)))
      )
    )
  );

// Combine all epics
const rootEpic: Epic<Action, Action, any, any> = combineEpics(
  searchUserEpic,
  fetchUsersEpic
);

export default rootEpic;