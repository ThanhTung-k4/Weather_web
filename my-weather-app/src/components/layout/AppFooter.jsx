// src/components/layout/AppFooter.jsx

import React from 'react';

const AppFooter = () => {
  return (
    <footer className="w-full bg-background-light dark:bg-background-dark mt-12">
      <div className="mx-auto max-w-7xl px-8 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm font-semibold text-[#111318] dark:text-white">WeatherApp</p>
          <p className="text-sm text-[#616f89] dark:text-white/60">© 2024 WeatherApp. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a className="text-sm text-[#616f89] dark:text-white/60 hover:text-primary dark:hover:text-primary" href="#">About</a>
            <a className="text-sm text-[#616f89] dark:text-white/60 hover:text-primary dark:hover:text-primary" href="#">Contact</a>
            <a className="text-sm text-[#616f89] dark:text-white/60 hover:text-primary dark:hover:text-primary" href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;