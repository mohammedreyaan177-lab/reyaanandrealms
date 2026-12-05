import type { SVGProps } from "react";

export function ButtonOrnament({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      width="15"
      height="36"
      viewBox="0 0 15 36"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M1 0.666504V14.8944C1 15.7496 2.00387 16.2102 2.65218 15.6525L5.25142 13.4163C5.88978 12.8671 6.87963 13.3046 6.9032 14.1464L6.91974 14.7369C6.96464 16.3404 8.26304 17.6249 9.86694 17.6525L14.6881 17.7355L9.96438 17.6647C8.32155 17.6401 6.96458 18.9416 6.92055 20.584L6.90654 21.1065C6.88303 21.9833 5.82257 22.4072 5.20116 21.7881L2.70574 19.3023C2.07522 18.6742 1 19.1208 1 20.0108V35.3332"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function DiamondMark({
  className = "w-2 h-2.5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 8 9"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M4 0.5L7.5 4.5L4 8.5L0.5 4.5L4 0.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SpearDivider({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="168"
      viewBox="0 0 20 168"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M10 2L14 14L10 20L6 14L10 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line
        x1="10"
        y1="20"
        x2="10"
        y2="152"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M10 154L13 160L10 166L7 160L10 154Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
    </svg>
  );
}

export function ReyaanCrest({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M16 2L28 16L16 30L4 16L16 2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M16 7L23 16L16 25L9 16L16 7Z"
        stroke="#C99D5A"
        strokeWidth="1.2"
      />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Organic torn/brush horizon edge transitioning dark realm environments into #efeeed parchment (or inverse).
 */
export function BrushHorizonEdge({
  fill = "#efeeed",
  flip = false,
  className = "",
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-20 w-full sm:h-28 lg:h-36 ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <path
        d="M0,120 L0,64 C72,58 118,74 195,60 C274,45 316,32 396,48 C462,61 524,78 602,52 C684,25 748,18 824,44 C896,69 952,82 1038,54 C1118,28 1192,38 1268,56 C1336,72 1392,50 1440,38 L1440,120 Z"
        fill={fill}
        fillOpacity="0.28"
      />
      <path
        d="M0,120 L0,78 C96,68 158,90 248,72 C338,54 402,42 486,66 C562,88 634,62 718,46 C806,29 884,74 966,68 C1054,61 1126,36 1218,62 C1304,86 1378,66 1440,56 L1440,120 Z"
        fill={fill}
      />
    </svg>
  );
}
