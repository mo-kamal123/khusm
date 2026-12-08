export default function SocialIcon({ name }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "Instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" /></>}
    {name === "LinkedIn" && <><rect x="3" y="9" width="4" height="12" /><circle cx="5" cy="4.5" r="2" /><path d="M11 21V9h4v2c1-3 6-3 6 2v8h-4v-7c0-2-2-2-2 0v7Z" /></>}
    {name === "Facebook" && <path d="M14 22V13h3l.6-4H14V7c0-1 .4-2 2-2h2V1.5c-1-.2-2-.3-3-.3-3.5 0-5 2-5 5.5V9H7v4h3v9Z" />}
  </svg>;
}
