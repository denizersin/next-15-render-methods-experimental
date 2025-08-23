"use client";

import { formatDate } from "@/app/client-utils";

// Eğer bir client component, bir server component içinde çağrılırsa,
// bu component server tarafında React render sürecinden geçer. 
// Bunun amacı SEO ve hızlı ilk yükleme (SSR) avantajı sağlamaktır.
//
// Server tarafında render işlemi bitmeden HTML geri dönmez. 
// Bu nedenle server rendering sırasında uzun sürecek işlemler yapılmamalıdır. 
// mount'a hazir oldugunda render islemi bitmiş olacak ve htmlin bu kısmı hazır olacak. ama mount edilmeyecek tabi cunku server'dayiz!
//useMemo calisir ama useEffect sadece client'da calisir.
// Ancak eğer component içinde browser API’leri (window, document, localStorage, vb.) 
// doğrudan kullanılırsa, server ortamında bunlar mevcut olmadığından hata alınır.
//
// Bu hatayı önlemek için browser API kullanan componentler yalnızca 
// client tarafında render edilmelidir.
//
// Yöntemler:
// 1) window kontrolü yapmak. window yoksa return null
//
// 2) Dinamik import (lazy load) ile client-side render zorlamak:
//    ```tsx
//    import dynamic from 'next/dynamic'
//
//    const ClientOnly = dynamic(() => import('./MyClientComponent'), { ssr: false })
//
//    export default function Page() {
//      return <ClientOnly />
//    }
//    ```
//
// 3) Browser API kullanımını `useEffect` içine almak.
//    Böylece sadece client tarafında çalışır, SSR sırasında hata vermez.
//    ```tsx
//    export default function MyComponent() {
//      useEffect(() => {
//        console.log(localStorage.getItem('key'))
//      }, [])
//      return <div>Safe Render</div>
//    }
//    ```
//
// 4) Ortak componentleri ikiye bölmek: 
//    - SSR’de render edilecek kısım (statik / SEO için uygun).
//    - Sadece client tarafında çalışacak kısım (browser API’leri).



// ilk mount'a hazir oldugunda render islemi bitmiş olacak ve htmlin bu kısmı hazır olacak.




//eger page.tsx "use client" ise bu component server tarafinda render edilmez sadece CSR olur. hatta o page icin spa diyebiliriz.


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
    </div>;
}