export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

// Define valid category slugs
type CategorySlug =
  | "business-english"
  | "high-impact-communication"
  | "career-leadership"
  | "english-coaching"
  | "executive-english"
  | "startup-founders"
  | "tech-english"
  | "logistics-english"
  | "professional-english"
  | "high-stakes-english"
  | "pronunciation"
  | "corporate-english-training";

// Build a translation key per content page and map to per-locale paths
export type TKey =
  | "404"
  | "home"
  | "about"
  | "contact"
  | "book"
  | "chat"
  | "blog"
  | "blog/page"
  | "services"
  | "testimonials"
  | "faqs"
  | "resources"
  | "resources/5-questions"
  | "resources/5-minute-negotiation-script"
  | "resources/7-sentences-leadership-english"
  | "resources/5-principles-executive-english"
  | "resources/10-common-mistakes-executive-english"
  | "resources/5-quick-wins-executive-english"
  | "resources/60-second-self-introduction-template"
  | "resources/client-call-opening-closing-framework"
  | "resources/pushback-playbook"
  | "resources/email-templates-difficult-situations"
  | "resources/executive-summary-formula"
  | "resources/feedback-framework"
  | "resources/interview-answer-templates"
  | "resources/meeting-rescue-phrases"
  | "resources/status-update-script"
  | "resources/questions-that-close-deals"
  | "resources/technical-explanation-formula"
  | "resources/difficult-conversation-checklist"
  | "resources/professional-apology-framework"
  | "resources/phrases-aggressive-clients"
  | "resources/salary-negotiation-script"
  | "legal/privacy-policy"
  | "legal/terms-of-service"
  | "legal/cancellation-policy"
  | "legal/data-deletion"
  | "thank-you"
  | "services/executive-english"
  | "services/high-stakes-english"
  | "services/interview-prep"
  | "services/logistics-english"
  | "services/medical-english"
  | "services/professional-english"
  | "services/public-speaking-english"
  | "services/startup-founders"
  | "services/tech-english"
  | "services/technical-sales-english"
  | "services/corporate-package"
  | "services/ongoing-coaching"
  | `category/${CategorySlug}`
  | "assessments"
  | "quiz"
  | "quiz/start"
  | "quiz/results"
  | "quiz/report"
  | "quiz/it-services"
  | "quiz/executives"
  | "quiz/professional-services"
  | "quiz/high-stakes"
  | "courses"
  | "course/beginners"
  | "course/beginners/unit-1"
  | "course/beginners/unit-2"
  | "course/beginners/unit-3"
  | "course/beginners/unit-4"
  | "course/beginners/unit-5"
  | "course/beginners/unit-6"
  | "course/beginners/unit-7"
  | "course/beginners/unit-8"
  | "course/beginners/unit-9"
  | "course/beginners/unit-10"
  | "course/beginners/exam"
  | "course/beginners/pronunciation"
  | "course/elementary"
  | "course/elementary/unit-1"
  | "course/elementary/unit-2"
  | "course/elementary/unit-3"
  | "course/elementary/unit-4"
  | "course/elementary/unit-5"
  | "course/elementary/unit-6"
  | "course/elementary/unit-7"
  | "course/elementary/unit-8"
  | "course/elementary/unit-9"
  | "course/elementary/unit-10"
  | "course/elementary/exam"
  | "course/intermediate"
  | "course/intermediate/unit-1"
  | "course/intermediate/unit-2"
  | "course/intermediate/unit-3"
  | "course/intermediate/unit-4"
  | "course/intermediate/unit-5"
  | "course/intermediate/unit-6"
  | "course/intermediate/unit-7"
  | "course/intermediate/unit-8"
  | "course/intermediate/unit-9"
  | "course/intermediate/unit-10"
  | "course/intermediate/exam"
  | "course/advanced"
  | "course/advanced/unit-1"
  | "course/advanced/unit-2"
  | "course/advanced/unit-3"
  | "course/advanced/unit-4"
  | "course/advanced/unit-5"
  | "course/advanced/unit-6"
  | "course/advanced/unit-7"
  | "course/advanced/unit-8"
  | "course/advanced/unit-9"
  | "course/advanced/unit-10"
  | "course/advanced/exam"
  | "course/executive"
  | "course/executive/unit-1"
  | "course/executive/unit-2"
  | "course/executive/unit-3"
  | "course/executive/unit-4"
  | "course/executive/unit-5"
  | "course/executive/unit-6"
  | "course/executive/unit-7"
  | "course/executive/unit-8"
  | "course/executive/unit-9"
  | "course/executive/unit-10"
  | "course/executive/exam"
  | "course/executive/capstone"
  | "course/past-tenses"
  | "course/past-tenses/lesson-1"
  | "course/past-tenses/lesson-2"
  | "course/past-tenses/lesson-3"
  | "course/past-tenses/lesson-4"
  | "course/past-tenses/lesson-5"
  | "course/past-tenses/lesson-6"
  | "course/past-tenses/cheat-sheet"
  | "course/past-tenses/practice-plan"
  | "course/past-tenses/top-10-confused-pairs"
  | "course/past-tenses/knew-vs-found-out"
  | "course/past-tenses/story-openers"
  | "course/past-tenses/there-was-vs-there-has-been"
  | "course/verb-patterns"
  | "course/verb-patterns/direct-vs-to"
  | "course/verb-patterns/remind-ask-tell"
  | "course/verb-patterns/give-send-explain"
  | "course/verb-patterns/foundations-exam"
  | "course/verb-patterns/verb-preposition"
  | "course/verb-patterns/to-do-vs-doing"
  | "course/verb-patterns/someone-to-do"
  | "course/verb-patterns/someone-preposition"
  | "course/verb-patterns/patterns-exam"
  | "course/verb-patterns/meaning-changers"
  | "course/verb-patterns/reporting-verbs"
  | "course/verb-patterns/sounding-natural"
  | "course/verb-patterns/mastery-exam"
  | "course/verb-patterns/diagnosis-table"
  | "course/verb-patterns/gerund-or-infinitive"
  | "course/verb-patterns/top-traps"
  | "course/verb-patterns/collocations"
  | "course/verb-patterns/collocations-drill"
  | "course/conversation"
  | "course/conversation/american-politics"
  | "course/conversation/catholicism"
  | "course/conversation/protestantism"
  | "course/conversation/american-suburbs"
  | "course/conversation/professional-networking"
  | "course/conversation/workplace-conflict"
  | "course/conversation/impromptu-speaking"
  | "course/conversation/winning-people-over"
  | "course/verb-patterns/collocations/logistics"
  | "course/verb-patterns/collocations/finance"
  | "course/verb-patterns/collocations/it-managers"
  | "course/verb-patterns/collocations/software-developers"
  | "course/verb-patterns/collocations/doctors"
  | "course/verb-patterns/collocations/surgeons"
  | "course/verb-patterns/collocations/salon-owners"
  | "course/verb-patterns/collocations/construction-superintendents"
  | "course/persuasive-speaking"
  | "course/persuasive-speaking/start-here"
  | "course/persuasive-speaking/observe"
  | "course/persuasive-speaking/infer"
  | "course/persuasive-speaking/narrate"
  | "course/persuasive-speaking/ethos"
  | "course/persuasive-speaking/logos"
  | "course/persuasive-speaking/pathos"
  | "course/persuasive-speaking/delivery"
  | "course/persuasive-speaking/the-three-minute-talk"
  | "course/persuasive-speaking/practice-plan"
  | "course/productive-conflict"
  | "course/productive-conflict/conflict-is-information"
  | "course/productive-conflict/lower-the-temperature"
  | "course/productive-conflict/disagree-with-the-idea"
  | "course/productive-conflict/listen-first"
  | "course/productive-conflict/questions-not-accusations"
  | "course/productive-conflict/find-the-shared-goal"
  | "course/productive-conflict/debate-well"
  | "course/productive-conflict/when-it-gets-heated"
  | "course/productive-conflict/repair-and-follow-up"
  | "course/productive-conflict/cheat-sheet"
  | "course/business-writing"
  | "course/business-writing/start-with-the-point"
  | "course/business-writing/sentence-boundaries"
  | "course/business-writing/grammar-that-costs-credibility"
  | "course/business-writing/cut-the-clutter"
  | "course/business-writing/strong-verbs-precise-words"
  | "course/business-writing/paragraphs-that-flow"
  | "course/business-writing/tone-and-register"
  | "course/business-writing/rhythm-and-emphasis"
  | "course/business-writing/emails-and-reports"
  | "course/business-writing/the-revision-passes"
  | "course/drive-the-decision"
  | "course/drive-the-decision/series-a-cac-pushback"
  | "course/drive-the-decision/board-meeting-burn-rate"
  | "course/drive-the-decision/all-hands-pivot"
  | "course/drive-the-decision/ceo-technical-debt"
  | "course/drive-the-decision/enterprise-outage"
  | "course/drive-the-decision/sales-product-conflict"
  | "course/drive-the-decision/series-b-competitor"
  | "course/drive-the-decision/layoff-communication"
  | "course/drive-the-decision/missed-quarter"
  | "course/drive-the-decision/declining-major-deal"
  | "course/drive-the-decision/reflex-drill"
  | "course/drive-the-decision/cheat-sheet"
  | "course/drive-the-decision/i-think-vs-my-read-is"
  | "course/drive-the-decision/does-that-make-sense"
  | "course/executive-pushback"
  | "course/executive-pushback/six-hidden-drivers"
  | "course/executive-pushback/diagnostic-pause"
  | "course/executive-pushback/executive-calm-is-power"
  | "course/executive-pushback/acknowledge-clarify-redirect"
  | "course/executive-pushback/commercial-pushback"
  | "course/executive-pushback/bad-news-steady-voice"
  | "course/executive-pushback/pressure-recovery-script"
  | "course/executive-pushback/cheat-sheet"
  | "course/executive-pushback/i-hear-you-but-vs-and"
  | "course/executive-pushback/i-disagree-vs-i-see-it-differently"
  | "corporate/for-hr"
  | "corporate/english-for-companies"
  | "corporate/audit-guide"
  | "meme-portfolio"
  | "site-index"
  | "classes"
  | "executive-english-program"
  | "executive-english-program/ceo-challenge";

export const routeFor: Record<Locale, Record<TKey, string>> = {
  en: {
    "404": "/en/404/",
    "thank-you": "/en/thank-you/",
    home: "/en/",
    about: "/en/about/",
    contact: "/en/contact/",
    book: "/en/book/",
    chat: "/en/chat/",
    blog: "/en/blog/",
    "blog/page": "/en/blog/",
    services: "/en/services/",
    testimonials: "/en/testimonials/",
    faqs: "/en/faqs/",
    resources: "/en/resources/",
    "resources/5-questions": "/en/resources/5-questions/",
    "resources/5-minute-negotiation-script": "/en/resources/5-minute-negotiation-script/",
    "resources/7-sentences-leadership-english": "/en/resources/7-sentences-leadership-english/",
    "resources/5-principles-executive-english": "/en/resources/5-principles-executive-english/",
    "resources/10-common-mistakes-executive-english":
      "/en/resources/10-common-mistakes-executive-english/",
    "resources/5-quick-wins-executive-english": "/en/resources/5-quick-wins-executive-english/",
    "resources/60-second-self-introduction-template":
      "/en/resources/60-second-self-introduction-template/",
    "resources/client-call-opening-closing-framework":
      "/en/resources/client-call-opening-closing-framework/",
    "resources/pushback-playbook": "/en/resources/pushback-playbook/",
    "resources/email-templates-difficult-situations":
      "/en/resources/email-templates-difficult-situations/",
    "resources/executive-summary-formula": "/en/resources/executive-summary-formula/",
    "resources/feedback-framework": "/en/resources/feedback-framework/",
    "resources/interview-answer-templates": "/en/resources/interview-answer-templates/",
    "resources/meeting-rescue-phrases": "/en/resources/meeting-rescue-phrases/",
    "resources/status-update-script": "/en/resources/status-update-script/",
    "resources/questions-that-close-deals": "/en/resources/questions-that-close-deals/",
    "resources/technical-explanation-formula": "/en/resources/technical-explanation-formula/",
    "resources/difficult-conversation-checklist": "/en/resources/difficult-conversation-checklist/",
    "resources/professional-apology-framework": "/en/resources/professional-apology-framework/",
    "resources/phrases-aggressive-clients": "/en/resources/phrases-aggressive-clients/",
    "resources/salary-negotiation-script": "/en/resources/salary-negotiation-script/",
    "legal/privacy-policy": "/en/legal/privacy-policy/",
    "legal/terms-of-service": "/en/legal/terms-of-service/",
    "legal/cancellation-policy": "/en/legal/cancellation-policy/",
    "legal/data-deletion": "/en/legal/data-deletion/",
    "services/executive-english": "/en/services/executive-english/",
    "services/high-stakes-english": "/en/services/high-stakes-english/",
    "services/interview-prep": "/en/services/interview-prep/",
    "services/logistics-english": "/en/services/logistics-english/",
    "services/medical-english": "/en/services/medical-english/",
    "services/professional-english": "/en/services/professional-english/",
    "services/public-speaking-english": "/en/services/public-speaking-english/",
    "services/startup-founders": "/en/services/startup-founders/",
    "services/tech-english": "/en/services/tech-english/",
    "services/technical-sales-english": "/en/services/technical-sales-english/",
    "services/corporate-package": "/en/services/corporate-package/",
    "services/ongoing-coaching": "/en/services/ongoing-coaching/",
    "category/startup-founders": "/en/category/startup-founders/",
    "category/tech-english": "/en/category/tech-english/",
    "category/logistics-english": "/en/category/logistics-english/",
    "category/professional-english": "/en/category/professional-english/",
    "category/high-stakes-english": "/en/category/high-stakes-english/",
    "category/business-english": "/en/category/business-english/",
    "category/high-impact-communication": "/en/category/high-impact-communication/",
    "category/career-leadership": "/en/category/career-leadership/",
    "category/english-coaching": "/en/category/english-coaching/",
    "category/executive-english": "/en/category/executive-english/",
    "category/pronunciation": "/en/category/pronunciation/",
    "category/corporate-english-training": "/en/category/corporate-english-training/",
    assessments: "/en/assessments/",
    quiz: "/en/quiz/",
    "quiz/start": "/en/quiz/it-services/",
    "quiz/results": "/en/quiz/results/",
    "quiz/report": "/en/quiz/report/",
    "quiz/it-services": "/en/quiz/it-services/",
    "quiz/executives": "/en/quiz/executives/",
    "quiz/professional-services": "/en/quiz/professional-services/",
    "quiz/high-stakes": "/en/quiz/high-stakes/",
    courses: "/en/courses/",
    "course/beginners": "/en/course/beginners/",
    "course/beginners/unit-1": "/en/course/beginners/unit-1/",
    "course/beginners/unit-2": "/en/course/beginners/unit-2/",
    "course/beginners/unit-3": "/en/course/beginners/unit-3/",
    "course/beginners/unit-4": "/en/course/beginners/unit-4/",
    "course/beginners/unit-5": "/en/course/beginners/unit-5/",
    "course/beginners/unit-6": "/en/course/beginners/unit-6/",
    "course/beginners/unit-7": "/en/course/beginners/unit-7/",
    "course/beginners/unit-8": "/en/course/beginners/unit-8/",
    "course/beginners/unit-9": "/en/course/beginners/unit-9/",
    "course/beginners/unit-10": "/en/course/beginners/unit-10/",
    "course/beginners/exam": "/en/course/beginners/exam/",
    "course/beginners/pronunciation": "/en/course/beginners/pronunciation/",
    "course/elementary": "/en/course/elementary/",
    "course/elementary/unit-1": "/en/course/elementary/unit-1/",
    "course/elementary/unit-2": "/en/course/elementary/unit-2/",
    "course/elementary/unit-3": "/en/course/elementary/unit-3/",
    "course/elementary/unit-4": "/en/course/elementary/unit-4/",
    "course/elementary/unit-5": "/en/course/elementary/unit-5/",
    "course/elementary/unit-6": "/en/course/elementary/unit-6/",
    "course/elementary/unit-7": "/en/course/elementary/unit-7/",
    "course/elementary/unit-8": "/en/course/elementary/unit-8/",
    "course/elementary/unit-9": "/en/course/elementary/unit-9/",
    "course/elementary/unit-10": "/en/course/elementary/unit-10/",
    "course/elementary/exam": "/en/course/elementary/exam/",
    "course/intermediate": "/en/course/intermediate/",
    "course/intermediate/unit-1": "/en/course/intermediate/unit-1/",
    "course/intermediate/unit-2": "/en/course/intermediate/unit-2/",
    "course/intermediate/unit-3": "/en/course/intermediate/unit-3/",
    "course/intermediate/unit-4": "/en/course/intermediate/unit-4/",
    "course/intermediate/unit-5": "/en/course/intermediate/unit-5/",
    "course/intermediate/unit-6": "/en/course/intermediate/unit-6/",
    "course/intermediate/unit-7": "/en/course/intermediate/unit-7/",
    "course/intermediate/unit-8": "/en/course/intermediate/unit-8/",
    "course/intermediate/unit-9": "/en/course/intermediate/unit-9/",
    "course/intermediate/unit-10": "/en/course/intermediate/unit-10/",
    "course/intermediate/exam": "/en/course/intermediate/exam/",
    "course/advanced": "/en/course/advanced/",
    "course/advanced/unit-1": "/en/course/advanced/unit-1/",
    "course/advanced/unit-2": "/en/course/advanced/unit-2/",
    "course/advanced/unit-3": "/en/course/advanced/unit-3/",
    "course/advanced/unit-4": "/en/course/advanced/unit-4/",
    "course/advanced/unit-5": "/en/course/advanced/unit-5/",
    "course/advanced/unit-6": "/en/course/advanced/unit-6/",
    "course/advanced/unit-7": "/en/course/advanced/unit-7/",
    "course/advanced/unit-8": "/en/course/advanced/unit-8/",
    "course/advanced/unit-9": "/en/course/advanced/unit-9/",
    "course/advanced/unit-10": "/en/course/advanced/unit-10/",
    "course/advanced/exam": "/en/course/advanced/exam/",
    "course/executive": "/en/course/executive/",
    "course/executive/unit-1": "/en/course/executive/unit-1/",
    "course/executive/unit-2": "/en/course/executive/unit-2/",
    "course/executive/unit-3": "/en/course/executive/unit-3/",
    "course/executive/unit-4": "/en/course/executive/unit-4/",
    "course/executive/unit-5": "/en/course/executive/unit-5/",
    "course/executive/unit-6": "/en/course/executive/unit-6/",
    "course/executive/unit-7": "/en/course/executive/unit-7/",
    "course/executive/unit-8": "/en/course/executive/unit-8/",
    "course/executive/unit-9": "/en/course/executive/unit-9/",
    "course/executive/unit-10": "/en/course/executive/unit-10/",
    "course/executive/exam": "/en/course/executive/exam/",
    "course/executive/capstone": "/en/course/executive/capstone/",
    "course/past-tenses": "/en/course/past-tenses/",
    "course/past-tenses/lesson-1": "/en/course/past-tenses/lesson-1/",
    "course/past-tenses/lesson-2": "/en/course/past-tenses/lesson-2/",
    "course/past-tenses/lesson-3": "/en/course/past-tenses/lesson-3/",
    "course/past-tenses/lesson-4": "/en/course/past-tenses/lesson-4/",
    "course/past-tenses/lesson-5": "/en/course/past-tenses/lesson-5/",
    "course/past-tenses/lesson-6": "/en/course/past-tenses/lesson-6/",
    "course/past-tenses/cheat-sheet": "/en/course/past-tenses/cheat-sheet/",
    "course/past-tenses/practice-plan": "/en/course/past-tenses/practice-plan/",
    "course/past-tenses/top-10-confused-pairs": "/en/course/past-tenses/top-10-confused-pairs/",
    "course/past-tenses/knew-vs-found-out": "/en/course/past-tenses/knew-vs-found-out/",
    "course/past-tenses/story-openers": "/en/course/past-tenses/story-openers/",
    "course/past-tenses/there-was-vs-there-has-been":
      "/en/course/past-tenses/there-was-vs-there-has-been/",
    "course/verb-patterns": "/en/course/verb-patterns/",
    "course/verb-patterns/direct-vs-to": "/en/course/verb-patterns/direct-vs-to/",
    "course/verb-patterns/remind-ask-tell": "/en/course/verb-patterns/remind-ask-tell/",
    "course/verb-patterns/give-send-explain": "/en/course/verb-patterns/give-send-explain/",
    "course/verb-patterns/foundations-exam": "/en/course/verb-patterns/foundations-exam/",
    "course/verb-patterns/verb-preposition": "/en/course/verb-patterns/verb-preposition/",
    "course/verb-patterns/to-do-vs-doing": "/en/course/verb-patterns/to-do-vs-doing/",
    "course/verb-patterns/someone-to-do": "/en/course/verb-patterns/someone-to-do/",
    "course/verb-patterns/someone-preposition": "/en/course/verb-patterns/someone-preposition/",
    "course/verb-patterns/patterns-exam": "/en/course/verb-patterns/patterns-exam/",
    "course/verb-patterns/meaning-changers": "/en/course/verb-patterns/meaning-changers/",
    "course/verb-patterns/reporting-verbs": "/en/course/verb-patterns/reporting-verbs/",
    "course/verb-patterns/sounding-natural": "/en/course/verb-patterns/sounding-natural/",
    "course/verb-patterns/mastery-exam": "/en/course/verb-patterns/mastery-exam/",
    "course/verb-patterns/diagnosis-table": "/en/course/verb-patterns/diagnosis-table/",
    "course/verb-patterns/gerund-or-infinitive": "/en/course/verb-patterns/gerund-or-infinitive/",
    "course/verb-patterns/top-traps": "/en/course/verb-patterns/top-traps/",
    "course/verb-patterns/collocations": "/en/course/verb-patterns/collocations/",
    "course/verb-patterns/collocations-drill": "/en/course/verb-patterns/collocations-drill/",
    "course/conversation": "/en/course/conversation/",
    "course/conversation/american-politics": "/en/course/conversation/american-politics/",
    "course/conversation/catholicism": "/en/course/conversation/catholicism/",
    "course/conversation/protestantism": "/en/course/conversation/protestantism/",
    "course/conversation/american-suburbs": "/en/course/conversation/american-suburbs/",
    "course/conversation/professional-networking":
      "/en/course/conversation/professional-networking/",
    "course/conversation/workplace-conflict": "/en/course/conversation/workplace-conflict/",
    "course/conversation/impromptu-speaking": "/en/course/conversation/impromptu-speaking/",
    "course/conversation/winning-people-over": "/en/course/conversation/winning-people-over/",
    "course/verb-patterns/collocations/logistics":
      "/en/course/verb-patterns/collocations/logistics/",
    "course/verb-patterns/collocations/finance": "/en/course/verb-patterns/collocations/finance/",
    "course/verb-patterns/collocations/it-managers":
      "/en/course/verb-patterns/collocations/it-managers/",
    "course/verb-patterns/collocations/software-developers":
      "/en/course/verb-patterns/collocations/software-developers/",
    "course/verb-patterns/collocations/doctors": "/en/course/verb-patterns/collocations/doctors/",
    "course/verb-patterns/collocations/surgeons": "/en/course/verb-patterns/collocations/surgeons/",
    "course/verb-patterns/collocations/salon-owners":
      "/en/course/verb-patterns/collocations/salon-owners/",
    "course/verb-patterns/collocations/construction-superintendents":
      "/en/course/verb-patterns/collocations/construction-superintendents/",
    "course/persuasive-speaking": "/en/course/persuasive-speaking/",
    "course/persuasive-speaking/start-here": "/en/course/persuasive-speaking/start-here/",
    "course/persuasive-speaking/observe": "/en/course/persuasive-speaking/observe/",
    "course/persuasive-speaking/infer": "/en/course/persuasive-speaking/infer/",
    "course/persuasive-speaking/narrate": "/en/course/persuasive-speaking/narrate/",
    "course/persuasive-speaking/ethos": "/en/course/persuasive-speaking/ethos/",
    "course/persuasive-speaking/logos": "/en/course/persuasive-speaking/logos/",
    "course/persuasive-speaking/pathos": "/en/course/persuasive-speaking/pathos/",
    "course/persuasive-speaking/delivery": "/en/course/persuasive-speaking/delivery/",
    "course/persuasive-speaking/the-three-minute-talk":
      "/en/course/persuasive-speaking/the-three-minute-talk/",
    "course/persuasive-speaking/practice-plan": "/en/course/persuasive-speaking/practice-plan/",
    "course/productive-conflict": "/en/course/productive-conflict/",
    "course/productive-conflict/conflict-is-information":
      "/en/course/productive-conflict/conflict-is-information/",
    "course/productive-conflict/lower-the-temperature":
      "/en/course/productive-conflict/lower-the-temperature/",
    "course/productive-conflict/disagree-with-the-idea":
      "/en/course/productive-conflict/disagree-with-the-idea/",
    "course/productive-conflict/listen-first": "/en/course/productive-conflict/listen-first/",
    "course/productive-conflict/questions-not-accusations":
      "/en/course/productive-conflict/questions-not-accusations/",
    "course/productive-conflict/find-the-shared-goal":
      "/en/course/productive-conflict/find-the-shared-goal/",
    "course/productive-conflict/debate-well": "/en/course/productive-conflict/debate-well/",
    "course/productive-conflict/when-it-gets-heated":
      "/en/course/productive-conflict/when-it-gets-heated/",
    "course/productive-conflict/repair-and-follow-up":
      "/en/course/productive-conflict/repair-and-follow-up/",
    "course/productive-conflict/cheat-sheet": "/en/course/productive-conflict/cheat-sheet/",
    "course/business-writing": "/en/course/business-writing/",
    "course/business-writing/start-with-the-point":
      "/en/course/business-writing/start-with-the-point/",
    "course/business-writing/sentence-boundaries":
      "/en/course/business-writing/sentence-boundaries/",
    "course/business-writing/grammar-that-costs-credibility":
      "/en/course/business-writing/grammar-that-costs-credibility/",
    "course/business-writing/cut-the-clutter": "/en/course/business-writing/cut-the-clutter/",
    "course/business-writing/strong-verbs-precise-words":
      "/en/course/business-writing/strong-verbs-precise-words/",
    "course/business-writing/paragraphs-that-flow":
      "/en/course/business-writing/paragraphs-that-flow/",
    "course/business-writing/tone-and-register": "/en/course/business-writing/tone-and-register/",
    "course/business-writing/rhythm-and-emphasis":
      "/en/course/business-writing/rhythm-and-emphasis/",
    "course/business-writing/emails-and-reports": "/en/course/business-writing/emails-and-reports/",
    "course/business-writing/the-revision-passes":
      "/en/course/business-writing/the-revision-passes/",
    "course/drive-the-decision": "/en/course/drive-the-decision/",
    "course/drive-the-decision/series-a-cac-pushback":
      "/en/course/drive-the-decision/series-a-cac-pushback/",
    "course/drive-the-decision/board-meeting-burn-rate":
      "/en/course/drive-the-decision/board-meeting-burn-rate/",
    "course/drive-the-decision/all-hands-pivot": "/en/course/drive-the-decision/all-hands-pivot/",
    "course/drive-the-decision/ceo-technical-debt":
      "/en/course/drive-the-decision/ceo-technical-debt/",
    "course/drive-the-decision/enterprise-outage":
      "/en/course/drive-the-decision/enterprise-outage/",
    "course/drive-the-decision/sales-product-conflict":
      "/en/course/drive-the-decision/sales-product-conflict/",
    "course/drive-the-decision/series-b-competitor":
      "/en/course/drive-the-decision/series-b-competitor/",
    "course/drive-the-decision/layoff-communication":
      "/en/course/drive-the-decision/layoff-communication/",
    "course/drive-the-decision/missed-quarter": "/en/course/drive-the-decision/missed-quarter/",
    "course/drive-the-decision/declining-major-deal":
      "/en/course/drive-the-decision/declining-major-deal/",
    "course/drive-the-decision/reflex-drill": "/en/course/drive-the-decision/reflex-drill/",
    "course/drive-the-decision/cheat-sheet": "/en/course/drive-the-decision/cheat-sheet/",
    "course/drive-the-decision/i-think-vs-my-read-is":
      "/en/course/drive-the-decision/i-think-vs-my-read-is/",
    "course/drive-the-decision/does-that-make-sense":
      "/en/course/drive-the-decision/does-that-make-sense/",
    "course/executive-pushback": "/en/course/executive-pushback/",
    "course/executive-pushback/six-hidden-drivers":
      "/en/course/executive-pushback/six-hidden-drivers/",
    "course/executive-pushback/diagnostic-pause": "/en/course/executive-pushback/diagnostic-pause/",
    "course/executive-pushback/executive-calm-is-power":
      "/en/course/executive-pushback/executive-calm-is-power/",
    "course/executive-pushback/acknowledge-clarify-redirect":
      "/en/course/executive-pushback/acknowledge-clarify-redirect/",
    "course/executive-pushback/commercial-pushback":
      "/en/course/executive-pushback/commercial-pushback/",
    "course/executive-pushback/bad-news-steady-voice":
      "/en/course/executive-pushback/bad-news-steady-voice/",
    "course/executive-pushback/pressure-recovery-script":
      "/en/course/executive-pushback/pressure-recovery-script/",
    "course/executive-pushback/cheat-sheet": "/en/course/executive-pushback/cheat-sheet/",
    "course/executive-pushback/i-hear-you-but-vs-and":
      "/en/course/executive-pushback/i-hear-you-but-vs-and/",
    "course/executive-pushback/i-disagree-vs-i-see-it-differently":
      "/en/course/executive-pushback/i-disagree-vs-i-see-it-differently/",
    "corporate/for-hr": "/en/for-hr-managers/",
    "corporate/english-for-companies": "/en/corporate-english-training-guadalajara/",
    "corporate/audit-guide": "/en/guide/corporate-english-training-audit/",
    "meme-portfolio": "/en/meme-portfolio/all/",
    "site-index": "/en/site-index/",
    "classes": "/en/classes/",
    "executive-english-program": "/en/executive-english/",
    "executive-english-program/ceo-challenge": "/en/executive-english/ceo-challenge/",
  },
  es: {
    "404": "/es/404/",
    "thank-you": "/es/thank-you/",
    home: "/es/",
    about: "/es/about/",
    contact: "/es/contact/",
    book: "/es/reservar/",
    chat: "/es/chat/",
    blog: "/es/blog/",
    "blog/page": "/es/blog/",
    services: "/es/servicios/",
    testimonials: "/es/testimonios/",
    faqs: "/es/faqs/",
    resources: "/es/recursos/",
    "resources/5-questions": "/es/recursos/5-preguntas/",
    "resources/5-minute-negotiation-script": "/es/recursos/guion-negociacion-5-minutos/",
    "resources/7-sentences-leadership-english": "/es/recursos/7-frases-liderazgo-ingles/",
    "resources/5-principles-executive-english": "/es/recursos/5-principios-ingles-ejecutivo/",
    "resources/10-common-mistakes-executive-english":
      "/es/recursos/10-errores-comunes-ingles-ejecutivo/",
    "resources/5-quick-wins-executive-english":
      "/es/recursos/5-victorias-rapidas-ingles-ejecutivo/",
    "resources/60-second-self-introduction-template":
      "/es/recursos/plantilla-auto-presentacion-60-segundos/",
    "resources/client-call-opening-closing-framework":
      "/es/recursos/marco-apertura-cierre-llamadas/",
    "resources/pushback-playbook": "/es/recursos/guia-para-decir-no/",
    "resources/email-templates-difficult-situations":
      "/es/recursos/plantillas-email-situaciones-dificiles/",
    "resources/executive-summary-formula": "/es/recursos/formula-resumen-ejecutivo/",
    "resources/feedback-framework": "/es/recursos/marco-retroalimentacion/",
    "resources/interview-answer-templates": "/es/recursos/plantillas-respuestas-entrevista/",
    "resources/meeting-rescue-phrases": "/es/recursos/frases-rescate-reuniones/",
    "resources/status-update-script": "/es/recursos/script-actualizacion-estado/",
    "resources/questions-that-close-deals": "/es/recursos/preguntas-que-cierran-ventas/",
    "resources/technical-explanation-formula": "/es/recursos/formula-explicacion-tecnica/",
    "resources/difficult-conversation-checklist":
      "/es/recursos/checklist-conversaciones-dificiles/",
    "resources/professional-apology-framework": "/es/recursos/marco-disculpa-profesional/",
    "resources/phrases-aggressive-clients": "/es/recursos/frases-clientes-agresivos/",
    "resources/salary-negotiation-script": "/es/recursos/script-negociacion-salario/",
    "legal/privacy-policy": "/es/legal/privacy-policy/",
    "legal/terms-of-service": "/es/legal/terms-of-service/",
    "legal/cancellation-policy": "/es/legal/cancellation-policy/",
    "legal/data-deletion": "/es/legal/data-deletion/",
    "services/executive-english": "/es/servicios/ingles-para-ejecutivos/",
    "services/high-stakes-english": "/es/servicios/ingles-para-presentaciones/",
    "services/interview-prep": "/es/servicios/preparacion-para-entrevistas/",
    "services/logistics-english": "/es/servicios/ingles-para-logistica/",
    "services/medical-english": "/es/servicios/ingles-para-medicos/",
    "services/professional-english": "/es/servicios/ingles-para-profesionales/",
    "services/public-speaking-english": "/es/servicios/hablar-en-publico/",
    "services/startup-founders": "/es/servicios/ingles-para-fundadores-de-startups/",
    "services/tech-english": "/es/servicios/ingles-para-tecnologia/",
    "services/technical-sales-english": "/es/servicios/ingles-para-ventas-tecnicas/",
    "services/corporate-package": "/es/servicios/paquete-corporativo/",
    "services/ongoing-coaching": "/es/servicios/coaching-continuo/",
    "category/startup-founders": "/es/categoria/ingles-para-fundadores-de-startups/",
    "category/tech-english": "/es/categoria/ingles-para-tecnologia/",
    "category/logistics-english": "/es/categoria/ingles-para-logistica/",
    "category/professional-english": "/es/categoria/ingles-para-profesionales/",
    "category/high-stakes-english": "/es/categoria/ingles-para-presentaciones/",
    "category/business-english": "/es/categoria/ingles-para-negocios/",
    "category/high-impact-communication": "/es/categoria/comunicacion-de-alto-impacto/",
    "category/career-leadership": "/es/categoria/carrera-liderazgo/",
    "category/english-coaching": "/es/categoria/coaching-en-ingles/",
    "category/executive-english": "/es/categoria/ingles-ejecutivo/",
    "category/pronunciation": "/es/categoria/pronunciacion/",
    "category/corporate-english-training": "/es/categoria/capacitacion-de-ingles-corporativo/",
    assessments: "/es/assessments/",
    quiz: "/es/quiz/",
    "quiz/start": "/es/quiz/it-services/",
    "quiz/results": "/es/quiz/results/",
    "quiz/report": "/es/quiz/report/",
    "quiz/it-services": "/es/quiz/it-services/",
    "quiz/executives": "/es/quiz/executives/",
    "quiz/professional-services": "/es/quiz/professional-services/",
    "quiz/high-stakes": "/es/quiz/high-stakes/",
    courses: "/es/cursos/",
    "course/beginners": "/es/curso/principiantes/",
    "course/beginners/unit-1": "/es/curso/principiantes/unidad-1/",
    "course/beginners/unit-2": "/es/curso/principiantes/unidad-2/",
    "course/beginners/unit-3": "/es/curso/principiantes/unidad-3/",
    "course/beginners/unit-4": "/es/curso/principiantes/unidad-4/",
    "course/beginners/unit-5": "/es/curso/principiantes/unidad-5/",
    "course/beginners/unit-6": "/es/curso/principiantes/unidad-6/",
    "course/beginners/unit-7": "/es/curso/principiantes/unidad-7/",
    "course/beginners/unit-8": "/es/curso/principiantes/unidad-8/",
    "course/beginners/unit-9": "/es/curso/principiantes/unidad-9/",
    "course/beginners/unit-10": "/es/curso/principiantes/unidad-10/",
    "course/beginners/exam": "/es/curso/principiantes/examen/",
    "course/beginners/pronunciation": "/es/curso/principiantes/pronunciacion/",
    "course/elementary": "/es/curso/elemental/",
    "course/elementary/unit-1": "/es/curso/elemental/unidad-1/",
    "course/elementary/unit-2": "/es/curso/elemental/unidad-2/",
    "course/elementary/unit-3": "/es/curso/elemental/unidad-3/",
    "course/elementary/unit-4": "/es/curso/elemental/unidad-4/",
    "course/elementary/unit-5": "/es/curso/elemental/unidad-5/",
    "course/elementary/unit-6": "/es/curso/elemental/unidad-6/",
    "course/elementary/unit-7": "/es/curso/elemental/unidad-7/",
    "course/elementary/unit-8": "/es/curso/elemental/unidad-8/",
    "course/elementary/unit-9": "/es/curso/elemental/unidad-9/",
    "course/elementary/unit-10": "/es/curso/elemental/unidad-10/",
    "course/elementary/exam": "/es/curso/elemental/examen/",
    "course/intermediate": "/es/curso/intermedio/",
    "course/intermediate/unit-1": "/es/curso/intermedio/unidad-1/",
    "course/intermediate/unit-2": "/es/curso/intermedio/unidad-2/",
    "course/intermediate/unit-3": "/es/curso/intermedio/unidad-3/",
    "course/intermediate/unit-4": "/es/curso/intermedio/unidad-4/",
    "course/intermediate/unit-5": "/es/curso/intermedio/unidad-5/",
    "course/intermediate/unit-6": "/es/curso/intermedio/unidad-6/",
    "course/intermediate/unit-7": "/es/curso/intermedio/unidad-7/",
    "course/intermediate/unit-8": "/es/curso/intermedio/unidad-8/",
    "course/intermediate/unit-9": "/es/curso/intermedio/unidad-9/",
    "course/intermediate/unit-10": "/es/curso/intermedio/unidad-10/",
    "course/intermediate/exam": "/es/curso/intermedio/examen/",
    "course/advanced": "/es/curso/avanzado/",
    "course/advanced/unit-1": "/es/curso/avanzado/unidad-1/",
    "course/advanced/unit-2": "/es/curso/avanzado/unidad-2/",
    "course/advanced/unit-3": "/es/curso/avanzado/unidad-3/",
    "course/advanced/unit-4": "/es/curso/avanzado/unidad-4/",
    "course/advanced/unit-5": "/es/curso/avanzado/unidad-5/",
    "course/advanced/unit-6": "/es/curso/avanzado/unidad-6/",
    "course/advanced/unit-7": "/es/curso/avanzado/unidad-7/",
    "course/advanced/unit-8": "/es/curso/avanzado/unidad-8/",
    "course/advanced/unit-9": "/es/curso/avanzado/unidad-9/",
    "course/advanced/unit-10": "/es/curso/avanzado/unidad-10/",
    "course/advanced/exam": "/es/curso/avanzado/examen/",
    "course/executive": "/es/curso/ejecutivo/",
    "course/executive/unit-1": "/es/curso/ejecutivo/unidad-1/",
    "course/executive/unit-2": "/es/curso/ejecutivo/unidad-2/",
    "course/executive/unit-3": "/es/curso/ejecutivo/unidad-3/",
    "course/executive/unit-4": "/es/curso/ejecutivo/unidad-4/",
    "course/executive/unit-5": "/es/curso/ejecutivo/unidad-5/",
    "course/executive/unit-6": "/es/curso/ejecutivo/unidad-6/",
    "course/executive/unit-7": "/es/curso/ejecutivo/unidad-7/",
    "course/executive/unit-8": "/es/curso/ejecutivo/unidad-8/",
    "course/executive/unit-9": "/es/curso/ejecutivo/unidad-9/",
    "course/executive/unit-10": "/es/curso/ejecutivo/unidad-10/",
    "course/executive/exam": "/es/curso/ejecutivo/examen/",
    "course/executive/capstone": "/es/curso/ejecutivo/reto-final/",
    "course/past-tenses": "/es/curso/tiempos-del-pasado/",
    "course/past-tenses/lesson-1": "/es/curso/tiempos-del-pasado/leccion-1/",
    "course/past-tenses/lesson-2": "/es/curso/tiempos-del-pasado/leccion-2/",
    "course/past-tenses/lesson-3": "/es/curso/tiempos-del-pasado/leccion-3/",
    "course/past-tenses/lesson-4": "/es/curso/tiempos-del-pasado/leccion-4/",
    "course/past-tenses/lesson-5": "/es/curso/tiempos-del-pasado/leccion-5/",
    "course/past-tenses/lesson-6": "/es/curso/tiempos-del-pasado/leccion-6/",
    "course/past-tenses/cheat-sheet": "/es/curso/tiempos-del-pasado/guia-rapida/",
    "course/past-tenses/practice-plan": "/es/curso/tiempos-del-pasado/plan-de-practica/",
    "course/past-tenses/top-10-confused-pairs":
      "/es/curso/tiempos-del-pasado/top-10-pares-confundidos/",
    "course/past-tenses/knew-vs-found-out": "/es/curso/tiempos-del-pasado/knew-vs-found-out/",
    "course/past-tenses/story-openers": "/es/curso/tiempos-del-pasado/frases-iniciales/",
    "course/past-tenses/there-was-vs-there-has-been":
      "/es/curso/tiempos-del-pasado/there-was-vs-there-has-been/",
    "course/verb-patterns": "/es/curso/patrones-verbales/",
    "course/verb-patterns/direct-vs-to": "/es/curso/patrones-verbales/objeto-directo-vs-to/",
    "course/verb-patterns/remind-ask-tell": "/es/curso/patrones-verbales/remind-ask-tell/",
    "course/verb-patterns/give-send-explain": "/es/curso/patrones-verbales/give-send-explain/",
    "course/verb-patterns/foundations-exam": "/es/curso/patrones-verbales/examen-fundamentos/",
    "course/verb-patterns/verb-preposition": "/es/curso/patrones-verbales/verbo-preposicion/",
    "course/verb-patterns/to-do-vs-doing": "/es/curso/patrones-verbales/to-do-vs-doing/",
    "course/verb-patterns/someone-to-do": "/es/curso/patrones-verbales/alguien-to-do/",
    "course/verb-patterns/someone-preposition": "/es/curso/patrones-verbales/alguien-preposicion/",
    "course/verb-patterns/patterns-exam": "/es/curso/patrones-verbales/examen-patrones/",
    "course/verb-patterns/meaning-changers": "/es/curso/patrones-verbales/cambios-de-significado/",
    "course/verb-patterns/reporting-verbs": "/es/curso/patrones-verbales/verbos-de-reporte/",
    "course/verb-patterns/sounding-natural": "/es/curso/patrones-verbales/sonar-natural/",
    "course/verb-patterns/mastery-exam": "/es/curso/patrones-verbales/examen-maestria/",
    "course/verb-patterns/diagnosis-table": "/es/curso/patrones-verbales/tabla-de-diagnostico/",
    "course/verb-patterns/gerund-or-infinitive":
      "/es/curso/patrones-verbales/gerundio-o-infinitivo/",
    "course/verb-patterns/top-traps": "/es/curso/patrones-verbales/errores-mas-comunes/",
    "course/verb-patterns/collocations": "/es/curso/patrones-verbales/colocaciones/",
    "course/verb-patterns/collocations-drill": "/es/curso/patrones-verbales/colocaciones-practica/",
    "course/conversation": "/es/curso/conversacion/",
    "course/conversation/american-politics": "/es/curso/conversacion/politica-estadounidense/",
    "course/conversation/catholicism": "/es/curso/conversacion/catolicismo/",
    "course/conversation/protestantism": "/es/curso/conversacion/protestantismo/",
    "course/conversation/american-suburbs": "/es/curso/conversacion/suburbios-de-estados-unidos/",
    "course/conversation/professional-networking": "/es/curso/conversacion/networking-profesional/",
    "course/conversation/workplace-conflict": "/es/curso/conversacion/conflicto-en-el-trabajo/",
    "course/conversation/impromptu-speaking": "/es/curso/conversacion/hablar-sin-preparacion/",
    "course/conversation/winning-people-over": "/es/curso/conversacion/como-ganarte-a-la-gente/",
    "course/verb-patterns/collocations/logistics":
      "/es/curso/patrones-verbales/colocaciones/logistica/",
    "course/verb-patterns/collocations/finance":
      "/es/curso/patrones-verbales/colocaciones/finanzas/",
    "course/verb-patterns/collocations/it-managers":
      "/es/curso/patrones-verbales/colocaciones/gerencia-de-ti/",
    "course/verb-patterns/collocations/software-developers":
      "/es/curso/patrones-verbales/colocaciones/desarrollo-de-software/",
    "course/verb-patterns/collocations/doctors":
      "/es/curso/patrones-verbales/colocaciones/medicina/",
    "course/verb-patterns/collocations/surgeons":
      "/es/curso/patrones-verbales/colocaciones/cirugia/",
    "course/verb-patterns/collocations/salon-owners":
      "/es/curso/patrones-verbales/colocaciones/salon-de-belleza/",
    "course/verb-patterns/collocations/construction-superintendents":
      "/es/curso/patrones-verbales/colocaciones/superintendencia-de-obra/",
    "course/persuasive-speaking": "/es/curso/hablar-para-persuadir/",
    "course/persuasive-speaking/start-here": "/es/curso/hablar-para-persuadir/empieza-aqui/",
    "course/persuasive-speaking/observe": "/es/curso/hablar-para-persuadir/observar/",
    "course/persuasive-speaking/infer": "/es/curso/hablar-para-persuadir/inferir/",
    "course/persuasive-speaking/narrate": "/es/curso/hablar-para-persuadir/narrar/",
    "course/persuasive-speaking/ethos": "/es/curso/hablar-para-persuadir/ethos-credibilidad/",
    "course/persuasive-speaking/logos": "/es/curso/hablar-para-persuadir/logos-logica/",
    "course/persuasive-speaking/pathos": "/es/curso/hablar-para-persuadir/pathos-emocion/",
    "course/persuasive-speaking/delivery": "/es/curso/hablar-para-persuadir/voz-y-presencia/",
    "course/persuasive-speaking/the-three-minute-talk":
      "/es/curso/hablar-para-persuadir/la-charla-de-tres-minutos/",
    "course/persuasive-speaking/practice-plan": "/es/curso/hablar-para-persuadir/plan-de-practica/",
    "course/productive-conflict": "/es/curso/conflicto-productivo/",
    "course/productive-conflict/conflict-is-information":
      "/es/curso/conflicto-productivo/el-conflicto-es-informacion/",
    "course/productive-conflict/lower-the-temperature":
      "/es/curso/conflicto-productivo/bajar-la-temperatura/",
    "course/productive-conflict/disagree-with-the-idea":
      "/es/curso/conflicto-productivo/desacuerdo-con-la-idea/",
    "course/productive-conflict/listen-first": "/es/curso/conflicto-productivo/escuchar-primero/",
    "course/productive-conflict/questions-not-accusations":
      "/es/curso/conflicto-productivo/preguntas-no-acusaciones/",
    "course/productive-conflict/find-the-shared-goal":
      "/es/curso/conflicto-productivo/encontrar-la-meta-comun/",
    "course/productive-conflict/debate-well": "/es/curso/conflicto-productivo/debatir-bien/",
    "course/productive-conflict/when-it-gets-heated":
      "/es/curso/conflicto-productivo/cuando-sube-de-tono/",
    "course/productive-conflict/repair-and-follow-up":
      "/es/curso/conflicto-productivo/reparar-y-dar-seguimiento/",
    "course/productive-conflict/cheat-sheet": "/es/curso/conflicto-productivo/guia-rapida/",
    "course/business-writing": "/es/curso/escritura-profesional/",
    "course/business-writing/start-with-the-point":
      "/es/curso/escritura-profesional/empieza-por-el-punto/",
    "course/business-writing/sentence-boundaries":
      "/es/curso/escritura-profesional/limites-de-la-oracion/",
    "course/business-writing/grammar-that-costs-credibility":
      "/es/curso/escritura-profesional/gramatica-que-cuesta-credibilidad/",
    "course/business-writing/cut-the-clutter":
      "/es/curso/escritura-profesional/quitar-lo-que-sobra/",
    "course/business-writing/strong-verbs-precise-words":
      "/es/curso/escritura-profesional/verbos-fuertes-palabras-precisas/",
    "course/business-writing/paragraphs-that-flow":
      "/es/curso/escritura-profesional/parrafos-que-fluyen/",
    "course/business-writing/tone-and-register": "/es/curso/escritura-profesional/tono-y-registro/",
    "course/business-writing/rhythm-and-emphasis":
      "/es/curso/escritura-profesional/ritmo-y-enfasis/",
    "course/business-writing/emails-and-reports":
      "/es/curso/escritura-profesional/correos-y-reportes/",
    "course/business-writing/the-revision-passes":
      "/es/curso/escritura-profesional/las-pasadas-de-revision/",
    "course/drive-the-decision": "/es/curso/dirige-la-decision/",
    "course/drive-the-decision/series-a-cac-pushback":
      "/es/curso/dirige-la-decision/pushback-cac-serie-a/",
    "course/drive-the-decision/board-meeting-burn-rate":
      "/es/curso/dirige-la-decision/junta-directiva-burn-rate/",
    "course/drive-the-decision/all-hands-pivot": "/es/curso/dirige-la-decision/all-hands-pivot/",
    "course/drive-the-decision/ceo-technical-debt":
      "/es/curso/dirige-la-decision/ceo-deuda-tecnica/",
    "course/drive-the-decision/enterprise-outage":
      "/es/curso/dirige-la-decision/outage-enterprise/",
    "course/drive-the-decision/sales-product-conflict":
      "/es/curso/dirige-la-decision/conflicto-ventas-producto/",
    "course/drive-the-decision/series-b-competitor":
      "/es/curso/dirige-la-decision/serie-b-competidor/",
    "course/drive-the-decision/layoff-communication":
      "/es/curso/dirige-la-decision/comunicacion-recorte/",
    "course/drive-the-decision/missed-quarter": "/es/curso/dirige-la-decision/trimestre-perdido/",
    "course/drive-the-decision/declining-major-deal":
      "/es/curso/dirige-la-decision/rechazar-trato-importante/",
    "course/drive-the-decision/reflex-drill": "/es/curso/dirige-la-decision/drill-reflejo/",
    "course/drive-the-decision/cheat-sheet": "/es/curso/dirige-la-decision/guia-rapida/",
    "course/drive-the-decision/i-think-vs-my-read-is":
      "/es/curso/dirige-la-decision/i-think-vs-my-read-is/",
    "course/drive-the-decision/does-that-make-sense":
      "/es/curso/dirige-la-decision/does-that-make-sense/",
    "course/executive-pushback": "/es/curso/pushback-ejecutivo/",
    "course/executive-pushback/six-hidden-drivers":
      "/es/curso/pushback-ejecutivo/seis-impulsores-ocultos/",
    "course/executive-pushback/diagnostic-pause": "/es/curso/pushback-ejecutivo/pausa-diagnostica/",
    "course/executive-pushback/executive-calm-is-power":
      "/es/curso/pushback-ejecutivo/calma-ejecutiva-es-poder/",
    "course/executive-pushback/acknowledge-clarify-redirect":
      "/es/curso/pushback-ejecutivo/reconoce-clarifica-redirige/",
    "course/executive-pushback/commercial-pushback":
      "/es/curso/pushback-ejecutivo/pushback-comercial/",
    "course/executive-pushback/bad-news-steady-voice":
      "/es/curso/pushback-ejecutivo/malas-noticias-voz-firme/",
    "course/executive-pushback/pressure-recovery-script":
      "/es/curso/pushback-ejecutivo/guion-de-recuperacion/",
    "course/executive-pushback/cheat-sheet": "/es/curso/pushback-ejecutivo/guia-rapida/",
    "course/executive-pushback/i-hear-you-but-vs-and":
      "/es/curso/pushback-ejecutivo/i-hear-you-but-vs-and/",
    "course/executive-pushback/i-disagree-vs-i-see-it-differently":
      "/es/curso/pushback-ejecutivo/i-disagree-vs-i-see-it-differently/",
    "corporate/for-hr": "/es/para-rh/",
    "corporate/english-for-companies": "/es/ingles-para-empresas-guadalajara/",
    "corporate/audit-guide": "/es/guia/auditoria-ingles-corporativo/",
    "meme-portfolio": "/es/meme-portfolio/all/",
    "site-index": "/es/indice-del-sitio/",
    "classes": "/es/clases/",
    "executive-english-program": "/es/ingles-ejecutivo/",
    "executive-english-program/ceo-challenge": "/es/ingles-ejecutivo/reto-direccion/",
  },
};

export function alternates(tkey: TKey) {
  return locales.map((lng) => ({ lang: lng, href: routeFor[lng][tkey] }));
}

export function canonical(tkey: TKey, lng: Locale = defaultLocale) {
  return routeFor[lng][tkey];
}

// For OG locale meta tags (uses underscores)
export function getLocaleCode(locale: Locale): string {
  return locale === "en" ? "en_US" : "es_MX";
}

// For hreflang attributes (uses hyphens)
export function getHreflangCode(locale: Locale): string {
  return locale === "en" ? "en-US" : "es-MX";
}

// Helper to convert absolute URLs
export function toAbsoluteUrl(
  path: string,
  siteUrl: string = "https://www.nyenglishteacher.com",
): string {
  return new URL(path, siteUrl).toString();
}

// Get all translation keys for sitemap generation
export function getAllTKeys(): TKey[] {
  return [
    "404",
    "thank-you",
    "home",
    "about",
    "contact",
    "book",
    "blog",
    "services",
    "testimonials",
    "resources",
    "resources/5-questions",
    "resources/5-minute-negotiation-script",
    "resources/7-sentences-leadership-english",
    "resources/5-principles-executive-english",
    "resources/10-common-mistakes-executive-english",
    "resources/5-quick-wins-executive-english",
    "resources/60-second-self-introduction-template",
    "resources/client-call-opening-closing-framework",
    "resources/pushback-playbook",
    "resources/email-templates-difficult-situations",
    "resources/executive-summary-formula",
    "resources/feedback-framework",
    "resources/interview-answer-templates",
    "resources/meeting-rescue-phrases",
    "resources/status-update-script",
    "resources/questions-that-close-deals",
    "resources/technical-explanation-formula",
    "resources/difficult-conversation-checklist",
    "resources/professional-apology-framework",
    "resources/phrases-aggressive-clients",
    "resources/salary-negotiation-script",
    "legal/privacy-policy",
    "legal/terms-of-service",
    "legal/cancellation-policy",
    "legal/data-deletion",
    "services/executive-english",
    "services/high-stakes-english",
    "services/interview-prep",
    "services/logistics-english",
    "services/medical-english",
    "services/professional-english",
    "services/public-speaking-english",
    "services/startup-founders",
    "services/tech-english",
    "services/technical-sales-english",
    "services/corporate-package",
    "services/ongoing-coaching",
    "courses",
    "course/beginners",
    "course/intermediate",
    "course/advanced",
    "course/executive",
    "course/past-tenses",
    "course/past-tenses/lesson-1",
    "course/past-tenses/lesson-2",
    "course/past-tenses/lesson-3",
    "course/past-tenses/lesson-4",
    "course/past-tenses/lesson-5",
    "course/past-tenses/lesson-6",
    "course/past-tenses/cheat-sheet",
    "course/past-tenses/practice-plan",
    "course/past-tenses/top-10-confused-pairs",
    "course/past-tenses/knew-vs-found-out",
    "course/past-tenses/story-openers",
    "course/past-tenses/there-was-vs-there-has-been",
    "course/verb-patterns",
    "course/verb-patterns/direct-vs-to",
    "course/verb-patterns/remind-ask-tell",
    "course/verb-patterns/give-send-explain",
    "course/verb-patterns/foundations-exam",
    "course/verb-patterns/verb-preposition",
    "course/verb-patterns/to-do-vs-doing",
    "course/verb-patterns/someone-to-do",
    "course/verb-patterns/someone-preposition",
    "course/verb-patterns/patterns-exam",
    "course/verb-patterns/meaning-changers",
    "course/verb-patterns/reporting-verbs",
    "course/verb-patterns/sounding-natural",
    "course/verb-patterns/mastery-exam",
    "course/verb-patterns/diagnosis-table",
    "course/verb-patterns/gerund-or-infinitive",
    "course/verb-patterns/top-traps",
    "course/verb-patterns/collocations",
    "course/verb-patterns/collocations-drill",
    "course/conversation",
    "course/conversation/american-politics",
    "course/conversation/catholicism",
    "course/conversation/protestantism",
    "course/conversation/american-suburbs",
    "course/conversation/professional-networking",
    "course/conversation/workplace-conflict",
    "course/conversation/impromptu-speaking",
    "course/conversation/winning-people-over",
    "course/verb-patterns/collocations/logistics",
    "course/verb-patterns/collocations/finance",
    "course/verb-patterns/collocations/it-managers",
    "course/verb-patterns/collocations/software-developers",
    "course/verb-patterns/collocations/doctors",
    "course/verb-patterns/collocations/surgeons",
    "course/verb-patterns/collocations/salon-owners",
    "course/verb-patterns/collocations/construction-superintendents",
    "course/persuasive-speaking",
    "course/persuasive-speaking/start-here",
    "course/persuasive-speaking/observe",
    "course/persuasive-speaking/infer",
    "course/persuasive-speaking/narrate",
    "course/persuasive-speaking/ethos",
    "course/persuasive-speaking/logos",
    "course/persuasive-speaking/pathos",
    "course/persuasive-speaking/delivery",
    "course/persuasive-speaking/the-three-minute-talk",
    "course/persuasive-speaking/practice-plan",
    "course/productive-conflict",
    "course/productive-conflict/conflict-is-information",
    "course/productive-conflict/lower-the-temperature",
    "course/productive-conflict/disagree-with-the-idea",
    "course/productive-conflict/listen-first",
    "course/productive-conflict/questions-not-accusations",
    "course/productive-conflict/find-the-shared-goal",
    "course/productive-conflict/debate-well",
    "course/productive-conflict/when-it-gets-heated",
    "course/productive-conflict/repair-and-follow-up",
    "course/productive-conflict/cheat-sheet",
    "course/business-writing",
    "course/business-writing/start-with-the-point",
    "course/business-writing/sentence-boundaries",
    "course/business-writing/grammar-that-costs-credibility",
    "course/business-writing/cut-the-clutter",
    "course/business-writing/strong-verbs-precise-words",
    "course/business-writing/paragraphs-that-flow",
    "course/business-writing/tone-and-register",
    "course/business-writing/rhythm-and-emphasis",
    "course/business-writing/emails-and-reports",
    "course/business-writing/the-revision-passes",
    "course/drive-the-decision",
    "course/drive-the-decision/series-a-cac-pushback",
    "course/drive-the-decision/board-meeting-burn-rate",
    "course/drive-the-decision/all-hands-pivot",
    "course/drive-the-decision/ceo-technical-debt",
    "course/drive-the-decision/enterprise-outage",
    "course/drive-the-decision/sales-product-conflict",
    "course/drive-the-decision/series-b-competitor",
    "course/drive-the-decision/layoff-communication",
    "course/drive-the-decision/missed-quarter",
    "course/drive-the-decision/declining-major-deal",
    "course/drive-the-decision/reflex-drill",
    "course/drive-the-decision/cheat-sheet",
    "course/drive-the-decision/i-think-vs-my-read-is",
    "course/drive-the-decision/does-that-make-sense",
    "course/executive-pushback",
    "course/executive-pushback/six-hidden-drivers",
    "course/executive-pushback/diagnostic-pause",
    "course/executive-pushback/executive-calm-is-power",
    "course/executive-pushback/acknowledge-clarify-redirect",
    "course/executive-pushback/commercial-pushback",
    "course/executive-pushback/bad-news-steady-voice",
    "course/executive-pushback/pressure-recovery-script",
    "course/executive-pushback/cheat-sheet",
    "course/executive-pushback/i-hear-you-but-vs-and",
    "course/executive-pushback/i-disagree-vs-i-see-it-differently",
    "category/startup-founders",
    "category/tech-english",
    "category/logistics-english",
    "category/professional-english",
    "category/high-stakes-english",
    "category/business-english",
    "category/high-impact-communication",
    "category/career-leadership",
    "category/english-coaching",
    "category/executive-english",
    "category/pronunciation",
    "category/corporate-english-training",
    "assessments",
    "quiz",
    "quiz/start",
    "quiz/results",
    "quiz/report",
    "quiz/it-services",
    "quiz/executives",
    "quiz/professional-services",
    "quiz/high-stakes",
    "corporate/for-hr",
    "corporate/english-for-companies",
    "corporate/audit-guide",
    "meme-portfolio",
    "site-index",
    "classes",
    "executive-english-program",
    "executive-english-program/ceo-challenge",
  ];
}
