import React from 'react';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import Leaderboard from '../src/pages/jobseeker/leaderboard';
import axios from 'axios';

const data = [
    {
        "_id": "6619552661524547b571c81e",
        "name": "Min",
        "rewardPoints": 180,
        "badgeCount": 3,
        "completedChallenges": 2,
        "badges": [
            {
                "badgeID": "65fc8d613061cbf878adc721",
                "name": "Fresh Start Profiler",
                "description": "This is a badge for uploading a profile picture.",
                "icon": "https://mdx-final-project.s3.eu-west-2.amazonaws.com/badges/fresh_start_profiler.png",
                "dateEarned": "2024-04-12T15:39:20.045Z",
                "_id": "661955a861524547b571c832"
            },
            {
                "badgeID": "65fc8d613061cbf878adc723",
                "name": "Document Dynamo",
                "description": "This is a badge for uploading a resume.",
                "icon": "https://mdx-final-project.s3.eu-west-2.amazonaws.com/badges/document_dyanmo.png",
                "dateEarned": "2024-04-12T15:57:14.981Z",
                "_id": "661959daf53250c55dde5d47"
            },
            {
                "badgeID": "65fc8d613061cbf878adc722",
                "name": "Careeer Adventurer",
                "description": "This is a badge for applying a job.",
                "icon": "https://mdx-final-project.s3.eu-west-2.amazonaws.com/badges/career_adventurer.png",
                "dateEarned": "2024-04-12T15:58:38.768Z",
                "_id": "66195a2ef53250c55dde5e4b"
            }
        ]
    },
    {
        "_id": "661955f261524547b571c88a",
        "name": "a",
        "rewardPoints": 130,
        "badgeCount": 3,
        "completedChallenges": 2,
        "badges": [
            {
                "badgeID": "65fc8d613061cbf878adc721",
                "name": "Fresh Start Profiler",
                "description": "This is a badge for uploading a profile picture.",
                "icon": "https://mdx-final-project.s3.eu-west-2.amazonaws.com/badges/fresh_start_profiler.png",
                "dateEarned": "2024-04-12T15:40:43.025Z",
                "_id": "661955fb61524547b571c89e"
            },
            {
                "badgeID": "65fc8d613061cbf878adc723",
                "name": "Document Dynamo",
                "description": "This is a badge for uploading a resume.",
                "icon": "https://mdx-final-project.s3.eu-west-2.amazonaws.com/badges/document_dyanmo.png",
                "dateEarned": "2024-04-12T15:41:54.575Z",
                "_id": "6619564261524547b571c8ce"
            },
            {
                "badgeID": "65fc8d613061cbf878adc722",
                "name": "Careeer Adventurer",
                "description": "This is a badge for applying a job.",
                "icon": "https://mdx-final-project.s3.eu-west-2.amazonaws.com/badges/career_adventurer.png",
                "dateEarned": "2024-04-12T15:47:20.883Z",
                "_id": "6619578861524547b571c91f"
            }
        ]
    },
    {
        "_id": "661bd233f8d2cfbc3fd2dbce",
        "name": "Min",
        "rewardPoints": 10,
        "badgeCount": 1,
        "completedChallenges": 1,
        "badges": [
            {
                "badgeID": "65fc8d613061cbf878adc721",
                "name": "Fresh Start Profiler",
                "description": "This is a badge for uploading a profile picture.",
                "icon": "https://mdx-final-project.s3.eu-west-2.amazonaws.com/badges/fresh_start_profiler.png",
                "dateEarned": "2024-04-14T12:55:41.848Z",
                "_id": "661bd24df8d2cfbc3fd2dc39"
            }
        ]
    },
    {
        "_id": "661a680ab37866b2c2a9b0c1",
        "name": "sdfsdf",
        "rewardPoints": 0,
        "badgeCount": 0,
        "completedChallenges": 0,
        "badges": []
    }
]

jest.mock('axios');

afterEach(() => {
    jest.clearAllMocks();
    cleanup();
});

describe('Leaderboard', () => {
    it('successfully fetches and displays data', async () => {
        const mockLeaderboardData = data;

        axios.get.mockResolvedValue({ data: mockLeaderboardData });

        render(<Leaderboard />);

        await waitFor(() => expect(screen.getByRole('heading')).toHaveTextContent('Leaderboard'));
        expect(screen.getByText(/Leaderboard/i)).toBeInTheDocument();
        expect(axios.get).toHaveBeenCalledWith("http://localhost:5000/users/leaderboard");
    });
});