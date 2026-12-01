import Image from 'next/image';
import type { CSSProperties } from 'react';

const ITEMS = [
  { t: 'GDPR · EU privacy', d: 'Working toward EU privacy requirements and stronger controls over user data.', badge: '' }, // e.g. '/badges/gdpr.png'
  { t: 'Documented security', d: 'Building documented, organization-wide processes to protect user data.', badge: '' },
  { t: 'HIPAA · Healthcare', d: 'Enterprise roadmap: safeguards for sensitive healthcare workflows and their deployment requirements.', badge: '' },
  { t: 'California · Privacy rights', d: 'Planned: greater transparency and controls supporting California privacy rights.', badge: '' },
  { t: 'Availability & access', d: 'Developing security practices for availability, access management and organizational oversight.', badge: '' },
];

export default function Trust() {
  return (
    <section className="rv" id="privacy"><div className="w"><div className="trust">
      <div className="mesh dk" />
      <h2 className="trust-h">We don’t train AI <span>on your code.</span></h2>
      <p className="trust-p">WhoseDev does not use your code or prompts to train AI models. Local AI stays on your machine. Cloud providers apply their own data policies.</p>
      <div className="trust-grid">
        {ITEMS.map((x, i) => (
          <div key={x.t} className="tilt tcard" data-fx style={{ '--d': `${i * 90}ms` } as CSSProperties}>
            {x.badge
              ? <Image className="badge" src={x.badge} alt="" width={56} height={56} />
              : <span className="badge badge-ph"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg></span>}
            <h3>{x.t}</h3><p>{x.d}</p>
          </div>
        ))}
      </div>
      <p className="sm">Readiness goals, not claims of certification. Cloud providers apply their own data policies.</p>
      <p style={{ marginTop: 14 }}>Want to know more about how we handle your data? <a href="https://whosedev.com/privacy">Read our Privacy Policy ↗</a></p>
    </div></div></section>
  );
}