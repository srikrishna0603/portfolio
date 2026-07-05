"use client";
import dynamic from "next/dynamic";

const WarpBackground = dynamic(() => import("./WarpBackground"), { ssr: false });

export default function WarpBackgroundLoader() {
  return <WarpBackground />;
}
