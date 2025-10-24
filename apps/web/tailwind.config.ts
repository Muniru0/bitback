import defaultTheme from "tailwindcss/defaultTheme";

const { fontFamily } = defaultTheme;

export default {
  theme: {
    extend: {
      colors: {
        bitcoin: "#F7931A",
        deepblack: "#0F0F0F",
        emerald: "#10B981",
        electric: "#3B82F6",
        charcoal: "#1C1C1E",
      },
      fontFamily: {
        sans: ["Inter", ...fontFamily.sans],
        heading: ["Poppins", ...fontFamily.sans],
      },
    },
  },
};
