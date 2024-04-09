import { Bar } from 'react-chartjs-2';
import 'chart.js/auto'
import { useState } from 'react';

const BarGraph = ({ recruiterData }) => {
    const [chartData, setChartData] = useState({
        labels: ['Total Jobs', 'Total Applicants', 'Total Reviewed', 'Total Shortlist'],
        datasets: [
            {
                label: 'Number of Applicants',
                data: [recruiterData.totalJobs, recruiterData.totalApplicants, recruiterData.totalReviewed, recruiterData.totalShortlist],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
            },
        ],
    })
    const options = {
        maintainAspectRatio: true,
        aspectRatio: 2,
    }
    return (
        <>
            <div style={{ width: '100%', maxWidth: '900px', height: 'auto' }}>
                <Bar data={chartData} options={options} />
            </div>
        </>
    );
}

export default BarGraph;