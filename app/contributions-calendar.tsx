type ContributionDay = {
  date: string;
  level: number;
};

type ContributionData = {
  days: ContributionDay[];
  weeks: ContributionDay[][];
  monthLabels: { month: string; week: number }[];
  yearTotal: number | null;
  year: number;
};

const profileUrl = "https://github.com/JBOOK26";
const contributionsUrl = "https://github.com/users/JBOOK26/contributions";

async function fetchYearContributions(year: number, throughDate: string) {
  const response = await fetch(
    `${contributionsUrl}?to=${throughDate}`,
    {
      headers: { "User-Agent": "my-portfolio-contributions-calendar" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!response.ok) {
    const body = await response.text();
    const pageTitle = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
    throw new Error(
      `GitHub returned status ${response.status} for ${year} at ${response.url}${pageTitle ? ` (${pageTitle})` : ""}.`,
    );
  }

  return response.text();
}

function parseYearContributions(html: string) {
  const days = new Map<string, number>();

  for (const match of html.matchAll(/<td\b[^>]*>/g)) {
    const date = match[0].match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = match[0].match(/\bdata-level="([0-4])"/)?.[1];

    if (date && level !== undefined) {
      days.set(date, Number(level));
    }
  }

  return days;
}

function getContributionData(
  yearPages: Map<number, string>,
  now: Date,
): ContributionData {
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const year = today.getUTCFullYear();
  const rangeStart = new Date(today);
  rangeStart.setUTCDate(rangeStart.getUTCDate() - 364);

  const calendarStart = new Date(rangeStart);
  calendarStart.setUTCDate(calendarStart.getUTCDate() - calendarStart.getUTCDay());

  const calendarEnd = new Date(today);
  calendarEnd.setUTCDate(calendarEnd.getUTCDate() + (6 - calendarEnd.getUTCDay()));

  const yearDays = new Map<number, Map<string, number>>();
  for (const [pageYear, html] of yearPages) {
    yearDays.set(pageYear, parseYearContributions(html));
  }

  const weeks: ContributionDay[][] = [];
  const monthLabels: ContributionData["monthLabels"] = [];
  const days: ContributionDay[] = [];

  for (
    let weekStart = new Date(calendarStart), week = 0;
    weekStart <= calendarEnd;
    weekStart.setUTCDate(weekStart.getUTCDate() + 7), week += 1
  ) {
    const currentWeek: ContributionDay[] = [];
    for (let day = 0; day < 7; day += 1) {
      const date = new Date(weekStart);
      date.setUTCDate(date.getUTCDate() + day);
      const dateString = date.toISOString().slice(0, 10);
      const level = yearDays.get(date.getUTCFullYear())?.get(dateString) ?? 0;
      const contributionDay = { date: dateString, level };

      currentWeek.push(contributionDay);
      if (date >= rangeStart && date <= today) {
        if (date.getUTCDate() === 1) {
          monthLabels.push({ month: date.toLocaleString("en", { month: "short", timeZone: "UTC" }), week });
        }
        if (!yearDays.get(date.getUTCFullYear())?.has(dateString)) {
          throw new Error(`GitHub contribution data is missing ${dateString}.`);
        }
        days.push(contributionDay);
      }
    }

    weeks.push(currentWeek);
  }

  const currentYearHtml = yearPages.get(year);
  const summary = currentYearHtml
    ?.match(/<h2[^>]*id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/)?.[1]
    ?.replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const totalMatch = summary?.match(
    new RegExp(`^([\\d,]+)\\s+contributions?\\s+in\\s+${year}$`, "i"),
  );

  if (days.length !== 365) {
    throw new Error("GitHub contribution data did not include the full date range.");
  }

  // Reserve two columns for each label and keep the final label within the grid.
  const visibleMonthLabels: ContributionData["monthLabels"] = [];
  for (const label of monthLabels) {
    const week = Math.min(label.week, weeks.length - 2);
    const previous = visibleMonthLabels.at(-1);
    if (!previous || week - previous.week >= 2) {
      visibleMonthLabels.push({ ...label, week });
    }
  }

  return {
    days,
    weeks,
    monthLabels: visibleMonthLabels,
    yearTotal: totalMatch ? Number(totalMatch[1].replaceAll(",", "")) : null,
    year,
  };
}

function ContributionSection({ data }: { data: ContributionData | null }) {
  return (
    <section
      className="section-wrap section-block contribution-section"
      id="activity"
      aria-labelledby="activity-title"
    >
      <div className="section-heading heading-row">
        <div>
          <p className="section-kicker">MY GITHUB ACTIVITY</p>
          <h2 id="activity-title">
            GitHub <span className="muted-heading">contributions.</span>
          </h2>
        </div>
        <p className="heading-aside">
          A look at my contributions over the past year, updated from GitHub.
        </p>
      </div>

      <div className="contribution-card">
        {data ? (
          <>
            <div className="contribution-summary">
              <div>
                <strong>Contribution activity</strong>
                <p>{data.yearTotal === null ? "The past 365 days" : `${data.yearTotal.toLocaleString()} contributions in ${data.year} · Past 365 days shown`}</p>
              </div>
              <a href={profileUrl} target="_blank" rel="noopener noreferrer">
                View GitHub profile
              </a>
            </div>

            <div className="contribution-scroll" tabIndex={0} role="region" aria-label="Scrollable GitHub contribution calendar">
              <div className="contribution-calendar">
                <div className="contribution-days-labels" aria-hidden="true">
                  <span>Mon</span><span>Wed</span><span>Fri</span>
                </div>
                <div className="contribution-chart">
                  <div
                    className="contribution-months"
                    style={{ gridTemplateColumns: `repeat(${data.weeks.length}, 12px)` }}
                    aria-hidden="true"
                  >
                    {data.monthLabels.map(({ month, week }) => (
                      <span key={`${month}-${week}`} style={{ gridColumn: `${week + 1} / span 2` }}>
                        {month}
                      </span>
                    ))}
                  </div>
                  <div
                    className="contribution-grid"
                    role="img"
                    aria-label="GitHub contribution activity over the past 365 days. The color of each square indicates the level of activity."
                    style={{ gridTemplateColumns: `repeat(${data.weeks.length}, 12px)` }}
                  >
                    {data.weeks.flatMap((week) =>
                      week.map(({ date, level }) => {
                        const isInRange = date >= data.days[0].date && date <= data.days[data.days.length - 1].date;
                        const description = level === 0
                          ? `${date}: no contributions`
                          : `${date}: contribution activity level ${level} of 4`;

                        return (
                          <span
                            key={date}
                            className={`contribution-day contribution-level-${level}${isInRange ? "" : " contribution-day-outside"}`}
                            title={isInRange ? description : undefined}
                          />
                        );
                      }),
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="contribution-footer">
              <span className="contribution-refresh">Updated hourly</span>
              <div className="contribution-legend" aria-label="Contribution activity legend">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((level) => (
                  <span key={level} className={`contribution-day contribution-level-${level}`} aria-hidden="true" />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        ) : (
          <div className="contribution-unavailable">
            <p>GitHub activity is unavailable right now.</p>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              View contributions on GitHub
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default async function ContributionsCalendar() {
  let data: ContributionData | null = null;

  try {
    const now = new Date();
    const currentYear = now.getUTCFullYear();
    const previousYear = currentYear - 1;
    const today = now.toISOString().slice(0, 10);
    const [currentHtml, previousHtml] = await Promise.all([
      fetchYearContributions(currentYear, today),
      fetchYearContributions(previousYear, `${previousYear}-12-31`),
    ]);

    data = getContributionData(
      new Map([
        [currentYear, currentHtml],
        [previousYear, previousHtml],
      ]),
      now,
    );
  } catch (error) {
    console.error("Failed to load the GitHub contribution calendar.", error);
  }

  return <ContributionSection data={data} />;
}
