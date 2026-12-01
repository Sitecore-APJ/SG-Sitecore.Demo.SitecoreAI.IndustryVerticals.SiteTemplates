/**
 * SAFRA-style accent underline — short solid red bar under section titles.
 */
const AccentLine = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 8"
      fill="none"
      className={`mt-3 block h-1.5 w-16 max-w-full group-[.text-center]/heading:mx-auto group-[.text-right]/heading:ml-auto ${className} text-accent`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect x="0" y="2" width="120" height="4" rx="2" fill="currentColor" />
    </svg>
  );
};

export default AccentLine;
