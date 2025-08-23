//https://nextjs.org/docs/app/guides/incremental-static-regeneration

import ClientOnly from "@/app/components/client/ClientOnly";
import HydrationIndicator, { ClientOnlyHydrationIndicator } from "@/app/components/client/HydrationIndicator";
import RenderTypeIndicatorContainer from "@/app/components/RenderTypeIndicator";
import { getTime, isServer } from "@/app/utils";





export const revalidate = 20; //20 saniye sonra yeniden render edilir.

export default async function ISR() {

    // if(typeof window === "undefined") return null; //--- bunu kullanarak tamamen spa gibi davranmasini sagabiliriz. 
    
    const time = await getTime()

    console.log('params.time', time)
    console.log('SPA component rendering...', isServer())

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
            <div>server Data: {time}</div>
        </RenderTypeIndicatorContainer>
    </RenderTypeIndicatorContainer>

}