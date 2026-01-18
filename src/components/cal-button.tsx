"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalButton() {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi({ namespace: "meet" });
            cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
        })();
    }, []);

    return (
        <button
            data-cal-namespace="meet"
            data-cal-link="paul-francis-zhgmpd/meet"
            data-cal-config='{"layout":"month_view"}'
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium bg-[#f5f5dc] dark:bg-[#e8e4d4] text-zinc-900 rounded-full hover:bg-[#eaeacc] dark:hover:bg-[#dcd8c8] transition-all duration-300 font-pally"
        >
            Book a Call
        </button>
    );
}
