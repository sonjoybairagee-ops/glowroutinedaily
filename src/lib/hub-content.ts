import type { FaqItem } from "@/lib/format";

export interface HubContent {
  /** 120-200 word introduction shown above the browser on the hub page. */
  intro: string;
  /** Exactly three questions, also emitted as FAQPage JSON-LD. */
  faq: FaqItem[];
}

export const BLOG_HUB: HubContent = {
  intro:
    "Every routine on The Skin Chart starts with the same idea: fewer steps, done in the right order, with a chart you can actually follow. This archive collects all of our skincare, Korean skincare, hair care, body care and beginner makeup guides in one place. Use the search box or category filters to jump straight to your concern — dry skin, acne-prone skin, dark spots, a damaged barrier, hair growth or a simple glow-up plan. Each post explains what to use, what to skip, and how long results honestly take, and most include a printable chart plus answers to common questions. New to all of this? Start with a routine for your skin type, give it six to eight weeks, and keep the steps you will actually repeat. Nothing here is medical advice — for persistent skin or scalp problems, see a dermatologist.",
  faq: [
    {
      question: "Where should I start if I am new to skincare?",
      answer:
        "Start with the basics: a gentle cleanser, a moisturizer that suits your skin type, and daily sunscreen. Our beginner skincare routine covers the morning and night order in three products, and you can add one treatment later if you need it.",
    },
    {
      question: "How long does a new routine take to work?",
      answer:
        "Comfort often improves within days, but texture, tone and breakouts usually need six to twelve weeks of consistency. Give one routine that long before deciding it is not working, unless you get irritation — then stop the new product.",
    },
    {
      question: "Are these routines medical advice?",
      answer:
        "No. The Skin Chart publishes general skincare and hair care information grounded in sources like the American Academy of Dermatology, the NHS and PubMed. For persistent acne, eczema, hair loss or changing spots, see a dermatologist.",
    },
  ],
};

export const CATEGORY_HUBS: Record<string, HubContent> = {
  "skincare-routine": {
    intro:
      "A good skincare routine is not about owning the most products — it is about the right order, the right textures for your skin type, and enough consistency to let gentle ingredients do their job. In this category you will find morning and night charts for dry, oily, acne-prone, sensitive and combination skin, plus beginner routines, retinol and acid guides, and answers to everyday questions like what toner does and how to layer products. Each chart is built around the same core: cleanse gently, hydrate, moisturize and wear sunscreen every morning. Start with the routine closest to your skin type, follow it for six to eight weeks, then adjust one thing at a time. If you are dealing with a specific concern such as dark spots, a damaged barrier or dryness, our skin concerns guides go deeper.",
    faq: [
      {
        question: "What order should skincare products go in?",
        answer:
          "Thinnest to thickest: cleanser, toner, water-based serum or essence, moisturizer, then sunscreen in the morning. Our skincare routine order guide shows the exact morning and night sequence.",
      },
      {
        question: "How many products do I really need?",
        answer:
          "Three products — a gentle cleanser, a moisturizer and sunscreen — cover the basics. Add one targeted active only if you have a specific concern, and give it six to eight weeks before judging it.",
      },
      {
        question: "Can I use the same routine morning and night?",
        answer:
          "Most cleansers and moisturizers work both times, but sunscreen belongs only in the morning and stronger actives such as retinol are usually better at night.",
      },
    ],
  },
  "korean-skincare": {
    intro:
      "Korean skincare is famous for glass skin, essences and multi-step routines, but the best version of it is much simpler than the internet makes it look. Hydrating toner layers, gentle cleansing and daily sunscreen do most of the work, whether you follow a five-step routine or the classic seven-skin method. In this category you will find glass skin charts, Korean routines for beginners, oily and acne-prone skin, and thoughtful looks at ingredients like PDRN — each written to separate what helps from what is just hype. You do not need ten products or a long shelf: start with cleanser, hydrating toner, one essence or serum, moisturizer and sunscreen, then adjust textures for your skin type. Each guide explains what every step is for and how long results honestly take.",
    faq: [
      {
        question: "Do I need a 10-step routine for glass skin?",
        answer:
          "No. The original multi-step routine is a menu of options, not a daily requirement. Four or five steps done consistently — gentle cleansing, hydrating toner, one essence or serum, moisturizer and sunscreen — deliver the hydrated look glass skin describes.",
      },
      {
        question: "Is Korean skincare good for acne-prone skin?",
        answer:
          "Yes, if you keep it light and gentle. Use a mild cleanser, non-comedogenic hydration and one treatment active, and avoid heavy creams or too many layers. Persistent or painful acne deserves a dermatologist's visit.",
      },
      {
        question: "Can I use Korean skincare products with retinol or acids?",
        answer:
          "You can, but introduce one active at a time and keep the rest of the routine calm and hydrating. Check our mix checker first if you are unsure whether two ingredients can be layered together.",
      },
    ],
  },
  "skin-concerns": {
    intro:
      "Some skin concerns need patience more than products. Dark spots, dark circles, dry patches and a damaged skin barrier all improve with the same foundation: gentle cleansing, consistent moisture and daily sunscreen. This category gathers our honest, step-by-step guides for those concerns, including what to stop doing, which ingredients have real evidence behind them, and realistic timelines so you know when to keep going or ask for help. You will find routines for post-blemish dark spots, melasma and sun spots, barrier repair, dry and itchy skin, redness-prone skin and more. Most guides focus on three or four habits that make a visible difference over eight to twelve weeks. Nothing here promises overnight results, and anything that changes or bleeds should always be checked by a dermatologist.",
    faq: [
      {
        question: "How long do dark spots take to fade?",
        answer:
          "Post-blemish marks usually fade slowly over eight to twelve weeks with daily sunscreen and a gentle brightening routine. Sun spots and melasma can take longer and often need a dermatologist's help.",
      },
      {
        question: "What does a damaged skin barrier feel like?",
        answer:
          "Common signs are stinging when you apply products, tight or flaky patches, redness and sudden sensitivity to things that used to be fine. Pause actives, simplify to gentle basics and give it several weeks.",
      },
      {
        question: "When should I see a dermatologist about a skin concern?",
        answer:
          "See a dermatologist for new or changing spots, persistent redness or itching, painful acne, or a concern that has not improved after about a month of gentle care.",
      },
    ],
  },
  "hair-care": {
    intro:
      "Healthy-looking hair is less about miracle oils and more about a few consistent habits: a clean, comfortable scalp, gentle washing, protection from breakage and patience. Hair grows slowly, so any routine needs several months before you can judge it. In this category you will find weekly hair care charts, scalp care and detox routines, gentle hair growth routines, and moisture plans for dry, frizzy or curly hair — including simple recipes for rosemary water and scalp scrubs, and honest notes on what they can and cannot do. Each guide explains the steps, how often to do them and the timeline to expect. Start with the routine that matches your main concern, whether that is a dry scalp, hair breakage, limp roots or wanting longer hair, and keep the steps gentle enough to repeat.",
    faq: [
      {
        question: "How fast does hair grow?",
        answer:
          "Scalp hair grows roughly one centimeter per month on average, though this varies by person and season. Routines improve scalp health and reduce breakage rather than speeding growth dramatically.",
      },
      {
        question: "Can a hair growth routine work if I have hair loss?",
        answer:
          "General care supports healthy hair, but sudden or patchy hair loss needs a medical diagnosis. See a doctor or dermatologist early, and use our hair growth guide alongside any treatment they recommend.",
      },
      {
        question: "How often should I wash my hair?",
        answer:
          "It depends on your scalp: oily scalps often prefer every day or every other day, while dry or curly hair may do better washing two or three times a week.",
      },
    ],
  },
  "body-care-glow-up": {
    intro:
      "Body care is skincare for everything below the chin — and it rewards consistency just as much as a face routine. Shorter lukewarm showers, a gentle body wash, exfoliation once or twice a week and moisturizer applied to damp skin can transform rough, dry or dull skin over a few weeks. This category collects simple shower routines, body care charts for dry skin, smoother legs and underarms, and realistic 7-day and 30-day glow-up checklists that tie skin and hair habits together. You will also find guides to dry brushing and body scrubs, with honest notes on what they can and cannot do. Start with the chart that matches your goal, keep it gentle enough to repeat, and give it a month before deciding what to change next.",
    faq: [
      {
        question: "How do I get glowing skin on my body?",
        answer:
          "Shower with lukewarm water, use a gentle body wash, exfoliate once or twice a week and apply moisturizer to damp skin within a few minutes of getting out. Consistency matters more than any single product.",
      },
      {
        question: "How often should I exfoliate my body?",
        answer:
          "Once or twice a week is enough for most people. Dry brushes, scrubs and exfoliating washes all count, so avoid stacking them on the same day, especially on sensitive or irritated skin.",
      },
      {
        question: "Do glow-up checklists work?",
        answer:
          "Yes, when they focus on habits rather than quick fixes. Our 7-day and 30-day checklists build in sleep, hydration, and gentle skin and hair care so the results last after the challenge ends.",
      },
    ],
  },
  "makeup-beauty": {
    intro:
      "Good makeup starts with a calm routine: hydrated, protected skin makes every product sit better. The makeup and beauty guides in this category are simple, chart-based and beginner-friendly, focused on looking like yourself on a good day rather than following trends you will never repeat. You will find no-makeup looks, blush placement charts, lip combos and fast five-minute routines, plus skincare-first basics that help makeup last without a long list of products. Every guide shows the steps in order, explains which products actually matter and how to adapt the finish for oily, dry or mature skin. Each one also notes which skin types a look suits, and how to keep your base products comfortable all day. You will also find quick fixes for common frustrations, like makeup that separates by lunchtime or blush that looks patchy, without buying a whole new collection. If you are brand new to makeup, start with the everyday routine and add one technique at a time.",
    faq: [
      {
        question: "What makeup should a beginner buy first?",
        answer:
          "Start with a tinted moisturizer or light foundation, a cream blush, a mascara and a tinted lip balm. These four products cover most everyday looks and are easy to apply with fingers or a brush.",
      },
      {
        question: "How do I make makeup last on oily or combination skin?",
        answer:
          "Prep with a light moisturizer and sunscreen, use thin layers, set only the areas that get shiny with a little powder and avoid piling on heavy products. Our oily skin routine helps with the skincare side.",
      },
      {
        question: "Should I wear makeup over sunscreen?",
        answer:
          "Yes — let sunscreen dry for a few minutes, then apply makeup on top. Daily sunscreen is the most important step in any routine, whether or not you wear makeup.",
      },
    ],
  },
};

export function categoryHub(slug: string): HubContent | undefined {
  return CATEGORY_HUBS[slug];
}
