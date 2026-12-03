import {useRef} from 'react';
export default function Sleep(){
    const sleepRef = useRef();
    return (
        <div ref={sleepRef} >
            <h1>Sleep</h1>
        </div>
    );
}