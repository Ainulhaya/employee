/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Soft Warm Alabaster/Cream instead of pure white
                white: '#FAF8F5',

                // Slate mapped to warm sand/oatmeal/charcoal tones
                slate: {
                    50: '#F5F2EB',   // base app background (warm sand)
                    100: '#EBE6DB',  // slightly darker warm sand
                    200: '#DFD9CD',  // standard dividers
                    205: '#DFD9CD',  // custom shade mapping
                    250: '#D0C8B6',  // boundary borders
                    300: '#D0C8B6',  // details panels
                    400: '#AFA38E',  // subtle subheadings
                    500: '#8E806A',  // body text / settings
                    600: '#746754',  // medium dark labels
                    650: '#5A4F3F',  // custom shade mapping
                    705: '#4C4235',  // custom shade mapping
                    700: '#4C4235',  // dark labels
                    800: '#41372B',  // dark cards / panels
                    805: '#342D24',  // custom shade mapping
                    850: '#342D24',  // custom border overrides
                    900: '#231E18',  // primary titles / headers
                    950: '#15120E',  // deep warm black-brown
                },

                // Indigo mapped to beautiful terracotta/rust tones
                indigo: {
                    50: '#FAF2EF',
                    55: '#FAF2EF',   // custom shade mapping
                    100: '#F5E4DD',
                    150: '#ECCBBF',  // custom shade mapping
                    200: '#E3B2A2',
                    300: '#D28570',
                    400: '#C15D43',
                    405: '#C15D43',  // custom shade mapping
                    500: '#AB4A32',  // standard interactive CTA buttons
                    600: '#8E3A26',  // core buttons hover state
                    605: '#8E3A26',  // custom shade mapping
                    650: '#722D1D',  // custom active labels / icons
                    700: '#722D1D',  // deep terracotta labels
                    800: '#5A2216',
                    900: '#431910',
                },

                // Muted sage green instead of emerald/green
                emerald: {
                    50: '#F4F6F4',
                    55: '#E7EBE6',   // custom shade mapping
                    100: '#E7EBE6',
                    200: '#CFD9CD',
                    300: '#B1C2AF',
                    400: '#8CA689',
                    500: '#6E8C6B',  // primary action / success green
                    600: '#557252',  // deep active green hover
                    650: '#41573E',  // custom shade mapping
                    800: '#324430',
                },

                // Soft muted sky/teal blue instead of sky
                sky: {
                    50: '#F1F6F8',
                    100: '#DEEBEB',
                    200: '#BDD5D7',
                    300: '#9CBCC0',
                    400: '#739AA0',
                    405: '#739AA0',  // custom shade mapping
                    500: '#578289',  // passive status/information
                    600: '#436970',
                    700: '#345258',
                },

                // Muted deep rose gold / antique rose instead of bright red
                rose: {
                    50: '#FAF2F3',
                    100: '#F5E3E5',
                    200: '#ECCACF',
                    300: '#E3AFB7',
                    400: '#C97784',
                    500: '#B25464',  // danger indicators / release resource
                    600: '#933C4B',
                    650: '#933C4B',  // custom shade mapping
                    700: '#762B37',
                },

                // Warm, rich gold/ochre instead of standard amber
                amber: {
                    50: '#FCF8F0',
                    100: '#F7EDDC',
                    250: '#EEDBBD',  // custom shade mapping
                    300: '#EEDBBD',
                    400: '#D5B782',
                    500: '#BF9858',  // warning indicators / high priority status
                    600: '#A47B3E',
                    605: '#A47B3E',  // custom shade mapping
                    700: '#86602D',
                }
            }
        },
    },
    plugins: [],
}
