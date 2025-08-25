import { getTime } from "@/app/utils"

export default async function SSRDCSRPage2() {

    console.log('SSRD CSR Page2 rendering on server')

    const userResponse = await fetch("https://api.api-ninjas.com/v1/randomuser", {
        headers: {
            "X-Api-Key": "R7QUOlb2k86r8RYqr685cA==HkhfKC98EtgJSzWA"
        },
        cache: 'no-store'
    })

    const user = await userResponse.json()


    return (
        <div>
            <h1>SSRD CSR 2 No Store</h1>
            <p>{user.name}</p>
            <p>{user.email}</p>
        </div>
    )
}