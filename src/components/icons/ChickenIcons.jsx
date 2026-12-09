// Custom line-art icons for the product cuts. Kept as one file so the
// stroke weight and viewBox stay consistent across the set.

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function WholeChicken(props) {
  return (
    <svg {...base} {...props}>
      <path d="M18 20c-3-4-2-9 2.5-11 3-1.4 6 0 7 3 3-1 6 .3 6.8 3.3.8 2.8-.8 5.2-3.3 6" />
      <path d="M16 21c-5.5 1-9 6-8 12 1 6.3 6.5 10.5 13.5 10.5h6c7 0 12.5-4.6 13-11 .4-5.3-2.7-9.7-7.5-11" />
      <path d="M14 27c-2.6.4-4.6 2.5-4.4 5" />
      <path d="M30.5 12.3c1.6-1.2 3.6-1.5 5-.5" />
      <circle cx="27" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
      <path d="M32 22.5l4.5-1.2-2 4.3z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Leg(props) {
  return (
    <svg {...base} {...props}>
      <path d="M30 8c4 0 7.5 3.6 7.5 8.2 0 3.4-1.8 6.2-4.7 7.6" />
      <path d="M20.5 17C16 20 13 25.4 14.2 31.4c.7 3.4 3 6.2 6.6 6.9 4.6.9 9-1.4 12-5.2 3.4-4.3 4.6-9.4 3.1-13.9-1.8-5.4-6.9-8-11.7-6.6-1.8.5-3.1 1.5-3.7 4.4z" />
      <path d="M16.5 34.5l-6 6.2" />
      <path d="M20 38l-4.3 7.4" />
      <path d="M24.5 39l-1.6 8.2" />
    </svg>
  );
}

export function Gizzard(props) {
  return (
    <svg {...base} {...props}>
      <path d="M24 8c7.5 0 13 5.6 13 13.5 0 5-2.2 8.8-5.8 12C27.7 36.7 24 39.3 24 42c0-2.7-3.7-5.3-7.2-8.5-3.6-3.2-5.8-7-5.8-12C11 13.6 16.5 8 24 8z" />
      <path d="M18.5 17c1.8-2 4-3 6-2.6" />
      <path d="M17 24c2.4-1.4 5.4-1.6 8-.5" />
      <path d="M19 31c2-1 4.4-1 6.3.2" />
    </svg>
  );
}

export function Head(props) {
  return (
    <svg {...base} {...props}>
      <path d="M13 26c0-8 5.6-15 13.5-15 3 0 5.3 1.7 5.3 4.4 0 1.7-1 3-2.6 3.6 2.7.9 4.3 2.8 4.3 5.4 0 4-3.7 6.8-9 7.8" />
      <path d="M13 26c0 5 3.6 9 9 10" />
      <path d="M15.5 21.6c-2.3.3-4.2 2.2-4 4.6" />
      <circle cx="24" cy="20" r="1.5" fill="currentColor" stroke="none" />
      <path d="M30 22.5l5-1.3-2.2 4.7z" fill="currentColor" stroke="none" />
      <path d="M28.5 11.5c1.6-1.6 3.8-2.2 5.5-1.3" />
    </svg>
  );
}

export function Feather(props) {
  return (
    <svg {...base} {...props}>
      <path d="M34 8C20 10 12 20 10 34c8-1 15-6 18-13" />
      <path d="M34 8c-2 8-6 14-12 18" />
      <path d="M28 14l4-4M24 20l4.5-3.5M20 26l4.5-3M16 31l4.5-2.5" />
    </svg>
  );
}
