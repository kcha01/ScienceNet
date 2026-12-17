import type { ReactNode } from "react";
import { PhotoPlaceholder, PhotoPreview } from "./PhotoPreview";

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
    return <PhotoPlaceholder />;
  }
}

export function createArticleMedia(imageUrl: string | null): ArticleMedia {
  return imageUrl ? new PhotoMedia(imageUrl) : new MissingMedia();
}
