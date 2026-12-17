import type { ReactNode } from "react";
import { PhotoPreview } from "./PhotoPreview";

// Polymorphic media of an article: every subclass renders itself
// in its own way, so the card never checks which kind it holds.
export abstract class ArticleMedia {
  abstract render(title: string): ReactNode;
}

class PhotoMedia extends ArticleMedia {
  private readonly src: string;

  constructor(src: string) {
    super();
    this.src = src;
  }

  render(title: string): ReactNode {
    return <PhotoPreview src={this.src} title={title} />;
  }
}

class MissingMedia extends ArticleMedia {
  render(): ReactNode {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-lg bg-zinc-100 text-sm text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
        Brak zdjęcia
      </div>
    );
  }
}

export function createArticleMedia(imageUrl: string | null): ArticleMedia {
  return imageUrl ? new PhotoMedia(imageUrl) : new MissingMedia();
}
