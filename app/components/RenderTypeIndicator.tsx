import { detectRenderEnv, isServer } from "@/app/utils";


export default function RenderTypeIndicatorContainer({ children, name,
    className

}: {
    children: React.ReactNode,
    name?: string,
    className?: string

}) {
    return <div className={` p-2 border-gray-300 border-4 my-4 ${detectRenderEnv() === "client" ? "render-effect" : ""} ${className}`}>
        {name && <span className="text-sm text-white">{name}: </span>}
        <span
            style={{
                display: "inline-block",
                padding: "0.25em 0.75em",
                borderRadius: "999px",
                background: "#e0e7ff",
                color: "#3730a3",
                fontWeight: 600,
                fontSize: "0.85em",
                marginRight: "0.5em",
                verticalAlign: "middle"
            }}
        >
            {detectRenderEnv()}
        </span>
        <span
            style={{
                display: "inline-block",
                padding: "0.25em 0.75em",
                borderRadius: "999px",
                background: "#f1f5f9",
                color: "#334155",
                fontSize: "0.85em",
                verticalAlign: "middle"
            }}
        >
            rendered at: {new Date().toISOString()}
        </span>
        {children}
    </div>
}