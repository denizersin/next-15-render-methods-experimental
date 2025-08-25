import { ClientOnlyFetchServerData } from "@/app/components/client/FetchServerData"
import HydrationIndicator, { ClientOnlyHydrationIndicator } from "@/app/components/client/HydrationIndicator"
import RenderTypeIndicatorContainer from "@/app/components/RenderTypeIndicator"

export default async function SSRDCSRPage() {


    console.log('SSRD CSR Page4 rendering on server')

    const userResponse = await fetch("https://api.api-ninjas.com/v1/randomuser", {
        headers: {
            "X-Api-Key": "R7QUOlb2k86r8RYqr685cA==HkhfKC98EtgJSzWA"
        },
        cache: 'force-cache'
    })

    const user = await userResponse.json()




    return (
        <RenderTypeIndicatorContainer name="SSRD CSR 4 Force Cache + Some Client Components">
            <h1>SSRD CSR 4 Force Cache + Some Client Components</h1>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <ClientOnlyFetchServerData />
            <ClientOnlyHydrationIndicator />
        </RenderTypeIndicatorContainer>

    )
}