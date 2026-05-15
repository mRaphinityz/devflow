// ThemeToggle is a small reusable control for switching between light and dark mode.
//
// App owns the theme state because the theme affects the entire application.
// This component only displays the current mode and reports user clicks upward.
function ThemeToggle({ theme, onToggleTheme }) {
  const isDark = theme === "dark";

  return (
    <button className="theme-toggle" type="button" onClick={onToggleTheme}>
      {isDark ? "☀️ Light mode" : "🌙 Dark mode"}
    </button>
  );
}

export default ThemeToggle;