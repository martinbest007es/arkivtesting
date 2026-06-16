"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";

export default function Header() {
  return (
    <header className="navbar bg-base-300 max-w-7xl mx-auto w-full rounded-2xl">
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost normal-case text-xl">
          Arkiv Online Forum
        </Link>
      </div>
      <div className="flex-none">
        <ConnectButton />
      </div>
    </header>
  );
}
