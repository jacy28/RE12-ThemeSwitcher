import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold mb-4">🌗 Theme Switcher</h1>
      <p className="text-lg mb-4">
        Toggle between Light and Dark mode using Context API.
      </p>
      <ThemeSwitcher />
    </div>
  );
}

export default App;
