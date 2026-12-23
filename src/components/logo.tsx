export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}norvenxa-logo.jpg`}
      alt="NORVENXA"
      width={32}
      height={32}
      className={className}
      loading="eager"
      decoding="async"
    />
  );
}
