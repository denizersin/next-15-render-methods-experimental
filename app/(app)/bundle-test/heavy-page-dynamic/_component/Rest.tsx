"use client"
import dynamic from "next/dynamic";
import { Suspense } from "react";

const BigComponent = dynamic(() => import("@/app/components/client/BigComponent"), {
    ssr: false,
    loading: () => <div>Loading Editor...</div>,
})

export default function Rest() {
    return <div>
        Big component
        <Suspense fallback={<div>Loading Editor...</div>}>
            <BigComponent />
        </Suspense>
    </div>;
}