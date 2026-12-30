import React, { useRef } from 'react';
import { charts, pct, mins } from '../../data/caseStudy';
import { useWidth } from './shared';

const INK = '#e5e7eb';
const MUTED = '#9ca3af';
const GRID = 'color-mix(in srgb, var(--color-neonPurple) 25%, transparent)';
const SURFACE = 'var(--color-darkBg)';
const MAIN = 'var(--color-neonCyan)';
const GAP = 'var(--color-neonGreen)';

// "No ticket" uses stripes as well as a lighter shade, so it never relies on colour alone.
const Stripes = ({ id }) => (
    <defs>
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill={GAP} />
            <rect width="2" height="6" fill="var(--color-darkBlue)" />
        </pattern>
    </defs>
);

const Legend = () => (
    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-200">
        <span className="flex items-center gap-1.5">
            <svg width="12" height="12" aria-hidden="true"><rect width="12" height="12" rx="2" fill={MAIN} /></svg>
            Has a matching ticket
        </span>
        <span className="flex items-center gap-1.5">
            <svg width="12" height="12" aria-hidden="true">
                <Stripes id="cs-stripes-legend" />
                <rect width="12" height="12" rx="2" fill="url(#cs-stripes-legend)" />
            </svg>
            No matching ticket
        </span>
    </div>
);

/* Question 1: one small line chart per region, all on the same scale. */
const WeeklyPanel = ({ series, low }) => {
    const ref = useRef(null);
    const width = useWidth(ref);
    const height = 130;
    const box = { left: 40, right: 26, top: 22, bottom: 24 };
    const x = (i) => box.left + (i * (width - box.left - box.right)) / (series.points.length - 1);
    const y = (v) => box.top + ((100 - v) / (100 - low)) * (height - box.top - box.bottom);
    const last = series.points[series.points.length - 1];
    // Put the label below the line when the last week falls, so it does not cross the line.
    const falls = y(last.value) - y(series.points[series.points.length - 2].value) > 12;
    const ticks = [low, (low + 100) / 2, 100];
    return (
        <div ref={ref} className="min-w-0">
            <p className="text-sm font-semibold text-white">{series.name}</p>
            {width > 0 && (
                <svg
                    width={width}
                    height={height}
                    role="img"
                    aria-label={`${series.name}: ${series.points.map((p) => `week ${p.week}, ${pct(p.value)}`).join('; ')}.`}
                    className="block"
                >
                    {ticks.map((t) => (
                        <g key={t}>
                            <line x1={box.left} x2={width - box.right} y1={y(t)} y2={y(t)} stroke={GRID} />
                            <text x={box.left - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={MUTED}>{t}%</text>
                        </g>
                    ))}
                    <polyline
                        points={series.points.map((p, i) => `${x(i)},${y(p.value)}`).join(' ')}
                        fill="none"
                        stroke={MAIN}
                        strokeWidth="2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    />
                    {series.points.map((p, i) => (
                        <g key={p.week}>
                            <circle cx={x(i)} cy={y(p.value)} r="4.5" fill={MAIN} stroke={SURFACE} strokeWidth="2" />
                            <circle cx={x(i)} cy={y(p.value)} r="14" fill="transparent">
                                <title>{`${series.name}, week ${p.week}: ${pct(p.value)}`}</title>
                            </circle>
                            <text x={x(i)} y={height - 6} textAnchor="middle" fontSize="11" fill={MUTED}>W{p.week}</text>
                        </g>
                    ))}
                    <text x={width - 2} y={y(last.value) + (falls ? 20 : -10)} textAnchor="end" fontSize="12" fontWeight="600" fill={INK}>
                        {pct(last.value)}
                    </text>
                </svg>
            )}
        </div>
    );
};

const WeeklyChart = () => {
    const values = charts.weekly.series.reduce((all, s) => all.concat(s.points.map((p) => p.value)), []);
    const low = Math.floor(Math.min(...values)) - 1;
    return (
        <figure>
            <figcaption className="text-sm text-gray-300 mb-3">
                {charts.weekly.title}. W1 is week 1. All four charts share one scale, which starts at {low}%.
            </figcaption>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {charts.weekly.series.map((s) => <WeeklyPanel key={s.name} series={s} low={low} />)}
            </div>
        </figure>
    );
};

/* Question 2: ranked bars. */
const SitesChart = () => {
    const ref = useRef(null);
    const width = useWidth(ref);
    const { rows, title } = charts.sites;
    const max = Math.max(...rows.map((r) => r.total));
    const rowHeight = 44;
    const scale = (v) => (v / max) * Math.max(0, width - 70);
    return (
        <figure ref={ref} className="max-w-2xl">
            <figcaption className="text-sm text-gray-300 mb-3">{title}</figcaption>
            {width > 0 && (
                <svg
                    width={width}
                    height={rows.length * rowHeight}
                    role="img"
                    aria-label={`${title}. ${rows.map((r) => `${r.label}: ${mins(r.total)}, of which ${mins(r.noTicket)} without a ticket`).join('; ')}.`}
                    className="block"
                >
                    <Stripes id="cs-stripes-sites" />
                    {rows.map((r, i) => {
                        const top = i * rowHeight;
                        const covered = r.total - r.noTicket;
                        return (
                            <g key={r.label}>
                                <title>{`${r.label}: ${mins(r.total)}, of which ${mins(r.noTicket)} without a ticket`}</title>
                                <text x="0" y={top + 13} fontSize="12" fill={INK}>{r.label}</text>
                                {covered > 0 && <rect x="0" y={top + 19} width={scale(covered)} height="16" rx="3" fill={MAIN} />}
                                {r.noTicket > 0 && (
                                    <rect
                                        x={covered > 0 ? scale(covered) + 2 : 0}
                                        y={top + 19}
                                        width={scale(r.noTicket)}
                                        height="16"
                                        rx="3"
                                        fill="url(#cs-stripes-sites)"
                                    />
                                )}
                                <text x={scale(r.total) + 8} y={top + 32} fontSize="12" fontWeight="600" fill={INK}>{mins(r.total)}</text>
                            </g>
                        );
                    })}
                </svg>
            )}
            <Legend />
        </figure>
    );
};

/* Question 3: downtime by day in one region. */
const DaysChart = () => {
    const ref = useRef(null);
    const width = useWidth(ref);
    const { columns, title } = charts.days;
    const height = 190;
    const base = height - 24;
    const max = Math.max(...columns.map((c) => c.total));
    const band = width / columns.length;
    const bar = Math.min(24, band * 0.6);
    const scale = (v) => (v / max) * (base - 24);
    return (
        <figure ref={ref} className="max-w-xl">
            <figcaption className="text-sm text-gray-300 mb-3">{title}</figcaption>
            {width > 0 && (
                <svg
                    width={width}
                    height={height}
                    role="img"
                    aria-label={`${title}. ${columns.filter((c) => c.total > 0).map((c) => `${c.label}: ${mins(c.total)} at ${c.sites}, ${c.noTicket > 0 ? 'no matching ticket' : 'has a matching ticket'}`).join('; ')}. No downtime on the other days.`}
                    className="block"
                >
                    <Stripes id="cs-stripes-days" />
                    <line x1="0" x2={width} y1={base} y2={base} stroke={GRID} />
                    {columns.map((c, i) => {
                        const centre = band * i + band / 2;
                        const covered = c.total - c.noTicket;
                        return (
                            <g key={c.label}>
                                <title>{c.total ? `${c.label}: ${mins(c.total)} at ${c.sites}` : `${c.label}: no downtime`}</title>
                                <rect x={band * i} y="0" width={band} height={height} fill="transparent" />
                                {covered > 0 && (
                                    <rect x={centre - bar / 2} y={base - scale(covered)} width={bar} height={scale(covered)} rx="3" fill={MAIN} />
                                )}
                                {c.noTicket > 0 && (
                                    <rect
                                        x={centre - bar / 2}
                                        y={base - scale(c.total)}
                                        width={bar}
                                        height={scale(c.noTicket) - (covered > 0 ? 2 : 0)}
                                        rx="3"
                                        fill="url(#cs-stripes-days)"
                                    />
                                )}
                                {c.total > 0 && (
                                    <text x={centre} y={base - scale(c.total) - 7} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>{c.total}</text>
                                )}
                                <text x={centre} y={height - 7} textAnchor="middle" fontSize="12" fill={MUTED}>{c.label}</text>
                            </g>
                        );
                    })}
                </svg>
            )}
            <Legend />
        </figure>
    );
};

const byType = { weekly: WeeklyChart, sites: SitesChart, days: DaysChart };

const ChartFor = ({ type }) => {
    const Chart = byType[type];
    return <Chart />;
};

export default ChartFor;
