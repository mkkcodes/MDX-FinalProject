import styles from './stats.module.scss';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const Stats = ({ userData }) => {
    return (
        <div className={styles.gamification}>
            <h2>Challenges</h2>
            {userData.challenges.map((challenge, index) => (
                <div key={index} className={styles.challenges}>
                    <CircularProgressbar
                        value={challenge.progressStatus}
                        maxValue={challenge.processGoal}
                        text={`${challenge.progressStatus} / ${challenge.processGoal}`}
                        className={styles.circularProgressbar}
                    />
                    <div className={styles.challengeInfo}>
                        <p>{challenge.name}</p>
                        <p>{challenge.description}</p>
                        <p>{challenge.progressStatus}</p>
                    </div>
                </div>
            ))}

        </div>
    );
}

export default Stats;