import Icon from "./Icon";
import { SOCIAL } from "@/lib/social";
import { SHOW_SAMPLES } from "@/lib/samples";

export default function SocialLinks({ heading }: { heading?: string }) {
  const hasReal = SOCIAL.some((s) => s.url);
  const links = SOCIAL.filter((s) => s.url || SHOW_SAMPLES);
  if (links.length === 0) return null;
  return (
    <div className="social-wrap">
      {heading ? <h2 className="social-h">{heading}</h2> : null}
      <ul className="social" aria-label="Social media">
        {links.map((s) => (
          <li key={s.id}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} title={s.label}>
                <Icon name={s.icon} size={22} />
              </a>
            ) : (
              <span aria-hidden="true" title={`${s.label}: add the link in lib/social.ts`}><Icon name={s.icon} size={22} /></span>
            )}
          </li>
        ))}
      </ul>
      {/* {!hasReal ? <span className="badge-sample">Sample, add links in lib/social.ts</span> : null} */}
    </div>
  );
}
