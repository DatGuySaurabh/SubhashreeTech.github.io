# Subhashree Sahu — Peach & Blush Computational Biology Portfolio

Personal portfolio for **Subhashree Sahu**, Computational Biologist with 3+ years (3 years 3 months) across clinical oncology genomics (**4baseCare**, Bengaluru), single-cell & spatial transcriptomics (`10x Chromium/Visium`, `Seurat`, `Scanpy`, `Harmony`), bulk RNA-seq (`DESeq2`, `edgeR`, `limma`), `WGS/WES/cfDNA` variant calling, `ATAC-seq`, `ONT` long-read analysis, and reproducible `Nextflow`/`Docker`/`AWS` pipelines.

## Design System & Architecture

Zero-build static portfolio engineered for GitHub Pages (`https://datguysaurabh.github.io/SubhashreeTech.github.io/`) combining **Peach & Blush Pastel**, **Swiss Minimalism**, **Scientific Editorial** pacing, and **shadcn/ui** component grammar:

- **Light Tokens**: `#FFF9F6`, `#FCEEE9`, `#FFFFFF`, `#E9A99B`, `#F3C6B8`, `#F5DCE0`, `#F8E1D7`, `#F7EBDD`, `#34302F`, `#77706E`, `#EDE1DC`.
- **Dark Tokens**: `#211D1D`, `#2B2425`, `#332A2B`, `#E9A99B`, `#DFAEAE`, `#F8EFEB`, `#BBAEAA`, `#493B3B`.
- **Typography**: `Plus Jakarta Sans` (headings), `Inter` (body), `IBM Plex Mono` (technical metadata).
- `index.html` — Semantic HTML5 document, anti-FOUC OS-aware theme bootstrap, and JSON-LD structured data.
- `styles.css` — Centralized design tokens, responsive Bento Grid & vertical career timeline, thin borders, `10px–16px` radii, and `prefers-reduced-motion` support.
- `app.js` — Linked **Single-Cell Explorer** (`UMAP`/`t-SNE`/`PCA`/`Trajectory`, `Harmony`, feature gene overlays, zoom/pan, contours, tour, cell inspector) + **Expression Workbench** (`Volcano`, `Violin`, `Scaling`, `Heatmap`), reference-traced **India Research Journey Map** (10 stops across separated `Experience`, `Teaching`, `Education`, and `Honors` tracks), **10 interactive case studies**, **120-tool 6-domain Bento skill matrix**, and `⌘K` command palette.
- `404.html` & `site.webmanifest` — Relative-path GitHub Pages project-site compatibility.
- `assets/` — Fine-line DNA hero illustrations (`hero-dna-light.jpg`, `hero-dna-dark.jpg`), theme-aware India state border overlays (`india-states-light.png`, `india-states-dark.png`), `favicon.svg`, and PNG icons.

## Local Preview

```sh
python3 -m http.server 8081
```

Open `http://localhost:8081`.
