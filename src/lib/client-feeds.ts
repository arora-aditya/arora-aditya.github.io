import type { BlogPost, BookItem, ReadingData } from '../types/site';

const BLOG_RSS_URL = 'https://blogs.arora-aditya.com/rss.xml';
const BOOK_RSS_URL = 'https://blogs.arora-aditya.com/book-rss.xml';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

let cachedReadingPromise: Promise<ReadingData | null> | null = null;
let cachedWritingPromise: Promise<BlogPost[] | null> | null = null;

function cleanText(raw: string | null | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getTagText(parent: Element, tagName: string): string {
  const el = parent.getElementsByTagName(tagName)[0];
  return cleanText(el?.textContent);
}

export function goodreadsSearchUrl(title: string, author: string): string {
  const query = author ? `${title} by ${author}` : title;
  return `https://www.goodreads.com/search?q=${encodeURIComponent(query)}`;
}

export function fetchLiveReadingData(staticReadBooks: BookItem[]): Promise<ReadingData | null> {
  if (!cachedReadingPromise) {
    cachedReadingPromise = (async () => {
      try {
        const res = await fetch(BOOK_RSS_URL, { cache: 'no-cache' });
        if (!res.ok) return null;
        const xmlText = await res.text();
        const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
        if (doc.querySelector('parsererror')) return null;

        const currentlyReading: BookItem[] = [];
        const reviewed: BookItem[] = [];
        const read: BookItem[] = [];
        const wantToRead: BookItem[] = [];
        const seen = new Set<string>();

        for (const item of Array.from(doc.getElementsByTagName('item'))) {
          const title = getTagText(item, 'title');
          if (!title) continue;
          const key = title.toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);

          const author =
            getTagText(item, 'dc:creator') || getTagText(item, 'creator') || getTagText(item, 'author');
          const link = getTagText(item, 'link') || undefined;
          const pubDate = getTagText(item, 'pubDate');
          const parsedDate = new Date(pubDate);
          const year = Number.isNaN(parsedDate.getTime()) ? undefined : String(parsedDate.getUTCFullYear());

          const isCurrent = getTagText(item, 'currently_reading').toLowerCase() === 'true';
          const isUpcoming = getTagText(item, 'upcoming').toLowerCase() === 'true';
          const isPublished = getTagText(item, 'published').toLowerCase() === 'true';

          if (isCurrent) {
            currentlyReading.push({ title, author, shelf: 'currently_reading' });
          } else if (isUpcoming) {
            wantToRead.push({ title, author, shelf: 'want_to_read' });
          } else if (isPublished) {
            reviewed.push({ title, author, ...(link ? { link } : {}), shelf: 'reviewed', ...(year ? { year } : {}) });
          } else {
            read.push({ title, author, shelf: 'read', ...(year ? { year } : {}) });
          }
        }

        for (const entry of staticReadBooks) {
          const key = entry.title.toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);
          read.push(entry);
        }

        const sortedRead = [...read].sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
        return {
          currentlyReading,
          reviewed,
          read: sortedRead,
          wantToRead,
          allCount: currentlyReading.length + reviewed.length + sortedRead.length + wantToRead.length,
        };
      } catch {
        return null;
      }
    })();
  }
  return cachedReadingPromise;
}

export function fetchLiveWritingPosts(): Promise<BlogPost[] | null> {
  if (!cachedWritingPromise) {
    cachedWritingPromise = (async () => {
      try {
        const res = await fetch(BLOG_RSS_URL, { cache: 'no-cache' });
        if (!res.ok) return null;
        const xmlText = await res.text();
        const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
        if (doc.querySelector('parsererror')) return null;

        const posts = Array.from(doc.getElementsByTagName('item'))
          .map((item) => {
            const title = getTagText(item, 'title');
            const link = getTagText(item, 'link');
            const pubDate = getTagText(item, 'pubDate');
            const description = getTagText(item, 'description');
            const parsed = new Date(pubDate);
            const timestamp = Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime();
            const formattedDate = Number.isNaN(parsed.getTime()) ? pubDate : dateFormatter.format(parsed);
            const year = Number.isNaN(parsed.getTime()) ? '' : String(parsed.getUTCFullYear());
            return { timestamp, post: { title, link, pubDate, formattedDate, year, description } };
          })
          .filter(({ post }) => Boolean(post.title && post.link))
          .sort((a, b) => b.timestamp - a.timestamp)
          .map(({ post }) => post);

        return posts.length > 0 ? posts : null;
      } catch {
        return null;
      }
    })();
  }
  return cachedWritingPromise;
}
