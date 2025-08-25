import { getTime } from "@/app/utils"

export default async function SSRDCSRPage() {


    console.log('SSRD CSR Page3 rendering on server')

    const userResponse = await fetch("https://api.api-ninjas.com/v1/randomuser", {
        headers: {
            "X-Api-Key": "R7QUOlb2k86r8RYqr685cA==HkhfKC98EtgJSzWA"
        },
        cache: 'force-cache'
    })

    const user = await userResponse.json()

    //user2

    const user2Response = await fetch("https://api.api-ninjas.com/v1/randomuser", {
        headers: {
            "X-Api-Key": "R7QUOlb2k86r8RYqr685cA==HkhfKC98EtgJSzWA"
        },
        cache: 'no-cache'
    })

    const user2 = await user2Response.json()


    return (
        <div>
            <h1>SSRD CSR 3 Force Cache and no store</h1>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <div>user2</div>
            <p>{user2.name}</p>
            <p>{user2.email}</p>
        </div>
    )
}