// All text and data for the "Network Availability Assistant" case study.
// Every site, ticket, table and figure here is synthetic. The figures shown in the
// walkthrough are calculated below from OUTAGES and TICKETS. None are typed by hand.

/* ------------------------------------------------------------------ */
/* 1. Synthetic dataset                                                 */
/* ------------------------------------------------------------------ */

export const WEEKS = 4;
export const LAST_WEEK = WEEKS;
const DAYS_PER_WEEK = 7;
const MINUTES_PER_DAY = 24 * 60;
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const SITES = [
    { site: "SITE-011", region: "Region A" },
    { site: "SITE-012", region: "Region A" },
    { site: "SITE-013", region: "Region A" },
    { site: "SITE-014", region: "Region B" },
    { site: "SITE-015", region: "Region B" },
    { site: "SITE-016", region: "Region B" },
    { site: "SITE-017", region: "Region C" },
    { site: "SITE-018", region: "Region C" },
    { site: "SITE-019", region: "Region C" },
    { site: "SITE-020", region: "Region D" },
    { site: "SITE-021", region: "Region D" },
    { site: "SITE-022", region: "Region D" }
];

// Days are numbered 1 to 28. Day 1 is the Monday of week 1.
export const OUTAGES = [
    { site: "SITE-017", day: 2, minutes: 90 },
    { site: "SITE-011", day: 3, minutes: 45 },
    { site: "SITE-021", day: 4, minutes: 50 },
    { site: "SITE-014", day: 5, minutes: 60 },
    { site: "SITE-018", day: 6, minutes: 35 },
    { site: "SITE-012", day: 9, minutes: 70 },
    { site: "SITE-020", day: 10, minutes: 95 },
    { site: "SITE-016", day: 11, minutes: 40 },
    { site: "SITE-019", day: 13, minutes: 55 },
    { site: "SITE-017", day: 16, minutes: 120 },
    { site: "SITE-013", day: 17, minutes: 30 },
    { site: "SITE-014", day: 18, minutes: 50 },
    { site: "SITE-022", day: 20, minutes: 65 },
    { site: "SITE-012", day: 22, minutes: 40 },
    { site: "SITE-014", day: 23, minutes: 310 },
    { site: "SITE-018", day: 24, minutes: 85 },
    { site: "SITE-015", day: 25, minutes: 260 },
    { site: "SITE-014", day: 26, minutes: 95 },
    { site: "SITE-021", day: 27, minutes: 140 }
];

export const TICKETS = [
    { id: "TKT-1028", site: "SITE-017", openedDay: 2, cause: "Transmission link" },
    { id: "TKT-1029", site: "SITE-011", openedDay: 3, cause: "Planned work" },
    { id: "TKT-1030", site: "SITE-021", openedDay: 4, cause: "Power supply" },
    { id: "TKT-1031", site: "SITE-014", openedDay: 5, cause: "Hardware" },
    { id: "TKT-1032", site: "SITE-018", openedDay: 7, cause: "Planned work" },
    { id: "TKT-1033", site: "SITE-012", openedDay: 9, cause: "Power supply" },
    { id: "TKT-1034", site: "SITE-020", openedDay: 10, cause: "Transmission link" },
    { id: "TKT-1035", site: "SITE-016", openedDay: 11, cause: "Planned work" },
    { id: "TKT-1036", site: "SITE-019", openedDay: 13, cause: "Hardware" },
    { id: "TKT-1037", site: "SITE-017", openedDay: 16, cause: "Transmission link" },
    { id: "TKT-1038", site: "SITE-013", openedDay: 17, cause: "Planned work" },
    { id: "TKT-1039", site: "SITE-014", openedDay: 18, cause: "Hardware" },
    { id: "TKT-1040", site: "SITE-022", openedDay: 20, cause: "Power supply" },
    { id: "TKT-1041", site: "SITE-012", openedDay: 23, cause: "Planned work" },
    { id: "TKT-1042", site: "SITE-014", openedDay: 23, cause: "Power supply" },
    { id: "TKT-1043", site: "SITE-018", openedDay: 24, cause: "Hardware" },
    { id: "TKT-1044", site: "SITE-014", openedDay: 26, cause: "Transmission link" },
    { id: "TKT-1045", site: "SITE-021", openedDay: 27, cause: "Power supply" }
];

/* ------------------------------------------------------------------ */
/* 2. Calculations                                                      */
/* ------------------------------------------------------------------ */

const sum = (list, pick) => list.reduce((total, item) => total + pick(item), 0);
const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const weekOf = (day) => Math.ceil(day / DAYS_PER_WEEK);
const dayLabel = (day) => DAY_NAMES[(day - 1) % DAYS_PER_WEEK];
const regionOf = (site) => SITES.find((s) => s.site === site).region;

export const REGIONS = Array.from(new Set(SITES.map((s) => s.region)));

// Availability = 100 x (1 - total downtime / total time), over all time in scope.
const availability = (downtime, total) => round2(100 * (1 - downtime / total));

// One row per site per day: the synthetic table demo_site_daily.
export const SITE_DAILY = SITES.reduce((rows, { site, region }) => {
    for (let day = 1; day <= WEEKS * DAYS_PER_WEEK; day += 1) {
        rows.push({
            site,
            region,
            week: weekOf(day),
            day,
            minutesInScope: MINUTES_PER_DAY,
            downtime: sum(OUTAGES.filter((o) => o.site === site && o.day === day), (o) => o.minutes)
        });
    }
    return rows;
}, []);

// A ticket matches an outage at the same site if it was opened that day or the next day.
const ticketFor = (row) =>
    TICKETS.find((t) => t.site === row.site && t.openedDay >= row.day && t.openedDay <= row.day + 1) || null;

const weeklyRows = (region, week) => {
    const rows = SITE_DAILY.filter((r) => r.region === region && r.week === week);
    const downtime = sum(rows, (r) => r.downtime);
    const total = sum(rows, (r) => r.minutesInScope);
    return { region, week, downtime, total, availability: availability(downtime, total) };
};

export const pct = (n) => `${n.toFixed(2)}%`;
export const mins = (n) => `${n.toLocaleString("en-GB")} min`;
const points = (a, b) => `${Math.abs(round2(a - b)).toFixed(2)} percentage points`;
const listOf = (items) =>
    items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

// Question 1: every region, every week.
export const weeklyByRegion = REGIONS.reduce((rows, region) => {
    for (let week = 1; week <= WEEKS; week += 1) rows.push(weeklyRows(region, week));
    return rows;
}, []);

// Outages last week, each with its matching ticket or null.
const lastWeekOutages = SITE_DAILY
    .filter((r) => r.week === LAST_WEEK && r.downtime > 0)
    .map((r) => ({ ...r, ticket: ticketFor(r) }));

// Question 2: the sites with the most downtime last week.
const TOP_N = 5;
export const topSites = SITES
    .map(({ site, region }) => {
        const rows = lastWeekOutages.filter((o) => o.site === site);
        return {
            site,
            region,
            downtime: sum(rows, (o) => o.downtime),
            noTicket: sum(rows.filter((o) => !o.ticket), (o) => o.downtime),
            tickets: rows.filter((o) => o.ticket).map((o) => o.ticket.id)
        };
    })
    .filter((s) => s.downtime > 0)
    .sort((a, b) => b.downtime - a.downtime)
    .slice(0, TOP_N);

// Question 3: one region, last week against the week before.
const FOCUS_REGION = "Region B";
export const focusWeeks = weeklyByRegion.filter((r) => r.region === FOCUS_REGION && r.week >= LAST_WEEK - 1);
export const focusOutages = lastWeekOutages
    .filter((o) => o.region === FOCUS_REGION)
    .sort((a, b) => a.day - b.day);

// The strip at the top of the section: 28 days at one site.
const STRIP_SITE = "SITE-015";
const stripDays = SITE_DAILY
    .filter((r) => r.site === STRIP_SITE)
    .map((r) => ({ day: r.day, downtime: r.downtime, up: r.downtime === 0 }));
const stripDown = stripDays.filter((d) => !d.up);
export const strip = {
    site: STRIP_SITE,
    days: stripDays,
    upCount: stripDays.length - stripDown.length,
    downCount: stripDown.length,
    downMinutes: sum(stripDown, (d) => d.downtime)
};

/* ------------------------------------------------------------------ */
/* 3. Walkthrough                                                       */
/* ------------------------------------------------------------------ */

const RULES = {
    availability: {
        name: "Availability formula",
        text: "Availability is the share of time a site was up: 100 × (1 − total downtime / total time). Add up the minutes first, then divide once."
    },
    period: {
        name: "Meaning of “last week”",
        text: `Use the latest complete week in the data. In this demo that is week ${LAST_WEEK}.`
    },
    match: {
        name: "Matching a ticket to downtime",
        text: "A ticket matches when it is for the same site and was opened on the day of the outage or the day after."
    },
    gap: {
        name: "Coverage gap",
        text: "Downtime with no matching ticket is a coverage gap. Report it. Never guess its cause."
    }
};

export const STEPS = [
    { key: "plan", title: "Plan (JSON)", why: "A structured plan can be checked before any query runs." },
    { key: "rules", title: "Retrieved rules", why: "The agents use written definitions, so nobody has to trust the model’s memory." },
    { key: "sql", title: "Generated SQL", why: "The query produces the figures, and anyone can read how." },
    { key: "table", title: "Result table", why: "This is the only data the written answer may use." },
    { key: "chart", title: "Chart", why: "A picture shows the pattern faster than rows of numbers." },
    { key: "answer", title: "Written answer", why: "Plain language for the reader, with each figure traced to its source." },
    { key: "followups", title: "Suggested follow-ups", why: "Good next questions keep the context and save the user from starting again." }
];

const Q1 = "Show weekly availability by region for the last four weeks.";
const Q2 = "Which sites had the most downtime last week, and did they have a ticket?";
const Q3 = "Why did availability drop in Region B last week?";

const weeklySql = (where) => `SELECT
  region,
  week_no,
  SUM(downtime_min) AS downtime_min,
  SUM(minutes_in_scope) AS total_min,
  ROUND(100 * (1 - 1.0 * SUM(downtime_min)
    / SUM(minutes_in_scope)), 2) AS availability_pct
FROM demo_site_daily
WHERE ${where}
GROUP BY region, week_no
ORDER BY region, week_no;`;

/* Question 1 */
const buildQ1 = () => {
    const last = weeklyByRegion.filter((r) => r.week === LAST_WEEK);
    const lowest = last.reduce((a, b) => (b.availability < a.availability ? b : a));
    const before = weeklyByRegion.find((r) => r.region === lowest.region && r.week === LAST_WEEK - 1);
    const others = weeklyByRegion.filter((r) => r.region !== lowest.region);
    const floor = others.reduce((a, b) => (b.availability < a.availability ? b : a));
    const direction = lowest.availability < before.availability ? "down" : "up";
    return {
        id: "weekly",
        question: Q1,
        plan: {
            dataset: "availability",
            intent: "trend",
            measure: "availability_pct",
            group_by: ["region", "week_no"],
            period: { from_week: 1, to_week: WEEKS },
            steps: ["get_rules", "write_sql", "run_sql", "explain", "plot", "suggest"]
        },
        rules: [RULES.availability],
        sql: [weeklySql(`week_no BETWEEN 1 AND ${WEEKS}`)],
        tables: [{
            caption: `Weekly availability by region. The query returns ${weeklyByRegion.length} rows, shown here with one column per week.`,
            columns: ["Region", ...Array.from({ length: WEEKS }, (_, i) => `Week ${i + 1}`)],
            rows: REGIONS.map((region) => [
                region,
                ...weeklyByRegion.filter((r) => r.region === region).map((r) => pct(r.availability))
            ])
        }],
        chart: { type: "weekly" },
        answer: [
            `${lowest.region} had the lowest availability last week, at ${pct(lowest.availability)}. That is ${direction} ${points(lowest.availability, before.availability)} from ${pct(before.availability)} the week before.`,
            `The other regions stayed at or above ${pct(floor.availability)} in all ${WEEKS} weeks.`
        ],
        trace: [
            { figure: pct(lowest.availability), source: `Result table, ${lowest.region}, week ${LAST_WEEK}` },
            { figure: pct(before.availability), source: `Result table, ${before.region}, week ${before.week}` },
            { figure: points(lowest.availability, before.availability), source: "Difference between the two figures above" },
            { figure: pct(floor.availability), source: `Lowest value in the other rows: ${floor.region}, week ${floor.week}` }
        ],
        followups: [
            { text: Q3, id: "why" },
            { text: Q2, id: "sites" },
            { text: "Show the same view by site for one region." }
        ]
    };
};

/* Question 2 */
const buildQ2 = () => {
    const top = topSites[0];
    const covered = topSites.filter((s) => s.noTicket === 0);
    const gaps = topSites.filter((s) => s.noTicket > 0);
    return {
        id: "sites",
        question: Q2,
        plan: {
            dataset: ["availability", "tickets"],
            intent: "rank_and_match",
            measure: "downtime_min",
            group_by: ["site_id"],
            period: { week: LAST_WEEK },
            limit: TOP_N,
            steps: ["get_rules", "write_sql", "run_sql", "explain", "plot", "suggest"]
        },
        rules: [RULES.period, RULES.match, RULES.gap],
        sql: [`WITH matched AS (
  SELECT
    d.site_id, d.region, d.day_no, d.downtime_min,
    MIN(t.ticket_id) AS ticket_id
  FROM demo_site_daily AS d
  LEFT JOIN demo_tickets AS t
    ON t.site_id = d.site_id
    AND t.opened_day_no BETWEEN d.day_no AND d.day_no + 1
  WHERE d.week_no = ${LAST_WEEK} AND d.downtime_min > 0
  GROUP BY d.site_id, d.region, d.day_no, d.downtime_min
)
SELECT
  site_id,
  region,
  SUM(downtime_min) AS total_downtime_min,
  SUM(CASE WHEN ticket_id IS NULL
    THEN downtime_min ELSE 0 END) AS no_ticket_min,
  STRING_AGG(ticket_id, ', ') AS tickets
FROM matched
GROUP BY site_id, region
ORDER BY total_downtime_min DESC
LIMIT ${TOP_N};`],
        tables: [{
            caption: `Sites with the most downtime in week ${LAST_WEEK}.`,
            columns: ["Site", "Region", "Downtime", "Without a ticket", "Matching tickets"],
            rows: topSites.map((s) => [
                s.site, s.region, mins(s.downtime), mins(s.noTicket), s.tickets.length ? s.tickets.join(", ") : "None"
            ])
        }],
        chart: { type: "sites" },
        answer: [
            `${top.site} in ${top.region} had the most downtime last week, at ${mins(top.downtime)}. ${top.tickets.length ? `It has matching tickets: ${listOf(top.tickets)}.` : "It has no matching ticket."}`,
            `${covered.length} of the top ${topSites.length} sites have a matching ticket for all their downtime. ${gaps.map((s) => `${s.site} does not: ${mins(s.noTicket)} have no matching ticket.`).join(" ")}`
        ],
        trace: [
            { figure: mins(top.downtime), source: `Result table, ${top.site}, Downtime` },
            { figure: `${covered.length} of ${topSites.length}`, source: "Rows where Without a ticket is 0 min" },
            ...gaps.map((s) => ({ figure: mins(s.noTicket), source: `Result table, ${s.site}, Without a ticket` }))
        ],
        followups: [
            { text: Q3, id: "why" },
            { text: Q1, id: "weekly" },
            { text: "Which of these sites also had downtime in earlier weeks?" }
        ]
    };
};

/* Question 3 */
const buildQ3 = () => {
    const [before, last] = focusWeeks;
    const withTicket = focusOutages.filter((o) => o.ticket);
    const gaps = focusOutages.filter((o) => !o.ticket);
    const total = sum(focusOutages, (o) => o.downtime);
    const gapMinutes = sum(gaps, (o) => o.downtime);
    const gapShare = Math.round((100 * gapMinutes) / total);
    return {
        id: "why",
        question: Q3,
        plan: {
            dataset: ["availability", "tickets"],
            intent: "explain_change",
            measure: "availability_pct",
            filter: { region: FOCUS_REGION },
            period: { week: LAST_WEEK, compare_to_week: LAST_WEEK - 1 },
            steps: ["get_rules", "write_sql", "run_sql", "explain", "plot", "suggest"]
        },
        rules: [RULES.availability, RULES.period, RULES.match, RULES.gap],
        sql: [
            weeklySql(`region = '${FOCUS_REGION}'
  AND week_no BETWEEN ${LAST_WEEK - 1} AND ${LAST_WEEK}`),
            `SELECT
  d.site_id,
  d.day_no,
  d.downtime_min,
  MIN(t.ticket_id) AS ticket_id,
  MIN(t.cause) AS recorded_cause
FROM demo_site_daily AS d
LEFT JOIN demo_tickets AS t
  ON t.site_id = d.site_id
  AND t.opened_day_no BETWEEN d.day_no AND d.day_no + 1
WHERE d.region = '${FOCUS_REGION}'
  AND d.week_no = ${LAST_WEEK}
  AND d.downtime_min > 0
GROUP BY d.site_id, d.day_no, d.downtime_min
ORDER BY d.day_no;`
        ],
        tables: [
            {
                caption: `Table 1. ${FOCUS_REGION}, last week and the week before.`,
                columns: ["Week", "Downtime", "Time in scope", "Availability"],
                rows: focusWeeks.map((w) => [`Week ${w.week}`, mins(w.downtime), mins(w.total), pct(w.availability)])
            },
            {
                caption: `Table 2. Outages in ${FOCUS_REGION}, week ${LAST_WEEK}. Day numbers are shown as weekdays.`,
                columns: ["Site", "Day", "Downtime", "Ticket", "Recorded cause"],
                rows: focusOutages.map((o) => [
                    o.site, dayLabel(o.day), mins(o.downtime), o.ticket ? o.ticket.id : "None", o.ticket ? o.ticket.cause : "Not known"
                ])
            }
        ],
        chart: { type: "days" },
        answer: [
            `Availability in ${FOCUS_REGION} fell from ${pct(before.availability)} to ${pct(last.availability)}, a drop of ${points(before.availability, last.availability)}. Downtime rose from ${mins(before.downtime)} to ${mins(last.downtime)}.`,
            `Tickets explain part of it: ${listOf(withTicket.map((o) => `${mins(o.downtime)} at ${o.site} on ${dayLabel(o.day)} (${o.ticket.id}, recorded cause: ${o.ticket.cause.toLowerCase()})`))}.`
        ],
        callout: {
            title: "Coverage gap",
            text: `${gaps.map((o) => `${o.site} was down for ${mins(o.downtime)} on ${dayLabel(o.day)} with no matching ticket.`).join(" ")} That is ${gapShare}% of the region’s downtime last week. The data does not show why it happened, so the Assistant says so and does not guess.`
        },
        trace: [
            { figure: `${pct(before.availability)} and ${pct(last.availability)}`, source: "Table 1, Availability" },
            { figure: points(before.availability, last.availability), source: "Difference between the two figures above" },
            { figure: `${mins(before.downtime)} and ${mins(last.downtime)}`, source: "Table 1, Downtime" },
            { figure: listOf(focusOutages.map((o) => mins(o.downtime))), source: "Table 2, Downtime" },
            { figure: `${gapShare}%`, source: `${mins(gapMinutes)} without a ticket, divided by ${mins(total)} in Table 2` }
        ],
        followups: [
            { text: Q2, id: "sites" },
            { text: Q1, id: "weekly" },
            { text: "List all downtime without a ticket for the last four weeks." }
        ]
    };
};

export const questions = [buildQ1(), buildQ2(), buildQ3()];

/* ------------------------------------------------------------------ */
/* 4. Charts: the same rows as the tables                               */
/* ------------------------------------------------------------------ */

export const charts = {
    weekly: {
        title: "Weekly availability by region (%)",
        series: REGIONS.map((region) => ({
            name: region,
            points: weeklyByRegion.filter((r) => r.region === region).map((r) => ({ week: r.week, value: r.availability }))
        }))
    },
    sites: {
        title: `Downtime by site, week ${LAST_WEEK} (minutes)`,
        rows: topSites.map((s) => ({
            label: `${s.site}, ${s.region}`,
            total: s.downtime,
            noTicket: s.noTicket
        }))
    },
    days: {
        title: `${FOCUS_REGION}: downtime by day, week ${LAST_WEEK} (minutes)`,
        columns: DAY_NAMES.map((label, i) => {
            const day = (LAST_WEEK - 1) * DAYS_PER_WEEK + i + 1;
            const rows = focusOutages.filter((o) => o.day === day);
            return {
                label,
                total: sum(rows, (o) => o.downtime),
                noTicket: sum(rows.filter((o) => !o.ticket), (o) => o.downtime),
                sites: listOf(rows.map((o) => o.site))
            };
        })
    }
};

/* ------------------------------------------------------------------ */
/* 5. Written content                                                   */
/* ------------------------------------------------------------------ */

export const intro = {
    heading: "Featured Case Study: Network Availability Assistant",
    note: "Generalised design case study. It does not document any employer's or client's system, and all data shown is synthetic.",
    oneLine: "Ask about network availability and trouble tickets in plain language, and get a checked answer with the table, chart and explanation behind it.",
    summary: [
        {
            label: "Problem",
            text: "Telecom operations teams commonly track availability (how much of the time cell sites are up) and trouble tickets (incidents raised when something breaks). The data usually sits in separate datasets. So “why did availability drop last week?” means writing SQL (the language used to query databases), joining data, making charts and writing a summary."
        },
        {
            label: "Why it is hard",
            text: "A generic chatbot can state a wrong number with confidence, and a wrong number leads to a wrong decision."
        },
        {
            label: "Who it is for",
            text: "Network engineers, operations managers and people who write service reports."
        }
    ],
    agentic: "The Assistant is an agentic AI system: several AI agents, each with one job, work through a question step by step."
};

export const architecture = [
    {
        id: "input", n: 1, name: "Input checks", lines: ["Input", "checks"],
        purpose: "Confirms who is asking, and screens the text for prompt injection (hidden instructions meant to trick the model) and unsafe content.",
        input: "The user’s question and sign-in.",
        output: "A screened question, or a clear refusal.",
        guards: "A message that tells the model to ignore its rules."
    },
    {
        id: "orchestrator", n: 2, name: "Orchestrator", lines: ["Orchestrator"],
        purpose: "Holds the state, runs the agents in order and streams progress to the user.",
        input: "The screened question and the conversation so far.",
        output: "A finished answer, with each step visible.",
        guards: "One failed step that silently spoils the steps after it."
    },
    {
        id: "planner", n: 3, name: "Planner agent", lines: ["Planner", "agent"],
        purpose: "Turns the question into a structured plan with dataset, intent, period and steps.",
        input: "The question and recent context.",
        output: "A plan in JSON, a structured text format that code can check.",
        guards: "Answering a different question from the one asked."
    },
    {
        id: "knowledge", n: 4, name: "Knowledge retrieval (RAG)", lines: ["Knowledge", "retrieval"],
        purpose: "Brings back the relevant definitions, formulas and rules. This is retrieval-augmented generation (RAG): look it up first, then write.",
        input: "The plan and the user’s words.",
        output: "A short list of rules that apply to this question.",
        guards: "The model using its own idea of what “availability” means."
    },
    {
        id: "sql", n: 5, name: "SQL agent", lines: ["SQL", "agent"],
        purpose: "Writes the query. A guard allows only read-only queries on approved data.",
        input: "The plan and the retrieved rules.",
        output: "One checked, read-only query.",
        guards: "A query that changes data or reads something it should not."
    },
    {
        id: "warehouse", n: 6, name: "Data warehouse", lines: ["Data", "warehouse"],
        purpose: "Runs the query. Every figure in the answer starts here.",
        input: "The checked query.",
        output: "Rows of results, or an empty result.",
        guards: "Figures made up by a language model."
    },
    {
        id: "analysis", n: 7, name: "Analysis agent", lines: ["Analysis", "agent"],
        purpose: "Explains the result using only the returned data.",
        input: "The result rows and the rules.",
        output: "A short written answer whose figures can be traced.",
        guards: "A confident explanation that the data does not support."
    },
    {
        id: "plotter", n: 8, name: "Plotter agent", lines: ["Plotter", "agent"],
        purpose: "Picks and builds the chart.",
        input: "The same result rows as the analysis agent.",
        output: "A chart that suits the question, such as a trend or a ranking.",
        guards: "A chart that disagrees with the table."
    },
    {
        id: "followup", n: 9, name: "Follow-up agent", lines: ["Follow-up", "agent"],
        purpose: "Suggests next questions and keeps the context.",
        input: "The question, the plan and the answer.",
        output: "A few next questions the data can answer.",
        guards: "Losing the region or period when the user asks “and the week before?”"
    },
    {
        id: "evaluation", n: 10, name: "Evaluation and feedback", lines: ["Evaluation and feedback"],
        purpose: "Answers are evaluated, and human feedback is reviewed before it is used.",
        input: "Questions, answers and user feedback.",
        output: "Quality findings and reviewed corrections.",
        guards: "Quality getting worse without anyone noticing."
    }
];

export const architectureAlt = "Flow of the Assistant. A question passes the input checks and reaches the orchestrator. The orchestrator calls the planner agent, knowledge retrieval, SQL agent, analysis agent, plotter agent and follow-up agent in order. The SQL agent sends its query to the data warehouse, and the rows come back. The finished answer goes to evaluation and feedback. Only reviewed feedback goes back into knowledge retrieval.";

export const exampleTech = ["Python", "SQL", "Google Gemini", "Vector database", "BigQuery", "Docker", "Cloud Run"];

export const quality = [
    {
        risk: "A wrong number",
        caught: "Figures come from the query, never from the model. A check compares each number in the text with the result rows.",
        sees: "The answer beside its table and SQL. If a number cannot be traced, the text is held back and the table is shown."
    },
    {
        risk: "The wrong dataset",
        caught: "The plan names its dataset, and the choice is checked against the user’s words and the definitions.",
        sees: "The dataset and period used, stated with the answer."
    },
    {
        risk: "An unsafe query",
        caught: "A guard reads the SQL before it runs. Only read-only queries on approved data pass.",
        sees: "A short message that the request cannot be run. No data is changed."
    },
    {
        risk: "Missing knowledge",
        caught: "Retrieval finds no rule that is close enough to the question.",
        sees: "A note that no definition was found, and a request for one."
    },
    {
        risk: "Empty data",
        caught: "The row count is checked before the analysis agent writes anything.",
        sees: "“No data for this period”, with the filters used. No chart and no guess."
    },
    {
        risk: "An unclear question",
        caught: "The planner finds more than one valid reading, and the context does not settle it.",
        sees: "One short question back, such as “Do you mean downtime or tickets?”"
    }
];

/* The "average of averages" example. The figures are calculated, as above. */
const exampleSites = [
    { name: "Site X", detail: "in scope for 7 days", total: 7 * MINUTES_PER_DAY, downtime: 504 },
    { name: "Site Y", detail: "in scope for 1 day", total: MINUTES_PER_DAY, downtime: 720 }
].map((s) => ({ ...s, availability: availability(s.downtime, s.total) }));
const exampleTotal = sum(exampleSites, (s) => s.total);
const exampleDown = sum(exampleSites, (s) => s.downtime);

export const averageExample = {
    caption: "Synthetic example: two sites with different time in scope.",
    columns: ["Site", "Downtime", "Time in scope", "Availability"],
    rows: [
        ...exampleSites.map((s) => [`${s.name} (${s.detail})`, mins(s.downtime), mins(s.total), pct(s.availability)]),
        ["Both, from total minutes", mins(exampleDown), mins(exampleTotal), pct(availability(exampleDown, exampleTotal))]
    ],
    note: `Averaging the two percentages gives ${pct(round2(sum(exampleSites, (s) => s.availability) / exampleSites.length))}, which is wrong. Adding up the minutes first gives ${pct(availability(exampleDown, exampleTotal))}, which is right.`
};

export const decisions = [
    {
        title: "The model does not own the numbers",
        problem: "A language model can write a figure that looks right and is not.",
        choice: "Queries produce every figure, and checks trace each one back to a result row.",
        tradeoff: "This takes extra engineering, and some answers are held back.",
        lesson: "Let the model explain numbers. Do not let it create them."
    },
    {
        title: "The same word can mean different things",
        problem: "“Outage” or “priority” can apply to more than one dataset.",
        choice: "Use the user’s words first, then the context, then ask one short question.",
        tradeoff: "Sometimes the user has to answer a question before getting a result.",
        lesson: "One short question costs less than a precise answer to the wrong question."
    },
    {
        title: "One agent per job, not one pipeline per data source",
        problem: "Copying the whole pipeline for each new dataset feels quick at first.",
        choice: "Keep one planner, one SQL agent and one analysis agent. Describe each dataset in the knowledge base.",
        tradeoff: "Shared agents need clear inputs and outputs, and a change to one needs wider testing.",
        lesson: "Duplicated pipelines cost more and drift apart."
    },
    {
        title: "Averages of averages are wrong",
        problem: "Averaging site percentages gives a small amount of time the same weight as a large one.",
        choice: "Availability = 100 × (1 − total downtime / total time), over all time in scope.",
        tradeoff: "The query has to go back to the minutes. It cannot reuse percentages that are already summarised.",
        lesson: "Store the parts of a ratio, and divide once at the end.",
        example: true
    },
    {
        title: "User feedback is input, not truth",
        problem: "A correction from a user can be mistaken, or true only for one case.",
        choice: "Review corrections before they influence answers.",
        tradeoff: "Improvements arrive more slowly, and someone has to do the review.",
        lesson: "Collect feedback widely. Apply it carefully."
    },
    {
        title: "An honest “no data” beats a confident guess",
        problem: "Models tend to fill silence with something that sounds likely.",
        choice: "Check for empty results before writing, and state what was searched.",
        tradeoff: "The Assistant sometimes looks less capable than a chatbot that always replies.",
        lesson: "People keep using a tool that tells them when it does not know."
    }
];

export const delivery = [
    { title: "Discover", text: "Collect the real questions people ask, and agree what each term means." },
    { title: "Model the knowledge", text: "Write definitions, formulas and rules in a form that can be searched." },
    { title: "Build the agents", text: "Give each agent one job, with a clear input and output." },
    { title: "Ground and guard", text: "Tie answers to retrieved rules and returned data. Block unsafe input and queries." },
    { title: "Test", text: "Use synthetic data and golden questions, which are questions with known correct answers." },
    { title: "Package and deploy", text: "Build a container, a portable package of the app, and deploy it to a managed cloud service." },
    { title: "Release safely", text: "Go to a test environment first, with a way to roll back." },
    { title: "Improve", text: "Use feedback, quality and cost to decide what to change next." }
];

export const glossary = [
    { term: "Agentic AI", what: "AI that plans and takes several steps towards a goal, not only one reply.", role: "The Assistant plans, looks up rules, queries, explains and plots." },
    { term: "Multi-agent system", what: "Several AI agents that each do one part of a task.", role: "Planning, SQL, analysis, plotting and follow-ups each have their own agent." },
    { term: "Orchestrator", what: "The part that decides which agent runs, in what order and with what information.", role: "It holds the state and streams progress to the user." },
    { term: "Planner-executor", what: "A pattern where one step makes the plan and later steps carry it out.", role: "The planner writes the JSON plan, and the other agents follow it." },
    { term: "RAG", what: "Retrieval-augmented generation: find relevant text first, then let the model use it.", role: "It brings definitions, formulas and rules to the agents." },
    { term: "Embeddings", what: "Lists of numbers that represent meaning, so similar texts sit close together.", role: "They let the Assistant compare a question with its stored rules." },
    { term: "Semantic search", what: "Search by meaning, not only by exact words.", role: "It finds the availability rule even when the user writes “uptime”." },
    { term: "Text-to-SQL", what: "Turning a plain-language question into a database query.", role: "This is the SQL agent’s job." },
    { term: "Structured output", what: "Model output in a fixed format, such as JSON, that code can check.", role: "The planner’s plan is structured output." },
    { term: "Tool calling", what: "A model asking software to do something, such as run a query.", role: "Agents reach the warehouse and the chart builder through tools, not directly." },
    { term: "Context engineering", what: "Choosing what information a model sees at each step.", role: "Each agent gets only the rules, rows and history it needs." },
    { term: "Grounding", what: "Tying an answer to a source that can be checked.", role: "The written answer may use only the returned rows and retrieved rules." },
    { term: "Hallucination", what: "Confident model output that is not true.", role: "It is the main risk that the number checks are there to catch." },
    { term: "Guardrails", what: "Checks that limit what an AI system can accept or do.", role: "They screen the input and block queries that are not read-only." },
    { term: "Prompt injection", what: "Text written to make a model ignore its instructions.", role: "The input checks screen for it before any agent runs." },
    { term: "Human-in-the-loop", what: "A person reviews or approves part of the process.", role: "People review feedback before it can influence answers." },
    { term: "LLM evaluation", what: "Measuring how good a large language model’s answers are.", role: "Answers are evaluated so that a drop in quality is noticed." },
    { term: "Golden set", what: "A fixed list of test questions with known correct answers.", role: "The Assistant is tested against it before each change is released." },
    { term: "Observability", what: "Being able to see what a system did and why.", role: "Each step is recorded, so a wrong answer can be followed back to its cause." },
    { term: "MTTR", what: "Mean time to repair: the average time taken to fix a fault.", role: "Not used directly in this case study. It is a related measure that ticket data could support." },
    { term: "Availability", what: "The share of time a site or service is up.", role: "It is the main measure the Assistant reports." },
    { term: "NOC", what: "Network operations centre: the team that watches a network and responds to faults.", role: "Not a part of the Assistant. A NOC is a typical place where these questions come up." }
];

export const nextWork = {
    label: "Planned personal work",
    note: "None of this exists yet.",
    items: [
        { title: "A small public version", text: "The same idea on synthetic data, with an open evaluation suite, so anyone can run the test questions and see the results." },
        { title: "Tools through an MCP server", text: "After that, expose its tools through a Model Context Protocol (MCP) server. MCP is an open standard that lets AI applications use outside tools." }
    ]
};
