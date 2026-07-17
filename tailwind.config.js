/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Único color de acento de la app: el naranja de la llama.
        // Todo lo demás usa la escala neutra `stone` de Tailwind.
        flame: {
          soft: '#FFE8DE',
          DEFAULT: '#FF6B35',
          deep: '#E05520',
        },
      },
      fontFamily: {
        // React Native no sintetiza negritas: cada peso es una fuente distinta
        nunito: ['Nunito_400Regular'],
        'nunito-semibold': ['Nunito_600SemiBold'],
        'nunito-bold': ['Nunito_700Bold'],
        'nunito-extrabold': ['Nunito_800ExtraBold'],
      },
    },
  },
  plugins: [],
};
