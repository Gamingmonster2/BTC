import type { Article } from "./types";

export const restrictionFinderGuide: Article = {
  slug: "restriction-finder-guide",
  date: "2026-11-23",
  readingMinutes: 5,
  tool: "restriction-finder",
  cover: {
    src: "/images/articles/restriction-finder-guide.webp",
    alt: {
      ar: "نماذج جزيئية مجردة بكرات وروابط ترمز إلى مواقع التعرف في تسلسل",
      en: "Abstract molecular models with spheres and bonds representing recognition sites in a sequence",
    },
  },
  content: {
    ar: {
      title: "مكتشف مواقع التقييد: البحث عن تسلسلات التعرف كنصوص",
      summary:
        "موقع التعرف لإنزيم التقييد سلسلة قصيرة يمكن البحث عنها حرفيًا. تعلّم كيف نقرأ رمز القطع، ولماذا يكفي شريط واحد في الأمثلة المتناظرة.",
      blocks: [
        {
          type: "p",
          text: "كثير من إنزيمات التقييد تتعرف على سلسلة قصيرة من القواعد وتقطع عند موضع محدد داخلها أو قريب منها. من وجهة نظر برنامج الحاسوب، هذه المسألة بحث نصي دقيق: نمرّ على التسلسل ونقارن كل موضع بالسلسلة المطلوبة.",
        },
        { type: "h2", text: "مثال يمكن التحقق منه: EcoRI" },
        {
          type: "p",
          text: "سلسلة التعرف EcoRI هي GAATTC. المتمم العكسي لها هو GAATTC أيضًا، أي أنها متناظرة (palindromic). لذلك يكفي البحث على الشريط العلوي؛ النتيجة نفسها للشريط السفلي.",
        },
        {
          type: "code",
          label: "رمز القطع",
          text: "5' - G^A A T T C - 3'\n3' - C T T A A^G - 5'\n\nالقطع بعد القاعدة رقم 1 من بداية موقع التعرف",
        },
        {
          type: "ul",
          items: [
            "EcoRI: GAATTC — القطع بعد القاعدة 1.",
            "BamHI: GGATCC — القطع بعد القاعدة 1.",
            "HindIII: AAGCTT — القطع بعد القاعدة 1.",
            "SmaI: CCCGGG — القطع بعد القاعدة 3 (قطع حاد).",
            "NotI: GCGGCCGC — القطع بعد القاعدة 2.",
          ],
        },
        {
          type: "tool",
          href: "/tools/restriction-finder",
          label: "جرّب الآن",
          title: "مكتشف مواقع التقييد",
          description: "يبحث عن مواقع تعرف خمسة إنزيمات شائعة ويعرض بداية الموقع وموضع القطع.",
        },
        { type: "h2", text: "ما لا تحسبه الأداة" },
        {
          type: "p",
          text: "التطابق حرفي ولا يتجاهل الرموز الغامضة. الأداة لا تعرف شيئًا عن الميثيلية، أو تركيز الملح، أو درجة الحرارة، أو نشاط النجمة (star activity)، ولا تتنبأ بكفاءة القطع في أنبوب الاختبار. هي تخبرك أين توجد السلسلة فقط.",
        },
        {
          type: "note",
          title: "نتيجة قابلة للتحقق",
          text: "إذا أدخلت AAAGAATTCGG فستجد الموقع يبدأ عند القاعدة 4 وينتهي عند القاعدة 9، والقطع بعد القاعدة 4. جرّب تغيير حرف واحد في الوسط لترى كيف يختفي الموقع فورًا.",
        },
        { type: "h2", text: "الخلاصة" },
        {
          type: "p",
          text: "البحث عن مواقع التقييد تمرير سلسلة قصيرة على تسلسل أطول وتسجيل الإحداثيات. فهم رمز القطع وتناظر السلسلة يكفي لقراءة كل نتيجة تخرجها الأداة.",
        },
      ],
    },
    en: {
      title: "Restriction site finder: recognition sequences as text search",
      summary:
        "A restriction enzyme's recognition site is a short string you can search for literally. Learn how to read the cut notation and why one strand is enough for palindromic examples.",
      blocks: [
        {
          type: "p",
          text: "Many restriction enzymes recognise a short stretch of bases and cut at a defined position within or near it. To a program this is exact text search: walk along the sequence and compare every position with the requested string.",
        },
        { type: "h2", text: "A checkable example: EcoRI" },
        {
          type: "p",
          text: "The EcoRI recognition sequence is GAATTC. Its reverse complement is also GAATTC, so the site is palindromic. Searching the top strand is enough; the bottom strand gives the same coordinates.",
        },
        {
          type: "code",
          label: "Cut notation",
          text: "5' - G^A A T T C - 3'\n3' - C T T A A^G - 5'\n\ncut after base 1 of the recognition site",
        },
        {
          type: "ul",
          items: [
            "EcoRI: GAATTC — cut after base 1.",
            "BamHI: GGATCC — cut after base 1.",
            "HindIII: AAGCTT — cut after base 1.",
            "SmaI: CCCGGG — cut after base 3 (blunt cut).",
            "NotI: GCGGCCGC — cut after base 2.",
          ],
        },
        {
          type: "tool",
          href: "/tools/restriction-finder",
          label: "Try it",
          title: "Restriction site finder",
          description: "Searches five common enzymes and reports each site start and cut position.",
        },
        { type: "h2", text: "What the tool does not compute" },
        {
          type: "p",
          text: "Matching is literal and rejects ambiguous codes. The tool knows nothing about methylation, salt concentration, temperature or star activity, and it does not predict digestion efficiency in a tube. It only tells you where the string occurs.",
        },
        {
          type: "note",
          title: "A result you can verify",
          text: "Enter AAAGAATTCGG and the site starts at base 4, ends at base 9 and cuts after base 4. Change one base in the middle and the match disappears immediately.",
        },
        { type: "h2", text: "Summary" },
        {
          type: "p",
          text: "Finding restriction sites is sliding a short string along a longer one and recording coordinates. Understanding the cut notation and strand symmetry is enough to read every result the tool returns.",
        },
      ],
    },
  },
};
