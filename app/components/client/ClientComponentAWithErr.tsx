"use client";

import { formatDate } from "@/app/client-utils";
import WindowWidth from "@/app/components/client/WindowWidth";
//eğer bir client component server component içinde çağrılırsa, serverda react-render'dan geçer. bunu seo için yapar.
//server bu render islemi bitmeden html donmez. o yuzden burada uzun süren işlemler yapılmamalı.
// ilk mount'a hazir oldugunda render islemi bitmiş olacak ve htmlin bu kısmı hazır olacak.

//ancak browser api kullanılırsa, serverda hata aliriz. 
//bunu onlemek icin browser api kullanan componetleri client only render hale getirmeliyiz.
//yontemler

import { isServer } from "@/app/utils";
import { useEffect, useMemo, useState } from "react";

export default function ClientComponentA() {
    console.log('rendering logger')

    const [count, setCount] = useState(0)

    console.log(count, 'count')

    console.log(typeof window, 'window')

    useMemo(() => {
        console.log('memoo')
        if (count != 5) {
            setCount(count + 1)
        }
    }, [count])

    useEffect(() => {
        console.log('effect')
    }, [])

    formatDate(new Date())

    console.log(isServer(), 'isServer')
    return <div>
        {new Date().toISOString()} --- count: {count}
        <WindowWidth />
    </div>;
}