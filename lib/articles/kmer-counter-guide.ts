import type { Article } from "./types";

export const kmerCounterGuide: Article = {
  slug: "kmer-counter-guide",
  date: "2026-11-23",
  readingMinutes: 5,
  tool: "kmer-counter",
  cover: {
    src: "/images/articles/kmer-counter-guide.webp",
    alt: {
      ar: "نموذج جزيئي مجرد بكرات متصلة ترمز إلى كلمات قصيرة متكررة في تسلسل",
      en: "Abstract molecular model with connected spheres representing repeated short sequence words",
    },
  },
  content: {
    ar: {
      title: "عدّاد الـ k-mers: كيف نعدّ الكلمات القصيرة في تسلسل DNA",
      summary:
        "الـ k-mer نافذة من k أحرف تتحرك خطوة بخطوة على التسلسل. افهم لماذا عدد النوافذ هو L-k+1، وماذا يعني دمج المتمم العكسي قبل مقارنة تسلسلين.",
      blocks: [
        {
          type: "p",
          text: "الـ k-mer أبسط فكرة في تحليل التسلسلات: كلمة بطول k تقرأ من تسلسل أطول. لا تحتاج خوارزمية معقدة، فقط نافذة تتحرك حرفًا واحدًا في كل مرة وتُسجَّل في جدول عدّ.",
        },
        { type: "h2", text: "نافذة تتحرك خطوة بخطوة" },
        {
          type: "p",
          text: "في تسلسل طوله L، يوجد L-k+1 موضع ممكن للنافذة. النوافذ متداخلة؛ أي أن الحرف الواحد قد يظهر في عدة كلمات. هذا بالضبط ما يجعل الـ k-mers مفيدة للبحث عن التكرارات والأنماط القصيرة.",
        },
        {
          type: "code",
          label: "تسلسل من 9 قواعد، k = 3",
          text: "ATGCGATGC\nATG TGC GCG CGA GAT ATG TGC\n7 نوافذ = 9 - 3 + 1",
        },
        {
          type: "ul",
          items: [
            "ATG ظهر مرتين، وTGC ظهر مرتين أيضًا.",
            "الكلمة GCG تختلف عن CGC؛ الترتيب مهم.",
            "زيادة k تقلّل عدد النوافذ وتجعل الكلمات أكثر تحديدًا.",
            "تقليل k يزيد التكرار العشوائي ويجعل النتائج أقل تمييزًا.",
          ],
        },
        {
          type: "tool",
          href: "/tools/kmer-counter",
          label: "جرّب الآن",
          title: "عدّاد الـ k-mers",
          description: "يحسب النوافذ المتداخلة ويعرض أكثر الكلمات تكرارًا لتسلسل DNA أو بروتين.",
        },
        { type: "h2", text: "لماذا ندمج المتمم العكسي؟" },
        {
          type: "p",
          text: "تُقرأ تسلسلات DNA على الشريطين. الكلمة GAT على أحد الشريطين تقابل ATC على الشريط الآخر بعد أخذ المتمم العكسي. إذا كنا نبحث عن نمط دون تحديد الشريط، فمن المنطقي اعتبارهما نفس الكلمة: نختار التمثيل الأصغر أبجديًا ونعدّ تحته.",
        },
        {
          type: "note",
          title: "حدود الأداة",
          text: "يعتمد العدّ على تطابق حرفي مع A وC وG وT فقط للـ DNA، أو الأحماض الأمينية العشرين القياسية للبروتين. لا يتعامل مع الرموز الغامضة مثل N، ولا يحسب احتمالات إحصائية، ولا يستبدل نماذج التعلّم الآلي؛ إنه جدول عدّ يمكن التحقق منه يدويًا.",
        },
        { type: "h2", text: "الخلاصة" },
        {
          type: "p",
          text: "الـ k-mer ليس أكثر من نافذة متحركة. بمجرد أن تعرف طولها وعدد مواضعها واتجاه قراءتها، تصبح مقارنة التسلسلات مسألة عدّ وتكرار بدلًا من حدس.",
        },
      ],
    },
    en: {
      title: "The k-mer counter: counting short words in a DNA sequence",
      summary:
        "A k-mer is a window of k letters that moves one step at a time. Learn why the number of windows is L-k+1 and what merging reverse complements means before you compare sequences.",
      blocks: [
        {
          type: "p",
          text: "A k-mer is the simplest idea in sequence analysis: a word of length k read from a longer sequence. It needs no clever algorithm — just a window that slides one letter at a time and records each word in a counter.",
        },
        { type: "h2", text: "A window that slides one step" },
        {
          type: "p",
          text: "In a sequence of length L there are L-k+1 possible window positions. The windows overlap, so a single letter can belong to several words. That is exactly why k-mers are useful for finding repeats and short motifs.",
        },
        {
          type: "code",
          label: "9 bases, k = 3",
          text: "ATGCGATGC\nATG TGC GCG CGA GAT ATG TGC\n7 windows = 9 - 3 + 1",
        },
        {
          type: "ul",
          items: [
            "ATG occurs twice, and TGC occurs twice as well.",
            "GCG is not CGC; order matters.",
            "Larger k means fewer windows and more specific words.",
            "Smaller k means more random repetition and less discriminative results.",
          ],
        },
        {
          type: "tool",
          href: "/tools/kmer-counter",
          label: "Try it",
          title: "K-mer counter",
          description: "Counts overlapping windows and ranks the most frequent words in a DNA or protein sequence.",
        },
        { type: "h2", text: "Why merge reverse complements?" },
        {
          type: "p",
          text: "DNA is read on both strands. The word GAT on one strand corresponds to ATC on the other once you take the reverse complement. If you are searching for a pattern without committing to a strand, both should count as the same word: keep the lexicographically smaller form and count under that key.",
        },
        {
          type: "note",
          title: "Tool limits",
          text: "Counting is exact and uses only A/C/G/T for DNA or the twenty standard amino acids for proteins. Ambiguity codes such as N are rejected, no statistical probabilities are computed, and this is not a machine-learning model — it is a frequency table you can verify by hand.",
        },
        { type: "h2", text: "Summary" },
        {
          type: "p",
          text: "A k-mer is just a sliding window. Once you know its length, the number of positions and the strand convention, comparing sequences becomes counting and repetition instead of guesswork.",
        },
      ],
    },
  },
};
