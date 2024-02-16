import React from 'react';
import { Redirect } from 'react-router-dom';
import { useFetch } from './useFetch';

const requireAuth = (Component) => {
    const { data, loading, error } = useFetch(process.env.SERVER_URL + '/checkSession')


    return (props) => {
        if (isAuthenticated) {
            return <Component {...props} />;
        } else {
            return <Redirect to="/login" />;
        }
    };
};

export default requireAuth;
