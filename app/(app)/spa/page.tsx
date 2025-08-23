"use client"

//use client kullandik. dev ortamda ssr gibi davranabilir. ama build esnasinda static oluyor.
//build sirasinda 1 defa render edilip static html olusturuluyor. ve bu html ile birlikte spa icin gereken js ve css dosyalari da olusturuluyor. 


//bunu onleyip tamamen spa gibi davranmasini saglayabiliriz. 

//1.if(typeof window === "undefined") return null;

//onerilen??
//import dynamic from 'next/dynamic'
// const ClientOnlyComponent = dynamic(() => import('./component'), {
//     ssr: false,
//   })

import ClientOnly from "@/app/components/client/ClientOnly";
import HydrationIndicator, { ClientOnlyHydrationIndicator } from "@/app/components/client/HydrationIndicator";
import RenderTypeIndicatorContainer from "@/app/components/RenderTypeIndicator";
import { isServer } from "@/app/utils"
import { useEffect, useState } from "react"





export default function SPA() {

    // if(typeof window === "undefined") return null; //--- bunu kullanarak tamamen spa gibi davranmasini sagabiliriz. 
    

    console.log('SPA component rendering...', isServer())
    const [time, setTime] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        setIsLoading(true)
        fetch('/api/get-time').then(res => res.json()).then(data => setTime(data.time)).finally(() => setIsLoading(false))
    }, [])
    return <RenderTypeIndicatorContainer name="SPA Page Container [use client]">
        <RenderTypeIndicatorContainer>
            <HydrationIndicator />
        </RenderTypeIndicatorContainer>
        <ClientOnly>
            <RenderTypeIndicatorContainer>
                <ClientOnlyHydrationIndicator />
            </RenderTypeIndicatorContainer>
        </ClientOnly>
        <RenderTypeIndicatorContainer>

            <div>now: {new Date().toISOString()}</div>
            <div>server Data: {time} {isLoading ? 'fetching sterted on client...' : ''}</div>
        </RenderTypeIndicatorContainer>
    </RenderTypeIndicatorContainer>

}