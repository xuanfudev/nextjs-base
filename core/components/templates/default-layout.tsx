
import * as React from "react";

export interface DefaultLayoutProps {
  children: React.ReactNode;
}

export function DefaultLayout({ children }: DefaultLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md p-4">
        <h1 className="text-xl font-bold">My App</h1>
      </header>
      <main className="p-8">
        {children}
      </main>
      <footer className="bg-white shadow-md p-4 mt-8">
        <p className="text-center text-sm text-gray-500">© 2025 My App. All rights reserved.</p>
      </footer>
    </div>
  );
}
