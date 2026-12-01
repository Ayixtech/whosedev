'use client';
import { useState, type CSSProperties } from 'react';

const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';
// [name, extension, devicon folder (null = letter badge)]
const L: [string, string, string | null][] = [
  ['Python', '.py', 'python'], ['TypeScript', '.ts', 'typescript'], ['JavaScript', '.js', 'javascript'], ['Java', '.java', 'java'], ['C', '.c', 'c'],
  ['C++', '.cpp', 'cplusplus'], ['C#', '.cs', 'csharp'], ['Go', '.go', 'go'], ['Rust', '.rs', 'rust'], ['PHP', '.php', 'php'],
  ['Ruby', '.rb', 'ruby'], ['Swift', '.swift', 'swift'], ['Kotlin', '.kt', 'kotlin'], ['Dart', '.dart', 'dart'], ['Scala', '.scala', 'scala'],
  ['R', '.r', 'r'], ['Julia', '.jl', 'julia'], ['MATLAB', '.m', 'matlab'], ['Fortran', '.f90', 'fortran'], ['Ada', '.adb', null],
  ['Assembly', '.asm', null], ['Bash', '.sh', 'bash'], ['PowerShell', '.ps1', 'powershell'], ['Solidity', '.sol', 'solidity'], ['SQL', '.sql', null],
  ['HTML', '.html', 'html5'], ['CSS', '.css', 'css3'], ['JSON', '.json', 'json'], ['YAML', '.yaml', 'yaml'], ['Lua', '.lua', 'lua'],
];

function Icon({ name, icon, i }: { name: string; icon: string | null; i: number }) {
  const [bad, setBad] = useState(false);
  const mono = name.length > 3 ? name.slice(0, 2) : name;
  return (
    <span className="lg-ico" style={{ '--h': `${(i * 17 + 230) % 360}` } as CSSProperties}>
      {icon && !bad
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={`${CDN}/${icon}/${icon}-original.svg`} alt="" width={26} height={26} loading="lazy" onError={() => setBad(true)} />
        : <b>{mono}</b>}
    </span>
  );
}

export default function Languages() {
  return (
    <section className="rv" id="languages"><div className="w">
      <div className="lg2">
        <div className="lg2-l">
          <p className="fx-eye">Built for the way you code</p>
          <h2 className="fx-title">Different languages. One place to build. <span>From a Python script to your next TypeScript application, keep your work together in WhoseDev.</span></h2>
          <h3 className="lg2-h">Your stack belongs here.</h3>
          <p className="lg2-p">Source files, styles, scripts, and configuration. A familiar workspace for the different things you build.</p>
          <p className="lg2-n">30 languages &amp; file formats. Language tooling and AI features vary by installed extensions, model, and configuration.</p>
        </div>
        <div className="lg-grid">
          {L.map(([name, ext, icon], i) => (
            <div key={name} className="tilt lg-c" data-fx style={{ '--d': `${(i % 5) * 70 + Math.floor(i / 5) * 60}ms` } as CSSProperties}>
              <Icon name={name} icon={icon} i={i} />
              <span className="lg-name">{name}</span>
              <span className="lg-ext">{ext}</span>
            </div>
          ))}
        </div>
      </div>
    </div></section>
  );
}