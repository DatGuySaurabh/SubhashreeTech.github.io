(function () {
  "use strict";

  var $ = function (q, r) { return (r || document).querySelector(q); };
  var $$ = function (q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); };
  var root = document.documentElement;
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hash(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function randNorm(seed) {
    var u = Math.max(0.0001, hash(seed));
    var v = hash(seed + 19.37);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /* --------------------------------------------------------------------------
   * DATA: RESEARCH PROJECTS & TOOLS (grounded in Sahu_Subhashree_Resume.pdf)
   * ------------------------------------------------------------------------*/
  var PROJECTS = [
    {
      id: "oscc-scrna",
      title: "Double Negative T Cells in OSCC-GB",
      org: "NIBMG · Dissertation",
      cat: "scrna",
      tint: "rose",
      art: "umap",
      k: "Single-cell profiling identifying candidate driver genes in oral squamous cell carcinoma.",
      n: ["scRNA FASTQ", "Seurat QC", "Harmony Integration", ["UMAP / t-SNE", "PCA / JackStraw"], "Driver Genes"],
      nodeDocs: {
        "scRNA FASTQ": "Single-cell transcriptomic reads derived from Gingivo-buccal OSCC-GB tumor microenvironments.",
        "Seurat QC": "Mitochondrial filtering, log-normalisation, and highly variable feature selection in Seurat.",
        "Harmony Integration": "Batch-effect correction aligning multi-sample single-cell datasets across donors.",
        "UMAP / t-SNE": "Non-linear dimensionality reduction resolving Double Negative T-cell subpopulations.",
        "PCA / JackStraw": "Principal component significance evaluation via Elbow and JackStraw diagnostic plots.",
        "Driver Genes": "Differential marker profiling uncovering candidate driver genes linked to OSCC-GB progression."
      },
      p: "Tumor microenvironments in Gingivo-buccal oral squamous cell carcinoma contain rare T-cell subsets masked by donor-level batch effects.",
      o: "Characterise Double Negative T cells in OSCC-GB tumor samples and identify potential driver genes using single-cell transcriptomics.",
      m: "Conducted dissertation research under Prof. Arindam Maitra at NIBMG using Seurat, batch effect correction, UMAP, t-SNE, PCA, Elbow/JackStraw plots, Heatmaps, and Violin plots.",
      r: "Identified candidate driver genes associated with OSCC-GB tumor progression across integrated single-cell cohorts.",
      tags: ["Seurat", "scRNA-seq", "Harmony", "UMAP", "t-SNE", "JackStraw", "Violin Plots"]
    },
    {
      id: "nephropathy-rnaseq",
      title: "Diabetic Nephropathy & Bulk RNA Atlas",
      org: "PdxNucleus LLP",
      cat: "scrna",
      tint: "sage",
      art: "volcano",
      k: "End-to-end analysis across 20–22 RNA-seq cohorts uncovering disease mechanisms.",
      n: ["FastQC / Cutadapt", ["STAR", "HISAT2", "Salmon"], "featureCounts / RSEM", ["DESeq2", "edgeR", "limma"], "Pathway Analysis"],
      nodeDocs: {
        "FastQC / Cutadapt": "Raw read inspection, quality filtering, and adapter trimming across multi-cohort datasets.",
        "STAR": "Splice-aware transcriptomic alignment against the human reference genome.",
        "HISAT2": "Fast graph-based alignment for paired-end expression profiling.",
        "Salmon": "Quasi-mapping transcript isoform quantification for rapid abundance estimation.",
        "featureCounts / RSEM": "Gene-level and expectation-maximization count matrix summarization.",
        "DESeq2": "Negative-binomial differential expression modeling for diabetes nephropathy contrasts.",
        "edgeR": "Empirical Bayes dispersion estimation across replicated cohorts.",
        "limma": "Linear modeling and empirical Bayes moderation for transcriptomic expression.",
        "Pathway Analysis": "Functional enrichment, clustering, and heatmap interpretation of disease mechanisms."
      },
      p: "Uncovering consistent transcriptomic regulation in diabetic nephropathy requires rigorous normalisation across 20–22 heterogeneous RNA-seq datasets.",
      o: "Execute reproducible QC, alignment, quantification, differential expression, and functional pathway enrichment.",
      m: "Analysed bulk RNA-seq diabetes nephropathy samples and 20–22 real-world RNA-seq datasets from raw reads through biological pathway interpretation.",
      r: "Delivered expression signatures, pathway annotations, and multi-cohort heatmaps guiding disease mechanism insights.",
      tags: ["Bulk RNA-seq", "STAR", "HISAT2", "Salmon", "DESeq2", "edgeR", "limma"]
    },
    {
      id: "trimmomatic-opt",
      title: "Trimmomatic Runtime Optimisation",
      org: "Central Univ. of South Bihar",
      cat: "pipelines",
      tint: "peach",
      art: "scaling",
      k: "Evaluating multicore FASTQ adapter trimming throughput across 4-core and 56-core systems.",
      n: ["60 FASTQ Files", "4-Core Benchmark", "56-Core Scaling", "Throughput Profile"],
      nodeDocs: {
        "60 FASTQ Files": "30 paired-end sequencing samples (60 FASTQ files) scaled incrementally to stress I/O and CPU.",
        "4-Core Benchmark": "Baseline workstation execution measuring periodic runtime scaling per batch.",
        "56-Core Scaling": "High-core compute evaluation analysing parallel thread efficiency under Trimmomatic.",
        "Throughput Profile": "Established ~6 minute average runtime profile across evaluated 30-sample configurations."
      },
      p: "Adapter trimming can become an unexpected bottleneck when scaling from pilot studies to large multi-sample NGS cohorts.",
      o: "Benchmark Trimmomatic computational speed across increasing sample counts and compare 4-core vs. 56-core architectures.",
      m: "Designed and ran scaling experiments under Dr. Vijay Kumar Singh at Central University of South Bihar.",
      r: "Quantified periodic runtime growth and ~6-minute average processing profile across 30 samples (60 files).",
      tags: ["Trimmomatic", "HPC Benchmarking", "Linux", "Shell Scripting", "NGS QC"]
    },
    {
      id: "nextflow-omics",
      title: "Nextflow RNA-Seq & Multi-Omics Flows",
      org: "PdxNucleus LLP",
      cat: "pipelines",
      tint: "rose",
      art: "dag",
      k: "Four real-world data-intensive NGS deliveries containerised with Docker & Singularity.",
      n: ["Nextflow Workflow", ["Docker", "Singularity", "Bioconda"], "HPC / AWS Compute", "MultiQC & Heatmaps"],
      nodeDocs: {
        "Nextflow Workflow": "Automated Nextflow RNA-seq orchestration connecting QC, alignment, quantification, and DE.",
        "Docker": "Reproducible containerised execution for cloud and local development.",
        "Singularity": "Secure rootless container runtime for shared HPC servers.",
        "Bioconda": "Pinned bioinformatics package dependency management.",
        "HPC / AWS Compute": "Executed and maintained across in-house HPC servers and AWS environments.",
        "MultiQC & Heatmaps": "Aggregated QC diagnostics, sample clustering, and final publication heatmaps."
      },
      p: "Running custom NGS pipelines manually across diverse multi-omics projects introduces fragile environment drift.",
      o: "Package end-to-end RNA-seq and multi-omics workflows into repeatable Nextflow pipelines on HPC and AWS.",
      m: "Delivered four data-intensive projects using Nextflow while managing and maintaining HPC research servers.",
      r: "Consistent turnaround and reproducible outputs across all four production deliveries.",
      tags: ["Nextflow", "Docker", "Singularity", "Bioconda", "AWS", "MultiQC"]
    },
    {
      id: "atac-fusion",
      title: "ATAC-Seq & STAR-Fusion Profiling",
      org: "PdxNucleus LLP",
      cat: "scrna",
      tint: "sage",
      art: "chromatin",
      k: "Investigating chromatin accessibility, gene fusions, miRNA, and microbial signals.",
      n: ["ATAC / RNA Reads", ["BWA / Bowtie2", "STAR-Fusion"], ["Chromatin Peaks", "Kraken2 / MEGAHIT"], "Multi-Omics View"],
      nodeDocs: {
        "ATAC / RNA Reads": "Multi-modal sequencing inputs spanning open chromatin, non-coding RNA, and fusion transcripts.",
        "BWA / Bowtie2": "Short-read genomic mapping for ATAC-seq accessibility and genomic tracks.",
        "STAR-Fusion": "Chimeric transcript junction discovery for oncogenic fusion detection.",
        "Chromatin Peaks": "Accessible regulatory region profiling integrated with expression patterns.",
        "Kraken2 / MEGAHIT": "Taxonomic classification and de novo contig assembly for metagenomic fractions.",
        "Multi-Omics View": "Joint interpretation across chromatin accessibility, transcriptomics, and IGV inspection."
      },
      p: "Transcriptional abundance alone misses epigenetic chromatin accessibility and structural fusion events.",
      o: "Process ATAC-seq, genomics, non-coding/miRNA, and fusion datasets alongside core RNA-seq cohorts.",
      m: "Executed ATAC-seq chromatin accessibility workflows, STAR-Fusion, IGV validation, and miRNA/ncRNA analyses.",
      r: "Expanded multi-omics integration linking regulatory accessibility to downstream gene expression.",
      tags: ["ATAC-seq", "STAR-Fusion", "Bowtie2", "BWA", "Kraken2", "MEGAHIT", "IGV"]
    },
    {
      id: "chick-embryo",
      title: "Chick Embryo Developmental Staging",
      org: "Sambalpur Univ. · Zoology",
      cat: "foundations",
      tint: "peach",
      art: "embryo",
      k: "Classical embryological characterization mapping every developmental stage.",
      n: ["Blastoderm", "Gastrulation", "Somitogenesis", "Organogenesis", "Stage Atlas"],
      nodeDocs: {
        "Blastoderm": "Early cleavage and area pellucida / area opaca differentiation.",
        "Gastrulation": "Primitive streak formation and germ-layer specification.",
        "Somitogenesis": "Neural tube folding and progressive somite pair emergence.",
        "Organogenesis": "Heart looping, limb bud initiation, and vascular morphogenesis.",
        "Stage Atlas": "Comprehensive morphological documentation grounding developmental biology principles."
      },
      p: "Computational transcriptomics requires deep grounding in real developmental morphology and cellular differentiation.",
      o: "Study and characterise every developmental stage of chick embryogenesis in detail.",
      m: "Completed full morphological staging study during B.Sc. Zoology Honours at Sambalpur University.",
      r: "Built strong classical developmental biology intuition directly informing modern single-cell differentiation work.",
      tags: ["Zoology Honours", "Developmental Biology", "Embryology", "Morphology"]
    }
  ];

  var SKILLS = {
    "Single-Cell & Omics": [
      "Single-Cell RNA-seq", "Seurat", "Harmony", "Bulk RNA-seq",
      "Non-coding RNA & miRNA", "ATAC-seq", "Chromatin Accessibility",
      "Batch Effect Correction", "Differential Gene Expression",
      "Functional Enrichment & Pathway Analysis", "Multiomics Integration"
    ],
    "Alignment & Quantification": [
      "STAR", "HISAT2", "TopHat2", "Bowtie2", "BWA",
      "STAR-Fusion", "RSEM", "Salmon", "featureCounts", "Cufflinks"
    ],
    "DE, Stats & Visualization": [
      "DESeq2", "edgeR", "limma", "R Statistical Computing", "dplyr",
      "UMAP", "t-SNE", "PCA", "Elbow Plots", "JackStraw Plots",
      "Heatmaps", "Violin Plots", "Data Visualization"
    ],
    "QC, Genomics & Micro": [
      "FastQC", "MultiQC", "Trimmomatic", "Cutadapt", "Seqkit",
      "SRA Toolkit", "BamQC", "SAMtools", "bcftools", "VCFtools",
      "IGV", "Variant Calling", "MEGAHIT", "Kraken2"
    ],
    "Workflows, Code & Infra": [
      "Nextflow (RNA-seq)", "Docker", "Singularity", "Bioconda",
      "Python", "C", "Linux & Shell Scripting", "HPC Server Management",
      "AWS", "DBMS & Web Technology", "Excel", "Microsoft PowerPoint"
    ]
  };

  /* --------------------------------------------------------------------------
   * TOAST & CLIPBOARD
   * ------------------------------------------------------------------------*/
  var toastEl = $("#toast");
  var toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(label || "Copied to clipboard");
      }).catch(function () {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(label || "Copied to clipboard");
    } catch (e) {
      showToast("Copy unavailable");
    }
    document.body.removeChild(ta);
  }

  /* --------------------------------------------------------------------------
   * THEME PALETTE, SYSTEM PREFERENCE & SUN/MOON TOGGLE
   * ------------------------------------------------------------------------*/
  var THEME_KEY = "ss-theme";
  var themeBtn = $("#theme-toggle");
  var themeLabel = $("#theme-label");
  var themeColorMeta = $("#theme-color-meta");
  var colorQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var P = {};

  function getSavedTheme() {
    try {
      var s = localStorage.getItem(THEME_KEY);
      return (s === "light" || s === "dark") ? s : null;
    } catch (e) {
      return null;
    }
  }

  function readPalette() {
    var cs = getComputedStyle(root);
    var isDark = root.getAttribute("data-theme") === "dark";
    P = {
      dark: isDark,
      bg: cs.getPropertyValue("--bg").trim() || (isDark ? "#14121D" : "#FAF7F2"),
      surface: cs.getPropertyValue("--surface").trim() || (isDark ? "#1D1A29" : "#FFFFFF"),
      elevated: cs.getPropertyValue("--surface-elevated").trim() || (isDark ? "#262235" : "#F4EFF8"),
      text: cs.getPropertyValue("--text").trim() || (isDark ? "#F6F2FA" : "#1F1D2B"),
      textSecondary: cs.getPropertyValue("--text-secondary").trim() || (isDark ? "#BEB7CE" : "#56526A"),
      textMuted: cs.getPropertyValue("--text-muted").trim() || (isDark ? "#928BA6" : "#7C7791"),
      accent: cs.getPropertyValue("--accent").trim() || (isDark ? "#E9A6BA" : "#9A556B"),
      sage: cs.getPropertyValue("--sage-soft").trim() || (isDark ? "#9EDAC0" : "#73A580"),
      periwinkle: cs.getPropertyValue("--periwinkle-soft").trim() || (isDark ? "#B4BDF8" : "#7E8CE0"),
      peach: cs.getPropertyValue("--peach-soft").trim() || (isDark ? "#F5C0A2" : "#E29578"),
      mauve: cs.getPropertyValue("--mauve-soft").trim() || (isDark ? "#CBB8EA" : "#A589C1"),
      border: cs.getPropertyValue("--border").trim() || (isDark ? "#312B44" : "#E6DFEC")
    };
  }

  var onThemeCallbacks = [];
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    root.style.colorScheme = t;
    if (themeColorMeta) themeColorMeta.setAttribute("content", t === "dark" ? "#14121D" : "#FAF7F2");
    if (themeLabel) themeLabel.textContent = t === "dark" ? "Light" : "Dark";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(t === "dark"));
      themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to Silk Ivory pastel light theme" : "Switch to Midnight Wisteria pastel dark theme");
      themeBtn.setAttribute("title", t === "dark" ? "Switch to Silk Ivory (Light)" : "Switch to Midnight Wisteria (Dark)");
    }
    readPalette();
    onThemeCallbacks.forEach(function (fn) { fn(); });
  }

  var initialSaved = getSavedTheme();
  var systemDark = colorQuery ? colorQuery.matches : false;
  applyTheme(initialSaved || (systemDark ? "dark" : "light"));
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      root.classList.remove("no-theme-transition");
    });
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      showToast(next === "light" ? "Silk Ivory pastel theme active" : "Midnight Wisteria pastel theme active");
    });
  }

  if (colorQuery) {
    var onOSTheme = function (e) {
      if (!getSavedTheme()) applyTheme(e.matches ? "dark" : "light");
    };
    if (typeof colorQuery.addEventListener === "function") colorQuery.addEventListener("change", onOSTheme);
    else if (typeof colorQuery.addListener === "function") colorQuery.addListener(onOSTheme);
  }

  /* --------------------------------------------------------------------------
   * HERO SINGLE-CELL UMAP / t-SNE / PCA / TRAJECTORY MANIFOLD CANVAS
   * ------------------------------------------------------------------------*/
  var umapCanvas = $("#umap-canvas");
  if (umapCanvas) {
    var ux = umapCanvas.getContext("2d");
    var UW = 0, UH = 0, udpr = Math.min(window.devicePixelRatio || 1, 2);
    var projMode = "umap";
    var harmonyOn = true;
    var activeCluster = -1;
    var hoverCell = -1;
    var hoverX = -99, hoverY = -99;

    var CLUSTERS = [
      { name: "DN T-Cells", marker: "CD3E+ / TRAC+", key: "accent", umap: [0.30, 0.34], tsne: [0.28, 0.32], pca: [0.26, 0.68], traj: [0.22, 0.56] },
      { name: "Podocytes", marker: "NPHS2+ / WT1+", key: "periwinkle", umap: [0.70, 0.30], tsne: [0.72, 0.34], pca: [0.74, 0.28], traj: [0.46, 0.30] },
      { name: "Epithelial", marker: "KRT14+ / EPCAM+", key: "sage", umap: [0.54, 0.68], tsne: [0.52, 0.72], pca: [0.52, 0.50], traj: [0.68, 0.44] },
      { name: "Macrophages", marker: "CD68+ / C1QA+", key: "peach", umap: [0.25, 0.72], tsne: [0.24, 0.68], pca: [0.36, 0.34], traj: [0.54, 0.74] },
      { name: "Fibroblasts", marker: "COL1A1+ / DCN+", key: "mauve", umap: [0.76, 0.66], tsne: [0.76, 0.64], pca: [0.68, 0.72], traj: [0.80, 0.68] }
    ];

    var CELLS = [];
    for (var ci = 0; ci < 300; ci++) {
      var cl = ci % 5;
      var cObj = CLUSTERS[cl];
      var batch = ci % 3;
      var jx = randNorm(ci * 1.7 + 3) * 0.055;
      var jy = randNorm(ci * 2.9 + 7) * 0.055;
      var batchDx = (batch - 1) * 0.13;
      var batchDy = (batch === 1 ? -0.09 : 0.06);
      var tAngle = (ci / 300) * Math.PI * 2;
      CELLS.push({
        id: ci,
        cluster: cl,
        batch: batch,
        x: cObj.umap[0] + jx,
        y: cObj.umap[1] + jy,
        batchDx: batchDx,
        batchDy: batchDy,
        umap: [cObj.umap[0] + jx, cObj.umap[1] + jy],
        tsne: [cObj.tsne[0] + jx * 1.15, cObj.tsne[1] + jy * 1.15],
        pca: [cObj.pca[0] + jx * 1.4, cObj.pca[1] + jy * 1.1],
        traj: [cObj.traj[0] + Math.cos(tAngle) * 0.04, cObj.traj[1] + Math.sin(tAngle) * 0.04]
      });
    }

    function clusterColor(key) {
      return P[key] || P.accent;
    }

    function renderLegend() {
      var leg = $("#atlas-legend");
      if (!leg) return;
      leg.innerHTML = CLUSTERS.map(function (c, i) {
        return '<button class="legend-pill' + (activeCluster === i ? " is-active" : "") + '" type="button" data-cluster="' + i + '">' +
          '<i style="background:' + clusterColor(c.key) + '"></i><span>' + esc(c.name) + "</span></button>";
      }).join("");
    }

    var legEl = $("#atlas-legend");
    if (legEl) {
      legEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-cluster]");
        if (!btn) return;
        var idx = Number(btn.dataset.cluster);
        activeCluster = activeCluster === idx ? -1 : idx;
        renderLegend();
        drawUmap(performance.now());
      });
    }

    function sizeUmap() {
      UW = umapCanvas.clientWidth || 560;
      UH = umapCanvas.clientHeight || 310;
      umapCanvas.width = UW * udpr;
      umapCanvas.height = UH * udpr;
      ux.setTransform(udpr, 0, 0, udpr, 0, 0);
    }

    var lastReadout = "";
    function drawUmap(t) {
      var pad = 34;
      var wSpan = UW - pad * 2;
      var hSpan = UH - pad * 2;
      ux.clearRect(0, 0, UW, UH);

      // Soft axis hairlines
      ux.strokeStyle = P.border;
      ux.lineWidth = 1;
      ux.globalAlpha = 0.8;
      ux.beginPath();
      ux.moveTo(pad, pad); ux.lineTo(pad, UH - pad); ux.lineTo(UW - pad, UH - pad);
      ux.stroke();

      ux.fillStyle = P.textSecondary;
      ux.font = '10px "JetBrains Mono", monospace';
      var xLbl = projMode === "umap" ? "UMAP_1" : (projMode === "tsne" ? "tSNE_1" : (projMode === "pca" ? "PC_1 (41.8%)" : "PSEUDOTIME"));
      var yLbl = projMode === "umap" ? "UMAP_2" : (projMode === "tsne" ? "tSNE_2" : (projMode === "pca" ? "PC_2 (18.4%)" : "STATE DENSITY"));
      ux.fillText(xLbl, UW - pad - 68, UH - pad + 16);
      ux.fillText(yLbl, pad + 6, pad + 10);

      // Trajectory backbone curves when in trajectory mode
      if (projMode === "traj") {
        ux.strokeStyle = P.borderStrong || P.border;
        ux.lineWidth = 2;
        ux.setLineDash([5, 5]);
        [[0, 1], [1, 2], [2, 3], [2, 4]].forEach(function (edge) {
          var a = CLUSTERS[edge[0]].traj, b = CLUSTERS[edge[1]].traj;
          ux.beginPath();
          ux.moveTo(pad + a[0] * wSpan, pad + a[1] * hSpan);
          ux.lineTo(pad + b[0] * wSpan, pad + b[1] * hSpan);
          ux.stroke();
        });
        ux.setLineDash([]);
      }

      var closest = -1, bestD = 14;
      for (var i = 0; i < CELLS.length; i++) {
        var cell = CELLS[i];
        var base = cell[projMode] || cell.umap;
        var tx = base[0] + (harmonyOn ? 0 : cell.batchDx);
        var ty = base[1] + (harmonyOn ? 0 : cell.batchDy);
        cell.x += (tx - cell.x) * (prefersReduced ? 1 : 0.14);
        cell.y += (ty - cell.y) * (prefersReduced ? 1 : 0.14);

        var driftX = prefersReduced ? 0 : Math.sin(t * 0.0014 + cell.id) * 1.6;
        var driftY = prefersReduced ? 0 : Math.cos(t * 0.0012 + cell.id * 1.3) * 1.6;
        var px = pad + Math.max(0.04, Math.min(0.96, cell.x)) * wSpan + driftX;
        var py = pad + Math.max(0.05, Math.min(0.95, cell.y)) * hSpan + driftY;

        var d = Math.hypot(hoverX - px, hoverY - py);
        if (d < bestD) { bestD = d; closest = i; }

        var dimmed = activeCluster >= 0 && cell.cluster !== activeCluster;
        ux.globalAlpha = dimmed ? 0.16 : 0.88;
        ux.fillStyle = clusterColor(CLUSTERS[cell.cluster].key);
        ux.beginPath();
        ux.arc(px, py, dimmed ? 2.5 : 3.6, 0, Math.PI * 2);
        ux.fill();
      }
      hoverCell = closest;

      // Cluster labels
      CLUSTERS.forEach(function (c, idx) {
        if (activeCluster >= 0 && activeCluster !== idx) return;
        var center = c[projMode] || c.umap;
        var lx = pad + center[0] * wSpan;
        var ly = pad + center[1] * hSpan - 22;
        ux.globalAlpha = 0.92;
        ux.fillStyle = P.text;
        ux.font = '600 10.5px "JetBrains Mono", monospace';
        ux.textAlign = "center";
        ux.fillText(c.name, lx, ly);
      });
      ux.textAlign = "left";

      // Highlight hovered cell
      var msg = "";
      if (hoverCell >= 0) {
        var hc = CELLS[hoverCell];
        var hcl = CLUSTERS[hc.cluster];
        var hpx = pad + Math.max(0.04, Math.min(0.96, hc.x)) * wSpan;
        var hpy = pad + Math.max(0.05, Math.min(0.95, hc.y)) * hSpan;
        ux.globalAlpha = 1;
        ux.strokeStyle = P.text;
        ux.lineWidth = 1.8;
        ux.beginPath(); ux.arc(hpx, hpy, 7.5, 0, Math.PI * 2); ux.stroke();
        msg = hcl.name.toUpperCase() + " · " + hcl.marker + " · BATCH " + (hc.batch + 1);
      } else if (activeCluster >= 0) {
        var ac = CLUSTERS[activeCluster];
        msg = ac.name.toUpperCase() + " · " + ac.marker + (harmonyOn ? " · HARMONY INTEGRATED" : " · UNCORRECTED");
      } else {
        msg = (harmonyOn ? "HARMONY INTEGRATED" : "RAW UNCORRECTED BATCHES") + " · " + projMode.toUpperCase();
      }

      if (msg !== lastReadout) {
        lastReadout = msg;
        var rEl = $("#atlas-readout");
        if (rEl) rEl.textContent = msg;
      }
      ux.globalAlpha = 1;
    }

    umapCanvas.addEventListener("pointermove", function (e) {
      var r = umapCanvas.getBoundingClientRect();
      hoverX = e.clientX - r.left;
      hoverY = e.clientY - r.top;
      if (prefersReduced) drawUmap(0);
    });
    umapCanvas.addEventListener("pointerleave", function () {
      hoverX = hoverY = -99;
      if (prefersReduced) drawUmap(0);
    });
    umapCanvas.addEventListener("click", function () {
      if (hoverCell >= 0) {
        var cl = CELLS[hoverCell].cluster;
        activeCluster = activeCluster === cl ? -1 : cl;
        renderLegend();
        drawUmap(performance.now());
      }
    });

    $$("[data-proj]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        projMode = btn.dataset.proj;
        $$("[data-proj]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        drawUmap(performance.now());
      });
    });

    var harmonyBtn = $("#harmony-toggle");
    if (harmonyBtn) {
      harmonyBtn.addEventListener("click", function () {
        harmonyOn = !harmonyOn;
        harmonyBtn.classList.toggle("is-active", harmonyOn);
        harmonyBtn.setAttribute("aria-pressed", String(harmonyOn));
        harmonyBtn.textContent = harmonyOn ? "Harmony: On" : "Harmony: Off";
        drawUmap(performance.now());
        showToast(harmonyOn ? "Harmony batch correction applied" : "Showing uncorrected multi-batch shift");
      });
    }

    var resetAtlasBtn = $("#atlas-reset");
    if (resetAtlasBtn) {
      resetAtlasBtn.addEventListener("click", function () {
        projMode = "umap";
        harmonyOn = true;
        activeCluster = -1;
        $$("[data-proj]").forEach(function (b) { b.classList.toggle("is-active", b.dataset.proj === "umap"); });
        if (harmonyBtn) {
          harmonyBtn.classList.add("is-active");
          harmonyBtn.setAttribute("aria-pressed", "true");
          harmonyBtn.textContent = "Harmony: On";
        }
        renderLegend();
        drawUmap(performance.now());
      });
    }

    sizeUmap();
    renderLegend();
    onThemeCallbacks.push(function () { renderLegend(); drawUmap(performance.now()); });
    window.addEventListener("resize", function () { sizeUmap(); drawUmap(performance.now()); });
    (function uLoop(t) {
      drawUmap(t);
      if (!prefersReduced) requestAnimationFrame(uLoop);
    })(0);
  }

  /* --------------------------------------------------------------------------
   * TRANSCRIPTOMICS WORKBENCH (Volcano, Violin, Elbow & Trimmomatic Scaling, Heatmap)
   * ------------------------------------------------------------------------*/
  var wbCanvas = $("#workbench-canvas");
  if (wbCanvas) {
    var wx = wbCanvas.getContext("2d");
    var WW = 0, WH = 0, wdpr = Math.min(window.devicePixelRatio || 1, 2);
    var wbMode = "volcano";
    var wbHoverX = -99, wbHoverY = -99;

    var GENES = [
      { sym: "NPHS2", fc: -3.2, p: 9.4, cls: "down", note: "Podocyte slit diaphragm marker" },
      { sym: "WT1", fc: -2.4, p: 7.2, cls: "down", note: "Glomerular transcription factor" },
      { sym: "SYNPO", fc: -1.9, p: 5.5, cls: "down", note: "Podocyte foot process maintenance" },
      { sym: "TGFB1", fc: 2.9, p: 8.8, cls: "up", note: "Fibrotic progression driver" },
      { sym: "COL4A3", fc: 2.1, p: 6.4, cls: "up", note: "Extracellular matrix remodeling" },
      { sym: "CD3E", fc: 3.4, p: 9.8, cls: "up", note: "OSCC-GB T-cell infiltration" },
      { sym: "NOTCH1", fc: 1.7, p: 4.8, cls: "up", note: "Oral squamous carcinoma signaling" },
      { sym: "MMP9", fc: 2.5, p: 7.1, cls: "up", note: "Matrix metalloproteinase" }
    ];
    for (var gi = 0; gi < 90; gi++) {
      var fc = (hash(gi * 3 + 1) - 0.5) * 6.8;
      var pv = 0.4 + Math.abs(fc) * 1.4 + hash(gi * 5 + 2) * 3.8;
      var cls = (pv > 2.6 && fc > 1.0) ? "up" : ((pv > 2.6 && fc < -1.0) ? "down" : "ns");
      GENES.push({ sym: "G" + (gi + 101), fc: fc, p: Math.min(10.5, pv), cls: cls, note: "Transcriptomic feature" });
    }

    var WB_META = {
      volcano: ["DESEQ2 / EDGER VOLCANO PLOT", "Highlights upregulated (rose) & downregulated (sage) transcripts across disease cohorts."],
      violin: ["SEURAT MARKER VIOLIN DISTRIBUTIONS", "Expression density profiles across Double Negative T-cells, Podocytes, Epithelial & Macrophages."],
      elbow: ["PCA ELBOW VARIANCE & TRIMMOMATIC RUNTIME", "PC variance decay alongside Trimmomatic 30-sample (60 FASTQ) 4-core vs. 56-core runtime profile (~6 min)."],
      heatmap: ["CLUSTERED GENE EXPRESSION HEATMAP", "Z-scored expression across representative marker genes and cohort samples."]
    };

    function sizeWb() {
      WW = wbCanvas.clientWidth || 560;
      WH = wbCanvas.clientHeight || 310;
      wbCanvas.width = WW * wdpr;
      wbCanvas.height = WH * wdpr;
      wx.setTransform(wdpr, 0, 0, wdpr, 0, 0);
    }

    function drawWb() {
      wx.clearRect(0, 0, WW, WH);
      var pad = 48;
      var w = WW - pad * 2, h = WH - pad * 2;
      var titleEl = $("#wb-title"), capEl = $("#wb-caption"), readEl = $("#wb-readout");
      if (titleEl) titleEl.textContent = WB_META[wbMode][0];
      if (capEl) capEl.textContent = WB_META[wbMode][1];

      if (wbMode === "volcano") {
        wx.strokeStyle = P.border; wx.lineWidth = 1;
        wx.strokeRect(pad, pad, w, h);
        // Threshold lines
        var sigY = pad + h * (1 - 2.6 / 11);
        wx.setLineDash([4, 4]);
        wx.strokeStyle = P.accent;
        wx.beginPath(); wx.moveTo(pad, sigY); wx.lineTo(pad + w, sigY); wx.stroke();
        wx.strokeStyle = P.textMuted;
        [-1, 1].forEach(function (fcT) {
          var tx = pad + ((fcT + 4) / 8) * w;
          wx.beginPath(); wx.moveTo(tx, pad); wx.lineTo(tx, pad + h); wx.stroke();
        });
        wx.setLineDash([]);

        var hitG = null, best = 14;
        GENES.forEach(function (g) {
          var gx = pad + ((g.fc + 4) / 8) * w;
          var gy = pad + (1 - g.p / 11) * h;
          var d = Math.hypot(wbHoverX - gx, wbHoverY - gy);
          if (d < best) { best = d; hitG = { g: g, x: gx, y: gy }; }
          wx.globalAlpha = g.cls === "ns" ? 0.35 : 0.88;
          wx.fillStyle = g.cls === "up" ? P.accent : (g.cls === "down" ? P.sage : P.textMuted);
          wx.beginPath(); wx.arc(gx, gy, g.sym.indexOf("G") === 0 ? 3.2 : 5, 0, Math.PI * 2); wx.fill();
          if (g.sym.indexOf("G") !== 0) {
            wx.globalAlpha = 0.9;
            wx.fillStyle = P.text;
            wx.font = '600 9.5px "JetBrains Mono", monospace';
            wx.fillText(g.sym, gx + 7, gy + 3);
          }
        });
        wx.globalAlpha = 1;
        wx.fillStyle = P.textSecondary;
        wx.font = '10px "JetBrains Mono", monospace';
        wx.fillText("log2(Fold Change)", pad + w * 0.42, WH - 16);
        wx.fillText("-log10(padj)", pad + 6, pad - 10);
        if (hitG && readEl) {
          wx.strokeStyle = P.text; wx.lineWidth = 1.6;
          wx.beginPath(); wx.arc(hitG.x, hitG.y, 8, 0, Math.PI * 2); wx.stroke();
          readEl.textContent = hitG.g.sym + " · log2FC " + hitG.g.fc.toFixed(2) + " · " + hitG.g.note;
        } else if (readEl) {
          readEl.textContent = "HOVER GENE LOCUS TO INSPECT FOLD CHANGE";
        }
      } else if (wbMode === "violin") {
        var groups = [
          { lbl: "CD3E (DN T)", col: P.accent, peak: 0.72, spread: 0.16 },
          { lbl: "NPHS2 (Pod)", col: P.periwinkle, peak: 0.64, spread: 0.19 },
          { lbl: "KRT14 (Epi)", col: P.sage, peak: 0.56, spread: 0.22 },
          { lbl: "CD68 (Mac)", col: P.peach, peak: 0.48, spread: 0.17 }
        ];
        var colW = w / groups.length;
        groups.forEach(function (gr, idx) {
          var cx = pad + (idx + 0.5) * colW;
          var maxR = Math.min(44, colW * 0.34);
          wx.beginPath();
          for (var s = 0; s <= 40; s++) {
            var yNorm = s / 40;
            var width = Math.exp(-Math.pow((yNorm - gr.peak) / gr.spread, 2)) * maxR + 3;
            var py = pad + (1 - yNorm) * h;
            if (s === 0) wx.moveTo(cx + width, py); else wx.lineTo(cx + width, py);
          }
          for (var s2 = 40; s2 >= 0; s2--) {
            var yNorm2 = s2 / 40;
            var width2 = Math.exp(-Math.pow((yNorm2 - gr.peak) / gr.spread, 2)) * maxR + 3;
            wx.lineTo(cx - width2, pad + (1 - yNorm2) * h);
          }
          wx.closePath();
          wx.globalAlpha = 0.38; wx.fillStyle = gr.col; wx.fill();
          wx.globalAlpha = 0.95; wx.strokeStyle = gr.col; wx.lineWidth = 2; wx.stroke();
          wx.fillStyle = P.text; wx.beginPath(); wx.arc(cx, pad + (1 - gr.peak) * h, 4, 0, Math.PI * 2); wx.fill();
          wx.font = '10px "JetBrains Mono", monospace'; wx.textAlign = "center";
          wx.fillStyle = P.textSecondary; wx.fillText(gr.lbl, cx, WH - 16);
        });
        wx.textAlign = "left";
        if (readEl) readEl.textContent = "LOG-NORMALISED EXPRESSION ACROSS 4 CLUSTERS";
      } else if (wbMode === "elbow") {
        // Left: PCA Elbow Plot; Right: Trimmomatic 4-core vs 56-core runtime benchmark
        var midX = pad + w * 0.52;
        wx.strokeStyle = P.border; wx.lineWidth = 1;
        wx.strokeRect(pad, pad, w * 0.44, h);
        wx.strokeRect(midX + 16, pad, w * 0.44, h);

        wx.fillStyle = P.text; wx.font = '600 10px "JetBrains Mono", monospace';
        wx.fillText("PCA ELBOW PLOT (SEURAT)", pad + 8, pad - 10);
        wx.fillText("TRIMMOMATIC (30 SAMPLES / 60 FILES)", midX + 20, pad - 10);

        wx.beginPath();
        for (var pc = 1; pc <= 14; pc++) {
          var px = pad + 16 + ((pc - 1) / 13) * (w * 0.44 - 32);
          var varExp = Math.exp(-pc * 0.28) * 0.85 + 0.08;
          var py = pad + (1 - varExp) * (h - 24) + 12;
          if (pc === 1) wx.moveTo(px, py); else wx.lineTo(px, py);
          wx.fillStyle = pc <= 8 ? P.accent : P.textMuted;
          wx.fillRect(px - 2.5, py - 2.5, 5, 5);
        }
        wx.strokeStyle = P.periwinkle; wx.lineWidth = 1.8; wx.stroke();

        // Runtime scaling bars (4-core vs 56-core ~6m)
        var bars = [
          { lbl: "10 Samples", t4: 4.1, t56: 2.1 },
          { lbl: "20 Samples", t4: 7.4, t56: 3.9 },
          { lbl: "30 Samples (60 Files)", t4: 10.8, t56: 6.0 }
        ];
        var bAreaX = midX + 34, bAreaW = w * 0.44 - 52;
        bars.forEach(function (b, idx) {
          var bx = bAreaX + idx * (bAreaW / 3);
          var bw = 18;
          var h4 = (b.t4 / 12) * (h - 44);
          var h56 = (b.t56 / 12) * (h - 44);
          wx.fillStyle = P.periwinkle;
          wx.fillRect(bx, pad + h - 22 - h4, bw, h4);
          wx.fillStyle = P.accent;
          wx.fillRect(bx + bw + 4, pad + h - 22 - h56, bw, h56);
          wx.fillStyle = P.textSecondary; wx.font = '9px "JetBrains Mono", monospace';
          wx.fillText(b.t56 + "m", bx + bw + 3, pad + h - 26 - h56);
          wx.fillText((idx + 1) * 10 + "S", bx + 4, pad + h - 7);
        });
        if (readEl) readEl.textContent = "ELBOW PC8 CUTOFF · ~6 MIN AVG @ 30 SAMPLES (4 & 56 CORES)";
      } else {
        // Heatmap
        var rows = 9, cols = 14;
        var cw = (w - 60) / cols, ch = h / rows;
        var gNames = ["CD3E", "TRAC", "NPHS2", "WT1", "KRT14", "EPCAM", "TGFB1", "CD68", "NOTCH1"];
        var hoverText = "HOVER HEATMAP TILE TO INSPECT Z-SCORE";
        for (var r = 0; r < rows; r++) {
          wx.fillStyle = P.textSecondary; wx.font = '10px "JetBrains Mono", monospace';
          wx.fillText(gNames[r], pad, pad + r * ch + ch * 0.62);
          for (var c = 0; c < cols; c++) {
            var block = (r < 2 && c < 5) || (r >= 2 && r < 4 && c >= 5 && c < 10) || (r >= 4 && c >= 9);
            var val = (block ? 0.65 : 0.15) + hash(r * 17 + c * 7) * 0.3;
            var tx = pad + 56 + c * cw, ty = pad + r * ch + 2;
            wx.fillStyle = val > 0.55 ? P.accent : (val > 0.35 ? P.periwinkle : P.sage);
            wx.globalAlpha = 0.25 + val * 0.72;
            wx.fillRect(tx, ty, cw - 3, ch - 4);
            if (wbHoverX >= tx && wbHoverX <= tx + cw && wbHoverY >= ty && wbHoverY <= ty + ch) {
              wx.globalAlpha = 1;
              wx.strokeStyle = P.text; wx.lineWidth = 1.6;
              wx.strokeRect(tx, ty, cw - 3, ch - 4);
              hoverText = gNames[r] + " · SAMPLE_" + String(c + 1).padStart(2, "0") + " · Z=" + ((val - 0.45) * 4).toFixed(2);
            }
          }
        }
        wx.globalAlpha = 1;
        if (readEl) readEl.textContent = hoverText;
      }
    }

    $$("[data-wb]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        wbMode = tab.dataset.wb;
        $$("[data-wb]").forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        drawWb();
      });
    });

    wbCanvas.addEventListener("pointermove", function (e) {
      var r = wbCanvas.getBoundingClientRect();
      wbHoverX = e.clientX - r.left;
      wbHoverY = e.clientY - r.top;
      drawWb();
    });
    wbCanvas.addEventListener("pointerleave", function () {
      wbHoverX = wbHoverY = -99;
      drawWb();
    });

    sizeWb();
    onThemeCallbacks.push(drawWb);
    window.addEventListener("resize", function () { sizeWb(); drawWb(); });
    drawWb();
  }

  /* --------------------------------------------------------------------------
   * PASTEL PROJECT ARTWORK, BENTO CARDS & CASE STUDY MODAL
   * ------------------------------------------------------------------------*/
  function renderPastelArt(p, big) {
    var s = "", i, j;
    var dl = function (n) { return ' style="animation-delay:' + (hash(n) * 2.4).toFixed(1) + 's"'; };
    var A = {
      umap: function () {
        s += '<path d="M22 16 L22 132 L338 132" fill="none" stroke="var(--border)" stroke-width="1"/>';
        s += '<text x="292" y="144">UMAP_1</text><text x="26" y="24">UMAP_2</text>';
        var blobs = [
          [94, 52, "var(--accent)", "DN T-cells"],
          [242, 48, "var(--sage-soft)", "CD8+"],
          [184, 102, "var(--periwinkle-soft)", "Epi"],
          [90, 108, "var(--peach-soft)", "Stroma"]
        ];
        blobs.forEach(function (b, idx) {
          s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="30" fill="' + b[2] + '" fill-opacity="0.16" stroke="' + b[2] + '" stroke-opacity="0.52" stroke-dasharray="3 4"/>';
          for (i = 0; i < 13; i++) {
            var ang = hash(i + idx * 11) * 6.28;
            var dist = hash(i * 3 + idx) * 23;
            s += '<circle class="tw" cx="' + (b[0] + Math.cos(ang) * dist).toFixed(1) + '" cy="' + (b[1] + Math.sin(ang) * dist).toFixed(1) + '" r="' + (2.3 + hash(i + idx) * 2.1).toFixed(1) + '" fill="' + b[2] + '"' + dl(i + idx * 5) + '/>';
          }
          s += '<text x="' + (b[0] - 18) + '" y="' + (b[1] + (idx === 0 || idx === 1 ? -34 : 40)) + '">' + b[3] + "</text>";
        });
      },
      volcano: function () {
        s += '<rect x="20" y="16" width="122" height="44" rx="4" fill="var(--sage-soft)" fill-opacity="0.10"/>';
        s += '<rect x="218" y="16" width="122" height="44" rx="4" fill="var(--accent)" fill-opacity="0.11"/>';
        s += '<line x1="20" y1="126" x2="340" y2="126" stroke="var(--border-strong)"/>';
        s += '<line x1="180" y1="16" x2="180" y2="126" stroke="var(--border)"/>';
        s += '<line x1="20" y1="60" x2="340" y2="60" stroke="var(--accent)" stroke-opacity="0.55" stroke-dasharray="4 4"/>';
        s += '<text x="24" y="29">DOWN (WT1)</text><text x="262" y="29">UP (NPHS2)</text>';
        s += '<text x="150" y="142">log2 Fold Change</text>';
        for (i = 0; i < 64; i++) {
          var cx = 24 + (i / 63) * 312;
          var distMid = Math.abs(cx - 180) / 160;
          var cy = 122 - Math.pow(distMid, 1.45) * 76 - hash(i * 9) * 26;
          var col = cx > 212 && cy < 70 ? "var(--accent)" : (cx < 148 && cy < 70 ? "var(--sage-soft)" : "var(--text-muted)");
          s += '<circle class="tw" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (col === "var(--text-muted)" ? 2.1 : 3.1) + '" fill="' + col + '"' + dl(i) + '/>';
        }
      },
      scaling: function () {
        var bars = [[44, 34, "10S"], [118, 56, "20S"], [192, 82, "30S"], [266, 98, "40S"]];
        s += '<line x1="24" y1="126" x2="336" y2="126" stroke="var(--border-strong)"/>';
        s += '<text x="24" y="24">30 samples (60 files) · ~6 min</text>';
        s += '<rect x="220" y="16" width="8" height="8" rx="2" fill="var(--periwinkle-soft)"/><text x="232" y="23">4-core</text>';
        s += '<rect x="278" y="16" width="8" height="8" rx="2" fill="var(--accent)"/><text x="290" y="23">56-core</text>';
        bars.forEach(function (b) {
          s += '<rect x="' + b[0] + '" y="' + (126 - b[1]) + '" width="22" height="' + b[1] + '" rx="4" fill="var(--periwinkle-soft)" fill-opacity="0.78"/>';
          var h2 = b[1] * 0.52;
          s += '<rect x="' + (b[0] + 26) + '" y="' + (126 - h2) + '" width="22" height="' + h2.toFixed(1) + '" rx="4" fill="var(--accent)" fill-opacity="0.88"/>';
          s += '<text x="' + (b[0] + 14) + '" y="140">' + b[2] + "</text>";
        });
      },
      dag: function () {
        var pts = [
          [44, 72, "QC", "var(--accent)"],
          [138, 38, "STAR", "var(--sage-soft)"],
          [138, 106, "GATK", "var(--periwinkle-soft)"],
          [232, 72, "DESeq2", "var(--accent)"],
          [318, 72, "MultiQC", "var(--peach-soft)"]
        ];
        [[0,1],[0,2],[1,3],[2,3],[3,4]].forEach(function (e) {
          var a = pts[e[0]], b = pts[e[1]], mx = (a[0] + b[0]) / 2;
          s += '<path class="e" d="M' + a[0] + ' ' + a[1] + ' C' + mx + ' ' + a[1] + ' ' + mx + ' ' + b[1] + ' ' + b[0] + ' ' + b[1] + '"/>';
        });
        pts.forEach(function (pt) {
          s += '<rect x="' + (pt[0] - 26) + '" y="' + (pt[1] - 13) + '" width="52" height="26" rx="13" fill="var(--surface)" stroke="' + pt[3] + '" stroke-width="2"/>';
          s += '<text x="' + pt[0] + '" y="' + (pt[1] + 3) + '" text-anchor="middle">' + pt[2] + "</text>";
        });
      },
      chromatin: function () {
        var tracks = [["RNA-Seq", "var(--accent)"], ["ATAC-Seq", "var(--sage-soft)"], ["H3K27ac", "var(--periwinkle-soft)"]];
        tracks.forEach(function (tr, idx) {
          var y0 = 42 + idx * 36;
          s += '<text x="16" y="' + (y0 - 4) + '">' + tr[0] + "</text>";
          s += '<line x1="74" y1="' + y0 + '" x2="342" y2="' + y0 + '" stroke="var(--border-strong)"/>';
          for (j = 0; j < 4; j++) {
            var px = 82 + j * 64 + hash(idx + j) * 18;
            var ph = 12 + hash(idx * 5 + j) * 16;
            s += '<path d="M' + px.toFixed(1) + ' ' + y0 + ' Q' + (px + 14).toFixed(1) + ' ' + (y0 - ph).toFixed(1) + ' ' + (px + 28).toFixed(1) + ' ' + y0 + ' Z" fill="' + tr[1] + '" fill-opacity="0.72"/>';
          }
        });
        s += '<text x="278" y="138">22-sample cohort</text>';
      },
      embryo: function () {
        for (i = 1; i <= 5; i++) {
          s += '<ellipse cx="180" cy="74" rx="' + (i * 25) + '" ry="' + (i * 11) + '" fill="none" stroke="' + (i === 2 ? "var(--accent)" : "var(--peach-soft)") + '" stroke-opacity="' + (0.9 - i * 0.14) + '" stroke-width="1.6"/>';
        }
        for (j = -2; j <= 2; j++) {
          if (j === 0) continue;
          s += '<circle cx="' + (180 + j * 22) + '" cy="74" r="4.5" fill="var(--sage-soft)" fill-opacity="0.72"/>';
        }
        s += '<circle class="tw" cx="180" cy="74" r="9.5" fill="var(--accent)" fill-opacity="0.88"/>';
        s += '<text x="20" y="24">HH Stage 4 → 18</text><text x="242" y="138">Somite Differentiation</text>';
      }
    };
    A[p.art]();
    return '<svg viewBox="0 0 360 150" class="art' + (big ? " big" : "") + '" role="img" aria-label="' + esc(p.title) + ' illustration">' + s + "</svg>";
  }

  function renderInteractiveDAG(p) {
    var W = 760, H = 230, N = [], E = [], cols = [];
    p.n.forEach(function (col, ci) {
      var arr = [].concat(col);
      cols[ci] = [];
      arr.forEach(function (label, ri) {
        cols[ci].push(N.length);
        N.push([W * (ci + 0.5) / p.n.length, H * (ri + 0.5) / arr.length, label]);
      });
    });
    cols.forEach(function (colIds, ci) {
      if (ci > 0) cols[ci - 1].forEach(function (src) { colIds.forEach(function (dst) { E.push([src, dst]); }); });
    });

    var edgesSvg = E.map(function (e) {
      var a = N[e[0]], b = N[e[1]], mx = (a[0] + b[0]) / 2;
      return '<path class="e" d="M' + a[0].toFixed(1) + " " + a[1].toFixed(1) + " C" + mx.toFixed(1) + " " + a[1].toFixed(1) + " " + mx.toFixed(1) + " " + b[1].toFixed(1) + " " + b[0].toFixed(1) + " " + b[1].toFixed(1) + '"/>';
    }).join("");

    var nodesSvg = N.map(function (q, idx) {
      var words = q[2].split(" ");
      var lines = words.length > 1 && q[2].length > 12 ? [words[0], words.slice(1).join(" ")] : [q[2]];
      var tspans = lines.map(function (ln, k) {
        return '<tspan x="' + q[0].toFixed(1) + '" dy="' + (k ? 13 : 0) + '">' + esc(ln) + "</tspan>";
      }).join("");
      return '<g class="node-group' + (idx === 0 ? " is-selected" : "") + '" tabindex="0" role="button" data-node="' + esc(q[2]) + '" aria-label="Inspect stage ' + esc(q[2]) + '">' +
        '<circle class="n" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="8"/>' +
        '<text x="' + q[0].toFixed(1) + '" y="' + (q[1] + 22).toFixed(1) + '">' + tspans + "</text></g>";
    }).join("");

    return '<svg viewBox="0 0 ' + W + " " + H + '" class="g big" role="img" aria-label="' + esc(p.title) + ' workflow diagram">' + edgesSvg + nodesSvg + "</svg>";
  }

  var plist = $("#plist");
  var filterBar = $("#project-filters");
  var csDialog = $("#cs-dialog");
  var csBody = $("#cs-body");
  var csKicker = $("#cs-kicker");

  function renderProjectsGrid(filter) {
    if (!plist) return;
    var matching = PROJECTS.filter(function (p) { return filter === "all" || p.cat === filter; });
    var isOdd = matching.length % 2 === 1;
    plist.innerHTML = matching.map(function (p, pos) {
      var idx = PROJECTS.indexOf(p);
      var wideCls = isOdd && pos === matching.length - 1 ? " is-wide" : "";
      var topTags = p.tags.slice(0, 3).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("");
      return '<button class="proj' + wideCls + ' reveal in" type="button" data-i="' + idx + '" data-tint="' + p.tint + '">' +
        '<div class="pv">' + renderPastelArt(p, false) + "</div>" +
        '<div class="proj-body">' +
        '<div><div class="proj-top mono"><span>' + esc(p.org) + "</span><span>" + String(idx + 1).padStart(2, "0") + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        "<p>" + esc(p.k) + "</p></div>" +
        '<div class="proj-foot"><div class="proj-tags-mini">' + topTags + '</div><span class="proj-open mono">Inspect →</span></div>' +
        "</div></button>";
    }).join("");
  }

  function openCaseStudy(idx) {
    var p = PROJECTS[idx];
    if (!p || !csDialog || !csBody) return;
    if (csKicker) csKicker.textContent = p.org.toUpperCase() + " · PROJECT " + String(idx + 1).padStart(2, "0");

    var firstNode = Array.isArray(p.n[0]) ? p.n[0][0] : p.n[0];
    var firstDoc = (p.nodeDocs && p.nodeDocs[firstNode]) || p.o;
    var block = function (h, txt) { return txt ? "<div><h4>" + h + "</h4><p>" + esc(txt) + "</p></div>" : ""; };
    var prevIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    var nextIdx = (idx + 1) % PROJECTS.length;

    csBody.innerHTML =
      '<h3 class="cst" id="cst">' + esc(p.title) + "</h3>" +
      '<p class="dialog-lead">' + esc(p.k) + "</p>" +
      renderPastelArt(p, true) +
      "<h4>Workflow Stages (click any stage node)</h4>" +
      renderInteractiveDAG(p) +
      '<div class="dag-inspector" id="dag-inspector"><strong>' + esc(firstNode) + "</strong><span>" + esc(firstDoc) + "</span></div>" +
      '<div class="cs-cols">' + block("Problem", p.p) + block("Objective", p.o) + block("Contribution", p.m) + block("Outcome", p.r) + "</div>" +
      "<h4>Tools &amp; Methods</h4>" +
      '<div class="skill-chips">' + p.tags.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<div class="cs-nav">' +
      '<button class="btn btn-soft" type="button" id="cs-prev">← ' + esc(PROJECTS[prevIdx].title) + "</button>" +
      '<button class="btn btn-soft" type="button" id="cs-next">' + esc(PROJECTS[nextIdx].title) + " →</button>" +
      "</div>";

    var inspector = $("#dag-inspector", csBody);
    $$(".node-group", csBody).forEach(function (g) {
      function selectNode() {
        $$(".node-group", csBody).forEach(function (x) { x.classList.remove("is-selected"); });
        g.classList.add("is-selected");
        var name = g.getAttribute("data-node");
        inspector.innerHTML = "<strong>" + esc(name) + "</strong><span>" + esc((p.nodeDocs && p.nodeDocs[name]) || p.o) + "</span>";
      }
      g.addEventListener("click", selectNode);
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectNode(); } });
    });

    $("#cs-prev", csBody).addEventListener("click", function () { openCaseStudy(prevIdx); csBody.scrollTop = 0; });
    $("#cs-next", csBody).addEventListener("click", function () { openCaseStudy(nextIdx); csBody.scrollTop = 0; });
    if (!csDialog.open) csDialog.showModal();
  }

  renderProjectsGrid("all");

  if (plist) {
    plist.addEventListener("click", function (e) {
      var btn = e.target.closest(".proj");
      if (btn) openCaseStudy(Number(btn.dataset.i));
    });
  }

  if (filterBar) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-pill");
      if (!btn) return;
      $$(".filter-pill", filterBar).forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderProjectsGrid(btn.dataset.filter);
    });
  }

  if ($("#cs-close") && csDialog) {
    $("#cs-close").addEventListener("click", function () { csDialog.close(); });
    csDialog.addEventListener("click", function (e) { if (e.target === csDialog) csDialog.close(); });
  }

  /* --------------------------------------------------------------------------
   * SKILLS TABS & TOOL SEARCH
   * ------------------------------------------------------------------------*/
  var tabsEl = $("#skill-tabs");
  var skpEl = $("#skp");
  var searchInput = $("#tool-search");
  var clearBtn = $("#tool-search-clear");
  var skillStatus = $("#skill-status");
  var skillKeys = Object.keys(SKILLS);
  var totalToolsCount = skillKeys.reduce(function (acc, k) { return acc + SKILLS[k].length; }, 0);
  var currentCat = "all";

  function renderSkillCategory(cat) {
    currentCat = cat;
    if (tabsEl) {
      $$(".tab", tabsEl).forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.k === cat)); });
    }
    if (!skpEl) return;
    if (cat === "all") {
      if (skillStatus) skillStatus.textContent = "Showing all " + totalToolsCount + " skills across " + skillKeys.length + " domains";
      skpEl.setAttribute("aria-label", "All skill domains");
      skpEl.innerHTML = skillKeys.map(function (k) {
        return '<div class="skill-domain-row">' +
          '<div class="skill-domain-label"><strong>' + esc(k) + '</strong><span class="mono">' + SKILLS[k].length + "</span></div>" +
          '<div class="skill-chips">' + SKILLS[k].map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></div>";
      }).join("");
      return;
    }
    if (skillStatus) skillStatus.textContent = "Showing " + SKILLS[cat].length + " skills in " + cat;
    skpEl.setAttribute("aria-label", cat);
    skpEl.innerHTML = '<div class="skill-chips is-flat">' + SKILLS[cat].map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>";
  }

  function renderSkillSearch(q) {
    var needle = q.trim().toLowerCase();
    if (!needle) {
      if (clearBtn) clearBtn.hidden = true;
      renderSkillCategory(currentCat);
      return;
    }
    if (clearBtn) clearBtn.hidden = false;
    var matches = [];
    skillKeys.forEach(function (cat) {
      SKILLS[cat].forEach(function (tool) {
        if (tool.toLowerCase().indexOf(needle) !== -1 || cat.toLowerCase().indexOf(needle) !== -1) {
          matches.push({ tool: tool, cat: cat });
        }
      });
    });
    if (skillStatus) {
      skillStatus.textContent = matches.length
        ? "Found " + matches.length + " matching tool" + (matches.length === 1 ? "" : "s") + ' for "' + q.trim() + '"'
        : 'No tools matched "' + q.trim() + '" — try Seurat, DESeq2, Harmony, STAR, or Nextflow';
    }
    if (skpEl) {
      skpEl.innerHTML = '<div class="skill-chips is-flat">' + matches.map(function (m) {
        return '<span class="chip">' + esc(m.tool) + '<span class="chip-cat">' + esc(m.cat) + "</span></span>";
      }).join("") + "</div>";
    }
  }

  if (tabsEl) {
    tabsEl.innerHTML = '<button class="tab" type="button" role="tab" data-k="all"><span>All Domains</span><span class="tab-count">' + totalToolsCount + "</span></button>" +
      skillKeys.map(function (k) {
        return '<button class="tab" type="button" role="tab" data-k="' + esc(k) + '"><span>' + esc(k) + '</span><span class="tab-count">' + SKILLS[k].length + "</span></button>";
      }).join("");
    tabsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;
      renderSkillCategory(b.dataset.k);
    });
    renderSkillCategory("all");
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () { renderSkillSearch(searchInput.value); });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && searchInput.value) {
        e.stopPropagation();
        searchInput.value = "";
        renderSkillSearch("");
      }
    });
  }
  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderSkillSearch("");
      searchInput.focus();
    });
  }

  /* --------------------------------------------------------------------------
   * COMMAND PALETTE (⌘K / Ctrl+K)
   * ------------------------------------------------------------------------*/
  var cmdDialog = $("#cmd-dialog");
  var cmdInput = $("#cmd-input");
  var cmdList = $("#cmd-list");
  var cmdSelected = 0;

  var COMMANDS = [
    { label: "Jump to Analytics Studio (UMAP & Workbench)", cat: "Section", run: function () { location.hash = "#studio"; } },
    { label: "Jump to Research & Case Studies", cat: "Section", run: function () { location.hash = "#projects"; } },
    { label: "Jump to Profile & Zoology Bridge", cat: "Section", run: function () { location.hash = "#about"; } },
    { label: "Jump to Experience (PdxNucleus & NIBMG)", cat: "Section", run: function () { location.hash = "#experience"; } },
    { label: "Jump to Skills & 30+ Omics Tools", cat: "Section", run: function () { location.hash = "#skills"; } },
    { label: "Jump to Education & IIT Kanpur Award", cat: "Section", run: function () { location.hash = "#education"; } },
    { label: "Jump to Contact", cat: "Section", run: function () { location.hash = "#contact"; } },
    { label: "Toggle Silk Ivory / Midnight Wisteria Theme", cat: "Action", run: function () { if (themeBtn) themeBtn.click(); } },
    { label: "Copy Email (subhashreesahu975@gmail.com)", cat: "Action", run: function () { copyText("subhashreesahu975@gmail.com", "Copied email: subhashreesahu975@gmail.com"); } },
    { label: "Download Resume (Sahu_Subhashree_Resume.pdf)", cat: "Document", run: function () { var a = document.createElement("a"); a.href = "Sahu_Subhashree_Resume.pdf"; a.download = ""; a.click(); } },
    { label: "Open LinkedIn Profile", cat: "External", run: function () { window.open("https://www.linkedin.com/in/subhashree-sahu-9a93b8244", "_blank", "noopener,noreferrer"); } }
  ].concat(PROJECTS.map(function (p, i) {
    return { label: "Inspect Project: " + p.title, cat: p.org, run: function () { openCaseStudy(i); } };
  }));

  function renderCmdList(query) {
    if (!cmdList) return [];
    var q = (query || "").trim().toLowerCase();
    var filtered = COMMANDS.filter(function (c) {
      return !q || c.label.toLowerCase().indexOf(q) !== -1 || c.cat.toLowerCase().indexOf(q) !== -1;
    });
    if (cmdSelected >= filtered.length) cmdSelected = 0;
    cmdList.innerHTML = filtered.length ? filtered.map(function (c, i) {
      return '<li class="cmd-item" role="option" data-ci="' + i + '" aria-selected="' + (i === cmdSelected) + '">' +
        "<span>" + esc(c.label) + '</span><span class="cmd-cat">' + esc(c.cat) + "</span></li>";
    }).join("") : '<li class="cmd-item"><span>No matching commands</span></li>';
    return filtered;
  }

  var currentCmdItems = [];
  function openCmd() {
    if (!cmdDialog) return;
    cmdSelected = 0;
    if (cmdInput) cmdInput.value = "";
    currentCmdItems = renderCmdList("");
    cmdDialog.showModal();
    if (cmdInput) cmdInput.focus();
  }

  if (cmdDialog) {
    [$("#cmd-open"), $("#cmd-open-footer")].forEach(function (btn) {
      if (btn) btn.addEventListener("click", openCmd);
    });
    if ($("#cmd-close")) $("#cmd-close").addEventListener("click", function () { cmdDialog.close(); });
    cmdDialog.addEventListener("click", function (e) { if (e.target === cmdDialog) cmdDialog.close(); });
    if (cmdInput) {
      cmdInput.addEventListener("input", function () {
        cmdSelected = 0;
        currentCmdItems = renderCmdList(cmdInput.value);
      });
      cmdInput.addEventListener("keydown", function (e) {
        if (!currentCmdItems.length) return;
        if (e.key === "ArrowDown") { e.preventDefault(); cmdSelected = (cmdSelected + 1) % currentCmdItems.length; currentCmdItems = renderCmdList(cmdInput.value); }
        else if (e.key === "ArrowUp") { e.preventDefault(); cmdSelected = (cmdSelected - 1 + currentCmdItems.length) % currentCmdItems.length; currentCmdItems = renderCmdList(cmdInput.value); }
        else if (e.key === "Enter") { e.preventDefault(); var picked = currentCmdItems[cmdSelected]; cmdDialog.close(); if (picked) picked.run(); }
      });
    }
    if (cmdList) {
      cmdList.addEventListener("click", function (e) {
        var li = e.target.closest(".cmd-item");
        if (!li || li.dataset.ci === undefined) return;
        var picked = currentCmdItems[Number(li.dataset.ci)];
        cmdDialog.close();
        if (picked) picked.run();
      });
    }
  }

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) cmdDialog.close();
      else openCmd();
    }
  });

  /* --------------------------------------------------------------------------
   * PORTRAIT TILT, NAVIGATION, COPY, COMPOSER & SCROLL PROGRESS
   * ------------------------------------------------------------------------*/
  var portrait = $("#portrait-tilt");
  if (portrait && finePointer && !prefersReduced) {
    portrait.addEventListener("pointermove", function (e) {
      var r = portrait.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      portrait.style.transform = "perspective(900px) rotateX(" + (-dy * 3.5).toFixed(2) + "deg) rotateY(" + (dx * 4.5).toFixed(2) + "deg)";
    });
    portrait.addEventListener("pointerleave", function () { portrait.style.transform = ""; });
  }

  var nav = $("#nav");
  var menuBtn = $("#menu-toggle");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.dataset.copy;
      copyText(val, "Copied email: " + val);
    });
  });

  var composer = $("#contact-composer");
  if (composer) {
    function buildBrief() {
      var name = ($("#inq-name").value || "").trim() || "Colleague";
      var topic = $("#inq-topic").value;
      var msg = ($("#inq-msg").value || "").trim() || "Hello Subhashree, I would like to connect regarding your single-cell and RNA-seq work.";
      return {
        subject: "[Portfolio] " + topic + " — " + name,
        body: "Hi Subhashree,\n\n" + msg + "\n\nBest regards,\n" + name
      };
    }
    composer.addEventListener("submit", function (e) {
      e.preventDefault();
      var b = buildBrief();
      window.location.href = "mailto:subhashreesahu975@gmail.com?subject=" + encodeURIComponent(b.subject) + "&body=" + encodeURIComponent(b.body);
    });
    if ($("#copy-brief")) {
      $("#copy-brief").addEventListener("click", function () {
        var b = buildBrief();
        copyText("Subject: " + b.subject + "\n\n" + b.body, "Note copied to clipboard");
      });
    }
  }

  var navLinks = $$(".site-nav a");
  var sections = $$("section[id]");
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(function (s) { secObs.observe(s); });

    if (!prefersReduced) {
      var revObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          revObs.unobserve(entry.target);
          entry.target.classList.add("in");
        });
      }, { threshold: 0.08 });
      $$("section h2, .sub, .ledger-row, .focus-cell, .edu-row, .award-strip, .ws-block, .brief-card").forEach(function (el) {
        el.classList.add("reveal");
        revObs.observe(el);
      });
    }
  }

  var scrollTicking = false;
  function updateScrollBars() {
    scrollTicking = false;
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.max(0, Math.min(1, window.scrollY / docH));
    root.style.setProperty("--scroll-p", p.toFixed(4));
  }
  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollBars);
    }
  }, { passive: true });
  updateScrollBars();

  if ($("#yr")) $("#yr").textContent = String(new Date().getFullYear());
})();
