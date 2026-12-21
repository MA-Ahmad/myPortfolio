import { Activity } from 'lib/github-contributions';
import { PROFILE } from 'data/profile';
import { formatDay } from 'lib/dates';
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount
} from './contribution-graph';
import { DayTooltip } from './day-tooltip';

export function GitHubContributionGraph({ contributions }: { contributions: Activity[] }) {
  if (contributions.length === 0) {
    return null;
  }

  return (
    <DayTooltip contributions={contributions}>
      <figure>
        <ContributionGraph
          className="mx-auto gap-4 py-4"
          data={contributions}
          blockSize={12}
          blockMargin={2}
          blockRadius={0}
          aria-label="GitHub Contributions Graph"
        >
          <ContributionGraphCalendar
            className="px-4 [&_[data-slot=month-labels]]:text-muted-foreground"
            aria-hidden
          >
            {({ activity, dayIndex, weekIndex }) => (
              <ContributionGraphBlock
                activity={activity}
                dayIndex={dayIndex}
                weekIndex={weekIndex}
              />
            )}
          </ContributionGraphCalendar>

          <ContributionGraphFooter className="px-4 text-sm">
            <ContributionGraphTotalCount>
              {({ totalCount }) => (
                <figcaption className="text-pretty tabular-nums">
                  {totalCount.toLocaleString('en-US')} contributions,{' '}
                  {formatDay(contributions[0].date)} –{' '}
                  {formatDay(contributions[contributions.length - 1].date)}.
                  Source:{' '}
                  <a
                    href={PROFILE.githubUrl}
                    className="link-underline font-normal text-foreground hover:text-foreground"
                    target="_blank"
                    rel="noopener"
                  >
                    GitHub
                  </a>
                  .
                </figcaption>
              )}
            </ContributionGraphTotalCount>

            <ContributionGraphLegend aria-hidden />
          </ContributionGraphFooter>
        </ContributionGraph>
      </figure>
    </DayTooltip>
  );
}
