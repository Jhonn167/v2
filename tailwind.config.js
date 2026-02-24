/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                nature: {
                    50: '#f2fbdf',
                    100: '#e1f5b6',
                    200: '#c5ea7f',
                    300: '#a3d848',
                    400: '#89c12a',
                    500: '#6ea11e',
                    600: '#557f13',
                    700: '#416111',
                    800: '#354d11',
                    900: '#2d4313',
                    950: '#162505',
                },
                earth: {
                    50: '#f8f6f3',
                    100: '#eee8e1',
                    200: '#ddd2c3',
                    300: '#c6b49e',
                    400: '#b1967a',
                    500: '#a18062',
                    600: '#947257',
                    700: '#7c5e49',
                    800: '#674f3f',
                    900: '#564235',
                    950: '#2d211a',
                },
                water: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                    950: '#082f49',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            }
        },
    },
    plugins: [],
}
