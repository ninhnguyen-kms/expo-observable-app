import React from 'react';
import { Provider } from 'react-redux';
import { createStore, applyMiddleware } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import { createEpicMiddleware } from 'redux-observable';
import rootReducer from './src/redux/reducers';
import rootEpic from './src/redux/epics';
import App from './src/components/App';

const epicMiddleware = createEpicMiddleware();

const store = createStore(
    rootReducer,
    composeWithDevTools(
        applyMiddleware(epicMiddleware)
    )
);

epicMiddleware.run(rootEpic);

const Main: React.FC = () => {
    return (
        <Provider store={store}>
            <App />
        </Provider>
    );
};

export default Main;