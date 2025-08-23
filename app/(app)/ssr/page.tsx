
import FetchServerData, { ClientOnlyFetchServerData } from "@/app/components/client/FetchServerData";
import HydrationIndicator, { ClientOnlyHydrationIndicator } from "@/app/components/client/HydrationIndicator";
import RenderTypeIndicatorContainer from "@/app/components/RenderTypeIndicator";
import { getTime } from "@/app/utils";





export default async function SPA() {

    // if(typeof window === "undefined") return null; //--- bunu kullanarak tamamen spa gibi davranmasini sagabiliriz. 



    const time = await getTime()

    return <RenderTypeIndicatorContainer name="SSR Page Container only ssr">
        <HydrationIndicator />
        <ClientOnlyHydrationIndicator />
        <RenderTypeIndicatorContainer name="FetchServerData only ssr">
            <div>now: {new Date().toISOString()}</div>
            <div>server Data: {time}</div>
        </RenderTypeIndicatorContainer>
        <FetchServerData />
        <ClientOnlyFetchServerData />
    </RenderTypeIndicatorContainer>

}