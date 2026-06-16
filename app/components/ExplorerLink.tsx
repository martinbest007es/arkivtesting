"use client";

import Link from "next/link";

const EXPLORER_URL = "https://explorer.kaolin.hoodi.arkiv.network/entity";

interface ExplorerLinkProps {
  entityId: string;
}

export default function ExplorerLink({ entityId }: ExplorerLinkProps) {
  return (
    <object>
      <Link
        href={`${EXPLORER_URL}/${entityId}?tab=data`}
        target="_blank"
        rel="noopener noreferrer"
        className="link link-hover"
        onClick={(e) => e.stopPropagation()}
      >
        View on Explorer ↗
      </Link>
    </object>
  );
}
