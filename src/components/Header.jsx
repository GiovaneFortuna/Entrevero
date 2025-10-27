function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-slate-50/95 to-blue-50/95 dark:from-gray-900/95 dark:to-blue-900/20 border-b border-slate-200/50 dark:border-gray-700/30 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-500">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-2 md:px-1">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 dark:from-slate-100 dark:to-blue-300 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
          Entrevero
        </h1>
        <img
          className="w-12 h-12 rounded-full border border-gray-300 object-cover"
          src="https://picsum.photos/200/300"
          alt="lorem ipsum"
          width={48}
          height={48}
        />
      </div>
    </header>
  );
}

export default Header;
