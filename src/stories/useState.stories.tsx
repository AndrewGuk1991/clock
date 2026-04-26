import {useState} from "react";


export default {
    title: 'useState demo',
}

function generateData () {
    return 1
}

export const Example = () => {
    console.log('Example')

    // const initValue= useMemo(generateData, [])

    const [counter, setCounter] = useState(generateData)

    const changer = (state: number) => {
        return state + 1
    }

    return <>
        <button onClick={() => setCounter(changer)}>+</button>
        {counter}
    </>
}