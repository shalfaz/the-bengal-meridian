import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C59B27]">
        404 • EDITION NOT FOUND
      </p>
      <h1 className="font-editorial text-4xl font-bold text-[#0B192C] mt-2">
        This dispatch could not be located.
      </h1>
      <p className="text-sm text-[#6B7280] mt-3">
        The article or section you requested may have been moved or archived by The Bengal Meridian newsroom.
      </p>
      <Link
        href="/"
        className="inline-block mt-6 px-6 py-2.5 bg-[#0B192C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#152A47]"
      >
        Return to Front Page
      </Link>
    </div>
  );
}
