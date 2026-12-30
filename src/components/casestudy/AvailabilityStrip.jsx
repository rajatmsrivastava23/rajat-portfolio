import React from 'react';
import { strip, mins } from '../../data/caseStudy';

const UP = '#34d399';
const DOWN = '#f87171';

const AvailabilityStrip = () => {
    const step = 10;
    const label = `Synthetic data for ${strip.site} over ${strip.days.length} days: up all day on ${strip.upCount} days, and one outage of ${mins(strip.downMinutes)} on day ${strip.days.find((d) => !d.up).day}.`;
    return (
        <div className="mb-5">
            <svg
                role="img"
                aria-label={label}
                viewBox={`0 0 ${strip.days.length * step} 28`}
                preserveAspectRatio="none"
                className="block w-full max-w-sm h-7"
            >
                {strip.days.map((d, i) => (
                    <rect
                        key={d.day}
                        x={i * step + 2}
                        y={d.up ? 0 : 16}
                        width={step - 4}
                        height={d.up ? 28 : 12}
                        fill={d.up ? UP : DOWN}
                    >
                        <title>{`Day ${d.day}: ${d.up ? 'up all day' : `down for ${mins(d.downtime)}`}`}</title>
                    </rect>
                ))}
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-300" aria-hidden="true">
                <span>{strip.site}, last {strip.days.length} days, one bar per day</span>
                <span className="flex items-center gap-1.5">
                    <svg width="6" height="12"><rect width="6" height="12" fill={UP} /></svg>
                    Up all day: {strip.upCount}
                </span>
                <span className="flex items-center gap-1.5">
                    <svg width="6" height="12"><rect y="6" width="6" height="6" fill={DOWN} /></svg>
                    Day with an outage: {strip.downCount} ({mins(strip.downMinutes)} down)
                </span>
            </div>
        </div>
    );
};

export default AvailabilityStrip;
