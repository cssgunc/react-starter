import React from "react";
import StayConnected from "~/components/StayConnected";

export function meta() {
    return [
        { title: "Vite + React Starter Template" },
        {
            name: "description",
            content:
                "A modern React starter template built with Vite, featuring TypeScript, ESLint, Prettier, and more.",
        },
    ];
}

export default function Home() {
    return (
        <>
            <h1>Campus & Community Coalition</h1>

            <div className="my-10">
                <StayConnected />
            </div>
        </>
    );
}
