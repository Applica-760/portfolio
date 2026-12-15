# Overview

This is the portfolio site itself.<br>
Built with React + TypeScript and deployed on GitHub Pages.<br>
It features a custom Markdown renderer and a carefully considered component architecture.

<br>

# Design Highlights

## Clean Separation of Content and Logic

All work content is managed as `.md` / `.ts` files under `src/contents/`, with nothing hardcoded into UI components.<br>
To publish a new project, I register it in `works.content.ts` and add Japanese and English Markdown files. The UI components stay the same.

## Rich Content Authoring with a Custom MarkdownRenderer

Each work page's content is written in Markdown files and rendered by `MarkdownRenderer`.<br>
Standard Markdown syntax makes content creation straightforward and flexible.
Additionally, custom elements allow link cards and image layouts to be embedded directly in content files.



<br>

# Directory Structure

```
src/
├── app/
│   ├── App.tsx              # Root with MantineProvider / RouterProvider
│   ├── LanguageLayout.tsx   # Validate the URL language and set the HTML language
│   └── routes.tsx           # Language-aware routing based on /:lang
├── components/
│   ├── common/              # Footer
│   ├── profile/             # Hero, Links, and Education
│   ├── works/               # Shared Works and Experience components
│   └── ui/                  # Shared UI components
├── contents/
│   ├── types.ts             # Shared types including LocalizedContent<T>
│   ├── hero.content.ts      # Name, fields, and social links
│   ├── links.content.ts     # Collect link cards by language
│   ├── featuredLinks.ts     # Homepage links in display order
│   ├── education.content.ts # Education (ja/en)
│   ├── works.content.ts     # Works and Experience metadata (ja/en)
│   └── works/               # Detailed content for each work
├── hooks/
│   └── useContent.ts        # Read content in the language specified by the URL
└── pages/
```

<br>

# Links

<linkcard-container>

<linkcard url="https://github.com/Applica-760/portfolio"
title="Portfolio GitHub Repository"
description=""
image="https://assets.st-note.com/production/uploads/images/24127642/rectangle_large_type_2_802007386bb75d9db15a6dd2880e2584.jpg"></linkcard>

</linkcard-container>
