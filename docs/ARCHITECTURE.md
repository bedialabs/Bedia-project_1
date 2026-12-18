# BEDIA website architecture

## Routes

- `/` — Home
- `/overview` — Project definition, scope and limitations
- `/research` — Markdown-driven research library
- `/architecture` — Planned system architecture
- `/development` — Chronological development log
- `/experiments` — Experiment and simulation records
- `/software` — Software development
- `/hardware` — Hardware development
- `/validation` — Evidence and validation
- `/resources` — Papers, datasheets and project resources

## Folder structure

```text
bedia-project-website/
├── public/
│   ├── images/
│   └── resources/
├── src/
│   ├── components/       # Shared navigation, footer, cards, status labels
│   ├── content/
│   │   ├── research/     # Markdown articles
│   │   └── templates/    # Reusable documentation templates
│   ├── data/             # Navigation and project metadata
│   ├── pages/            # Route-level page components
│   ├── styles/           # Global design system
│   ├── App.tsx
│   └── main.tsx
├── docs/
└── .github/workflows/
```

## Content model

Markdown frontmatter is the lightweight content source. Content is separate from presentation and is imported by Vite at build time. This is suitable for a portfolio where changes are reviewed and published through Git. It does not provide an in-browser CMS; edits are made as files and committed.

## Evidence discipline

Use `Planned`, `Researching`, `In Development`, `In Testing`, `Validated`, and `Completed` only when supported by the actual state. Label simulation separately from physical experiments. Preserve raw data, test setup, instrument details and limitations with every future validation claim.
