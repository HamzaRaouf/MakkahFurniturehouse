export default function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 3.5a12.1 12.1 0 0 0-10.3 18.4L4.2 28l6.4-1.7A12.1 12.1 0 1 0 16 3.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M11.3 9.5c-.3-.4-.6-.4-.9-.4h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.1 1.3 3.6 1.5 3.8c.2.3 2.6 4.2 6.4 5.7 3.2 1.3 3.8 1 4.5.9.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5l-2.3-1.1c-.3-.1-.6-.2-.9.2-.3.4-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.5-.6-2.8-1.7-1-.9-1.7-2-1.9-2.4-.2-.3 0-.5.2-.7l.6-.6c.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7s-1-2.4-1.4-3.3Z"
        fill="currentColor"
      />
    </svg>
  )
}
