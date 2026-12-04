"use client";

import Link from "next/link";
import { useLanguage } from "./components/language-provider";

export default function NotFound() {
  const { language } = useLanguage();
  return (
    <div className="page-intro not-found">
      <h1>{language === "zh" ? "找不到这个页面" : "Page not found"}</h1>
      <Link className="text-link" href="/">{language === "zh" ? "返回首页" : "Back to home"}</Link>
    </div>
  );
}
