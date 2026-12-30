import React, { useEffect, useRef, useState } from 'react';
import { questions, STEPS } from '../../data/caseStudy';
import ChartFor from './Charts';
import { cardClass, partHeading, buttonClass, buttonIdle, buttonActive, pillClass, DataTable, CodeBlock, Chevron } from './shared';

const PLAY_DELAY = 2600;
const LAST = STEPS.length - 1;

// Indented JSON, with short lists kept on one line.
const planText = (plan) =>
    JSON.stringify(plan, null, 2).replace(/\[\s+([^\]]+?)\s+\]/g, (_, items) => `[${items.replace(/\s+/g, ' ')}]`);

// Keeps IDs such as SITE-014 on one line.
const withIds = (text) =>
    text.split(/((?:SITE|TKT)-\d+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));

const Answer = ({ q }) => (
    <div className="space-y-3">
        {q.answer.map((text) => <p key={text} className="text-gray-100 leading-relaxed">{withIds(text)}</p>)}
        {q.callout && (
            <div className="rounded-lg border-2 border-neonGreen bg-neonGreen/10 p-3">
                <p className="font-bold text-white">{q.callout.title}</p>
                <p className="text-gray-100 leading-relaxed">{withIds(q.callout.text)}</p>
            </div>
        )}
        <div>
            <p className="text-sm font-semibold text-neonPurple mb-1">Where each figure comes from</p>
            <ul className="space-y-1 text-sm text-gray-300">
                {q.trace.map((t) => (
                    <li key={t.figure + t.source}><span className="font-semibold text-white">{t.figure}</span>: {withIds(t.source)}</li>
                ))}
            </ul>
        </div>
    </div>
);

const StepBody = ({ stepKey, q, onAsk }) => {
    switch (stepKey) {
        case 'plan':
            return <CodeBlock label="Plan in JSON">{planText(q.plan)}</CodeBlock>;
        case 'rules':
            return (
                <ul className="space-y-2 text-sm text-gray-200">
                    {q.rules.map((r) => (
                        <li key={r.name}><span className="font-semibold text-white">{r.name}.</span> {r.text}</li>
                    ))}
                </ul>
            );
        case 'sql':
            return (
                <div className="space-y-3">
                    {q.sql.map((sql, i) => (
                        <CodeBlock key={sql} label={q.sql.length > 1 ? `Generated SQL, query ${i + 1}` : 'Generated SQL'}>{sql}</CodeBlock>
                    ))}
                </div>
            );
        case 'table':
            return <div className="space-y-3">{q.tables.map((t) => <DataTable key={t.caption} {...t} />)}</div>;
        case 'chart':
            return <ChartFor type={q.chart.type} />;
        case 'answer':
            return <Answer q={q} />;
        default:
            return (
                <ul className="flex flex-wrap gap-2">
                    {q.followups.map((f) => (
                        <li key={f.text}>
                            {f.id
                                ? <button type="button" className={`${buttonClass} ${buttonIdle} text-left`} onClick={() => onAsk(f.id)}>{f.text}</button>
                                : <span className="block px-4 py-2 text-sm text-gray-300">{f.text} (not in this demo)</span>}
                        </li>
                    ))}
                </ul>
            );
    }
};

const Walkthrough = () => {
    const [questionId, setQuestionId] = useState(questions[0].id);
    const [step, setStep] = useState(0);
    const [open, setOpen] = useState([0]);
    const [playing, setPlaying] = useState(false);
    const questionRefs = useRef({});
    const q = questions.find((item) => item.id === questionId);

    // Show steps up to n. The newest opens; the answer stays open beside the follow-ups.
    const goTo = (n) => {
        setStep(n);
        setOpen(n === LAST ? [n - 1, n] : [n]);
    };

    useEffect(() => {
        if (!playing) return undefined;
        if (step >= LAST) {
            setPlaying(false);
            return undefined;
        }
        const timer = setTimeout(() => goTo(step + 1), PLAY_DELAY);
        return () => clearTimeout(timer);
    }, [playing, step]);

    const ask = (id) => {
        setPlaying(false);
        setQuestionId(id);
        goTo(0);
    };

    const askFollowUp = (id) => {
        ask(id);
        questionRefs.current[id].focus();
    };

    const move = (change) => {
        const next = step + change;
        setPlaying(false);
        if (next >= 0 && next <= LAST) goTo(next);
    };

    const play = () => {
        if (!playing && step === LAST) goTo(0);
        setPlaying(!playing);
    };

    const showAll = () => {
        setPlaying(false);
        setStep(LAST);
        setOpen(STEPS.map((_, i) => i));
    };

    const toggle = (i) => {
        setPlaying(false);
        setOpen(open.includes(i) ? open.filter((n) => n !== i) : [...open, i]);
    };

    const playLabel = playing ? 'Pause' : step === LAST ? 'Replay' : 'Play';
    const faded = 'opacity-50';

    return (
        <div className={cardClass}>
            <h3 className={partHeading}>Ask the Assistant</h3>
            <p className="mb-4"><span className={`${pillClass} inline-block`}>Scripted demo on synthetic data. No live model is running.</span></p>

            <div role="group" aria-label="Pick a question" className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
                {questions.map((item) => (
                    <button
                        key={item.id}
                        ref={(node) => { questionRefs.current[item.id] = node; }}
                        type="button"
                        aria-pressed={item.id === questionId}
                        className={`${buttonClass} text-left ${item.id === questionId ? buttonActive : buttonIdle}`}
                        onClick={() => ask(item.id)}
                    >
                        {item.question}
                    </button>
                ))}
            </div>

            <div role="group" aria-label="Walkthrough controls" className="flex flex-wrap items-center gap-2 mb-4">
                <button type="button" className={`${buttonClass} ${buttonIdle} ${step === 0 ? faded : ''}`} aria-disabled={step === 0} onClick={() => move(-1)}>Back</button>
                <button type="button" className={`${buttonClass} ${buttonIdle} ${step === LAST ? faded : ''}`} aria-disabled={step === LAST} onClick={() => move(1)}>Next</button>
                <button type="button" className={`${buttonClass} ${buttonActive}`} onClick={play}>{playLabel}</button>
                <button type="button" className={`${buttonClass} ${buttonIdle}`} onClick={showAll}>Show all steps</button>
                <p className="text-sm text-gray-300" role="status">Step {step + 1} of {STEPS.length}<span className="sr-only">: {STEPS[step].title}</span></p>
            </div>

            <ol className="space-y-2">
                {STEPS.slice(0, step + 1).map((s, i) => {
                    const isOpen = open.includes(i);
                    return (
                        <li key={`${questionId}-${s.key}`} className="cs-step rounded-xl border border-neonPurple/30 bg-darkBg/70 min-w-0">
                            <h4>
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={`cs-step-${s.key}`}
                                    className="w-full flex items-center gap-3 px-3 sm:px-4 py-3 text-left rounded-xl cursor-pointer"
                                    onClick={() => toggle(i)}
                                >
                                    <span className="flex items-center justify-center shrink-0 w-7 h-7 rounded-full bg-neonCyan/40 text-white text-sm font-bold">{i + 1}</span>
                                    <span className="flex-1 min-w-0">
                                        <span className="block font-semibold text-white">{s.title}</span>
                                        <span className="block text-sm text-gray-300">{s.why}</span>
                                    </span>
                                    <Chevron open={isOpen} />
                                </button>
                            </h4>
                            <div id={`cs-step-${s.key}`} hidden={!isOpen} className="px-3 sm:px-4 pb-4">
                                {isOpen && <StepBody stepKey={s.key} q={q} onAsk={askFollowUp} />}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
};

export default Walkthrough;
