type SocialIconName = "instagram" | "linkedin" | "medium";

export default function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === "instagram") {
    return (
      <svg className="social-icon social-icon--instagram" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-icon__dot" cx="17.5" cy="6.8" r="1" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg className="social-icon social-icon--linkedin" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.86 3.36-1.86 3.59 0 4.25 2.36 4.25 5.43v6.32zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
        <path d="M1.8 0h20.4A1.8 1.8 0 0 1 24 1.8v20.4a1.8 1.8 0 0 1-1.8 1.8H1.8A1.8 1.8 0 0 1 0 22.2V1.8A1.8 1.8 0 0 1 1.8 0Z" fill="none" />
      </svg>
    );
  }

  return (
    <img className="social-icon social-icon--medium" src="/images/medium-icon.png" alt="" width="24" height="24" />
  );
}
