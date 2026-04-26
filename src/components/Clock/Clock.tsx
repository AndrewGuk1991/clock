import {useEffect, useState} from "react";

import styles from './AnalogClockView.module.css'

type PropsType = {
    mode?: 'digital' | 'analog'
}

const getTwoDigitString = (num: number) => {
    return num < 10 ? '0' + num : num
}

export const Clock = (props: PropsType) => {
    const [date, setDate] = useState(new Date())

    useEffect(() => {
        const intervalId = setInterval(() => {
            setDate(new Date())
        }, 1000)

        return () => {
            clearInterval(intervalId)
        }
    }, [])

    let view

    switch (props.mode) {
        case 'analog':
            view = <AnalogClockView date={date} />
            break
        default:
            view = <DigitalClockView date={date}/>
    }

    return <div>
            {view}
        </div>
};

export type ClockViewPropsType = {
    date: Date
}

export const DigitalClockView = (props: ClockViewPropsType) => {
    return <>
        <span>{getTwoDigitString(props.date.getHours())}</span>
        :
        <span>{getTwoDigitString(props.date.getMinutes())}</span>
        :
        <span>{getTwoDigitString(props.date.getSeconds())}</span>
    </>
}


export const AnalogClockView = ({date}: ClockViewPropsType) => {

    const secondsStyle = {
        transform: `rotate(${date.getSeconds() * 6}deg)`
    };
    const minutesStyle = {
        transform: `rotate(${date.getMinutes() * 6}deg)`
    };
    const hoursStyle = {
        transform: `rotate(${date.getHours() * 30}deg)`
    };

    return <div className={styles.clock}>
        <div className={styles["analog-clock"]}>
            <div className={`${styles.dial} ${styles.seconds}`} style={secondsStyle} />
            <div className={`${styles.dial} ${styles.minutes}`} style={minutesStyle} />
            <div className={`${styles.dial} ${styles.hours}`} style={hoursStyle} />
        </div>
    </div>
}