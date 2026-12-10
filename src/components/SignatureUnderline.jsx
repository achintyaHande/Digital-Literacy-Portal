import React from 'react';

export default function SignatureUnderline({ children }) {
  return (
    <span className="signature-underline">
      <span className="signature-underline__text">{children}</span>
      <svg
        className="signature-underline__svg"
        viewBox="0 0 200 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 7 C 45 2, 135 2, 198 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
