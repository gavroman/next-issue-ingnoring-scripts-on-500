'use client'

import {useEffect, useState} from 'react';

export const ClientComponent = () => {
    const [a, setA] = useState(null);
    useEffect(() => {
        setA((window as any).a);
    }, []);

    return <p>ClientComponent A = {a}</p>;
};
