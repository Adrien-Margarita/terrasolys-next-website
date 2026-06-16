import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import React from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return <HomePage />;
}
