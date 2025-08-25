import RenderTypeIndicatorContainer from "../RenderTypeIndicator"

export default async function RandomUserCached() {
    console.log('RandomUserCached rendering on server')
    const user = await fetch("https://api.api-ninjas.com/v1/randomuser", {
        headers: {
            "X-Api-Key": "R7QUOlb2k86r8RYqr685cA==HkhfKC98EtgJSzWA"
        },
        cache: 'force-cache'
    })
    const data = await user.json()
    return <RenderTypeIndicatorContainer name="RandomUserCached">
        <div>{data.name}</div>
        <div>{data.email}</div>
    </RenderTypeIndicatorContainer>
}