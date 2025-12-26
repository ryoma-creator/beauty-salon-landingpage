"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Announcement() {
  const { t } = useLanguage();
  return (
    <div className="absolute left-0 bottom-10 sm-custom:bottom-[100px] sm-custom:left-[100px] z-10 w-full sm-custom:w-[calc(100%-200px)] flex bg-black/30 px-2 sm-custom:px-5 sm-custom:py-0 sm-custom:rounded-[100px]">
      <p className="flex-1 min-w-0 whitespace-nowrap overflow-hidden text-ellipsis">
        {t.home.announcement}
      </p>
      <p className="self-end">
        <Link
          href="/new"
          className="block no-underline bg-primary text-primary-inverse rounded-[100px] px-4 hover:bg-white hover:text-black"
        >
          {t.home.more}
        </Link>
      </p>
    </div>
  );
}

