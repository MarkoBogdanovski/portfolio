import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M64 192L192 64" />
      <path d="M88 64h104v104" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M40 128h176" />
      <path d="M144 56l72 72-72 72" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M216 128H40" />
      <path d="M112 56l-72 72 72 72" />
    </svg>
  );
}

export function CaretDownIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M208 96l-80 80-80-80" />
    </svg>
  );
}

export function SunPhosphorIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="128" cy="128" r="56" />
      <path d="M128 36V20" />
      <path d="M62.9 62.9L51.6 51.6" />
      <path d="M36 128H20" />
      <path d="M62.9 193.1l-11.3 11.3" />
      <path d="M128 220v16" />
      <path d="M193.1 193.1l11.3 11.3" />
      <path d="M220 128h16" />
      <path d="M193.1 62.9l11.3-11.3" />
    </svg>
  );
}

export function MoonPhosphorIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M210.7 152.3A92 92 0 01103.7 45.3a92 92 0 10107 107z" />
    </svg>
  );
}

export function FileDownloadIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M200 224H56a8 8 0 01-8-8V40a8 8 0 018-8h96l56 56v128a8 8 0 01-8 8z" />
      <path d="M152 32v56h56" />
      <path d="M128 120v64" />
      <path d="M104 160l24 24 24-24" />
    </svg>
  );
}

export function EnvelopeIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="32" y="56" width="192" height="144" rx="8" />
      <path d="M224 56l-96 88-96-88" />
    </svg>
  );
}
