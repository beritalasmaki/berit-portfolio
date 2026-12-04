/**
 * A drawn browser top bar for the laptop mock-ups: window dots and an address
 * pill. It sits under the laptop's camera notch, so the page shown below it
 * (a website, not an app) starts clear of the notch. Purely decorative. Sizes
 * are in `cqw`, so it scales with the screen it is in (the screen element is a
 * size container).
 */
export const BROWSER_BAR_SHARE = 7.5; // percent of the screen height

export default function BrowserBar({ url }: { url: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex flex-none items-center gap-[1.6cqw] bg-[#e4e0da] px-[2cqw]"
      style={{ height: `${BROWSER_BAR_SHARE}%` }}
    >
      <span className="flex gap-[0.9cqw]">
        <span className="block h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#ff5f57]" />
        <span className="block h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#febc2e]" />
        <span className="block h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#28c840]" />
      </span>
      <span className="mx-auto flex h-[3.6cqw] w-[44%] items-center justify-center gap-[1cqw] rounded-full bg-white text-[1.9cqw] leading-none text-[#4a4743]">
        <svg viewBox="0 0 12 12" className="h-[1.9cqw] w-[1.9cqw] flex-none" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
          <path d="M4 5.5V4a2 2 0 014 0v1.5" />
        </svg>
        <span className="truncate">{url}</span>
      </span>
      <span className="w-[6.2cqw] flex-none" />
    </div>
  );
}
