import React from "react";
import Link from "next/link";
function Navbar() {
  return (
    <nav className="flex items-center justify-between container pt-[20px] ">
      <h1>ESD</h1>
      <div className="flex gap-10 items-center">
        <a href="">CLAN</a>
        <a href="">GAME</a>
        <a href="">TOURNER</a>
        <button className="px-5 py-2 bg-blue-700 rounded-[10px]">
          <Link href="auth/login">Login</Link>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
