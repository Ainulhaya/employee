/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Pure White Cards as requested
                white: '#FFFFFF',

                // Slate mapped to rich lilac tones
                slate: {
                    50: '#C3B4E0',   // Rich visible lilac page background
                    100: '#B8A8D9',  // Deeper lilac scroll track / sub-panel
                    200: '#AE9ED5',  // Standard UI dividers
                    205: '#AE9ED5',  // Custom shade mapping
                    250: '#A493CE',  // Detail pane lines
                    300: '#A493CE',
                    400: '#9A8EAF',  // Secondary text / muted labels
                    500: '#7A6E90',  // Medium text
                    600: '#5B5368',  // Soft gray-purple secondary text
                    650: '#4A4257',  // Custom shade mapping
                    705: '#3B3348',  // Custom shade mapping
                    700: '#4A4257',
                    800: '#3B3348',  // Deep text
                    805: '#281B3C',  // Custom shade mapping
                    850: '#281B3C',
                    900: '#281B3C',  // Dark plum headings / primary text
                    950: '#170C28',
                    955: '#FFFFFF',  // White text for buttons
                },

                // Indigo mapped to elegant, muted amethyst/purple accents
                indigo: {
                    50: '#F7F5FA',
                    55: '#F7F5FA',   // Custom shade mapping
                    100: '#EEE9F5',
                    150: '#DFD6EB',  // Custom shade mapping
                    200: '#CFBFDE',
                    300: '#B096C9',
                    400: '#906FB3',
                    405: '#906FB3',  // Custom shade mapping
                    500: '#7A559E',  // Main purple action CTA background
                    600: '#664188',  // Darker purple hover state
                    605: '#664188',  // Custom shade mapping
                    650: '#532E74',  // Custom active labels and headings
                    700: '#532E74',
                    800: '#3A1A54',
                    900: '#250F3B',
                },

                // Sky mapped to elegant muted periwinkle blue
                sky: {
                    50: '#F2F4FA',
                    100: '#E4E9F5',
                    200: '#C3CEEB',
                    300: '#9CBCC0',
                    400: '#7991C9',
                    405: '#7991C9',  // Custom shade mapping
                    500: '#5F77B0',  // Passive status accent blue
                    600: '#4A5F94',
                    700: '#384976',
                },

                // Emerald mapped to soft herbal sage green
                emerald: {
                    50: '#F2F6F3',
                    150: '#E3EDE5',  // Custom shade mapping
                    55: '#E3EDE5',   // Custom shade mapping
                    100: '#E3EDE5',
                    200: '#C3D9C9',
                    300: '#9FBEA7',
                    400: '#77A080',
                    500: '#5A8563',  // Sage indicator for success fits
                    600: '#42694A',
                    650: '#42694A',  // Custom shade mapping
                    800: '#324430',
                },

                // Rose mapped to elegant muted orchid/plum red
                rose: {
                    50: '#FAF3F7',
                    100: '#F4E7F0',
                    150: '#E6CFDE',  // Custom shade mapping
                    200: '#E6CFDE',
                    300: '#D2AED4',
                    400: '#B88BB8',
                    500: '#A36BA3',  // Orchid accent red for allocations releases
                    600: '#8B508B',
                    650: '#8B508B',  // Custom shade mapping
                    700: '#6E386E',
                },

                // Amber mapped to soft gold/sepia warning tones
                amber: {
                    50: '#FBFAF2',
                    100: '#F7F5E3',
                    150: '#ECE7C4',  // Custom shade mapping
                    250: '#ECE7C4',  // Custom shade mapping
                    300: '#ECE7C4',
                    400: '#D1C98F',
                    500: '#B2A96B',  // Warn/Priority active yellow
                    650: '#938A52',  // Custom shade mapping
                    600: '#938A52',
                    605: '#938A52',  // Custom shade mapping
                    700: '#7E7642',
                }
            }
        },
    },
    plugins: [],
}
