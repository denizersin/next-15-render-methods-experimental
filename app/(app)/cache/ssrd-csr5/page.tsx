import { ClientOnlyFetchServerData } from "@/app/components/client/FetchServerData"
import { ClientOnlyHydrationIndicator } from "@/app/components/client/HydrationIndicator"
import RenderTypeIndicatorContainer from "@/app/components/RenderTypeIndicator"
import RandomUserCached from "@/app/components/server/RandomUserCached"
import RandomUserNoStore from "@/app/components/server/RandomUserNoStore"
import UserList from "@/app/components/server/UserList"
import UserPostsStatic from "@/app/components/server/UserPostsStatic"


//expectation: partial static html generation??
//i want to header to be static but content to be dynamic.
//but it can not be done. 

//it will be dynamic page! even if we have force-cache (fetch could be cached but html generation will be dynamic)
{/* <>
    <nostore></nostore>
    <cached></cached>
</> */}


//this expactions will be possible in next version of nextjs. (partial prerendering)
// experimental: {
//     ppr: 'incremental',
//   },


//we prefer static html + client side components.

export default async function SSRDCSRPage() {


    console.log('SSRD CSR Page5 rendering on server')

    const userResponse = await fetch("https://api.api-ninjas.com/v1/randomuser", {
        headers: {
            "X-Api-Key": "R7QUOlb2k86r8RYqr685cA==HkhfKC98EtgJSzWA"
        },
        cache: 'force-cache'
    })

    const user = await userResponse.json()





    return (
        <RenderTypeIndicatorContainer name="SSRD CSR 5 Force Cache + Some Client Components">
            <h1>SSRD CSR 5 Force Cache + Some Client Components</h1>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <ClientOnlyFetchServerData />
            <ClientOnlyHydrationIndicator />
            <RandomUserCached />
            <RandomUserNoStore />
            <UserList />
            <UserPostsStatic id={'1'} />
        </RenderTypeIndicatorContainer>

    )
}