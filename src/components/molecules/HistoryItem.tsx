import type { StoreEntry } from '@/store/IndexedDB';

import Button from '@/components/atoms/Button';
import Card from '@/components/atoms/Card';
import Text from '@/components/atoms/Text';
import DeleteIcon from '@/components/atoms/icons/DeleteIcon';
import { calculateStats } from '@/utils/collection';

interface HistoryItemProps {
  className?: string;
  expanded?: boolean;
  item: StoreEntry;
  onDelete?: () => void;
  onDetails?: () => void;
}

const HistoryItem = ({ className, expanded, item, onDelete, onDetails }: HistoryItemProps) => {
  const { falseStartCount, maxTime, meanTime, minTime, sdTime } = calculateStats(item.attempt);
  const stats = [
    { label: 'False starts:', value: falseStartCount },
    { label: 'Mean time:', value: `${meanTime.toFixed(2)} ms` },
    { label: 'Min time:', value: `${Math.trunc(minTime)} ms` },
    { label: 'Max time:', value: `${Math.trunc(maxTime)} ms` },
    { label: 'SD time:', value: `${sdTime.toFixed(2)} ms` },
  ];

  return (
    <div className={className}>
      <Card className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Text as="h2" variant="subheading" className="text-xl! wrap-break-word sm:text-2xl!">
              {item.gameid}
            </Text>
            <Text className="text-sm! opacity-80">{new Date(item.timestamp).toLocaleString()}</Text>
          </div>
          {(onDetails || onDelete) && (
            <div className="flex shrink-0 items-center gap-2">
              {onDetails && (
                <Button
                  aria-expanded={expanded}
                  onClick={onDetails}
                  variant="headless"
                  className="rounded-full border border-app-border px-3 py-1 text-base font-semibold text-app-label transition hover:bg-app-hover"
                >
                  {expanded ? 'Hide details' : 'Details'}
                </Button>
              )}
              {onDelete && (
                <Button
                  aria-label="Delete attempt"
                  onClick={onDelete}
                  variant="headless"
                  className="flex size-11 items-center justify-center rounded-xl border border-app-danger-border bg-app-danger-surface text-app-danger transition hover:bg-app-danger-hover"
                >
                  <DeleteIcon className="size-6! text-app-danger!" />
                </Button>
              )}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {stats.map(({ label, value }, index) => (
            <div
              key={label}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-app-raised-border bg-app-raised px-2 py-2.5 text-center ${
                index === stats.length - 1
                  ? 'col-span-2 flex-row justify-between px-4 text-left sm:col-span-1 sm:col-start-2 sm:flex-col sm:justify-center sm:px-2 sm:text-center lg:col-start-auto'
                  : ''
              }`}
            >
              <Text as="span" className="text-sm! font-extrabold! tracking-tight! text-app-ink! sm:text-base!">
                {label}
              </Text>
              <Text as="span" className="text-sm! font-extrabold! tracking-tight! text-app-ink! sm:text-base!">
                {value}
              </Text>
            </div>
          ))}
        </div>
      </Card>
      {expanded && (
        <Card className="mx-3 rounded-t-none border-t-0 px-3! sm:mx-8">
          {item.attempt.map((trial, idx) => (
            <div key={idx} className="flex flex-col">
              <div className="flex items-center px-2">
                <Text variant="subheading" className="w-8">
                  {idx + 1}.
                </Text>
                {trial.falseStart ? (
                  <Text>FALSE START</Text>
                ) : (
                  <div className="flex w-full justify-between">
                    <Text>
                      Reaction time: <span className="font-semibold">{trial.reactionTimeMs}&nbsp;ms</span>
                    </Text>
                    {item.parent !== 'SimpleReaction' && (
                      <Text>
                        Correct:&nbsp;
                        <span className="font-semibold">{trial.intentMatch ? 'Match' : 'No-match'}</span> |
                        Answered:&nbsp;
                        <span
                          className={`font-semibold ${trial.isCorrect ? 'text-status-success' : 'text-status-error'}`}
                        >
                          {trial.intentMatch == trial.isCorrect ? 'Match' : 'No-match'}
                        </span>
                      </Text>
                    )}
                  </div>
                )}
              </div>
              <div className="my-2 h-0.5 w-full bg-app-divider" />
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};

export default HistoryItem;
