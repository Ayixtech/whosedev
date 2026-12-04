"use client";
import Link from "next/link";
import { useState } from "react";

const F = [
  {
    t: "Privacy-First by Design",
    d: "Detected sensitive values are masked locally before cloud requests, while you control which model processes the remaining context.",
  },
  {
    t: "Smart Auto-complete",
    d: "Suggestions adapt to the file you are editing without taking over the way you write.",
  },
  {
    t: "File-Aware Suggestions",
    d: "Relevant project context helps suggestions fit the work around you, not just the current line.",
  },
];

function Bar({ label }: { label: string }) {
  return (
    <div className="fx-bar">
      <i />
      <i />
      <i />
      <span>{label}</span>
    </div>
  );
}

export default function Features() {
  const [a, setA] = useState(0);
  const [on, setOn] = useState(true);
  const v = (masked: string, raw: string) => (
    <span className={on ? "fx-ph" : "fx-raw"}>{on ? masked : raw}</span>
  );

  const FX_IMAGES = [
    { l: "/collage/halfdome-l.jpg", d: "/collage/halfdome-d.jpg" },
    { l: "/collage/goldengate-l.jpg", d: "/collage/goldengate-d.jpg" },
    { l: "/collage/redwood-l.jpg", d: "/collage/redwood-d.jpg" },
  ];

  return (
    <section className="rv" id="features">
      <div className="w">
        <div className="fx">
          <div className="fx-l">
            <p className="fx-eye">Built around your workflow.</p>
            <h2 className="fx-title">
              AI that stays in your flow.{" "}
              <span>
                Useful intelligence. Relevant project context. The final
                decision stays with you.
              </span>
            </h2>

            <ul className="fx-list">
              {F.map((f, i) => (
                <li key={f.t} className={i === a ? "on" : ""}>
                  <button onClick={() => setA(i)} aria-expanded={i === a}>
                    <span className="fx-n">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="fx-t">{f.t}</span>
                  </button>
                  <div className="fx-d">
                    <p>{f.d}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="fx-box">
              <span>Local privacy layer: {on ? "on" : "off"}</span>
              <button
                className="fx-sw"
                aria-pressed={on}
                aria-label="Toggle local privacy layer"
                onClick={() => setOn(!on)}
              >
                <i />
              </button>
            </div>
            <Link className="fx-more" href="/more">
              Explore all features ↗
            </Link>
          </div>

          <div
            className="fx-frame media"
            style={
              {
                "--fx-l": `url(${FX_IMAGES[a].l})`,
                "--fx-d": `url(${FX_IMAGES[a].d})`,
              } as React.CSSProperties
            }
          >
            
            <div className="fx-bg" aria-hidden="true" />
            <div className="mesh m2" />
            <div className="fx-win fx-w1">
              <Bar label="WhoseDev / privacy" />
              <div className="fx-body">
                <div>{"const client = createClient({"}</div>
                <div>
                  &nbsp;&nbsp;apiKey: {v("<API_KEY_1>", '"sk-••••example"')},
                </div>
                <div>
                  &nbsp;&nbsp;owner: {v("<EMAIL_1>", '"name@example.com"')}
                </div>
                <div>{"});"}</div>
              </div>
            </div>
            <div className="fx-win fx-w2" key={a}>
              <Bar
                label={["Protection summary", "App.tsx", "Project context"][a]}
              />
              <div className="fx-body fx-in">
                {a === 0 && (
                  <>
                    <div className="fx-h">Privacy protected</div>
                    <div>apiKey &rarr; {v("<API_KEY_1>", "visible")}</div>
                    <div>owner &rarr; {v("<EMAIL_1>", "visible")}</div>
                    <div className="fx-ok">
                      Local masking → selected cloud model
                    </div>
                  </>
                )}
                {a === 1 && (
                  <>
                    <div className="fx-h">Suggestion</div>
                    <div>
                      <b>export default function</b> App() {"{"}
                    </div>
                    <div>
                      &nbsp;&nbsp;<b>return</b> &lt;YourNext
                      <span className="fx-ghost">Idea /&gt;;</span>
                    </div>
                    <div>{"}"}</div>
                  </>
                )}
                {a === 2 && (
                  <>
                    <div className="fx-h">Relevant project context</div>
                    <div>▾ src</div>
                    <div className="fx-ok">&nbsp;&nbsp;App.tsx</div>
                    <div className="fx-ok">&nbsp;&nbsp;styles.css</div>
                    <div>&nbsp;&nbsp;main.tsx</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
