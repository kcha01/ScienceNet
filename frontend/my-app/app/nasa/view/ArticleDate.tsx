const dateFormatter = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long" });

// Creation date of an article, formatted in Polish.
export function ArticleDate({ value }: { value: string }) {
  return (
    <time dateTime={value} className="text-sm text-zinc-500 dark:text-zinc-400">
      {dateFormatter.format(new Date(value))}
    </time>
  );
}
