import { useEffect, useRef, useState } from "react";
import crossIcon from "../assets/cross.svg";
import "./Timer.css"

const timeConst = 59 * 60 + 59;

const formatTime = (secs) => {
    const minutes = `${Math.floor(secs / 60)}`.length < 2 ? `0${Math.floor(secs / 60)}` : Math.floor(secs / 60);
    const seconds = `${secs % 60}`.length < 2 ? `0${secs % 60}` : secs % 60;
    return secs === 0 ? `Таймер истёк` : `00:${minutes}:${seconds}`;
}

const Timer = ({setTimerExist}) => {
    const [countdownStarted, setCountdownStarted] = useState(true);
    const [timeRemaining, setTimeRemaining] = useState(timeConst);

    useEffect(() => {
        if (countdownStarted && timeRemaining > 0) {
            const countdownInterval = setInterval(() => setTimeRemaining((curTimeRemaining) => curTimeRemaining - 1), 1000);
            return () => clearInterval(countdownInterval);
        }
    }), [timeRemaining];

    const handleStop = () => {
        setCountdownStarted(() => false);
    };
    const handleRenew = () => {
        setCountdownStarted(() => true);
    };
    const handleRestart = () => {
        if(timeRemaining === 0) {
            setCountdownStarted(() => true);
        }
        setTimeRemaining(() => timeConst);
    };

    const removeTimer = () => {
        setCountdownStarted(() => false);
        setTimerExist(() => false);
    }

    let btns = [];
    if (countdownStarted && timeRemaining > 0) {
        btns.push(
            <button className="timer__btn" type="button" onClick={handleStop}>Стоп</button>
        );
    } else if (countdownStarted && timeRemaining <= 0) {
        btns.push(
            <button className="timer__btn" type="button" onClick={handleStop} disabled>Стоп</button>
        );
    } else if (!countdownStarted && timeRemaining > 0) {
        btns.push(
            <button className="timer__btn" type="button" onClick={handleRenew}>Возобновить</button>
        );
    } else {
        btns.push(
            <button className="timer__btn" type="button" onClick={handleRenew} disabled>Возобновить</button>
        );
    }

    if(timeRemaining === 0){
        btns.push(
            <button className="timer__btn timer__btn--light" type="button" onClick={handleRestart}>Рестарт</button>
        );
    } else {
        btns.push(
            <button className="timer__btn" type="button" onClick={handleRestart}>Рестарт</button>
        );
    }

    return (
        <div className="timer">
            <button className="timer__close" onClick={removeTimer}>
                <img src={crossIcon} width={16} height={16} />
            </button>
            <div className="timer__wrapper">
                <p className="timer__text">Countdown: {formatTime(timeRemaining)}</p>
                <div className="timer__btn-wrapper">
                    {btns}
                </div>
            </div>
        </div>
    )
}

export default Timer;