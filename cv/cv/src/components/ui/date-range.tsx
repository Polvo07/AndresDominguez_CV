interface DateRangeProps {
  start: string;
  end: string | null;
  label: string;
}

export function DateRange({ start, end, label }: DateRangeProps) {
  return (
    <div
      className="shrink-0 text-[13px] tabular-nums text-muted-foreground print:leading-none"
      title={
        start === end
          ? `${label}: ${start}`
          : `${label}: ${start} to ${end ?? "Present"}`
      }
    >
      {start === end ? start : `${start} - ${end ?? "Present"}`}
    </div>
  );
}
