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
   * DATA: RESEARCH PROJECTS & TOOLS (grounded in updated Sahu_Subhashree_Resume.pdf)
   * ------------------------------------------------------------------------*/
  var PROJECTS = [
    {
      id: "oscc-scrna",
      title: "Double Negative T Cells in OSCC-GB",
      org: "NIBMG · Dissertation",
      cat: "scrna",
      tint: "rose",
      art: "umap",
      k: "Single-cell profiling discovering two candidate driver genes that may regulate cancer.",
      n: ["scRNA FASTQ", "Seurat QC", "Batch Correction", ["UMAP / t-SNE", "PCA / JackStraw"], "2 Driver Genes"],
      nodeDocs: {
        "scRNA FASTQ": "Single-cell transcriptomic reads from Gingivo-buccal OSCC-GB tumour microenvironments.",
        "Seurat QC": "Mitochondrial filtering, log-normalisation, and variable feature selection in Seurat.",
        "Batch Correction": "Multi-sample dataset integration aligning cells across donors.",
        "UMAP / t-SNE": "Non-linear dimensionality reduction resolving Double Negative T-cell subpopulations.",
        "PCA / JackStraw": "Principal component significance evaluation via Elbow and JackStraw diagnostic plots.",
        "2 Driver Genes": "Identified two candidate driver genes potentially regulating OSCC-GB tumour growth."
      },
      p: "Tumour microenvironments in Gingivo-buccal oral squamous cell carcinoma contain rare T-cell subsets masked by donor-level batch effects.",
      o: "Characterise Double Negative T cells in OSCC-GB tumour samples and uncover potential driver genes using scRNA-seq.",
      m: "Dissertation research (09 Jan–13 Jun 2023) under Prof. Arindam Maitra at NIBMG using Seurat, batch correction, UMAP, t-SNE, PCA, Elbow/JackStraw, Heatmaps, and Violin plots.",
      r: "Discovered two candidate driver genes which may regulate cancer across integrated single-cell cohorts.",
      tags: ["Seurat", "scRNA-seq", "UMAP", "t-SNE", "JackStraw", "Violin Plots"]
    },
    {
      id: "clinical-ngs",
      title: "WGS, WES & Targeted NGS Variants",
      org: "PdxNucleus LLP",
      cat: "clinical",
      tint: "peach",
      art: "volcano",
      k: "End-to-end somatic & germline SNV/indel, CNV, TMB & IGV analysis with ACMG/AMP classification.",
      n: ["FastQC / fastp", "BWA-MEM2", ["GATK Mutect2", "CNVkit / FACETS"], "Ensembl VEP", "ACMG / AMP"],
      nodeDocs: {
        "FastQC / fastp": "FASTQ quality control, adapter trimming, and coverage review across WGS, WES, and targeted panels.",
        "BWA-MEM2": "High-speed alignment, BAM sorting, duplicate marking, and base quality recalibration.",
        "GATK Mutect2": "Somatic SNV/indel discovery alongside HaplotypeCaller germline workflows.",
        "CNVkit / FACETS": "CNV detection with CNVkit, Control-FREEC, and allele-specific FACETS in tumour workflows.",
        "Ensembl VEP": "Annotation with population frequency, clinical databases, functional evidence, and phenotype relevance.",
        "ACMG / AMP": "ACMG/AMP five-tier germline classification, AMP/ASCO/CAP somatic frameworks, TMB & IGV manual review."
      },
      p: "Clinical oncology panels require accurate somatic/germline calling, allele-specific CNV detection, and rigorous quality review.",
      o: "Build end-to-end WGS, WES, and targeted NGS pipelines from raw FASTQ to clinically interpreted variants.",
      m: "Executed FastQC/fastp, BWA-MEM2, GATK Mutect2, Ensembl VEP, CNVkit/Control-FREEC/FACETS, TMB estimation, and manual IGV inspection.",
      r: "Delivered validated somatic and germline variant reports grounded in ACMG/AMP and AMP/ASCO/CAP frameworks.",
      tags: ["WGS/WES", "GATK Mutect2", "CNVkit", "FACETS", "Ensembl VEP", "ACMG/AMP", "IGV"]
    },
    {
      id: "brca-cfdna",
      title: "cfDNA, BRCA1/BRCA2 & TP53 Interpretation",
      org: "PdxNucleus LLP",
      cat: "clinical",
      tint: "rose",
      art: "scaling",
      k: "Liquid-biopsy tumour-derived variant calling & clinical classification of BRCA1/2 and TP53.",
      n: ["cfDNA FASTQ", "QC & Align", "Variant Calling", ["ACMG/AMP", "AMP/ASCO/CAP"], "Clinical Review"],
      nodeDocs: {
        "cfDNA FASTQ": "Cell-free DNA sequencing data capturing low-VAF tumour-derived alterations.",
        "QC & Align": "Coverage, mapping quality, and variant allele frequency (VAF) QC checks.",
        "Variant Calling": "Sensitive SNV/indel detection focused on BRCA1/BRCA2, TP53, and cancer driver genes.",
        "ACMG/AMP": "Five-tier germline classification applied to BRCA1/BRCA2 variants.",
        "AMP/ASCO/CAP": "Somatic cancer framework evaluating TP53 and oncogenic driver alterations.",
        "Clinical Review": "Manual IGV validation paired with population frequency and functional evidence review."
      },
      p: "Low-abundance cfDNA fragments and high-stakes hereditary cancer genes demand careful evidence-based classification.",
      o: "Detect tumour-derived cfDNA variants and classify germline BRCA1/BRCA2 and somatic TP53 alterations.",
      m: "Combined cfDNA QC/alignment/calling with Ensembl VEP annotation, database evidence review, and IGV verification.",
      r: "Produced actionable biomarker interpretations aligned with germline ACMG/AMP and somatic AMP/ASCO/CAP guidelines.",
      tags: ["cfDNA", "BRCA1/BRCA2", "TP53", "TMB", "ACMG/AMP", "AMP/ASCO/CAP", "IGV"]
    },
    {
      id: "spatial-10x",
      title: "10x Visium Spatial Transcriptomics",
      org: "PdxNucleus LLP",
      cat: "scrna",
      tint: "sage",
      art: "embryo",
      k: "Spatial clustering, co-localization & histology integration on 10x Visium & Chromium datasets.",
      n: ["10x Visium", "Spot QC & Norm", "Spatial Clustering", "Co-localization", "Histology Overlay"],
      nodeDocs: {
        "10x Visium": "High-resolution spatial transcriptomics datasets paired with Chromium reference profiles.",
        "Spot QC & Norm": "Spot/cell detection, quality assessment, and variance-stabilising normalization.",
        "Spatial Clustering": "Resolving spatially coherent tissue domains using Seurat and Scanpy.",
        "Co-localization": "Quantifying cell-type and ligand–receptor neighborhood co-localization.",
        "Histology Overlay": "Integrating molecular expression maps directly onto tissue histology images."
      },
      p: "Dissociated single-cell assays lose native tissue architecture essential for interpreting microenvironments.",
      o: "Map gene expression back onto histology slides across 10x Genomics Visium and Chromium cohorts.",
      m: "Performed spot detection, QC, normalization, spatial clustering, and co-localization using Seurat and Scanpy.",
      r: "Connected cellular phenotypes to intact spatial tissue niches.",
      tags: ["10x Visium", "10x Chromium", "Spatial", "Seurat", "Scanpy", "Histology"]
    },
    {
      id: "scrna-platforms",
      title: "Multi-Platform scRNA-Seq Integration",
      org: "PdxNucleus LLP",
      cat: "scrna",
      tint: "rose",
      art: "umap",
      k: "10x Chromium, BD Rhapsody & Illumina 3' prime single-cell integration with Seurat & Scanpy.",
      n: ["10x / BD / Illumina", "Cell QC & Norm", "PCA / UMAP", "Batch Correction", "Trajectory"],
      nodeDocs: {
        "10x / BD / Illumina": "Cross-platform scRNA-seq from 10x Chromium, BD Rhapsody, and Illumina 3' prime.",
        "Cell QC & Norm": "Filtering low-quality barcodes, doublet control, and count normalization.",
        "PCA / UMAP": "Dimensionality reduction and graph-based clustering in Seurat & Scanpy.",
        "Batch Correction": "Dataset integration harmonizing technical variation across cohorts.",
        "Trajectory": "Cell-type annotation and downstream trajectory analysis."
      },
      p: "Harmonizing heterogeneous single-cell chemistries requires disciplined QC and batch-effect correction.",
      o: "Deliver unified atlases, cluster annotations, and differentiation trajectories across platforms.",
      m: "Built interoperable Seurat and Scanpy workflows covering filtering, integration, annotation, and trajectory analysis.",
      r: "Consistent biological annotations across diverse multi-cohort single-cell studies.",
      tags: ["10x Chromium", "BD Rhapsody", "Illumina 3'", "Seurat", "Scanpy", "Harmony"]
    },
    {
      id: "mahseer-denovo",
      title: "De Novo Transcriptome: Chocolate Mahseer",
      org: "PdxNucleus · ICAR-CIFRI",
      cat: "pipelines",
      tint: "peach",
      art: "dag",
      k: "Reference-free Trinity assembly pipeline for Neolissochilus hexagonolepis.",
      n: ["Raw QC", "Trinity Assembly", ["CD-HIT-EST", "BUSCO"], ["TransDecoder", "DIAMOND"], "Salmon Quant"],
      nodeDocs: {
        "Raw QC": "Preprocessing and quality control inside a modular Bash orchestration pipeline.",
        "Trinity Assembly": "De novo transcriptome assembly replacing HISAT2 + featureCounts without a reference genome.",
        "CD-HIT-EST": "Transcript clustering and redundancy reduction.",
        "BUSCO": "Ortholog completeness benchmarking across assembled contigs.",
        "TransDecoder": "Open reading frame (ORF) prediction for functional annotation.",
        "DIAMOND": "Same-genus annotation strategy against Neolissochilus pnar proteome & SwissProt.",
        "Salmon Quant": "Transcript abundance quantification (also evaluated genome-guided N. pnar alternative)."
      },
      p: "With no reference genome available for Chocolate Mahseer, standard alignment-based RNA-seq fails.",
      o: "Replace HISAT2 + featureCounts with a modular, reproducible de novo transcriptome assembly pipeline.",
      m: "Engineered a Bash pipeline integrating QC, Trinity, CD-HIT-EST, BUSCO, TransDecoder, DIAMOND (N. pnar & SwissProt), and Salmon.",
      r: "Delivered annotated expression matrices for ICAR-CIFRI and benchmarked a genome-guided N. pnar alternative.",
      tags: ["Trinity", "BUSCO", "CD-HIT-EST", "TransDecoder", "DIAMOND", "Salmon", "Bash"]
    },
    {
      id: "ont-longread",
      title: "Oxford Nanopore (ONT) Long-Read Analysis",
      org: "PdxNucleus LLP",
      cat: "pipelines",
      tint: "sage",
      art: "dag",
      k: "Guppy basecalling, long-read QC, ONT RNA-seq & genomic variant calling workflows.",
      n: ["Raw POD5 / FAST5", "Guppy Basecall", "Read QC & Filter", "Long-Read Align", "RNA & Variants"],
      nodeDocs: {
        "Raw POD5 / FAST5": "Raw Oxford Nanopore electrical signal files.",
        "Guppy Basecall": "Basecalling converting raw nanopore signals into sequencing reads.",
        "Read QC & Filter": "Long-read quality assessment, filtering, and preprocessing.",
        "Long-Read Align": "Alignment optimized for extended nanopore read lengths.",
        "RNA & Variants": "Downstream transcriptomic quantification and long-read variant identification."
      },
      p: "Long-read nanopore sequencing requires specialized basecalling and error-aware alignment beyond short-read pipelines.",
      o: "Deliver end-to-end ONT RNA-seq and genomic variant calling insights.",
      m: "Utilized Guppy basecalling followed by read QC, filtering, alignment, and transcript/variant analysis.",
      r: "Expanded lab capabilities across both short-read NGS and long-read ONT datasets.",
      tags: ["ONT", "Guppy", "Long-Read", "RNA-seq", "Variant Calling", "Linux"]
    },
    {
      id: "bulk-atac-mirna",
      title: "Bulk RNA-Seq, ATAC-Seq, miRNA & Microarray",
      org: "PdxNucleus LLP",
      cat: "scrna",
      tint: "sage",
      art: "chromatin",
      k: "Multi-omics profiling across MACS2 peaks, miRBase/MirGeneDB, RNA variants & Random Forest/LASSO.",
      n: ["RNA / ATAC / miRNA", ["STAR / HISAT2", "MACS2 / Bowtie2"], ["DESeq2 / edgeR", "RNA Variants"], "RF / LASSO & GO"],
      nodeDocs: {
        "RNA / ATAC / miRNA": "Multi-modal bulk RNA-seq, ATAC-seq, microarray, and small/miRNA cohorts.",
        "STAR / HISAT2": "Splice-aware transcriptomic alignment plus featureCounts/Salmon quantification.",
        "MACS2 / Bowtie2": "ATAC-seq chromatin accessibility peak calling, motif discovery, and miRNA mapping to miRBase/MirGeneDB.",
        "DESeq2 / edgeR": "Differential expression alongside merged hairpin & mature miRNA matrices (tidyverse & csvtk).",
        "RNA Variants": "Expressed variant calling from aligned RNA reads validated in IGV.",
        "RF / LASSO & GO": "GO/KEGG enrichment plus Random Forest and LASSO biomarker discovery."
      },
      p: "Uncovering robust disease signatures across 50–60 cohorts requires integrating expression, epigenetics, and small RNAs.",
      o: "Unify bulk RNA-seq, ATAC-seq, miRNA-seq, microarray, and expressed-variant workflows.",
      m: "Combined STAR/Salmon/DESeq2, MACS2 motifs, miRBase/MirGeneDB + tidyverse/csvtk merging, IGV review, and Random Forest/LASSO modeling.",
      r: "Delivered multi-omics biomarker signatures and pathway annotations across diverse disease studies.",
      tags: ["Bulk RNA-seq", "ATAC-seq", "MACS2", "miRNA-seq", "DESeq2", "LASSO", "csvtk"]
    },
    {
      id: "trimmomatic-opt",
      title: "Trimmomatic Runtime Optimisation",
      org: "Central Univ. of South Bihar",
      cat: "pipelines",
      tint: "peach",
      art: "scaling",
      k: "Academic benchmark measuring Trimmomatic speed as NGS input file counts scaled.",
      n: ["FASTQ Scaling", "CPU Configs", "Runtime Profiling", "Throughput Report"],
      nodeDocs: {
        "FASTQ Scaling": "Incrementally scaled paired-end FASTQ input file counts.",
        "CPU Configs": "Compared multi-core Trimmomatic adapter trimming speed across configurations.",
        "Runtime Profiling": "Measured computational time growth as sample load increased.",
        "Throughput Report": "Documented scaling efficiency under Dr. Vijay Kumar Singh."
      },
      p: "Adapter trimming can become an unexpected bottleneck when scaling from pilot studies to large NGS cohorts.",
      o: "Benchmark Trimmomatic computational speed as the number of input sequencing files increases.",
      m: "Designed and executed benchmarking experiments under Dr. Vijay Kumar Singh at Central University of South Bihar.",
      r: "Quantified runtime scaling patterns guiding practical QC resource allocation.",
      tags: ["Trimmomatic", "Benchmarking", "Linux", "Shell Scripting", "NGS QC"]
    },
    {
      id: "chick-embryo",
      title: "Chick Embryo Developmental Staging",
      org: "Sambalpur Univ. · Zoology",
      cat: "foundations",
      tint: "peach",
      art: "embryo",
      k: "Classical embryological study mapping each developmental stage of the chick embryo.",
      n: ["Blastoderm", "Gastrulation", "Somitogenesis", "Organogenesis", "Stage Atlas"],
      nodeDocs: {
        "Blastoderm": "Early cleavage and area pellucida / area opaca differentiation.",
        "Gastrulation": "Primitive streak formation and germ-layer specification.",
        "Somitogenesis": "Neural tube folding and progressive somite pair emergence.",
        "Organogenesis": "Heart looping, limb bud initiation, and vascular morphogenesis.",
        "Stage Atlas": "Comprehensive morphological documentation grounding developmental biology principles."
      },
      p: "Computational transcriptomics benefits from deep grounding in real developmental morphology and differentiation.",
      o: "Study each developmental stage of the chick embryo in detail.",
      m: "Completed during B.Sc. (Hons) Zoology (CBZ) at Sambalpur University.",
      r: "Built classical embryology intuition informing modern single-cell differentiation and spatial work.",
      tags: ["Zoology Honours", "Developmental Biology", "Embryology", "Morphology"]
    }
  ];

  var SKILLS = {
    "Clinical Oncology & Variants": [
      "WGS", "WES", "Targeted NGS", "cfDNA", "BWA-MEM2",
      "GATK HaplotypeCaller", "GATK Mutect2", "Ensembl VEP",
      "CNVkit", "Control-FREEC", "FACETS", "TMB", "MSI",
      "ACMG/AMP", "AMP/ASCO/CAP", "BRCA1/BRCA2", "TP53",
      "EGFR", "ALK", "ROS1", "KRAS", "BRAF", "MET", "RET",
      "HER2/ERBB2", "ER & PR", "Dragen BaseSpace", "bcl2fastq", "IGV"
    ],
    "Single-Cell, Spatial & Bulk": [
      "10x Chromium", "10x Visium", "BD Rhapsody", "Illumina 3'",
      "Seurat", "Scanpy", "Harmony", "Spatial Clustering",
      "Co-localization", "Trajectory Analysis", "STAR", "HISAT2",
      "TopHat2", "STAR-Fusion", "Salmon", "RSEM", "featureCounts",
      "Cufflinks", "DESeq2", "edgeR", "limma", "Trinity", "miRNA-seq"
    ],
    "Epigenomics, ONT & Micro": [
      "ATAC-seq", "MACS2", "Motif Discovery", "TF Binding Prediction",
      "Oxford Nanopore (ONT)", "Guppy", "Kraken2", "MetaPhlAn",
      "HUMAnN", "QIIME2", "MEGAHIT", "GWAS", "PLINK", "Microarray"
    ],
    "ML, Stats & Visualization": [
      "Random Forest", "LASSO", "Scikit-learn", "PCA", "UMAP",
      "t-SNE", "Hierarchical Clustering", "k-means", "Feature Selection",
      "Hypothesis Testing", "Heatmaps", "Violin Plots", "Volcano Plots",
      "Elbow Plots", "JackStraw Plots", "R (tidyverse)", "Excel", "PowerPoint"
    ],
    "QC, Databases & De Novo": [
      "FastQC", "fastp", "MultiQC", "Trimmomatic", "Cutadapt",
      "SeqKit", "BAMQC", "SRA Toolkit", "SAMtools", "bcftools",
      "csvtk", "CD-HIT-EST", "BUSCO", "TransDecoder", "DIAMOND",
      "NCBI", "gnomAD", "COSMIC", "KEGG", "Reactome", "GO", "TCGA",
      "miRBase", "MirGeneDB"
    ],
    "Workflows, Code, HPC & Cloud": [
      "Nextflow", "Docker", "Singularity", "Git", "Bioconda",
      "Python", "Bash", "C", "Linux/Unix", "Slurm",
      "AWS (CLI, S3, EC2)", "DBMS & Web Tech"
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
   * INTERACTIVE OMICS MAPS: LINKED SINGLE-CELL ATLAS + WORKBENCH
   * ------------------------------------------------------------------------*/
  var linkedGene = ""; // Shared cross-filter between Map A & Map B
  var onLinkedGeneChange = [];
  function setLinkedGene(g) {
    linkedGene = g || "";
    onLinkedGeneChange.forEach(function (fn) { fn(linkedGene); });
  }

  var umapCanvas = $("#umap-canvas");
  if (umapCanvas) {
    var ux = umapCanvas.getContext("2d");
    var UW = 0, UH = 0, udpr = Math.min(window.devicePixelRatio || 1, 2);
    var projMode = "umap";
    var colorMode = "cluster"; // "cluster" | "batch" | marker gene
    var harmonyOn = true;
    var contoursOn = true;
    var activeCluster = -1;
    var pinnedCell = -1;
    var hoverCell = -1;
    var hoverX = -99, hoverY = -99;
    var zoom = 1, panX = 0, panY = 0;
    var dragging = false, movedDist = 0, dragStartX = 0, dragStartY = 0, panStartX = 0, panStartY = 0;
    var tourTimer = null, tourIdx = 0;

    var CLUSTERS = [
      { name: "DN T-Cells", gene: "CD3E", marker: "CD3E+ / TRAC+", key: "accent", umap: [0.30, 0.34], tsne: [0.28, 0.32], pca: [0.26, 0.68], traj: [0.22, 0.56] },
      { name: "Podocytes", gene: "NPHS2", marker: "NPHS2+ / WT1+", key: "periwinkle", umap: [0.70, 0.30], tsne: [0.72, 0.34], pca: [0.74, 0.28], traj: [0.46, 0.30] },
      { name: "Epithelial", gene: "KRT14", marker: "KRT14+ / EPCAM+", key: "sage", umap: [0.54, 0.68], tsne: [0.52, 0.72], pca: [0.52, 0.50], traj: [0.68, 0.44] },
      { name: "Macrophages", gene: "CD68", marker: "CD68+ / C1QA+", key: "peach", umap: [0.25, 0.72], tsne: [0.24, 0.68], pca: [0.36, 0.34], traj: [0.54, 0.74] },
      { name: "Fibroblasts", gene: "COL1A1", marker: "COL1A1+ / DCN+", key: "mauve", umap: [0.76, 0.66], tsne: [0.76, 0.64], pca: [0.68, 0.72], traj: [0.80, 0.68] }
    ];
    var MARKER_GENES = ["CD3E", "NPHS2", "KRT14", "CD68", "COL1A1"];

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
      var expr = {};
      MARKER_GENES.forEach(function (gSym, gi) {
        var onTarget = gi === cl;
        var val = onTarget ? (0.68 + hash(ci * 7 + gi) * 0.32) : (hash(ci * 13 + gi * 3) * 0.28);
        expr[gSym] = Number(val.toFixed(2));
      });
      CELLS.push({
        id: ci,
        cluster: cl,
        batch: batch,
        nFeature: Math.round(1180 + hash(ci * 11 + 5) * 2150),
        mtPct: (1.2 + hash(ci * 19 + 2) * 5.8).toFixed(1),
        expr: expr,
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

    function clusterColor(key) { return P[key] || P.accent; }
    function batchColor(b) { return [P.accent, P.sage, P.periwinkle][b] || P.accent; }
    function hexToRgb(h) {
      var s = (h || "#9A556B").replace("#", "");
      if (s.length !== 6) return [154, 85, 107];
      return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
    }
    function exprColor(v) {
      var lo = hexToRgb(P.dark ? "#352F4A" : "#E6DFEC");
      var hi = hexToRgb(P.accent);
      var t = Math.max(0, Math.min(1, v));
      var r = Math.round(lo[0] + (hi[0] - lo[0]) * t);
      var g = Math.round(lo[1] + (hi[1] - lo[1]) * t);
      var b = Math.round(lo[2] + (hi[2] - lo[2]) * t);
      return "rgb(" + r + "," + g + "," + b + ")";
    }

    function renderInspector() {
      var el = $("#cell-inspector");
      if (!el) return;
      if (pinnedCell < 0) { el.hidden = true; el.innerHTML = ""; return; }
      var cell = CELLS[pinnedCell];
      var cl = CLUSTERS[cell.cluster];
      var gKey = MARKER_GENES.indexOf(colorMode) !== -1 ? colorMode : cl.gene;
      el.hidden = false;
      el.innerHTML =
        '<span><strong>CELL #' + (cell.id + 1) + "</strong> · " + esc(cl.name) +
        " · B" + (cell.batch + 1) + " · nFeature: " + cell.nFeature +
        " · MT: " + cell.mtPct + "% · " + esc(gKey) + ": " + cell.expr[gKey].toFixed(2) + "</span>" +
        '<button type="button" class="inspector-close" id="inspector-unpin">Unpin ×</button>';
      var ub = $("#inspector-unpin");
      if (ub) ub.addEventListener("click", function () { pinnedCell = -1; renderInspector(); drawUmap(performance.now()); });
    }

    function renderLegend() {
      var leg = $("#atlas-legend");
      if (!leg) return;
      if (colorMode === "batch") {
        leg.innerHTML = [0, 1, 2].map(function (b) {
          return '<span class="legend-pill"><i style="background:' + batchColor(b) + '"></i><span>Batch ' + (b + 1) + "</span></span>";
        }).join("");
        return;
      }
      leg.innerHTML = CLUSTERS.map(function (c, i) {
        return '<button class="legend-pill' + (activeCluster === i ? " is-active" : "") + '" type="button" data-cluster="' + i + '">' +
          '<i style="background:' + clusterColor(c.key) + '"></i><span>' + esc(c.name) + "</span></button>";
      }).join("");
    }

    function setColorMode(mode) {
      colorMode = mode;
      $$("#atlas-feature-bar [data-color]").forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.color === mode);
      });
      if (MARKER_GENES.indexOf(mode) !== -1) {
        setLinkedGene(mode);
      } else if (linkedGene && mode === "cluster") {
        setLinkedGene("");
      }
      renderLegend();
      renderInspector();
      drawUmap(performance.now());
    }

    onLinkedGeneChange.push(function (g) {
      if (g && MARKER_GENES.indexOf(g) !== -1 && colorMode !== g) {
        colorMode = g;
        $$("#atlas-feature-bar [data-color]").forEach(function (b) {
          b.classList.toggle("is-active", b.dataset.color === g);
        });
        renderInspector();
        drawUmap(performance.now());
      }
    });

    var featBar = $("#atlas-feature-bar");
    if (featBar) {
      featBar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-color]");
        if (!btn) return;
        stopTour();
        setColorMode(btn.dataset.color);
      });
    }

    var legEl = $("#atlas-legend");
    if (legEl) {
      legEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-cluster]");
        if (!btn) return;
        stopTour();
        var idx = Number(btn.dataset.cluster);
        activeCluster = activeCluster === idx ? -1 : idx;
        setLinkedGene(activeCluster >= 0 ? CLUSTERS[activeCluster].gene : "");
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

    function toScreen(nx, ny, pad, wSpan, hSpan) {
      var bx = pad + nx * wSpan;
      var by = pad + ny * hSpan;
      var cx = UW * 0.5, cy = UH * 0.5;
      return [(bx - cx) * zoom + cx + panX, (by - cy) * zoom + cy + panY];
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
      ux.globalAlpha = 0.85;
      ux.beginPath();
      ux.moveTo(pad, pad); ux.lineTo(pad, UH - pad); ux.lineTo(UW - pad, UH - pad);
      ux.stroke();

      ux.fillStyle = P.textSecondary;
      ux.font = '10px "JetBrains Mono", monospace';
      var xLbl = projMode === "umap" ? "UMAP_1" : (projMode === "tsne" ? "tSNE_1" : (projMode === "pca" ? "PC_1 (41.8%)" : "PSEUDOTIME"));
      var yLbl = projMode === "umap" ? "UMAP_2" : (projMode === "tsne" ? "tSNE_2" : (projMode === "pca" ? "PC_2 (18.4%)" : "STATE DENSITY"));
      ux.fillText(xLbl, UW - pad - 68, UH - pad + 16);
      ux.fillText(yLbl, pad + 6, pad + 10);

      // Optional soft cluster density hulls
      if (contoursOn && projMode !== "traj") {
        CLUSTERS.forEach(function (c, idx) {
          var center = c[projMode] || c.umap;
          var sp = toScreen(center[0], center[1], pad, wSpan, hSpan);
          var dimmed = activeCluster >= 0 && activeCluster !== idx;
          var rx = Math.max(24, (projMode === "pca" ? 42 : 34) * zoom);
          var ry = Math.max(22, 30 * zoom);
          ux.save();
          ux.globalAlpha = dimmed ? 0.05 : 0.14;
          ux.fillStyle = clusterColor(c.key);
          ux.beginPath(); ux.ellipse(sp[0], sp[1], rx, ry, 0, 0, Math.PI * 2); ux.fill();
          ux.globalAlpha = dimmed ? 0.10 : 0.42;
          ux.strokeStyle = clusterColor(c.key);
          ux.lineWidth = 1.2;
          ux.setLineDash([3, 4]);
          ux.stroke();
          ux.setLineDash([]);
          ux.restore();
        });
      }

      // Trajectory backbone curves when in trajectory mode
      if (projMode === "traj") {
        ux.strokeStyle = P.borderStrong || P.border;
        ux.lineWidth = 2;
        ux.setLineDash([5, 5]);
        [[0, 1], [1, 2], [2, 3], [2, 4]].forEach(function (edge) {
          var sa = toScreen(CLUSTERS[edge[0]].traj[0], CLUSTERS[edge[0]].traj[1], pad, wSpan, hSpan);
          var sb = toScreen(CLUSTERS[edge[1]].traj[0], CLUSTERS[edge[1]].traj[1], pad, wSpan, hSpan);
          ux.beginPath(); ux.moveTo(sa[0], sa[1]); ux.lineTo(sb[0], sb[1]); ux.stroke();
        });
        ux.setLineDash([]);
      }

      var closest = -1, bestD = 14;
      var isGeneMode = MARKER_GENES.indexOf(colorMode) !== -1;
      for (var i = 0; i < CELLS.length; i++) {
        var cell = CELLS[i];
        var base = cell[projMode] || cell.umap;
        var tx = base[0] + (harmonyOn ? 0 : cell.batchDx);
        var ty = base[1] + (harmonyOn ? 0 : cell.batchDy);
        cell.x += (tx - cell.x) * (prefersReduced ? 1 : 0.14);
        cell.y += (ty - cell.y) * (prefersReduced ? 1 : 0.14);

        var driftX = prefersReduced ? 0 : Math.sin(t * 0.0014 + cell.id) * 1.4;
        var driftY = prefersReduced ? 0 : Math.cos(t * 0.0012 + cell.id * 1.3) * 1.4;
        var pt = toScreen(Math.max(0.03, Math.min(0.97, cell.x)), Math.max(0.04, Math.min(0.96, cell.y)), pad, wSpan, hSpan);
        var px = pt[0] + driftX, py = pt[1] + driftY;

        var d = Math.hypot(hoverX - px, hoverY - py);
        if (d < bestD) { bestD = d; closest = i; }

        var dimmed = activeCluster >= 0 && cell.cluster !== activeCluster;
        ux.globalAlpha = dimmed ? 0.14 : (isGeneMode ? 0.94 : 0.88);
        ux.fillStyle = colorMode === "batch" ? batchColor(cell.batch) : (isGeneMode ? exprColor(cell.expr[colorMode]) : clusterColor(CLUSTERS[cell.cluster].key));
        ux.beginPath();
        var rad = (dimmed ? 2.4 : (isGeneMode && cell.expr[colorMode] > 0.6 ? 4.4 : 3.5)) * Math.min(1.4, Math.sqrt(zoom));
        ux.arc(px, py, rad, 0, Math.PI * 2);
        ux.fill();
      }
      hoverCell = closest;

      // Cluster labels
      CLUSTERS.forEach(function (c, idx) {
        if (activeCluster >= 0 && activeCluster !== idx) return;
        var center = c[projMode] || c.umap;
        var sp = toScreen(center[0], center[1], pad, wSpan, hSpan);
        ux.globalAlpha = 0.94;
        ux.fillStyle = P.text;
        ux.font = '600 10px "JetBrains Mono", monospace';
        ux.textAlign = "center";
        ux.fillText(c.name, sp[0], sp[1] - 24 * Math.min(1.3, zoom));
      });
      ux.textAlign = "left";

      // Expression colorbar strip when coloring by a marker gene
      if (isGeneMode) {
        var bx = pad + 8, by = UH - pad - 24, bw = 82, bh = 7;
        for (var s = 0; s < 20; s++) {
          ux.fillStyle = exprColor(s / 19);
          ux.fillRect(bx + (bw / 20) * s, by, bw / 20 + 0.5, bh);
        }
        ux.fillStyle = P.textSecondary;
        ux.font = '9px "JetBrains Mono", monospace';
        ux.fillText(colorMode + " LOW → HIGH", bx, by - 4);
      }

      // Pinned or hovered cell halo
      var highlightIdx = hoverCell >= 0 ? hoverCell : pinnedCell;
      var msg = "";
      if (highlightIdx >= 0) {
        var hc = CELLS[highlightIdx];
        var hcl = CLUSTERS[hc.cluster];
        var hpt = toScreen(Math.max(0.03, Math.min(0.97, hc.x)), Math.max(0.04, Math.min(0.96, hc.y)), pad, wSpan, hSpan);
        ux.globalAlpha = 1;
        ux.strokeStyle = P.text;
        ux.lineWidth = 1.9;
        ux.beginPath(); ux.arc(hpt[0], hpt[1], 7.5, 0, Math.PI * 2); ux.stroke();
        msg = hcl.name.toUpperCase() + " · " + (isGeneMode ? colorMode + "=" + hc.expr[colorMode].toFixed(2) : hcl.marker) + " · B" + (hc.batch + 1);
      } else if (activeCluster >= 0) {
        var ac = CLUSTERS[activeCluster];
        msg = ac.name.toUpperCase() + " · " + ac.marker + (harmonyOn ? " · HARMONY" : " · RAW");
      } else if (isGeneMode) {
        msg = "FEATURE PLOT: " + colorMode + " · ZOOM " + zoom.toFixed(1) + "×";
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

    function stopTour() {
      if (tourTimer) { clearInterval(tourTimer); tourTimer = null; }
      var tb = $("#atlas-tour");
      if (tb) { tb.classList.remove("is-active"); tb.setAttribute("aria-pressed", "false"); tb.textContent = "Tour"; }
    }

    umapCanvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      movedDist = 0;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      panStartX = panX;
      panStartY = panY;
      umapCanvas.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", function (e) {
      var r = umapCanvas.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        hoverX = e.clientX - r.left;
        hoverY = e.clientY - r.top;
      }
      if (dragging) {
        var dx = e.clientX - dragStartX, dy = e.clientY - dragStartY;
        movedDist = Math.hypot(dx, dy);
        panX = Math.max(-180, Math.min(180, panStartX + dx));
        panY = Math.max(-140, Math.min(140, panStartY + dy));
        if (prefersReduced) drawUmap(0);
      } else if (prefersReduced) {
        drawUmap(0);
      }
    });
    window.addEventListener("pointerup", function () {
      if (!dragging) return;
      dragging = false;
      umapCanvas.classList.remove("is-dragging");
      if (movedDist < 6 && hoverCell >= 0) {
        stopTour();
        pinnedCell = pinnedCell === hoverCell ? -1 : hoverCell;
        var cl = CELLS[hoverCell].cluster;
        activeCluster = pinnedCell >= 0 ? cl : -1;
        setLinkedGene(pinnedCell >= 0 ? CLUSTERS[cl].gene : "");
        renderLegend();
        renderInspector();
        drawUmap(performance.now());
      }
    });
    umapCanvas.addEventListener("pointerleave", function () {
      if (!dragging) hoverX = hoverY = -99;
      if (prefersReduced) drawUmap(0);
    });

    if ($("#atlas-zoom-in")) $("#atlas-zoom-in").addEventListener("click", function () { zoom = Math.min(2.4, zoom + 0.3); drawUmap(performance.now()); });
    if ($("#atlas-zoom-out")) $("#atlas-zoom-out").addEventListener("click", function () { zoom = Math.max(1, zoom - 0.3); if (zoom === 1) { panX = panY = 0; } drawUmap(performance.now()); });
    if ($("#atlas-contours")) {
      $("#atlas-contours").addEventListener("click", function () {
        contoursOn = !contoursOn;
        this.classList.toggle("is-active", contoursOn);
        this.setAttribute("aria-pressed", String(contoursOn));
        drawUmap(performance.now());
      });
    }
    if ($("#atlas-tour")) {
      $("#atlas-tour").addEventListener("click", function () {
        if (tourTimer) { stopTour(); return; }
        this.classList.add("is-active");
        this.setAttribute("aria-pressed", "true");
        this.textContent = "Stop";
        function step() {
          var c = CLUSTERS[tourIdx % CLUSTERS.length];
          activeCluster = tourIdx % CLUSTERS.length;
          setColorMode(c.gene);
          tourIdx++;
        }
        step();
        tourTimer = setInterval(step, 2400);
      });
    }

    $$("[data-proj]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        stopTour();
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
        stopTour();
        projMode = "umap";
        colorMode = "cluster";
        harmonyOn = true;
        contoursOn = true;
        activeCluster = -1;
        pinnedCell = -1;
        zoom = 1; panX = panY = 0;
        setLinkedGene("");
        $$("[data-proj]").forEach(function (b) { b.classList.toggle("is-active", b.dataset.proj === "umap"); });
        $$("#atlas-feature-bar [data-color]").forEach(function (b) { b.classList.toggle("is-active", b.dataset.color === "cluster"); });
        if (harmonyBtn) { harmonyBtn.classList.add("is-active"); harmonyBtn.setAttribute("aria-pressed", "true"); harmonyBtn.textContent = "Harmony: On"; }
        if ($("#atlas-contours")) { $("#atlas-contours").classList.add("is-active"); $("#atlas-contours").setAttribute("aria-pressed", "true"); }
        renderLegend();
        renderInspector();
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
      elbow: ["PCA ELBOW VARIANCE & RUNTIME SCALING", "PC variance decay alongside illustrative Trimmomatic multicore adapter-trimming scaling."],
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
          if (linkedGene && g.sym === linkedGene) {
            wx.globalAlpha = 1;
            wx.strokeStyle = P.text; wx.lineWidth = 2;
            wx.beginPath(); wx.arc(gx, gy, 9.5, 0, Math.PI * 2); wx.stroke();
          }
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
          var isLinkedV = linkedGene && gr.lbl.indexOf(linkedGene) === 0;
          wx.globalAlpha = linkedGene ? (isLinkedV ? 0.56 : 0.16) : 0.38; wx.fillStyle = gr.col; wx.fill();
          wx.globalAlpha = linkedGene ? (isLinkedV ? 1 : 0.35) : 0.95; wx.strokeStyle = isLinkedV ? P.text : gr.col; wx.lineWidth = isLinkedV ? 2.6 : 2; wx.stroke();
          wx.fillStyle = P.text; wx.beginPath(); wx.arc(cx, pad + (1 - gr.peak) * h, 4, 0, Math.PI * 2); wx.fill();
          wx.font = (isLinkedV ? "700" : "400") + ' 10px "JetBrains Mono", monospace'; wx.textAlign = "center";
          wx.fillStyle = isLinkedV ? P.text : P.textSecondary; wx.fillText(gr.lbl, cx, WH - 16);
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

        // Illustrative scaling bars (low vs high core count)
        var bars = [
          { lbl: "10 Samples", t4: 4.1, t56: 2.1 },
          { lbl: "20 Samples", t4: 7.4, t56: 3.9 },
          { lbl: "30 Samples", t4: 10.8, t56: 6.0 }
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
          var isLinkedR = linkedGene && gNames[r] === linkedGene;
          wx.globalAlpha = 1;
          wx.fillStyle = isLinkedR ? P.accent : P.textSecondary;
          wx.font = (isLinkedR ? "700" : "400") + ' 10px "JetBrains Mono", monospace';
          wx.fillText(gNames[r], pad, pad + r * ch + ch * 0.62);
          if (isLinkedR) {
            wx.strokeStyle = P.text; wx.lineWidth = 1.6;
            wx.strokeRect(pad + 54, pad + r * ch, cols * cw + 2, ch - 2);
          }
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

    onLinkedGeneChange.push(drawWb);
    wbCanvas.addEventListener("click", function () {
      if (wbMode === "volcano") {
        var pad = 48, w = WW - pad * 2, h = WH - pad * 2;
        var hit = null, best = 16;
        GENES.forEach(function (g) {
          if (["CD3E", "NPHS2", "KRT14", "CD68", "COL1A1"].indexOf(g.sym) === -1) return;
          var d = Math.hypot(wbHoverX - (pad + ((g.fc + 4) / 8) * w), wbHoverY - (pad + (1 - g.p / 11) * h));
          if (d < best) { best = d; hit = g.sym; }
        });
        if (hit) { setLinkedGene(hit); showToast("Linked " + hit + " across Map 01 & Workbench"); }
      } else if (wbMode === "violin") {
        var pad2 = 48, colW2 = (WW - pad2 * 2) / 4;
        var vg = ["CD3E", "NPHS2", "KRT14", "CD68"];
        var gi = Math.floor((wbHoverX - pad2) / colW2);
        if (gi >= 0 && gi < vg.length) { setLinkedGene(vg[gi]); showToast("Linked " + vg[gi] + " across Map 01 & Workbench"); }
      } else if (wbMode === "heatmap") {
        var pad3 = 48, ch3 = (WH - pad3 * 2) / 9;
        var hm = ["CD3E", "TRAC", "NPHS2", "WT1", "KRT14", "EPCAM", "TGFB1", "CD68", "NOTCH1"];
        var ri = Math.floor((wbHoverY - pad3) / ch3);
        if (ri >= 0 && ri < hm.length && ["CD3E", "NPHS2", "KRT14", "CD68", "COL1A1"].indexOf(hm[ri]) !== -1) {
          setLinkedGene(hm[ri]); showToast("Linked " + hm[ri] + " across Map 01 & Workbench");
        }
      }
    });

    sizeWb();
    onThemeCallbacks.push(drawWb);
    window.addEventListener("resize", function () { sizeWb(); drawWb(); });
    drawWb();
  }

  /* --------------------------------------------------------------------------
   * MAP 02: INTERACTIVE INDIA RESEARCH & TEACHING JOURNEY MAP
   * ------------------------------------------------------------------------*/
  var indiaSvg = $("#india-map-svg");
  if (indiaSvg) {
    var INDIA_PATH = "M 120.3,32.3 L 131.6,35.2 L 148.0,46.7 L 161.9,52.4 L 170.8,62.6 L 180.9,70.3 L 175.2,88.1 L 173.3,103.4 L 187.2,111.0 L 200.4,120.6 L 189.7,130.2 L 189.1,139.1 L 206.1,148.0 L 228.8,155.0 L 250.3,161.4 L 269.2,166.5 L 288.8,168.4 L 290.7,158.2 L 291.3,149.3 L 300.2,148.6 L 301.4,158.8 L 312.8,162.6 L 334.9,163.9 L 342.5,160.1 L 350.0,151.2 L 366.4,142.3 L 387.9,134.0 L 404.3,140.3 L 407.5,150.5 L 391.7,162.0 L 379.1,176.0 L 372.8,192.6 L 357.0,202.8 L 353.8,223.8 L 343.7,219.4 L 341.8,202.2 L 331.7,211.7 L 329.8,200.9 L 341.8,192.6 L 332.4,184.3 L 312.8,183.7 L 312.2,170.3 L 300.2,169.0 L 301.4,178.6 L 297.0,189.4 L 300.8,204.1 L 303.3,218.7 L 301.4,229.6 L 284.4,229.6 L 276.8,240.4 L 261.7,254.4 L 246.5,264.0 L 230.1,279.3 L 216.8,294.6 L 200.4,303.5 L 190.3,320.7 L 192.2,337.9 L 185.9,357.6 L 186.5,373.6 L 177.1,387.0 L 157.5,401.9 L 144.9,391.4 L 141.1,377.4 L 129.7,354.5 L 121.5,335.3 L 113.9,314.9 L 104.5,295.8 L 99.4,274.2 L 96.9,251.2 L 95.0,235.9 L 90.0,224.5 L 76.1,232.1 L 66.6,238.5 L 48.9,221.3 L 55.9,213.6 L 40.7,203.4 L 57.1,196.4 L 76.1,190.7 L 67.2,178.6 L 56.5,161.4 L 67.2,148.6 L 90.0,135.2 L 110.8,121.2 L 119.6,101.5 L 119.6,90.0 L 110.8,77.9 L 109.5,63.9 L 105.1,47.3 Z";

    var STOPS = [
      { id: "rourkela", city: "Rourkela, Odisha", short: "Rourkela", cat: "education", x: 249.7, y: 221.1, lx: -8, ly: -4, anchor: "end", lat: "22.26°N", lon: "84.85°E", inst: "BSE & CHSE Odisha (Schooling)", time: "2015 — 2017", desc: "Completed Matriculation (80.83%, BSE Odisha, 2015) and Intermediate PCMB (62.5%, CHSE Odisha, 2015–17).", tags: ["Matriculation 80.83%", "PCMB 62.5%", "Odisha"], projIdx: -1 },
      { id: "sambalpur", city: "Sambalpur, Odisha", short: "Sambalpur", cat: "education", x: 238.7, y: 231.2, lx: -8, ly: 6, anchor: "end", lat: "21.47°N", lon: "83.98°E", inst: "Sambalpur University", time: "2018 — 2021 · 7.99 CGPA", desc: "B.Sc. (Hons) in Zoology (CBZ). Studied each developmental stage of the chick embryo, building strong developmental biology intuition.", tags: ["B.Sc. Zoology Hons", "7.99 CGPA", "Chick Embryology"], projIdx: 9 },
      { id: "gaya", city: "Gaya, Bihar", short: "Gaya", cat: "education", x: 251.6, y: 188.9, lx: 0, ly: -10, anchor: "middle", lat: "24.79°N", lon: "85.00°E", inst: "Central University of South Bihar", time: "2021 — 2023 · 8.13 CGPA", desc: "M.Sc. in Bioinformatics. Academic project under Dr. Vijay Kumar Singh benchmarking Trimmomatic adapter-trimming speed as input file count scaled.", tags: ["M.Sc. Bioinformatics", "8.13 CGPA", "Trimmomatic"], projIdx: 8 },
      { id: "kalyani", city: "Kalyani, West Bengal", short: "Kalyani", cat: "research", x: 294.9, y: 212.0, lx: 9, ly: -5, anchor: "start", lat: "22.98°N", lon: "88.43°E", inst: "National Institute of Biomedical Genomics (NIBMG)", time: "09 Jan 2023 — 13 Jun 2023", desc: "Dissertation Trainee under Prof. Arindam Maitra studying Double Negative T cells in OSCC-GB tumours with Seurat, discovering two candidate driver genes which may regulate cancer.", tags: ["OSCC-GB scRNA-seq", "Seurat", "2 Driver Genes"], projIdx: 0 },
      { id: "westbengal", city: "West Bengal (PdxNucleus)", short: "PdxNucleus", cat: "research", x: 281.2, y: 206.0, lx: -7, ly: -9, anchor: "end", lat: "23.45°N", lon: "87.35°E", inst: "PdxNucleus LLP", time: "04 Dec 2023 — 27 Aug 2026 (2y 9m)", desc: "Three progressive roles—Junior Omics Data Analyst, Bioinformatics Analyst, and Bioinformatics Scientist—delivering 50–60 projects across WGS/WES/cfDNA, 10x scRNA/Visium, bulk/ATAC/miRNA, ONT, and Trinity de novo pipelines.", tags: ["50–60 Projects", "Bioinformatics Scientist", "Nextflow / AWS"], projIdx: 1 },
      { id: "kolkata", city: "Kolkata, West Bengal", short: "Kolkata", cat: "teaching", x: 294.0, y: 217.2, lx: 9, ly: 10, anchor: "start", lat: "22.57°N", lon: "88.36°E", inst: "NIPER Kolkata & Saroj Gupta Cancer Research Institute", time: "Instructor · Hands-on Workshops", desc: "Delivered hands-on RNA-seq analysis training at both NIPER Kolkata and Saroj Gupta Cancer Research Institute.", tags: ["NIPER Kolkata", "SGCRI", "RNA-seq Instructor"], projIdx: 7 },
      { id: "bhubaneswar", city: "Bhubaneswar, Odisha", short: "Bhubaneswar", cat: "teaching", x: 261.9, y: 246.1, lx: 9, ly: 6, anchor: "start", lat: "20.30°N", lon: "85.82°E", inst: "ICMR-RMRC Bhubaneswar", time: "Instructor · Hands-on Workshop", desc: "Delivered practical RNA sequencing pipeline training and workflow mentoring at ICMR-RMRC Bhubaneswar.", tags: ["ICMR-RMRC", "Instructor", "RNA-seq"], projIdx: 7 },
      { id: "kanpur", city: "Kanpur, Uttar Pradesh", short: "Kanpur", cat: "honor", x: 192.6, y: 167.7, lx: -8, ly: -3, anchor: "end", lat: "26.45°N", lon: "80.33°E", inst: "IIT Kanpur · SWAYAM", time: "Elite Certificate", desc: "Completed the SWAYAM course on Human Molecular Genetics conducted by IIT Kanpur and earned the Elite Certificate.", tags: ["SWAYAM", "IIT Kanpur", "Elite Certificate"], projIdx: -1 },
      { id: "pune", city: "Pune & Maharashtra", short: "Pune / MH", cat: "teaching", x: 110.9, y: 268.8, lx: 9, ly: 4, anchor: "start", lat: "18.52°N", lon: "73.86°E", inst: "India Science Festival 2025 & Krushishastra agri, MH", time: "2025 · Instructor", desc: "Instructor for hands-on RNA-seq analysis training at India Science Festival 2025 (Pune) and Krushishastra agri, MH.", tags: ["ISF 2025", "Krushishastra agri", "Instructor"], projIdx: -1 },
      { id: "bengaluru", city: "Bengaluru, Karnataka", short: "Bengaluru", cat: "research", x: 158.0, y: 339.5, lx: 9, ly: 4, anchor: "start", lat: "12.97°N", lon: "77.59°E", inst: "4baseCare · Project Management Executive", time: "01 Sep 2026 — Present", desc: "Current role coordinating precision oncology projects, molecular report review, TMB/MSI, somatic variants, and lung (NSCLC, SCLC) & breast cancer biomarkers (EGFR, ALK, ROS1, KRAS, BRAF, MET, RET, HER2/ERBB2, ER, PR).", tags: ["Current Role", "4baseCare", "Precision Oncology"], projIdx: 2 }
    ];

    var landEl = $("#india-land");
    if (landEl) landEl.setAttribute("d", INDIA_PATH);

    var gratEl = $("#india-graticule");
    if (gratEl) {
      var gHtml = "";
      [70, 75, 80, 85, 90, 95].forEach(function (lon) {
        var gx = 18 + ((lon - 66.5) / 32) * 404;
        gHtml += '<line class="grat-line" x1="' + gx.toFixed(1) + '" y1="22" x2="' + gx.toFixed(1) + '" y2="412"/><text class="grat-lbl" x="' + (gx + 2).toFixed(1) + '" y="34">' + lon + "°E</text>";
      });
      [10, 15, 20, 25, 30, 35].forEach(function (lat) {
        var gy = 18 + ((38.2 - lat) / 31.7) * 404;
        gHtml += '<line class="grat-line" x1="18" y1="' + gy.toFixed(1) + '" x2="424" y2="' + gy.toFixed(1) + '"/><text class="grat-lbl" x="20" y="' + (gy - 3).toFixed(1) + '">' + lat + "°N</text>";
      });
      gratEl.innerHTML = gHtml;
    }

    var jActive = 9; // Default focus: Bengaluru / 4baseCare (Current Role)
    var jFilter = "all";
    var jPlayTimer = null;

    function stopJourneyPlay() {
      if (jPlayTimer) { clearInterval(jPlayTimer); jPlayTimer = null; }
      var pb = $("#map-play");
      if (pb) { pb.classList.remove("is-active"); pb.setAttribute("aria-pressed", "false"); pb.textContent = "Play Route"; }
    }

    function renderJourney() {
      var routesEl = $("#india-routes");
      var pinsEl = $("#india-pins");
      var stopStrip = $("#jn-stop-strip");
      if (routesEl) {
        var rHtml = "";
        for (var i = 0; i < STOPS.length - 1; i++) {
          var a = STOPS[i], b = STOPS[i + 1];
          var mx = (a.x + b.x) / 2;
          var my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.16;
          var act = (i === jActive || i + 1 === jActive) && (jFilter === "all" || a.cat === jFilter || b.cat === jFilter);
          rHtml += '<path class="route-arc' + (act ? " is-active" : "") + '" d="M' + a.x + " " + a.y + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + b.x + " " + b.y + '"/>';
        }
        routesEl.innerHTML = rHtml;
      }

      if (pinsEl) {
        pinsEl.innerHTML = STOPS.map(function (st, idx) {
          var dimmed = jFilter !== "all" && st.cat !== jFilter;
          var active = idx === jActive;
          return '<g class="map-pin' + (active ? " is-active" : "") + (dimmed ? " is-dimmed" : "") + '" tabindex="0" role="button" data-stop="' + idx + '" aria-label="' + esc(st.city + " — " + st.inst) + '">' +
            '<circle class="pin-pulse" cx="' + st.x + '" cy="' + st.y + '" r="8"/>' +
            '<circle class="pin-core pin-' + st.cat + '" cx="' + st.x + '" cy="' + st.y + '" r="' + (active ? 6.5 : 5) + '"/>' +
            '<text x="' + (st.x + st.lx) + '" y="' + (st.y + st.ly) + '" text-anchor="' + st.anchor + '">' + esc(st.short) + "</text></g>";
        }).join("");
      }

      var cur = STOPS[jActive];
      if ($("#journey-coords")) $("#journey-coords").textContent = cur.lat + " · " + cur.lon;
      if ($("#jn-counter")) $("#jn-counter").textContent = "STOP " + String(jActive + 1).padStart(2, "0") + " / " + String(STOPS.length).padStart(2, "0");
      if ($("#jn-badge")) $("#jn-badge").textContent = cur.cat.toUpperCase();
      if ($("#jn-city")) $("#jn-city").textContent = cur.city;
      if ($("#jn-inst")) $("#jn-inst").textContent = cur.inst;
      if ($("#jn-time")) $("#jn-time").textContent = cur.time;
      if ($("#jn-desc")) $("#jn-desc").textContent = cur.desc;
      if ($("#jn-tags")) $("#jn-tags").innerHTML = cur.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
      var openBtn = $("#jn-open-project");
      if (openBtn) {
        if (cur.projIdx >= 0) {
          openBtn.hidden = false;
          openBtn.dataset.pidx = String(cur.projIdx);
        } else {
          openBtn.hidden = true;
        }
      }
      if (stopStrip) {
        stopStrip.innerHTML = STOPS.map(function (st, idx) {
          return '<button type="button" class="stop-chip' + (idx === jActive ? " is-active" : "") + '" data-stop="' + idx + '">' + esc(st.short) + "</button>";
        }).join("");
      }
    }

    function setJourneyStop(idx) {
      jActive = (idx + STOPS.length) % STOPS.length;
      renderJourney();
    }

    indiaSvg.addEventListener("click", function (e) {
      var pin = e.target.closest("[data-stop]");
      if (!pin) return;
      stopJourneyPlay();
      setJourneyStop(Number(pin.dataset.stop));
    });
    indiaSvg.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        var pin = e.target.closest("[data-stop]");
        if (pin) { e.preventDefault(); stopJourneyPlay(); setJourneyStop(Number(pin.dataset.stop)); }
      }
    });
    indiaSvg.addEventListener("pointerover", function (e) {
      var pin = e.target.closest("[data-stop]");
      if (pin && $("#journey-coords")) {
        var st = STOPS[Number(pin.dataset.stop)];
        $("#journey-coords").textContent = st.short.toUpperCase() + " · " + st.lat + " · " + st.lon;
      }
    });
    if ($("#jn-stop-strip")) {
      $("#jn-stop-strip").addEventListener("click", function (e) {
        var b = e.target.closest("[data-stop]");
        if (b) { stopJourneyPlay(); setJourneyStop(Number(b.dataset.stop)); }
      });
    }
    if ($("#jn-prev")) $("#jn-prev").addEventListener("click", function () { stopJourneyPlay(); setJourneyStop(jActive - 1); });
    if ($("#jn-next")) $("#jn-next").addEventListener("click", function () { stopJourneyPlay(); setJourneyStop(jActive + 1); });
    if ($("#jn-open-project")) {
      $("#jn-open-project").addEventListener("click", function () {
        var idx = Number(this.dataset.pidx);
        if (idx >= 0) openCaseStudy(idx);
      });
    }

    var jFilters = $("#journey-filters");
    if (jFilters) {
      jFilters.addEventListener("click", function (e) {
        var b = e.target.closest("[data-jcat]");
        if (!b) return;
        stopJourneyPlay();
        jFilter = b.dataset.jcat;
        $$("[data-jcat]", jFilters).forEach(function (x) {
          var on = x === b;
          x.classList.toggle("is-active", on);
          x.setAttribute("aria-pressed", String(on));
        });
        if (jFilter !== "all") {
          var firstMatch = STOPS.findIndex(function (s) { return s.cat === jFilter; });
          if (firstMatch >= 0) jActive = firstMatch;
        }
        renderJourney();
      });
    }

    var targetVb = [12, 18, 424, 402];
    var curVb = [12, 18, 424, 402];
    var vbAnim = null;
    function setMapView(box, isEast) {
      targetVb = box;
      if ($("#map-view-all")) { $("#map-view-all").classList.toggle("is-active", !isEast); $("#map-view-all").setAttribute("aria-pressed", String(!isEast)); }
      if ($("#map-view-east")) { $("#map-view-east").classList.toggle("is-active", isEast); $("#map-view-east").setAttribute("aria-pressed", String(isEast)); }
      if (prefersReduced) { curVb = targetVb.slice(); indiaSvg.setAttribute("viewBox", curVb.join(" ")); return; }
      if (vbAnim) cancelAnimationFrame(vbAnim);
      function tick() {
        var done = true;
        for (var i = 0; i < 4; i++) {
          var diff = targetVb[i] - curVb[i];
          if (Math.abs(diff) > 0.4) { curVb[i] += diff * 0.22; done = false; }
          else curVb[i] = targetVb[i];
        }
        indiaSvg.setAttribute("viewBox", curVb.map(function (v) { return v.toFixed(1); }).join(" "));
        if (!done) vbAnim = requestAnimationFrame(tick);
      }
      vbAnim = requestAnimationFrame(tick);
    }
    if ($("#map-view-all")) $("#map-view-all").addEventListener("click", function () { setMapView([12, 18, 424, 402], false); });
    if ($("#map-view-east")) $("#map-view-east").addEventListener("click", function () { setMapView([202, 162, 130, 114], true); });
    if ($("#map-play")) {
      $("#map-play").addEventListener("click", function () {
        if (jPlayTimer) { stopJourneyPlay(); return; }
        this.classList.add("is-active");
        this.setAttribute("aria-pressed", "true");
        this.textContent = "Pause";
        jPlayTimer = setInterval(function () { setJourneyStop(jActive + 1); }, 2300);
      });
    }

    renderJourney();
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
        s += '<text x="24" y="24">Illustrative runtime scaling</text>';
        s += '<rect x="220" y="16" width="8" height="8" rx="2" fill="var(--periwinkle-soft)"/><text x="232" y="23">Base</text>';
        s += '<rect x="278" y="16" width="8" height="8" rx="2" fill="var(--accent)"/><text x="290" y="23">Scaled</text>';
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
        s += '<text x="244" y="138">50–60 multi-omics cohorts</text>';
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
    { label: "Jump to Single-Cell & Expression Maps", cat: "Section", run: function () { location.hash = "#studio"; } },
    { label: "Jump to India Research & Teaching Map", cat: "Section", run: function () { location.hash = "#journey"; } },
    { label: "Jump to Research & Case Studies", cat: "Section", run: function () { location.hash = "#projects"; } },
    { label: "Jump to Profile & Zoology Bridge", cat: "Section", run: function () { location.hash = "#about"; } },
    { label: "Jump to Experience (4baseCare, PdxNucleus & NIBMG)", cat: "Section", run: function () { location.hash = "#experience"; } },
    { label: "Jump to Technical Toolkit (" + totalToolsCount + " Skills)", cat: "Section", run: function () { location.hash = "#skills"; } },
    { label: "Jump to Education & IIT Kanpur Award", cat: "Section", run: function () { location.hash = "#education"; } },
    { label: "Jump to Contact", cat: "Section", run: function () { location.hash = "#contact"; } },
    { label: "Toggle Silk Ivory / Midnight Wisteria Theme", cat: "Action", run: function () { if (themeBtn) themeBtn.click(); } },
    { label: "Copy Email (subhashreesahu975@gmail.com)", cat: "Action", run: function () { copyText("subhashreesahu975@gmail.com", "Copied email: subhashreesahu975@gmail.com"); } },
    { label: "Copy Phone (+91 6370864730)", cat: "Action", run: function () { copyText("+91 6370864730", "Copied phone: +91 6370864730"); } },
    { label: "Download Resume (Sahu_Subhashree_Resume.pdf)", cat: "Document", run: function () { var a = document.createElement("a"); a.href = "Sahu_Subhashree_Resume.pdf"; a.download = ""; a.click(); } },
    { label: "Open GitHub Profile (SubhashreeTech)", cat: "External", run: function () { window.open("https://github.com/SubhashreeTech", "_blank", "noopener,noreferrer"); } },
    { label: "Open LinkedIn Profile", cat: "External", run: function () { window.open("https://www.linkedin.com/in/subhashree-sahu-9a93b8244/", "_blank", "noopener,noreferrer"); } }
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
      $$("section h2, .sub, .ledger-row, .focus-cell, .edu-row, .award-strip, .ws-block, .field-note-card, .brief-card").forEach(function (el) {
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
