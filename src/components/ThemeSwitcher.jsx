import { useTheme } from "../context/ThemeContext";

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-5 py-2 rounded-2xl shadow-md mt-4
                 bg-blue-500 text-white font-semibold
                 hover:bg-blue-600 active:scale-95 transition"
    >
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
};

export default ThemeSwitcher;
