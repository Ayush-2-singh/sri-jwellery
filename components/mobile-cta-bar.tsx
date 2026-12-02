import { defaultEnquiry, site } from "@/lib/site";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-teal-900/15 bg-ivory/95 backdrop-blur-md md:hidden">
      <a
        href={`tel:${site.phone}`}
        className="flex items-center justify-center gap-2 py-3.5 text-[13px] font-medium text-teal-900"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 5c0-1 1-2 2-2h1.6c.6 0 1.1.4 1.3 1l1 3c.1.5 0 1-.4 1.3L8.2 9.6a12 12 0 0 0 6.2 6.2l1.3-1.3c.3-.4.8-.5 1.3-.4l3 1c.6.2 1 .7 1 1.3V18c0 1.1-.9 2-2 2A16 16 0 0 1 4 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        Call
      </a>
      <a
        href={defaultEnquiry}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-teal-900 py-3.5 text-[13px] font-medium text-ivory"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .9.9-2.9-.2-.3A8 8 0 1 1 12 20Zm4.5-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.1-.2 0-.3.1-.4l.5-.6c.1-.1.1-.3 0-.4l-.7-1.7c-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.9-.6 3a9 9 0 0 0 4.4 4.2c1.4.6 2.4.5 3.2-.1.3-.2.6-.6.7-.9.1-.3 0-.5-.1-.6Z" />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}
