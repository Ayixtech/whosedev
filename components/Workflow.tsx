'use client';
import { useState } from 'react';

const W = [
  ['Plan', 'Give your ideas structure.', 'Explore approaches and break features into clear, manageable steps before you start building.'],
  ['Create', 'Move from thought to code.', 'Generate, explain and refactor code alongside your project. Review the output before putting it to work.'],
  ['Debug', 'Find a way forward.', 'Investigate errors with relevant project context and work through possible fixes with AI.'],
  ['Review', 'Keep the changes in view.', 'Inspect code and review differences so you understand what changed before deciding what to keep.'],
  ['Continue', 'Fit your existing workflow.', 'Work with your project files and Git workflow. Keep your code ready for the next commit.'],
  ['Build', 'Make the next thing real.', 'Explore a prototype, develop a tool or work on your next SaaS idea in an AI-assisted workspace.'],
];

export default function Workflow() {
  const [i, setI] = useState(0);
  return (
    <div className="wf">
      <div className="tabs" role="tablist">
        {W.map((w, j) => <button key={w[0]} role="tab" aria-selected={i === j} onClick={() => setI(j)}>{w[0]}</button>)}
      </div>
      <div className="pn">
        <h3>{W[i][1]}</h3><p>{W[i][2]}</p>
        <div className="ed"><div className="tm" style={{ border: 0 }}>WhoseDev · {W[i][0]}</div></div>
      </div>
    </div>
  );
}
