# Speed with many posts

Measured in December 2026 with `node tools/measure.ts 200000`, which fills an empty database and times every page. 200,000 posts in 16,130 topics by 10,000 members, 25 forums, the longest topic with 18,479 replies. One process with Node 22.24 on an Apple M5 Pro, with PostgreSQL 17 and MySQL 8.4 on the same machine in their standard settings.

Time on the server until the page is complete, median of up to six calls after the first one.

| Page | PostgreSQL: Guest | Member | Administrator | MySQL: Guest | Member | Administrator |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| First page | 18 ms | 19 ms | 17 ms | 21 ms | 23 ms | 95 ms |
| Forum | 8.9 ms | 12 ms | 11 ms | 7.2 ms | 9.8 ms | 14 ms |
| Forum, page 200 | 22 ms | 81 ms | 33 ms | 28 ms | 30 ms | 37 ms |
| Topic | 15 ms | 18 ms | 19 ms | 13 ms | 11 ms | 19 ms |
| Longest topic | 46 ms | 81 ms | 46 ms | 40 ms | 40 ms | 59 ms |
| Longest topic, last page | 50 ms | 73 ms | 46 ms | 42 ms | 43 ms | 53 ms |
| Latest | 5.4 ms | 35 ms | 29 ms | 15 ms | 20 ms | 24 ms |
| Members | 13 ms | 18 ms | 18 ms | 14 ms | 20 ms | 20 ms |
| Profile | 12 ms | 19 ms | 10 ms | 16 ms | 19 ms | 21 ms |
| Search, rare word | 5.9 ms | 8.9 ms | 7.7 ms | 5.7 ms | 6.6 ms | 8.0 ms |
| Search, common word | 336 ms | 354 ms | 262 ms | 363 ms | 418 ms | 401 ms |
| Search, two common words | 182 ms | 201 ms | 153 ms | 311 ms | 341 ms | 354 ms |
| Search, common word, newest | 25 ms | 297 ms | 228 ms | 319 ms | 365 ms | 440 ms |
| Search, all filters | 8.1 ms | 16 ms | 19 ms | 542 ms | 607 ms | 703 ms |
| Search, author only | 24 ms | 18 ms | 16 ms | 54 ms | 67 ms | 76 ms |

The statistics for administrators take 5.5 ms with PostgreSQL and 8.9 ms with MySQL. The result for a long period is kept for ten minutes.

## Many visitors at once

Measured later in December 2026, on the same computer with PostgreSQL 17 and the same 200,000 posts, after pages were changed to ask the database fewer questions. Everybody opens the next page as soon as the last one is there. People who read take much longer, so 50 here are many more in a real forum. Half of them are members, and nobody searches.

| At once | Pages a second | Median | 95 of 100 within |
| ---: | ---: | ---: | ---: |
| 20 | 186 | 95 ms | 198 ms |
| 50 | 215 | 243 ms | 292 ms |

The table further up is from before that change. In a direct comparison with PostgreSQL, a topic then took about 6 ms instead of 11 ms, and the first page 7 ms instead of 11 ms.

## What to know

- **One after the other.** The forum answers one page at a time, so everybody waits while the database works on a slow question. That is why everybody can search 20 times a minute at most, and why a search is stopped after five seconds.

- **Artificial texts.** They are made of random syllables. In the measurement the "common word" is in nine of ten posts, which is worse than in real forums. Real texts are longer.
- **Not measured yet:** MariaDB, a database on another machine, and a million posts with these databases. Pages ask the database about 10 to 60 times, one after the other, so a slow network between the two shows on every page.
- **Very common words** are cut off: the newest 10,000 matches are sorted and counted, and the page says so. Words of one or two letters are only found as whole words.
- **The first call** after a start can take longer, because the database is read from the disk.
- **Earlier numbers** in this place, with a million posts, were measured with SQLite, which Denofy no longer uses.
