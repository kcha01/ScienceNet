const dateFormatter = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long", timeZone: "UTC" });

// Creation date of an article, formatted in Polish.
export function ArticleDate({ value }: { value: string }) {
  return (
    <time dateTime={value} className="font-mono text-sm text-muted">
      {dateFormatter.format(new Date(value))}
    </time>
  );
}
