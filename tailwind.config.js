/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                "base-100": "#020612",
                "base-200": "#1D273D",
                "base-200-hover": "#19243D",
                "base-200-active": "#121D34",
                "base-300": "#060818",
                "base-300-hover": "#0A0D1F",
                "base-400": "#0C0E1C",
                "base-500": "#111725",
                "base-600": "#37579C",
                "pill-indigo-100": "#565184",
            },
        },
    },
    plugins: [],
}
