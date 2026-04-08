import Navbar from "@/src/components/layouts/Navbar";
import React, { ReactNode } from "react";

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>{children}</main>
      <footer>
        <h1>footer</h1>
      </footer>
    </>
  );
}

export default PublicLayout;
