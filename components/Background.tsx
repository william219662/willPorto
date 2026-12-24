const wave =
  "M0 160C240 60 480 60 720 160S1200 260 1440 160C1680 60 1920 60 2160 160S2640 260 2880 160";

export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {[0, 1, 2].map((i) => (
        <svg key={i} className={`wave wave-${i}`} viewBox="0 0 2880 320" preserveAspectRatio="none">
          <path d={`${wave}V320H0Z`} />
        </svg>
      ))}
    </div>
  );
}
