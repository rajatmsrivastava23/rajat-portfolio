import React, { useRef, useState } from 'react';
import { averageExample, decisions, delivery, glossary, nextWork } from '../../data/caseStudy';
import { cardClass, partHeading, buttonClass, buttonIdle, buttonActive, pillClass, DataTable, Chevron } from './shared';

const DECISION_FIELDS = [["Problem", "problem"], ["Choice", "choice"], ["Trade-off", "tradeoff"], ["Lesson", "lesson"]];

const Decisions = () => {
    const [open, setOpen] = useState(0);
    return (
        <ol className="space-y-2">
            {decisions.map((d, i) => (
                <li key={d.title} className="rounded-xl border border-neonPurple/30 bg-darkBg/70 min-w-0">
                    <h4>
                        <button
                            type="button"
                            aria-expanded={open === i}
                            aria-controls={`cs-decision-${i}`}
                            className="w-full flex items-center gap-3 px-3 sm:px-4 py-3 text-left rounded-xl cursor-pointer"
                            onClick={() => setOpen(open === i ? null : i)}
                        >
                            <span className="flex-1 min-w-0 font-semibold text-white">{i + 1}. {d.title}</span>
                            <Chevron open={open === i} />
                        </button>
                    </h4>
                    <div id={`cs-decision-${i}`} hidden={open !== i} className="px-3 sm:px-4 pb-4">
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                            {DECISION_FIELDS.map(([label, key]) => (
                                <div key={key}>
                                    <dt className="font-bold text-neonPurple">{label}</dt>
                                    <dd className="text-gray-200 leading-relaxed">{d[key]}</dd>
                                </div>
                            ))}
                        </dl>
                        {d.example && (
                            <div className="mt-4">
                                <DataTable caption={averageExample.caption} columns={averageExample.columns} rows={averageExample.rows} minWidth="34rem" />
                                <p className="text-sm text-gray-200 mt-2">{averageExample.note}</p>
                            </div>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
};

const Delivery = () => (
    <div>
        <p className="text-gray-300 mb-3">A general approach, in eight short steps.</p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {delivery.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-neonPurple/30 bg-darkBg/70 p-4">
                    <p className="font-semibold text-white mb-1">{i + 1}. {s.title}</p>
                    <p className="text-sm text-gray-300 leading-relaxed">{s.text}</p>
                </li>
            ))}
        </ol>
    </div>
);

const Glossary = () => {
    const [query, setQuery] = useState('');
    const text = query.trim().toLowerCase();
    const found = glossary.filter((g) => `${g.term} ${g.what} ${g.role}`.toLowerCase().includes(text));
    return (
        <div>
            <label htmlFor="cs-glossary-search" className="block text-sm font-semibold text-white mb-1">Search the key concepts</label>
            <input
                id="cs-glossary-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full max-w-md px-4 py-2 rounded-xl bg-darkBg/90 border-2 border-neonPurple/40 text-white text-base"
            />
            <p className="text-sm text-gray-300 my-2" role="status">
                {found.length ? `Showing ${found.length} of ${glossary.length} concepts` : 'No concept matches. Try a shorter word.'}
            </p>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                {found.map((g) => (
                    <div key={g.term} className="border-t border-neonPurple/20 py-3 text-sm leading-relaxed">
                        <dt className="font-bold text-white">{g.term}</dt>
                        <dd className="text-gray-200">{g.what}</dd>
                        <dd className="text-gray-300"><span className="font-semibold text-neonPurple">In the Assistant:</span> {g.role}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
};

const NextWork = () => (
    <div>
        <p className="mb-3"><span className={`${pillClass} inline-block`}>{nextWork.label}</span></p>
        <p className="text-gray-300 mb-3">{nextWork.note}</p>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {nextWork.items.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-neonPurple/30 bg-darkBg/70 p-4">
                    <p className="font-semibold text-white mb-1">{i + 1}. {s.title}</p>
                    <p className="text-sm text-gray-300 leading-relaxed">{s.text}</p>
                </li>
            ))}
        </ol>
    </div>
);

const TABS = [
    { id: 'decisions', label: 'Engineering decisions', Panel: Decisions },
    { id: 'delivery', label: 'From development to deployment', Panel: Delivery },
    { id: 'glossary', label: 'Key concepts', Panel: Glossary },
    { id: 'next', label: 'What I would build next', Panel: NextWork }
];

const DeepDive = () => {
    const [active, setActive] = useState(0);
    const tabRefs = useRef([]);

    // Standard tab keys: arrows, Home and End.
    const onKeyDown = (e) => {
        const moves = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: TABS.length - 1 };
        if (moves[e.key] === undefined) return;
        e.preventDefault();
        const next = (moves[e.key] + TABS.length) % TABS.length;
        setActive(next);
        tabRefs.current[next].focus();
    };

    return (
        <div className={cardClass}>
            <h3 className={partHeading}>Go deeper</h3>
            <div role="tablist" aria-label="More about the Assistant" className="flex flex-wrap gap-2 mb-4" onKeyDown={onKeyDown}>
                {TABS.map((t, i) => (
                    <button
                        key={t.id}
                        ref={(node) => { tabRefs.current[i] = node; }}
                        type="button"
                        role="tab"
                        id={`cs-tab-${t.id}`}
                        aria-selected={i === active}
                        aria-controls={`cs-panel-${t.id}`}
                        tabIndex={i === active ? 0 : -1}
                        className={`${buttonClass} text-left ${i === active ? buttonActive : buttonIdle}`}
                        onClick={() => setActive(i)}
                    >
                        {t.label}
                    </button>
                ))}
            </div>
            {TABS.map(({ id, Panel }, i) => (
                <div key={id} role="tabpanel" id={`cs-panel-${id}`} aria-labelledby={`cs-tab-${id}`} hidden={i !== active}>
                    {i === active && <Panel />}
                </div>
            ))}
        </div>
    );
};

export default DeepDive;
