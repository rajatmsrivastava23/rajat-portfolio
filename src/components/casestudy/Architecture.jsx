import React, { useState } from 'react';
import { architecture, architectureAlt, exampleTech } from '../../data/caseStudy';
import { cardClass, partHeading, pillClass, Chevron } from './shared';

const LINE = 'var(--color-neonPurple)';
const COLUMN = 153;
const WIDTH = 141;

// Position of each component in the diagram.
const agentAt = (column) => ({ x: 4 + column * COLUMN, y: 150, w: WIDTH, h: 76 });
const BOXES = {
    input: { x: 4, y: 18, w: WIDTH, h: 64 },
    orchestrator: { x: 20 + COLUMN, y: 18, w: COLUMN * 4 + WIDTH - 16, h: 64 },
    planner: agentAt(0),
    knowledge: agentAt(1),
    sql: agentAt(2),
    analysis: agentAt(3),
    plotter: agentAt(4),
    followup: agentAt(5),
    warehouse: { x: 4 + 2 * COLUMN, y: 286, w: WIDTH, h: 76 },
    evaluation: { x: 4 + 3 * COLUMN, y: 286, w: COLUMN * 2 + WIDTH, h: 76 }
};
const FIELDS = [["Purpose", "purpose"], ["Input", "input"], ["Output", "output"], ["Guards against", "guards"]];

const Details = ({ item }) => (
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
        {FIELDS.map(([label, key]) => (
            <div key={key}>
                <dt className="font-bold text-neonPurple">{label}</dt>
                <dd className="text-gray-200 leading-relaxed">{item[key]}</dd>
            </div>
        ))}
    </dl>
);

const Connector = ({ d, both, dashed }) => (
    <path
        d={d}
        fill="none"
        stroke={LINE}
        strokeWidth="2"
        strokeDasharray={dashed ? '6 4' : undefined}
        markerEnd="url(#cs-arrow)"
        markerStart={both ? 'url(#cs-arrow)' : undefined}
    />
);

const Diagram = ({ selected, onSelect }) => {
    const middle = (id) => BOXES[id].x + BOXES[id].w / 2;
    const agents = ['planner', 'knowledge', 'sql', 'analysis', 'plotter', 'followup'];
    return (
        <svg viewBox="0 0 934 402" className="block w-full h-auto" role="group" aria-label="Architecture diagram. Select a component to read about it.">
            <defs>
                <marker id="cs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0L10 5L0 10z" fill={LINE} />
                </marker>
            </defs>
            <g aria-hidden="true">
                <Connector d={`M${BOXES.input.x + WIDTH} 50H${BOXES.orchestrator.x}`} />
                {agents.slice(1).map((id) => <Connector key={id} both d={`M${middle(id)} 82V150`} />)}
                <Connector both d={`M${BOXES.orchestrator.x + 24} 82V114H${middle('planner')}V150`} />
                <Connector both d={`M${middle('sql')} 226V286`} />
                <Connector d="M910 50H926V324H910" />
                <Connector dashed d={`M${middle('evaluation')} 362V380H${middle('knowledge')}V226`} />
                <text x={middle('knowledge') + 8} y="398" fontSize="14" fill="#e5e7eb">Reviewed feedback</text>
                <text x="918" y="262" fontSize="14" fill="#e5e7eb" textAnchor="end">Finished answer</text>
            </g>
            {architecture.map((item) => {
                const box = BOXES[item.id];
                const active = item.id === selected;
                const centre = box.x + box.w / 2;
                const firstLine = box.y + box.h / 2 + 6 - (item.lines.length - 1) * 10;
                return (
                    <g
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={active}
                        aria-label={item.name}
                        onClick={() => onSelect(item.id)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onSelect(item.id);
                            }
                        }}
                    >
                        <rect
                            className="cs-node"
                            x={box.x}
                            y={box.y}
                            width={box.w}
                            height={box.h}
                            rx="12"
                            fill={active ? 'color-mix(in srgb, var(--color-neonCyan) 45%, var(--color-darkBg))' : 'var(--color-darkBlue)'}
                            stroke={active ? 'var(--color-neonGreen)' : 'color-mix(in srgb, var(--color-neonCyan) 60%, var(--color-darkBg))'}
                            strokeWidth={active ? 3 : 2}
                        />
                        <text x={box.x + 10} y={box.y + 18} fontSize="13" fill="var(--color-neonPurple)" fontWeight="700">{item.n}</text>
                        {item.lines.map((line, i) => (
                            <text key={line} x={centre} y={firstLine + i * 20} fontSize="17" fontWeight="600" fill="#ffffff" textAnchor="middle">{line}</text>
                        ))}
                    </g>
                );
            })}
        </svg>
    );
};

const Architecture = () => {
    const [selected, setSelected] = useState(architecture[0].id);
    // On phones the list can be fully closed, so the desktop panel falls back to the first item.
    const current = architecture.find((item) => item.id === selected) || architecture[0];
    return (
        <div className={cardClass}>
            <h3 className={partHeading}>Architecture</h3>
            <p className="text-gray-300 mb-4">Select a component to see its purpose, input, output and one failure it guards against.</p>
            <p className="sr-only">{architectureAlt}</p>

            {/* Tablet and desktop: diagram with one details panel */}
            <div className="hidden md:block">
                <div className="max-w-5xl mx-auto"><Diagram selected={current.id} onSelect={setSelected} /></div>
                <div className="mt-4 rounded-xl border border-neonGreen/40 bg-darkBg/70 p-4" aria-live="polite">
                    <p className="font-bold text-white mb-3">{current.n}. {current.name}</p>
                    <Details item={current} />
                </div>
            </div>

            {/* Phones: vertical list */}
            <ol className="md:hidden space-y-2">
                {architecture.map((item) => {
                    const open = item.id === selected;
                    return (
                        <li key={item.id} className="rounded-xl border border-neonPurple/30 bg-darkBg/70">
                            <button
                                type="button"
                                aria-expanded={open}
                                aria-controls={`cs-part-${item.id}`}
                                className="w-full flex items-center gap-3 px-3 py-3 text-left rounded-xl cursor-pointer"
                                onClick={() => setSelected(open ? null : item.id)}
                            >
                                <span className="flex items-center justify-center shrink-0 w-7 h-7 rounded-full bg-neonCyan/40 text-white text-sm font-bold">{item.n}</span>
                                <span className="flex-1 min-w-0 font-semibold text-white">{item.name}</span>
                                <Chevron open={open} />
                            </button>
                            <div id={`cs-part-${item.id}`} hidden={!open} className="px-3 pb-3"><Details item={item} /></div>
                        </li>
                    );
                })}
            </ol>

            <p className="text-sm text-gray-300 mt-4 mb-2">Example technologies for a system like this:</p>
            <ul className="flex flex-wrap gap-2">
                {exampleTech.map((t) => <li key={t} className={pillClass}>{t}</li>)}
            </ul>
        </div>
    );
};

export default Architecture;
