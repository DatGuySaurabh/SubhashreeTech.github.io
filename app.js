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
      surface: cs.getPropertyValue("--surface").trim() || (isDark ? "#1B1827" : "#FFFFFF"),
      elevated: cs.getPropertyValue("--surface-elevated").trim() || (isDark ? "#231F32" : "#F5EFF8"),
      text: cs.getPropertyValue("--text").trim() || (isDark ? "#F6F2FA" : "#1F1D2B"),
      textSecondary: cs.getPropertyValue("--text-secondary").trim() || (isDark ? "#C0B9D1" : "#534E67"),
      textMuted: cs.getPropertyValue("--text-muted").trim() || (isDark ? "#928AA6" : "#76708B"),
      accent: cs.getPropertyValue("--accent").trim() || (isDark ? "#E9A6BA" : "#9A556B"),
      sage: cs.getPropertyValue("--sage-soft").trim() || (isDark ? "#9EDAC0" : "#6DA07A"),
      periwinkle: cs.getPropertyValue("--periwinkle-soft").trim() || (isDark ? "#B4BDF8" : "#7E8CE0"),
      peach: cs.getPropertyValue("--peach-soft").trim() || (isDark ? "#F5C0A2" : "#E29578"),
      mauve: cs.getPropertyValue("--mauve-soft").trim() || (isDark ? "#CBB8EA" : "#A589C1"),
      border: cs.getPropertyValue("--border").trim() || (isDark ? "#2F2941" : "#E5DDEA")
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
      var lo = hexToRgb(P.dark ? "#352F4A" : "#E5DDEA");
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
   * MAP 02: EXACT TRACED INDIA MAP (EXPERIENCE / TEACHING / EDUCATION / HONORS)
   * ------------------------------------------------------------------------*/
  var indiaSvg = $("#india-map-svg");
  if (indiaSvg) {
    var INDIA_PATH = "M 113.6,16.8 L 115.9,18.6 L 120.6,18.6 L 122.3,17.4 L 126.4,22.6 L 134.5,30.1 L 136.8,30.1 L 140.9,33.6 L 142.0,37.7 L 144.3,40.0 L 150.1,40.0 L 154.2,45.2 L 161.7,43.5 L 164.1,40.6 L 169.3,38.8 L 175.1,38.8 L 179.7,35.9 L 183.8,39.4 L 187.2,40.0 L 192.5,44.6 L 191.9,48.1 L 189.0,53.9 L 189.0,57.4 L 181.4,63.2 L 180.9,66.7 L 179.1,69.0 L 175.1,68.4 L 172.8,70.7 L 173.3,74.2 L 171.6,76.5 L 171.6,78.8 L 174.5,81.7 L 179.1,82.9 L 178.0,86.4 L 180.9,89.9 L 181.4,92.2 L 179.7,94.5 L 178.0,93.9 L 173.9,98.0 L 171.6,98.0 L 168.7,96.2 L 166.4,99.7 L 169.3,104.3 L 169.3,109.0 L 170.4,111.9 L 172.8,114.2 L 174.5,114.2 L 176.8,115.9 L 177.4,118.3 L 181.4,122.3 L 184.3,121.7 L 190.7,125.2 L 190.7,127.0 L 193.0,129.3 L 197.7,129.9 L 202.3,133.3 L 202.3,134.5 L 201.2,134.5 L 192.5,143.2 L 192.5,144.9 L 190.7,146.7 L 191.3,150.7 L 188.4,157.1 L 192.5,160.6 L 194.8,160.6 L 195.9,159.4 L 199.4,163.5 L 204.1,164.1 L 215.1,173.3 L 218.0,172.8 L 221.4,173.9 L 224.9,176.8 L 229.0,176.2 L 231.3,179.7 L 236.5,180.9 L 239.4,179.1 L 242.9,179.7 L 244.1,178.6 L 249.3,178.0 L 251.6,180.3 L 254.5,180.3 L 255.7,184.3 L 258.0,186.7 L 261.4,187.2 L 264.3,189.6 L 269.6,188.4 L 272.5,191.9 L 279.4,191.9 L 281.7,194.2 L 286.4,194.2 L 289.3,192.5 L 291.6,194.8 L 298.6,194.8 L 300.3,193.6 L 303.2,193.6 L 305.5,191.3 L 305.5,186.1 L 302.6,181.4 L 303.2,174.5 L 304.9,172.2 L 303.8,167.5 L 306.7,167.5 L 310.7,164.6 L 313.0,165.8 L 314.2,167.5 L 314.2,170.4 L 313.0,172.2 L 313.0,175.1 L 314.2,176.2 L 313.6,180.3 L 319.4,185.5 L 322.9,184.3 L 328.7,187.2 L 330.4,185.5 L 332.8,185.5 L 336.8,183.2 L 342.6,185.5 L 344.9,185.5 L 346.7,183.8 L 354.2,183.2 L 355.9,181.4 L 358.3,181.4 L 360.6,179.1 L 360.6,173.9 L 357.1,171.0 L 353.0,170.4 L 352.5,165.2 L 355.4,167.5 L 357.1,167.5 L 360.0,165.2 L 364.6,165.2 L 367.5,162.3 L 366.4,160.0 L 369.9,156.5 L 372.2,156.5 L 374.5,154.2 L 374.5,151.9 L 376.2,149.6 L 379.7,150.1 L 382.6,149.0 L 386.1,145.5 L 387.8,141.4 L 392.5,136.8 L 395.4,139.1 L 403.5,140.9 L 407.0,136.2 L 411.0,133.3 L 412.8,133.3 L 416.8,136.2 L 416.2,138.0 L 420.3,143.8 L 419.1,146.7 L 422.0,149.6 L 424.3,150.7 L 427.2,150.1 L 431.3,151.3 L 430.7,153.6 L 431.9,155.9 L 426.1,162.3 L 426.7,164.6 L 430.7,169.9 L 427.2,169.3 L 424.3,166.4 L 418.0,168.7 L 407.5,179.1 L 407.5,180.3 L 404.6,180.9 L 402.3,183.2 L 404.6,191.3 L 402.3,199.4 L 397.7,204.1 L 397.7,206.4 L 400.0,209.9 L 399.4,212.8 L 397.7,214.5 L 397.7,217.4 L 395.4,219.7 L 394.2,227.2 L 393.0,228.4 L 391.3,227.2 L 389.0,227.8 L 386.1,226.7 L 383.8,229.0 L 383.8,244.1 L 382.0,244.1 L 379.7,246.4 L 382.0,259.1 L 379.7,265.5 L 378.0,264.3 L 375.1,265.5 L 374.5,264.9 L 373.3,252.2 L 370.4,248.1 L 371.6,246.4 L 371.6,243.5 L 369.3,240.6 L 369.3,237.1 L 366.4,234.2 L 362.9,236.5 L 362.9,238.3 L 361.2,240.0 L 361.2,246.4 L 360.0,247.5 L 356.5,245.2 L 354.8,245.8 L 354.8,242.9 L 351.9,237.1 L 353.0,229.6 L 360.0,225.5 L 366.4,217.4 L 365.8,212.2 L 363.5,209.9 L 360.0,209.9 L 358.3,211.6 L 352.5,210.4 L 349.0,210.4 L 346.7,211.6 L 343.2,210.4 L 341.4,212.2 L 330.4,210.4 L 331.6,204.6 L 330.4,203.5 L 330.4,200.6 L 328.1,198.3 L 324.6,199.4 L 318.3,194.2 L 317.1,194.2 L 314.8,197.7 L 311.3,194.2 L 308.4,195.4 L 306.1,197.7 L 305.5,201.2 L 311.9,207.5 L 315.4,207.5 L 318.3,210.4 L 318.3,212.2 L 317.7,213.3 L 314.8,212.8 L 312.5,213.9 L 310.1,216.2 L 310.1,218.6 L 306.7,221.4 L 306.7,223.2 L 310.1,227.2 L 315.4,227.8 L 315.9,233.6 L 313.6,235.9 L 313.6,238.3 L 317.1,241.2 L 317.1,244.1 L 320.6,247.0 L 318.8,249.3 L 320.0,251.6 L 319.4,255.7 L 322.9,264.3 L 321.7,270.1 L 324.1,275.4 L 321.2,275.4 L 320.0,276.5 L 318.3,275.4 L 315.9,276.5 L 313.6,275.4 L 311.9,276.5 L 309.6,275.9 L 307.2,273.6 L 304.3,273.6 L 296.8,275.9 L 292.8,280.0 L 292.2,282.3 L 294.5,285.2 L 294.5,289.3 L 291.6,292.2 L 292.2,295.1 L 285.8,301.4 L 272.5,306.7 L 267.8,310.7 L 261.4,317.1 L 260.9,319.4 L 254.5,327.5 L 246.4,332.2 L 243.5,335.1 L 242.9,339.7 L 239.4,343.2 L 233.6,344.9 L 229.0,349.6 L 230.1,352.5 L 229.6,357.7 L 227.8,357.1 L 224.9,359.4 L 216.2,362.3 L 214.5,360.6 L 212.8,360.6 L 204.6,372.2 L 201.7,369.9 L 198.8,369.9 L 194.2,373.9 L 193.6,376.2 L 190.7,379.1 L 190.7,383.8 L 193.0,390.1 L 191.9,397.7 L 194.8,403.5 L 194.2,407.5 L 195.4,408.7 L 196.5,413.9 L 193.6,419.7 L 191.3,422.0 L 191.9,424.9 L 187.2,429.6 L 186.1,433.6 L 186.1,440.6 L 187.2,442.9 L 187.2,451.6 L 188.4,457.4 L 179.7,457.4 L 176.8,460.3 L 177.4,462.0 L 171.6,469.6 L 171.6,471.3 L 174.5,474.2 L 174.5,475.4 L 168.1,475.4 L 165.8,477.1 L 161.7,477.1 L 158.8,480.6 L 158.3,488.1 L 155.4,488.7 L 149.6,493.3 L 145.5,493.3 L 143.8,491.6 L 141.4,491.6 L 131.0,481.7 L 128.7,477.7 L 128.7,474.2 L 127.5,473.0 L 126.4,466.1 L 124.6,462.6 L 125.8,459.1 L 121.2,452.8 L 120.0,445.2 L 116.5,440.0 L 115.4,435.4 L 107.2,427.2 L 102.0,413.9 L 100.9,402.9 L 98.0,397.1 L 97.4,391.9 L 95.1,389.6 L 95.1,387.8 L 88.1,377.4 L 87.0,372.8 L 83.5,367.5 L 83.5,364.6 L 81.2,360.6 L 80.0,351.3 L 80.6,347.8 L 78.8,343.8 L 78.8,339.1 L 76.5,333.3 L 76.5,330.4 L 74.2,328.1 L 75.4,326.4 L 74.2,324.1 L 75.4,320.0 L 73.6,318.3 L 74.2,312.5 L 71.9,306.7 L 74.2,298.0 L 76.5,295.1 L 74.2,285.8 L 71.9,282.3 L 74.2,280.0 L 74.2,277.1 L 71.3,274.2 L 73.0,271.3 L 70.1,268.4 L 66.7,270.7 L 69.0,274.2 L 67.2,275.9 L 67.8,278.3 L 64.9,281.2 L 64.3,283.5 L 59.7,286.4 L 55.7,287.0 L 53.9,288.7 L 49.9,289.9 L 45.8,289.9 L 44.6,291.0 L 41.7,289.3 L 39.4,289.3 L 31.3,281.7 L 29.0,277.1 L 16.8,264.3 L 16.2,260.3 L 16.8,259.1 L 19.1,259.1 L 21.4,261.4 L 27.2,261.4 L 28.4,260.3 L 30.7,260.3 L 32.5,258.6 L 35.9,258.6 L 40.0,254.5 L 40.0,253.3 L 37.7,251.0 L 35.9,251.0 L 34.2,252.8 L 30.1,252.8 L 28.4,254.5 L 23.2,253.9 L 15.7,249.9 L 9.3,241.7 L 5.2,238.8 L 7.5,233.0 L 12.8,234.2 L 15.1,231.9 L 15.1,228.4 L 22.0,230.1 L 24.9,230.1 L 26.7,229.0 L 30.7,231.9 L 33.6,232.5 L 34.8,232.5 L 37.1,229.6 L 41.7,229.6 L 42.9,228.4 L 46.4,231.9 L 47.5,231.9 L 50.4,229.0 L 51.6,223.2 L 49.9,220.3 L 49.9,217.4 L 47.0,212.8 L 46.4,209.3 L 44.1,207.0 L 41.7,207.0 L 38.3,201.7 L 38.3,198.3 L 40.6,194.8 L 40.6,193.0 L 38.3,190.7 L 35.9,190.7 L 30.7,187.8 L 30.1,182.0 L 38.3,175.1 L 42.9,168.7 L 45.2,167.5 L 48.7,167.5 L 48.7,170.4 L 51.0,172.8 L 56.8,171.6 L 64.9,171.6 L 73.0,162.9 L 73.6,160.0 L 77.1,155.9 L 81.2,155.4 L 84.6,151.9 L 89.9,143.8 L 91.6,137.4 L 95.7,136.8 L 99.7,133.3 L 99.7,129.3 L 105.5,123.5 L 106.1,120.6 L 108.4,118.3 L 108.4,115.9 L 110.1,114.2 L 108.4,108.4 L 109.6,106.1 L 114.8,102.6 L 118.3,102.6 L 120.6,100.3 L 120.6,98.6 L 118.3,96.2 L 112.5,95.1 L 108.4,89.9 L 106.7,89.9 L 102.6,86.4 L 98.6,85.8 L 95.7,83.5 L 96.8,73.6 L 96.2,70.1 L 95.1,69.0 L 95.1,59.1 L 96.2,59.1 L 99.1,55.7 L 100.9,55.7 L 104.3,52.2 L 104.3,51.0 L 90.4,37.1 L 84.6,37.7 L 82.9,31.9 L 92.2,22.6 L 98.6,22.0 L 100.9,19.1 L 105.5,20.3 L 109.6,17.4 L 112.5,18.0 Z";
    var ISLAND_PATHS = ["M 389.0,395.9 L 391.9,395.9 L 391.3,399.4 L 391.9,403.5 L 390.1,405.2 L 391.3,409.9 L 390.7,413.9 L 394.2,416.8 L 393.0,420.9 L 394.8,424.3 L 391.3,422.6 L 389.0,424.9 L 389.6,429.0 L 388.4,431.3 L 389.6,432.5 L 389.0,434.2 L 390.1,435.4 L 389.6,438.3 L 387.8,440.0 L 388.4,442.3 L 387.8,445.8 L 386.1,445.8 L 384.3,444.6 L 383.8,440.6 L 380.3,437.7 L 382.0,437.1 L 384.3,439.4 L 385.5,439.4 L 389.0,435.9 L 389.0,434.8 L 383.2,429.0 L 381.4,429.6 L 380.9,428.4 L 382.0,427.8 L 383.8,428.4 L 386.1,426.1 L 386.1,424.3 L 384.9,422.6 L 387.2,419.7 L 387.2,413.3 L 386.1,412.2 L 387.2,411.0 L 387.2,408.1 L 386.1,405.8 L 386.7,403.5 L 388.4,401.7 Z", "M 66.1,433.0 L 67.8,433.6 L 67.8,434.8 L 70.1,437.1 L 71.3,437.1 L 73.0,435.4 L 73.0,438.3 L 72.5,439.4 L 70.1,439.4 L 67.2,442.3 L 67.8,444.1 L 64.3,447.0 L 64.3,449.3 L 66.1,451.0 L 63.8,453.3 L 63.2,455.7 L 63.8,458.6 L 60.9,458.6 L 58.0,460.9 L 57.4,459.7 L 58.0,457.4 L 59.1,457.4 L 62.0,454.5 L 64.3,451.6 L 64.3,450.4 L 60.9,446.4 L 59.7,446.4 L 56.8,448.7 L 56.2,446.4 L 57.4,444.1 L 53.9,440.0 L 57.4,436.5 L 57.4,434.2 L 58.6,434.2 L 59.1,435.4 L 56.2,438.3 L 57.4,442.3 L 59.7,444.6 L 63.8,446.4 L 66.1,444.1 L 66.7,440.0 L 68.4,438.3 L 68.4,436.5 L 66.1,434.2 Z", "M 407.0,489.3 L 408.7,491.0 L 411.0,491.6 L 413.9,495.1 L 413.9,498.0 L 415.7,499.7 L 415.1,503.2 L 413.3,503.2 L 410.4,500.3 L 409.9,498.0 L 410.4,495.7 L 406.4,491.0 Z", "M 398.3,477.1 L 399.4,477.1 L 402.9,481.2 L 404.6,481.2 L 407.0,478.8 L 407.0,480.0 L 408.7,481.7 L 408.1,483.5 L 405.2,486.4 L 404.1,485.8 L 403.5,483.5 L 401.2,481.2 L 399.4,480.6 L 399.4,478.8 Z", "M 54.5,422.0 L 55.1,424.9 L 52.2,427.8 L 53.3,430.7 L 52.2,430.7 L 51.0,430.7 L 49.9,429.0 L 53.3,425.5 L 53.3,423.2 Z", "M 394.8,384.9 L 396.5,387.2 L 393.6,390.7 L 393.0,390.7 L 393.0,388.4 L 394.8,386.7 Z", "M 81.7,447.0 L 84.1,448.7 L 82.9,451.0 L 80.6,449.3 L 81.7,447.0 L 84.1,448.7 L 82.9,451.0 L 80.6,449.3 Z"];
    var ISLAND_DOTS = [[66.5, 478.7, 1.3], [408.1, 475.5, 1.3], [393.3, 466.4, 1.3], [80.6, 461.3, 1.2], [69.2, 487.2, 0.9]];

    var STOPS = [
      { id: "rourkela", city: "Rourkela, Odisha", short: "Rourkela", cat: "education", x: 262.0, y: 267.0, lx: 8, ly: -5, anchor: "start", lat: "22.26°N", lon: "84.85°E", inst: "BSE & CHSE Odisha (Schooling)", time: "2015 — 2017", desc: "Completed Matriculation (80.83%, BSE Odisha, 2015) and Intermediate PCMB (62.5%, CHSE Odisha, 2015–17).", tags: ["Matriculation 80.83%", "PCMB 62.5%", "Odisha"], projIdx: -1 },
      { id: "sambalpur", city: "Sambalpur, Odisha", short: "Sambalpur", cat: "education", x: 252.0, y: 279.0, lx: -8, ly: 5, anchor: "end", lat: "21.47°N", lon: "83.98°E", inst: "Sambalpur University", time: "2018 — 2021 · 7.99 CGPA", desc: "B.Sc. (Hons) in Zoology (CBZ). Studied each developmental stage of the chick embryo, building strong developmental biology intuition.", tags: ["B.Sc. Zoology Hons", "7.99 CGPA", "Chick Embryology"], projIdx: 9 },
      { id: "gaya", city: "Gaya, Bihar", short: "Gaya", cat: "education", x: 264.0, y: 224.0, lx: 0, ly: -11, anchor: "middle", lat: "24.79°N", lon: "85.00°E", inst: "Central University of South Bihar", time: "2021 — 2023 · 8.13 CGPA", desc: "M.Sc. in Bioinformatics. Academic project under Dr. Vijay Kumar Singh benchmarking Trimmomatic adapter-trimming speed as input file count scaled.", tags: ["M.Sc. Bioinformatics", "8.13 CGPA", "Trimmomatic"], projIdx: 8 },
      { id: "kalyani", city: "Kalyani, West Bengal", short: "Kalyani", cat: "experience", x: 303.5, y: 245.5, lx: 9, ly: 0, anchor: "start", lat: "22.98°N", lon: "88.43°E", inst: "National Institute of Biomedical Genomics (NIBMG)", time: "09 Jan 2023 — 13 Jun 2023 (5m)", desc: "Dissertation Trainee under Prof. Arindam Maitra studying Double Negative T cells in OSCC-GB tumours with Seurat, discovering two candidate driver genes which may regulate cancer.", tags: ["Dissertation", "OSCC-GB scRNA-seq", "2 Driver Genes"], projIdx: 0 },
      { id: "westbengal", city: "West Bengal (PdxNucleus LLP)", short: "PdxNucleus", cat: "experience", x: 302.5, y: 232.0, lx: -9, ly: -6, anchor: "end", lat: "23.45°N", lon: "87.35°E", inst: "PdxNucleus LLP · 3 Progressive Roles", time: "04 Dec 2023 — 27 Aug 2026 (2y 9m)", desc: "Junior Omics Data Analyst (16m) → Bioinformatics Analyst (12m) → Bioinformatics Scientist (5m). Delivered 50–60 projects across WGS/WES/cfDNA, 10x scRNA/Visium, bulk/ATAC/miRNA, ONT & Trinity de novo.", tags: ["50–60 Projects", "3 Promotions", "Nextflow / AWS"], projIdx: 1 },
      { id: "bengaluru", city: "Bengaluru, Karnataka", short: "Bengaluru", cat: "experience", x: 144.5, y: 412.5, lx: 9, ly: 4, anchor: "start", lat: "12.97°N", lon: "77.59°E", inst: "4baseCare · Project Management Executive", time: "01 Sep 2026 — Present", desc: "Current role coordinating precision oncology projects, molecular report review, TMB/MSI, somatic variants, and lung (NSCLC, SCLC) & breast cancer biomarkers (EGFR, ALK, ROS1, KRAS, BRAF, MET, RET, HER2/ERBB2, ER, PR).", tags: ["Current Role", "4baseCare", "Precision Oncology"], projIdx: 2 },
      { id: "kolkata", city: "Kolkata, West Bengal", short: "Kolkata", cat: "teaching", x: 301.5, y: 255.0, lx: 9, ly: 10, anchor: "start", lat: "22.57°N", lon: "88.36°E", inst: "NIPER Kolkata & Saroj Gupta Cancer Research Institute", time: "Instructor · Hands-on Workshops", desc: "Delivered hands-on RNA-seq analysis training at both NIPER Kolkata and Saroj Gupta Cancer Research Institute.", tags: ["NIPER Kolkata", "SGCRI", "RNA-seq Instructor"], projIdx: 7 },
      { id: "bhubaneswar", city: "Bhubaneswar, Odisha", short: "Bhubaneswar", cat: "teaching", x: 269.0, y: 294.5, lx: 9, ly: 6, anchor: "start", lat: "20.30°N", lon: "85.82°E", inst: "ICMR-RMRC Bhubaneswar", time: "Instructor · Hands-on Workshop", desc: "Delivered practical RNA sequencing pipeline training and workflow mentoring at ICMR-RMRC Bhubaneswar.", tags: ["ICMR-RMRC", "Instructor", "RNA-seq"], projIdx: 7 },
      { id: "pune", city: "Pune & Maharashtra", short: "Pune / MH", cat: "teaching", x: 91.0, y: 323.0, lx: 9, ly: 4, anchor: "start", lat: "18.52°N", lon: "73.86°E", inst: "India Science Festival 2025 & Krushishastra agri, MH", time: "2025 · Instructor", desc: "Instructor for hands-on RNA-seq analysis training at India Science Festival 2025 (Pune) and Krushishastra agri, MH.", tags: ["ISF 2025", "Krushishastra agri", "Instructor"], projIdx: -1 },
      { id: "kanpur", city: "Kanpur, Uttar Pradesh", short: "Kanpur", cat: "honor", x: 186.0, y: 193.0, lx: -9, ly: -3, anchor: "end", lat: "26.45°N", lon: "80.33°E", inst: "IIT Kanpur · SWAYAM", time: "Elite Certificate", desc: "Completed the SWAYAM course on Human Molecular Genetics conducted by IIT Kanpur and earned the Elite Certificate.", tags: ["SWAYAM", "IIT Kanpur", "Elite Certificate"], projIdx: -1 }
    ];

    var TRACK_PATHS = [
      { cat: "experience", ids: ["kalyani", "westbengal", "bengaluru"] },
      { cat: "education", ids: ["rourkela", "sambalpur", "gaya"] },
      { cat: "teaching", ids: ["kolkata", "bhubaneswar", "pune"] }
    ];

    var landEl = $("#india-land");
    if (landEl) landEl.setAttribute("d", INDIA_PATH);

    var islEl = $("#india-islands");
    if (islEl) {
      islEl.innerHTML =
        ISLAND_PATHS.map(function (pd) { return '<path class="india-island" d="' + pd + '"/>'; }).join("") +
        ISLAND_DOTS.map(function (pt) { return '<circle class="india-island" cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + pt[2] + '"/>'; }).join("");
    }

    var jActive = 5; // Default focus: Bengaluru / 4baseCare (Current Role)
    var jFilter = "all";
    var jPlayTimer = null;

    function stopJourneyPlay() {
      if (jPlayTimer) { clearInterval(jPlayTimer); jPlayTimer = null; }
      var pb = $("#map-play");
      if (pb) { pb.classList.remove("is-active"); pb.setAttribute("aria-pressed", "false"); pb.textContent = "Play Route"; }
    }

    function pinShape(st, active) {
      if (st.cat === "teaching") {
        var r = active ? 7.5 : 6;
        return '<polygon class="pin-core pin-teaching" points="' + st.x + "," + (st.y - r) + " " + (st.x + r) + "," + st.y + " " + st.x + "," + (st.y + r) + " " + (st.x - r) + "," + st.y + '"/>';
      }
      if (st.cat === "education") {
        var t = active ? 7.5 : 6;
        return '<polygon class="pin-core pin-education" points="' + st.x + "," + (st.y - t) + " " + (st.x + t * 0.95) + "," + (st.y + t * 0.72) + " " + (st.x - t * 0.95) + "," + (st.y + t * 0.72) + '"/>';
      }
      if (st.cat === "honor") {
        var s = active ? 6.2 : 5;
        return '<rect class="pin-core pin-honor" x="' + (st.x - s) + '" y="' + (st.y - s) + '" width="' + (s * 2) + '" height="' + (s * 2) + '" rx="2"/>';
      }
      return '<circle class="pin-core pin-experience" cx="' + st.x + '" cy="' + st.y + '" r="' + (active ? 6.5 : 5.2) + '"/>';
    }

    function stopById(id) {
      for (var k = 0; k < STOPS.length; k++) if (STOPS[k].id === id) return STOPS[k];
      return null;
    }

    function renderJourney() {
      var routesEl = $("#india-routes");
      var pinsEl = $("#india-pins");
      var stopStrip = $("#jn-stop-strip");
      var cur = STOPS[jActive];

      if (routesEl) {
        var rHtml = "";
        TRACK_PATHS.forEach(function (tr) {
          if (jFilter !== "all" && jFilter !== tr.cat) return;
          for (var i = 0; i < tr.ids.length - 1; i++) {
            var a = stopById(tr.ids[i]), b = stopById(tr.ids[i + 1]);
            if (!a || !b) continue;
            var mx = (a.x + b.x) / 2;
            var my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.14;
            var act = (cur.cat === tr.cat) && (cur.id === a.id || cur.id === b.id);
            rHtml += '<path class="route-arc route-' + tr.cat + (act ? " is-active" : "") + '" d="M' + a.x + " " + a.y + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + b.x + " " + b.y + '"/>';
          }
        });
        routesEl.innerHTML = rHtml;
      }

      if (pinsEl) {
        pinsEl.innerHTML = STOPS.map(function (st, idx) {
          var dimmed = jFilter !== "all" && st.cat !== jFilter;
          var active = idx === jActive;
          return '<g class="map-pin' + (active ? " is-active" : "") + (dimmed ? " is-dimmed" : "") + '" tabindex="0" role="button" data-stop="' + idx + '" aria-label="' + esc(st.cat + ": " + st.city + " — " + st.inst) + '">' +
            '<circle class="pin-pulse p-' + st.cat + '" cx="' + st.x + '" cy="' + st.y + '" r="8"/>' +
            pinShape(st, active) +
            '<text x="' + (st.x + st.lx) + '" y="' + (st.y + st.ly) + '" text-anchor="' + st.anchor + '">' + esc(st.short) + "</text></g>";
        }).join("");
      }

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
          if (jFilter !== "all" && st.cat !== jFilter) return "";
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

    var targetVb = [0, 10, 440, 498];
    var curVb = [0, 10, 440, 498];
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
    if ($("#map-view-all")) $("#map-view-all").addEventListener("click", function () { setMapView([0, 10, 440, 498], false); });
    if ($("#map-view-east")) $("#map-view-east").addEventListener("click", function () { setMapView([226, 196, 112, 124], true); });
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
          [94, 52, "var(--s-rose)", "DN T-cells"],
          [242, 48, "var(--s-sage)", "CD8+"],
          [184, 102, "var(--s-mauve)", "Epi"],
          [90, 108, "var(--s-apricot)", "Stroma"]
        ];
        blobs.forEach(function (b, idx) {
          s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="30" fill="' + b[2] + '" fill-opacity="0.18" stroke="' + b[2] + '" stroke-opacity="0.52" stroke-dasharray="3 4"/>';
          for (i = 0; i < 13; i++) {
            var ang = hash(i + idx * 11) * 6.28;
            var dist = hash(i * 3 + idx) * 23;
            s += '<circle class="tw" cx="' + (b[0] + Math.cos(ang) * dist).toFixed(1) + '" cy="' + (b[1] + Math.sin(ang) * dist).toFixed(1) + '" r="' + (2.3 + hash(i + idx) * 2.1).toFixed(1) + '" fill="' + b[2] + '"' + dl(i + idx * 5) + '/>';
          }
          s += '<text x="' + (b[0] - 18) + '" y="' + (b[1] + (idx === 0 || idx === 1 ? -34 : 40)) + '">' + b[3] + "</text>";
        });
      },
      volcano: function () {
        s += '<rect x="20" y="16" width="122" height="44" rx="4" fill="var(--s-sage)" fill-opacity="0.12"/>';
        s += '<rect x="218" y="16" width="122" height="44" rx="4" fill="var(--s-rose)" fill-opacity="0.14"/>';
        s += '<line x1="20" y1="126" x2="340" y2="126" stroke="var(--border-strong)"/>';
        s += '<line x1="180" y1="16" x2="180" y2="126" stroke="var(--border)"/>';
        s += '<line x1="20" y1="60" x2="340" y2="60" stroke="var(--s-rose)" stroke-opacity="0.58" stroke-dasharray="4 4"/>';
        s += '<text x="24" y="29">DOWN (WT1)</text><text x="262" y="29">UP (NPHS2)</text>';
        s += '<text x="150" y="142">log2 Fold Change</text>';
        for (i = 0; i < 64; i++) {
          var cx = 24 + (i / 63) * 312;
          var distMid = Math.abs(cx - 180) / 160;
          var cy = 122 - Math.pow(distMid, 1.45) * 76 - hash(i * 9) * 26;
          var col = cx > 212 && cy < 70 ? "var(--s-rose)" : (cx < 148 && cy < 70 ? "var(--s-sage)" : "var(--text-secondary)");
          s += '<circle class="tw" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (col === "var(--text-secondary)" ? 2.1 : 3.1) + '" fill="' + col + '"' + dl(i) + '/>';
        }
      },
      scaling: function () {
        var bars = [[44, 34, "10S"], [118, 56, "20S"], [192, 82, "30S"], [266, 98, "40S"]];
        s += '<line x1="24" y1="126" x2="336" y2="126" stroke="var(--border-strong)"/>';
        s += '<text x="24" y="24">Illustrative runtime scaling</text>';
        s += '<rect x="220" y="16" width="8" height="8" rx="2" fill="var(--s-mauve)"/><text x="232" y="23">Base</text>';
        s += '<rect x="278" y="16" width="8" height="8" rx="2" fill="var(--s-rose)"/><text x="290" y="23">Scaled</text>';
        bars.forEach(function (b) {
          s += '<rect x="' + b[0] + '" y="' + (126 - b[1]) + '" width="22" height="' + b[1] + '" rx="4" fill="var(--s-mauve)" fill-opacity="0.78"/>';
          var h2 = b[1] * 0.52;
          s += '<rect x="' + (b[0] + 26) + '" y="' + (126 - h2) + '" width="22" height="' + h2.toFixed(1) + '" rx="4" fill="var(--s-rose)" fill-opacity="0.9"/>';
          s += '<text x="' + (b[0] + 14) + '" y="140">' + b[2] + "</text>";
        });
      },
      dag: function () {
        var pts = [
          [44, 72, "QC", "var(--s-rose)"],
          [138, 38, "STAR", "var(--s-sage)"],
          [138, 106, "GATK", "var(--s-mauve)"],
          [232, 72, "DESeq2", "var(--s-rose)"],
          [318, 72, "MultiQC", "var(--s-apricot)"]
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
        var tracks = [["RNA-Seq", "var(--s-rose)"], ["ATAC-Seq", "var(--s-sage)"], ["H3K27ac", "var(--s-mauve)"]];
        tracks.forEach(function (tr, idx) {
          var y0 = 42 + idx * 36;
          s += '<text x="16" y="' + (y0 - 4) + '">' + tr[0] + "</text>";
          s += '<line x1="74" y1="' + y0 + '" x2="342" y2="' + y0 + '" stroke="var(--border-strong)"/>';
          for (j = 0; j < 4; j++) {
            var px = 82 + j * 64 + hash(idx + j) * 18;
            var ph = 12 + hash(idx * 5 + j) * 16;
            s += '<path d="M' + px.toFixed(1) + ' ' + y0 + ' Q' + (px + 14).toFixed(1) + ' ' + (y0 - ph).toFixed(1) + ' ' + (px + 28).toFixed(1) + ' ' + y0 + ' Z" fill="' + tr[1] + '" fill-opacity="0.76"/>';
          }
        });
        s += '<text x="244" y="138">50–60 multi-omics cohorts</text>';
      },
      embryo: function () {
        for (i = 1; i <= 5; i++) {
          s += '<ellipse cx="180" cy="74" rx="' + (i * 25) + '" ry="' + (i * 11) + '" fill="none" stroke="' + (i === 2 ? "var(--s-rose)" : "var(--s-apricot)") + '" stroke-opacity="' + (0.92 - i * 0.14) + '" stroke-width="1.6"/>';
        }
        for (j = -2; j <= 2; j++) {
          if (j === 0) continue;
          s += '<circle cx="' + (180 + j * 22) + '" cy="74" r="4.5" fill="var(--s-sage)" fill-opacity="0.76"/>';
        }
        s += '<circle class="tw" cx="180" cy="74" r="9.5" fill="var(--s-rose)" fill-opacity="0.9"/>';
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
    plist.classList.toggle("is-filtered", filter !== "all");
    var matching = PROJECTS.filter(function (p) { return filter === "all" || p.cat === filter; });
    var isOdd = matching.length % 2 === 1;
    plist.innerHTML = matching.map(function (p, pos) {
      var idx = PROJECTS.indexOf(p);
      var wideCls = filter !== "all" && isOdd && pos === matching.length - 1 ? " is-wide" : "";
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

  var SKILL_ICONS = {
    "Clinical Oncology & Variants": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    "Single-Cell, Spatial & Bulk": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="3"/><circle cx="17" cy="14" r="3"/><circle cx="8" cy="17" r="2"/><path d="M11.6 10.6l2.8 1.8"/></svg>',
    "Epigenomics, ONT & Micro": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 18c4-12 12-12 16 0M4 6c4 12 12 12 16 0"/></svg>',
    "ML, Stats & Visualization": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
    "QC, Databases & De Novo": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
    "Workflows, Code, HPC & Cloud": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 7l-3 10"/></svg>'
  };
  var SKILL_TINTS = ["sc-blush", "sc-peach", "sc-cream", "", "", "sc-peach"];

  function renderSkillCategory(cat) {
    currentCat = cat;
    if (tabsEl) {
      $$(".tab", tabsEl).forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.k === cat)); });
    }
    if (!skpEl) return;
    if (cat === "all") {
      skpEl.classList.remove("is-single");
      if (skillStatus) skillStatus.textContent = "Showing all " + totalToolsCount + " skills across " + skillKeys.length + " domains";
      skpEl.setAttribute("aria-label", "All skill domains");
      skpEl.innerHTML = skillKeys.map(function (k, idx) {
        return '<div class="skill-card skill-domain-row ' + SKILL_TINTS[idx % SKILL_TINTS.length] + '">' +
          '<div class="skill-card-head"><div class="skill-title-wrap"><span class="skill-icon">' + (SKILL_ICONS[k] || "") + "</span><strong>" + esc(k) + '</strong></div><span class="mono skill-count">' + SKILLS[k].length + "</span></div>" +
          '<div class="skill-chips">' + SKILLS[k].map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></div>";
      }).join("");
      return;
    }
    skpEl.classList.add("is-single");
    if (skillStatus) skillStatus.textContent = "Showing " + SKILLS[cat].length + " skills in " + cat;
    skpEl.setAttribute("aria-label", cat);
    skpEl.innerHTML = '<div class="skill-card"><div class="skill-card-head"><div class="skill-title-wrap"><span class="skill-icon">' + (SKILL_ICONS[cat] || "") + "</span><strong>" + esc(cat) + '</strong></div><span class="mono skill-count">' + SKILLS[cat].length + "</span></div>" +
      '<div class="skill-chips">' + SKILLS[cat].map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></div>";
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
    { label: "Jump to Teaching & Outreach (5 Institutes)", cat: "Section", run: function () { location.hash = "#teaching"; } },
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
      $$("section h2, .sub, .tl-item, .teach-card, .skill-card, .pillar, .edu-card, .award-card, .meta-extra-card, .field-note-card, .brief-card").forEach(function (el) {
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
