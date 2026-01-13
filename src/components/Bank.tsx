import {memo} from 'react';

interface BankProps {
    info:string;
}

const Bank = ({info}:BankProps) => {
    console.log(`render bank ${info}`);
    return (
        <h1 className={'font-bold text-8xl text-[gold]'}>Iron Bank of {info}</h1>
    );
};

export default memo(Bank);