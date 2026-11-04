import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#FBF8F1] px-4 py-20">
      <div className="max-w-md w-full bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-12 text-center shadow-soft space-y-6">
        <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
          404 — Document Not Found
        </span>
        <h1 className="font-editorial text-4xl text-[#161311]">
          Page does not exist.
        </h1>
        <p className="text-sm text-[#5A524A] leading-relaxed">
          The requested memo, practice specification, or case study could not be located in Sable's registered index.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#A84B29] hover:bg-[#8E3D20] text-white text-xs font-medium px-6 py-3 rounded-full transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
