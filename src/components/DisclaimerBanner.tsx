import { DISCLAIMER_BANNER } from "@/lib/site";

export function DisclaimerBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-[13px] leading-5 font-medium text-amber-950 sm:text-sm">
      {DISCLAIMER_BANNER}
    </div>
  );
}
