
# [01.mojtabast.com](https://01.mojtabast.com/)

Personal blog by Mojtaba Espari Pour.

## Development

Requires Node.js 20.9+.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm start       # serve out/ locally
```


## Writing posts

Each post is a folder in `content/posts/` holding `index.md` or `index.mdx`, plus any images it uses:

~~~md
---
title: Post title
date: '2026-12-16'
summary: Shown on the home page, in meta description and RSS.
path: '/post-url'
---

![Alt text](image-next-to-the-post.png)

```jsx{2,4-5}
// numbers in {} highlight those lines
```
~~~
