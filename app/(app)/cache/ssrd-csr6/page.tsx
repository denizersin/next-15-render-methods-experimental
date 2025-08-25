import { ClientOnlyFetchServerData } from "@/app/components/client/FetchServerData"
import { ClientOnlyHydrationIndicator } from "@/app/components/client/HydrationIndicator"
import RenderTypeIndicatorContainer from "@/app/components/RenderTypeIndicator"
import UserList from "@/app/components/server/UserList"
import UserPostsStatic from "@/app/components/server/UserPostsStatic"


//! çok önemli
// root page fetch:force-cache (server component)
//childrens makes db call. ChildrenA gets data from db.

//result: this page will be static.
//so db call will be made only once and wont change!!!!.

//if we have a db call in a server component, we will need to make it dynamic.


export default async function SSRDCSRPage() {


    console.log('SSRD CSR Page6 rendering on server')

    const userResponse = await fetch("https://api.api-ninjas.com/v1/randomuser", {
        headers: {
            "X-Api-Key": "R7QUOlb2k86r8RYqr685cA==HkhfKC98EtgJSzWA"
        },
        cache: 'force-cache'
    })

    const user = await userResponse.json()





    return (
        <RenderTypeIndicatorContainer name="SSRD CSR 6 Force Cache + Some Client Components">
            <h1>SSRD CSR 6 Force Cache + Some Client Components</h1>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <ClientOnlyFetchServerData />
            <ClientOnlyHydrationIndicator />

            {/* make db call */}
            <UserList />
            {/* make db call */}
            <UserPostsStatic id={'1'} />
        </RenderTypeIndicatorContainer>

    )
}