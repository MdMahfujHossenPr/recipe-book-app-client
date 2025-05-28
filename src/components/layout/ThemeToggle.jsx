const ThemeToggle = () => {
  const handleToggle = () => {
    const html = document.documentElement;
    html.setAttribute(
      "data-theme",
      html.getAttribute("data-theme") === "dark" ? "light" : "dark"
    );
  };

  return (
    <button className="btn btn-sm btn-outline" onClick={handleToggle}>
      🌓 Theme
    </button>
  );
};

export default ThemeToggle;
