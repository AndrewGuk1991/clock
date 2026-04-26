import {useEffect, useState} from "react";

export default {
    title: 'useEffect demo'
}

export const SimpleExample = () => {
    const [fake, setFake] = useState(1)
    const [counter, setCounter] = useState(1)
    console.log('SimpleExample')

    useEffect(() => {
        console.log('useEffect every render')
        document.title = counter.toString()
    })

    useEffect(() => {
        console.log('useEffect only first render')
    }, []);

    useEffect(() => {
        console.log('useEffect first render and every counter change')
    }, [counter]);

    return <>
        Hello, {counter}
        <button onClick={() => setFake(fake + 1)}>fake +</button>
        <button onClick={() => setCounter(counter + 1)}>counter +</button>
    </>
}


export const SetTimeoutExample = () => {
    // const [fake, setFake] = useState(1)
    const [counter, setCounter] = useState(1)
    console.log('SetTimeoutExample')

    useEffect(() => {
        const intervalId = setInterval(() => {
            console.log('tick')
            setCounter(state => state + 1)
        }, 1000)
        return () => {
            clearInterval(intervalId)
            console.log('interval cleared')
        }

    }, [])

    return <>
        Hello, counter: {counter}
        {/*<button onClick={() => setFake(fake + 1)}>fake +</button>*/}
        {/*<button onClick={() => setCounter(counter + 1)}>counter +</button>*/}
    </>
}

export const ResetEffectExample = () => {
    const [counter, setCounter] = useState(1)

    console.log('Component rendered with ' + counter)

    useEffect(() => {
        console.log('Effect occurred:' + counter)

        return () => {
            console.log('Reset effect ' + counter)
        }
    }, [counter])

    return <>
        Hello, counter: {counter} <button onClick={() => {setCounter(counter + 1)}}>+</button>
    </>
}

export const KeysTrackerExample = () => {
    const [text, setText] = useState('')

    console.log('Component rendered with ' + text)

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            console.log(e.key)
            setText(text + e.key)
        }
        window.addEventListener('keydown', handler)
        return () => {
            window.removeEventListener('keydown', handler)
        }
    }, [text])

    return <>
        Typed text: {text}
    </>

}






