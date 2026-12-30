import React, { useEffect, useState } from 'react';

// Inner card and pill styles copied from Skills.jsx and Projects.jsx, without the hover zoom.
export const cardClass = "bg-gradient-to-br from-darkBg/90 to-darkBlue/90 rounded-xl p-4 sm:p-5 shadow-xl border-2 border-neonCyan/30 min-w-0";
export const pillClass = "px-3 py-1.5 rounded-full bg-gradient-to-r from-neonPurple/30 to-neonGreen/30 text-white text-xs font-medium border border-neonGreen/40";
export const buttonClass = "px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-colors duration-200 cursor-pointer";
export const buttonIdle = "bg-darkBg/90 border-neonPurple/40 text-gray-100 hover:border-neonGreen";
export const buttonActive = "bg-neonCyan/40 border-neonGreen text-white";
export const partHeading = "text-xl font-bold text-neonGreen mb-2";

// Wide tables scroll inside their own box, and the box can be reached by keyboard.
export const DataTable = ({ caption, columns, rows, minWidth = '26rem', wrap = false }) => (
    <div className="overflow-x-auto rounded-lg border border-neonPurple/30" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full text-sm text-left text-gray-200" style={{ minWidth }}>
            <caption className="text-left text-gray-300 text-sm px-3 py-2">{caption}</caption>
            <thead>
                <tr className="bg-neonPurple/15">
                    {columns.map((column) => (
                        <th key={column} scope="col" className="px-3 py-2 font-semibold text-white">{column}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                    <tr key={row[0] + row[1]} className="border-t border-neonPurple/20 align-top">
                        {row.map((cell, i) => i === 0
                            ? <th key={columns[i]} scope="row" className="px-3 py-2 font-semibold text-white">{cell}</th>
                            : <td key={columns[i]} className={`px-3 py-2 ${wrap ? '' : 'whitespace-nowrap tabular-nums'}`}>{cell}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export const CodeBlock = ({ label, children }) => (
    <pre
        className="overflow-x-auto rounded-lg border border-neonPurple/30 bg-darkBg p-3 text-xs sm:text-sm leading-relaxed text-gray-100 font-mono"
        tabIndex={0}
        role="region"
        aria-label={label}
    >
        <code>{children}</code>
    </pre>
);

export const Chevron = ({ open }) => (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
        <path d="M2 5l5 5 5-5" fill="none" stroke="var(--color-neonGreen)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Charts are drawn at their real pixel width, so the text keeps its size on phones.
export const useWidth = (ref) => {
    const [width, setWidth] = useState(0);
    useEffect(() => {
        const measure = () => ref.current && setWidth(Math.floor(ref.current.clientWidth));
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [ref]);
    return width;
};
