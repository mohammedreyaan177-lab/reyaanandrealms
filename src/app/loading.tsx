export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0C1014] text-[#E4EAEE]">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-[#C99D5A]" />
      <p className="mt-4 font-display text-xs tracking-[0.26em] text-[#9AA7B0] uppercase">
        Entering Realm...
      </p>
    </div>
  );
}
