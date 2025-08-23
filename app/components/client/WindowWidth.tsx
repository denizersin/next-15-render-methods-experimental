"use client"
import { useEffect, useState } from "react"

export default function WindowWidth() {
    console.log('rendering window width component')
    const [width, setWidth] = useState(window?.innerWidth)

    useEffect(() => {
        window.addEventListener('resize', (e) => {
            setWidth(window.innerWidth)
        })
        return () => {
            window.removeEventListener('resize', (e) => {
                setWidth(window.innerWidth)
            })
        }
    }, [])

    return <div>{width}</div>
}