export default function DoctorAvatar() {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <rect width="200" height="200" fill="#e8ebfb" />
      <path d="M30 200c0-44 30-68 70-68s70 24 70 68z" fill="#fff" />
      <path d="M100 132l-24 68h48z" fill="#23379b" opacity=".12" />
      <path
        d="M76 140c0 22 10 30 24 30s24-8 24-30"
        fill="none"
        stroke="#2f7d6e"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="100" cy="84" r="34" fill="#f2c9a5" />
      <path
        d="M66 80c0-24 14-38 34-38s34 14 34 38c-8-14-20-20-34-20s-26 6-34 20z"
        fill="#2a2f55"
      />
    </svg>
  );
}
