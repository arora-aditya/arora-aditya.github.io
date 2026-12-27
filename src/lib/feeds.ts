import { XMLParser } from 'fast-xml-parser';
import staticReading from '../assets/data/reading.json';
import type { BlogPost, BookItem, ReadingData } from '../types/site';

const BLOG_RSS_URL = 'https://blogs.arora-aditya.com/rss.xml';
const BOOK_RSS_URL = 'https://blogs.arora-aditya.com/book-rss.xml';
const FETCH_TIMEOUT_MS = 8000;

const xmlParser = new XMLParser({
  ignoreAttributes: true,
  parseTagValue: false,
  trimValues: true,
  processEntities: true,
  isArray: (tagName) => tagName === 'item',
});

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

interface StaticBookEntry {
  title: string;
  author: string;
  link?: string;
  year?: string;
}

interface StaticReadingSection {
  title: string;
  books: StaticBookEntry[];
}

interface RawRssItem {
  title?: unknown;
  link?: unknown;
  pubDate?: unknown;
  description?: unknown;
  'dc:creator'?: unknown;
  creator?: unknown;
  author?: unknown;
  published?: unknown;
  currently_reading?: unknown;
  upcoming?: unknown;
}

const FALLBACK_POSTS: BlogPost[] = [
  {
    title: 'Chess',
    link: 'https://blogs.arora-aditya.com/chess/',
    pubDate: 'Tue, 05 Oct 2021 15:22:29 GMT',
    formattedDate: 'October 5, 2021',
    year: '2021',
    description:
      'Playing chess on the daily! Take a look at the last 10 games I played on Lichess',
  },
  {
    title: 'Going vegan - for (atleast) a month',
    link: 'https://blogs.arora-aditya.com/going-vegan-part-one/',
    pubDate: 'Mon, 31 May 2021 10:10:29 GMT',
    formattedDate: 'May 31, 2021',
    year: '2021',
    description: 'My experience transitioning to veganism so far',
  },
  {
    title: 'Fragility of Life',
    link: 'https://blogs.arora-aditya.com/fragility-of-life/',
    pubDate: 'Sat, 16 May 2020 10:10:29 GMT',
    formattedDate: 'May 16, 2020',
    year: '2020',
    description: 'Some thoughts on things and stuff',
  },
  {
    title: 'My Personal Guide to Leetcode',
    link: 'https://blogs.arora-aditya.com/guide-to-leetcode/',
    pubDate: 'Fri, 01 May 2020 13:22:29 GMT',
    formattedDate: 'May 1, 2020',
    year: '2020',
    description:
      'How to start out preparing for technical interviews with Leetcode',
  },
  {
    title: 'Advent Of Code 2019',
    link: 'https://blogs.arora-aditya.com/advent-of-code-2019/',
    pubDate: 'Wed, 01 Jan 2020 01:00:00 GMT',
    formattedDate: 'January 1, 2020',
    year: '2020',
    description:
      'My first time participating in the annual programming contest filled w/ challenges to help save Christmas',
  },
];

function cleanText(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }

  let text = String(value);

  // Strip stray CDATA wrappers if any remain
  text = text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');

  // Strip HTML tags
  text = text.replace(/<[^>]*>/g, ' ');

  // Decode common HTML/XML entities
  text = text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'");

  return text.replace(/\s+/g, ' ').trim();
}

function isTrueFlag(value: unknown): boolean {
  return cleanText(value).toLowerCase() === 'true';
}

function parsePubDate(rawDate: string): {
  timestamp: number;
  formattedDate: string;
  year: string;
} {
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return {
      timestamp: 0,
      formattedDate: rawDate,
      year: '',
    };
  }

  return {
    timestamp: parsed.getTime(),
    formattedDate: dateFormatter.format(parsed),
    year: String(parsed.getUTCFullYear()),
  };
}

async function fetchRssItems(url: string): Promise<RawRssItem[]> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: {
      Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} fetching ${url}`);
  }

  const xml = await response.text();
  const parsed = xmlParser.parse(xml) as {
    rss?: { channel?: { item?: RawRssItem | RawRssItem[] } };
  };

  const rawItems = parsed?.rss?.channel?.item;
  if (!rawItems) {
    return [];
  }

  return Array.isArray(rawItems) ? rawItems : [rawItems];
}

export async function getWritingPosts(): Promise<BlogPost[]> {
  try {
    const rawItems = await fetchRssItems(BLOG_RSS_URL);

    const posts = rawItems
      .map((item) => {
        const title = cleanText(item.title);
        const link = cleanText(item.link);
        const pubDate = cleanText(item.pubDate);
        const description = cleanText(item.description);
        const { timestamp, formattedDate, year } = parsePubDate(pubDate);

        return {
          timestamp,
          post: {
            title,
            link,
            pubDate,
            formattedDate,
            year,
            description,
          } satisfies BlogPost,
        };
      })
      .filter(({ post }) => Boolean(post.title && post.link))
      .sort((a, b) => b.timestamp - a.timestamp)
      .map(({ post }) => post);

    return posts.length > 0 ? posts : FALLBACK_POSTS;
  } catch {
    return FALLBACK_POSTS;
  }
}

function buildReadingDataFromStatic(
  currentlyReading: BookItem[],
  reviewed: BookItem[],
  read: BookItem[],
  wantToRead: BookItem[],
  seenTitles: Set<string>,
): ReadingData {
  const sections = staticReading as StaticReadingSection[];

  for (const section of sections) {
    const sectionKey = section.title.trim().toLowerCase();

    for (const entry of section.books ?? []) {
      const title = cleanText(entry.title);
      const author = cleanText(entry.author);
      const link = cleanText(entry.link) || undefined;

      if (!title) continue;

      const normalizedTitle = title.toLowerCase();
      if (seenTitles.has(normalizedTitle)) continue;
      seenTitles.add(normalizedTitle);

      if (sectionKey === 'currently reading') {
        currentlyReading.push({
          title,
          author,
          link,
          shelf: 'currently_reading',
        });
      } else if (sectionKey === 'want to read') {
        wantToRead.push({
          title,
          author,
          link,
          shelf: 'want_to_read',
        });
      } else if (sectionKey === 'recommendations') {
        if (link) {
          reviewed.push({ title, author, link, shelf: 'reviewed' });
        } else {
          read.push({ title, author, shelf: 'read' });
        }
      } else {
        const year = cleanText(entry.year) || undefined;
        read.push({
          title,
          author,
          ...(link ? { link } : {}),
          ...(year ? { year } : {}),
          shelf: 'read',
        });
      }
    }
  }

  const sortedRead = [...read].sort((a, b) => Number(b.year || 0) - Number(a.year || 0));

  const allCount =
    currentlyReading.length +
    reviewed.length +
    sortedRead.length +
    wantToRead.length;

  return {
    currentlyReading,
    reviewed,
    read: sortedRead,
    wantToRead,
    allCount,
  };
}

export async function getReadingData(): Promise<ReadingData> {
  const currentlyReading: BookItem[] = [];
  const reviewed: BookItem[] = [];
  const read: BookItem[] = [];
  const wantToRead: BookItem[] = [];
  const seenTitles = new Set<string>();

  try {
    const rawItems = await fetchRssItems(BOOK_RSS_URL);

    for (const item of rawItems) {
      const title = cleanText(item.title);
      if (!title) continue;

      const normalizedTitle = title.toLowerCase();
      if (seenTitles.has(normalizedTitle)) continue;
      seenTitles.add(normalizedTitle);

      const author = cleanText(
        item['dc:creator'] ?? item.creator ?? item.author,
      );
      const link = cleanText(item.link) || undefined;
      const pubDate = cleanText(item.pubDate);
      const { year } = parsePubDate(pubDate);

      const isCurrentlyReading = isTrueFlag(item.currently_reading);
      const isUpcoming = isTrueFlag(item.upcoming);
      const isPublished = isTrueFlag(item.published);

      if (isCurrentlyReading) {
        currentlyReading.push({
          title,
          author,
          shelf: 'currently_reading',
        });
      } else if (isUpcoming) {
        wantToRead.push({
          title,
          author,
          shelf: 'want_to_read',
        });
      } else if (isPublished) {
        reviewed.push({
          title,
          author,
          ...(link ? { link } : {}),
          shelf: 'reviewed',
          ...(year ? { year } : {}),
        });
      } else {
        read.push({
          title,
          author,
          shelf: 'read',
          ...(year ? { year } : {}),
        });
      }
    }
  } catch {
    // Gracefully fall back to static reading.json below
  }

  return buildReadingDataFromStatic(
    currentlyReading,
    reviewed,
    read,
    wantToRead,
    seenTitles,
  );
}
