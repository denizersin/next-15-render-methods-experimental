"use client"
import { useEffect, useState } from "react"
import ClientOnly from "./ClientOnly"
import { isServer } from "@/app/utils"
import RenderTypeIndicatorContainer from "../RenderTypeIndicator"

export default function HydrationIndicator({ isClientOnly = false }) {
    const [hydrationTime, setHydrationTime] = useState<string | null>(null)

    useEffect(() => {
        setHydrationTime(new Date().toISOString())
    }, [])


    return <RenderTypeIndicatorContainer name={isClientOnly ? 'HydrationIndicator only csr' : 'HydrationIndicator ssr+csr'} className={isClientOnly ? "client-only-mount-effect" : ""}>

        <div className="border-gray-300 border-4 p-2">
            {isClientOnly ? 'client only: no ssr! only client! will be mounted on client!  ' : ''}

            hydration time: {hydrationTime ? hydrationTime : '...waiting for hydration (here rendered on server either (prerendering client component (use client)))'}
        </div>
    </RenderTypeIndicatorContainer>
}


export function ClientOnlyHydrationIndicator() {
    return <ClientOnly>
        <HydrationIndicator isClientOnly={true} />
    </ClientOnly >
}


