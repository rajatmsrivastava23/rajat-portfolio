import React from 'react';
import { intro, quality } from '../data/caseStudy';
import AvailabilityStrip from './casestudy/AvailabilityStrip';
import Walkthrough from './casestudy/Walkthrough';
import Architecture from './casestudy/Architecture';
import DeepDive from './casestudy/DeepDive';
import { cardClass, partHeading, DataTable } from './casestudy/shared';
import './CaseStudy.css';

const CaseStudy = () => {
    return (
        <section id="case-study" aria-labelledby="case-study-title" className="my-8 p-4 sm:p-6 rounded-2xl bg-darkBlue/80 shadow-xl border border-neonPurple/30 animate-slide-in-left">
            <AvailabilityStrip />
            <h2 id="case-study-title" className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-neonPurple to-neonGreen bg-clip-text text-transparent mb-4 flex items-center gap-3">
                <span className="text-4xl" aria-hidden="true">🛰️</span>
                {intro.heading}
            </h2>
            <p className="text-sm text-gray-200 border-l-4 border-neonPurple pl-3 mb-5">{intro.note}</p>

            <div className="space-y-4">
                <div className={cardClass}>
                    <p className="text-lg font-semibold text-white mb-3 leading-relaxed">{intro.oneLine}</p>
                    <div className="space-y-2">
                        {intro.summary.map((s) => (
                            <p key={s.label} className="text-gray-300 leading-relaxed"><span className="font-bold text-neonPurple">{s.label}:</span> {s.text}</p>
                        ))}
                        <p className="text-gray-300 leading-relaxed">{intro.agentic}</p>
                    </div>
                </div>

                <Walkthrough />
                <Architecture />

                <div className={cardClass}>
                    <h3 className={partHeading}>How quality is checked</h3>
                    <p className="text-gray-300 mb-4">An answer is only useful if people can trust it. Each likely failure has a check and a clear result for the user.</p>
                    <DataTable
                        caption="Six things that could go wrong, and what happens"
                        columns={["What could go wrong", "How it is caught", "What the user sees"]}
                        rows={quality.map((r) => [r.risk, r.caught, r.sees])}
                        minWidth="40rem"
                        wrap
                    />
                </div>

                <DeepDive />
            </div>
        </section>
    );
};

export default CaseStudy;
