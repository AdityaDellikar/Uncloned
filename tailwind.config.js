export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
      extend: {
        translate: {
          '101': '101%',
        },
        keyframes: {
          marquee: {
            from: { transform: 'translateX(0%)' },
            to: { transform: 'translateX(-50%)' },
          },
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          spinSlow: {
            from: { transform: 'rotate(0deg)' },
            to: { transform: 'rotate(360deg)' },
          },
        },
        animation: {
          fadeIn: 'fadeIn 1s ease-out forwards',
          marquee: 'marquee 15s linear infinite',
          'spin-slow': 'spinSlow 6s linear infinite',
        },
        fontFamily: {
          tan: ['"Tan Kulture"', 'serif'],
          handwriting: ['"Dancing Script"', 'cursive'],
          barrie: ['"Barriecito"', 'cursive'],
        },
      },
    },
    plugins: [],
  }