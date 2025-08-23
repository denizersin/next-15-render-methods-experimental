"use client"

import { useEffect, useState } from "react"
import ClientOnly from "./ClientOnly"
import RenderTypeIndicatorContainer from "../RenderTypeIndicator"

export default function FetchServerData({ isClientOnly = false }: { isClientOnly?: boolean }) {

    const [data, setData] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    useEffect(() => {
        setIsLoading(true)
        fetch('/api/get-time', { cache: 'no-store' }).then(res => res.json()).then(data => setData(data.time)).finally(() => setIsLoading(false))

    }, [])

    return <RenderTypeIndicatorContainer name={isClientOnly ? 'FetchServerData only csr' : 'FetchServerData ssr+csr'} className={isClientOnly ? "client-only-mount-effect" : ""}>
        <div>server data: {data} {isLoading ? 'fetching started on client...' : ''}</div>
    </RenderTypeIndicatorContainer>
}



export function ClientOnlyFetchServerData() {
    return <ClientOnly>
        <FetchServerData isClientOnly={true} />
    </ClientOnly>
}