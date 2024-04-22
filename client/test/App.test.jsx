import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';
import { AuthContextProvider, AuthContext } from '../src/context/authContext';

const routes = [
    { path: '/', text: 'Quest Code' },
    { path: '/jobseeker/login', text: 'Jobseeker Login' },
    { path: '/jobseeker/register', text: 'Jobseeker Register' },
    { path: '/recruiter/login', text: 'Recruiter Login' },
    { path: '/recruiter/register', text: 'Recruiter Register' },
    {
        path: '/recruiter', text: 'Dashboard', authContextValue: {
            isAuthenticated: true, userType: 'recruiter', user: '66099eefe8f11a4de63f2ef7'
        }
    },
    {
        path: '/jobseeker/leaderboard', text: 'Leaderboard', authContextValue: {
            isAuthenticated: true, userType: 'user', user: '66099eefe8f11a4de63f2ef7'
        }
    },
];
describe('App', () => {
    routes.forEach(({ path, text, authContextValue }) => {
        it(`renders the correct component when at ${path}`, () => {
            render(
                <MemoryRouter initialEntries={[path]}>
                    <AuthContextProvider>
                        {authContextValue ? (
                            <AuthContext.Provider value={authContextValue}>
                                <App />
                            </AuthContext.Provider>
                        ) : (
                            <App />
                        )}
                    </AuthContextProvider>
                </MemoryRouter>
            );
            expect(screen.getByText(text)).toBeInTheDocument();
        });
    });
});