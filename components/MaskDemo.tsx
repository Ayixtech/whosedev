'use client';
import { useState } from 'react';

export default function MaskDemo() {
  const [on, setOn] = useState(true);
  const v = (masked: string, raw: string) => <span className={on ? 'ph' : 'raw'}>{on ? masked : raw}</span>;
  return (
    <div className="demo">
      <div className="top"><span>WhoseDev / privacy</span><button className="sw" onClick={() => setOn(!on)}>Local privacy layer: {on ? 'on' : 'off'}</button></div>
      <div>{'const client = createClient({'}</div>
      <div>&nbsp;&nbsp;apiKey: {v('<API_KEY_1>', '"sk-••••example"')},</div>
      <div>&nbsp;&nbsp;owner: {v('<EMAIL_1>', '"name@example.com"')}</div>
      <div>{'});'}</div>
    </div>
  );
}
