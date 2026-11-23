import type { Article } from "./types";

export const fastaStatsGuide: Article = {
  slug: "fasta-stats-guide",
  date: "2026-11-23",
  readingMinutes: 5,
  tool: "fasta-stats",
  cover: {
    src: "/images/articles/fasta-stats-guide.webp",
    alt: {
      ar: "أشكال هندسية مجردة من مكعبات وكرات ترمز إلى سجلات تسلسل منظمة",
      en: "Abstract geometric cubes and spheres representing organised sequence records",
    },
  },
  content: {
    ar: {
      title: "فهم ملفات FASTA: من السجلات إلى إحصاءات GC",
      summary:
        "ملف FASTA ليس أكثر من سطر عنوان يبدأ بـ > يليه سطور تسلسل. تعلّم كيف يقرأ البرنامج السجلات، وما الذي تعنيه نسبة GC وعدد الرموز الغامضة، وكيف يُعاد تنسيق الملف بأمان.",
      blocks: [
        {
          type: "p",
          text: "صيغة FASTA بسيطة: سطر يبدأ بعلامة > هو عنوان السجل يليه سطور تحتوي على التسلسل. لا توجد فواصل خاصة بين السجلات؛ السجل الجديد يبدأ بعنوان جديد. هذا يجعل الملف سهلاً للآلة وسهلًا لأن تقرأه أيضًا.",
        },
        {
          type: "code",
          label: "ملف بسجلين",
          text: ">seq1 insulin A chain\nGIVEQCCASVCSLYQLENYCN\n>seq2 example\nATGGCCATTGTAATGGGCCGC",
        },
        { type: "h2", text: "ما الذي تحسبه الأداة؟" },
        {
          type: "p",
          text: "لكل سجل نحسب الطول ونسبة القواعد G وC من إجمالي القواعد، وعدد الرموز التي ليست A أو C أو G أو T. ثم نجمع الأطوال لنسبة GC overall للملف كله، ونعيد كتابة التسلسل بعرض 60 حرفًا للسطر.",
        },
        {
          type: "ul",
          items: [
            "الطول عدد الحروف بعد إزالة المسافات وأرقام ترقيم الأسطر.",
            "نسبة GC = (G + C) ÷ الطول × 100.",
            "الرموز الغامضة مثل N تُعدّ ولا تُحذف، حتى تعرف أن البيانات تحتوي فجوات.",
            "العنوان الأصلي يُحفظ كما هو في النسخة المنسّقة.",
          ],
        },
        {
          type: "tool",
          href: "/tools/fasta-stats",
          label: "جرّب الآن",
          title: "إحصاء سجلات FASTA",
          description: "يحلّل عدة سجلات في المتصفح ويعرض الطول ونسبة GC لكل سجل ونسخة منسّقة قابلة للنسخ.",
        },
        { type: "h2", text: "لماذا نعيد التنسيق؟" },
        {
          type: "p",
          text: "كثير من الأدوات تتوقع سطورًا بطول 60 حرفًا. إعادة التنسيق توحّد الشكل دون تغيير التسلسل، ويمكن نسخ النتيجة مباشرة. لا يوجد أي رفع إلى خادم: الملف كله يُقرأ في متصفحك.",
        },
        {
          type: "note",
          title: "حدود التحليل",
          text: "الأداة تتحقق من الشكل الحسابي فقط، لا من الصحة البيولوجية. لا تعرف ما إذا كان التسلسل إنسانيًا أم بكتيريًا، ولا تتحقق من أن البروتين المترجم منطقي، ولا تدعم ملفات مضغوطة. العنوان الذي يبدأ به الملف مطلوب؛ النص قبل أول > يُعد خطأ تنسيق.",
        },
        { type: "h2", text: "الخلاصة" },
        {
          type: "p",
          text: "FASTA تنسيق بسيط يكفيه سطر عنوان وسطور تسلسل. بمجرد فهم ذلك، تصبح إحصاءات الطول وGC وعدد الرموز الغامضة أرقامًا شفافة تستطيع إعادة حسابها بنفسك.",
        },
      ],
    },
    en: {
      title: "Understanding FASTA files: from records to GC statistics",
      summary:
        "A FASTA file is just a header line starting with > followed by sequence lines. Learn how a program reads records, what GC content and ambiguous bases mean, and how to reformat the file safely.",
      blocks: [
        {
          type: "p",
          text: "The FASTA format is simple: a line starting with > is a record header, followed by lines containing the sequence. There is no special separator between records — a new header starts a new record. That makes the format easy for machines and readable for you.",
        },
        {
          type: "code",
          label: "A two-record file",
          text: ">seq1 insulin A chain\nGIVEQCCASVCSLYQLENYCN\n>seq2 example\nATGGCCATTGTAATGGGCCGC",
        },
        { type: "h2", text: "What does the tool compute?" },
        {
          type: "p",
          text: "For each record we compute its length, the share of G and C bases, and the number of characters that are not A, C, G or T. We then sum the lengths for a combined GC percentage and rewrite the sequence at 60 characters per line.",
        },
        {
          type: "ul",
          items: [
            "Length counts letters after whitespace and line numbers are removed.",
            "GC content = (G + C) ÷ length × 100.",
            "Ambiguous codes such as N are counted, not dropped, so gaps stay visible.",
            "The original header is preserved in the cleaned output.",
          ],
        },
        {
          type: "tool",
          href: "/tools/fasta-stats",
          label: "Try it",
          title: "FASTA record statistics",
          description: "Parses multiple records in the browser and reports length, GC content and a copyable clean version.",
        },
        { type: "h2", text: "Why reformat?" },
        {
          type: "p",
          text: "Many tools expect 60-character lines. Reformatting makes the shape consistent without changing the sequence, and the result can be copied directly. Nothing is uploaded: the whole file is read in your browser.",
        },
        {
          type: "note",
          title: "Limits of the analysis",
          text: "This checks arithmetic shape, not biological validity. It cannot tell whether a sequence is human or bacterial, does not validate a translated protein, and does not support compressed files. A header is required; text before the first > is a format error.",
        },
        { type: "h2", text: "Summary" },
        {
          type: "p",
          text: "FASTA needs only a header line and sequence lines. Once that is clear, length, GC content and ambiguous-base counts are transparent numbers you can recompute yourself.",
        },
      ],
    },
  },
};
