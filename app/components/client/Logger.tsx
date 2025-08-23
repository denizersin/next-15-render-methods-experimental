"use client";

import { isServer } from "@/app/utils";
import { useEffect, useMemo } from "react";

export default function Logger() {
    console.log('rendering logger')

    console.log(typeof window, 'window')

    useMemo(()=>{
        console.log('memoo')
    },[])

    useEffect(()=>{
        console.log('effect')
    },[])

    console.log(isServer(), 'isServer')
    return <div>{new Date().toISOString()}</div>;
}