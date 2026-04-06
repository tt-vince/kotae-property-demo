export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "concierge-service",
    question: "What is included in the Concierge service?",
    answer:
      "Our concierge service includes 24/7 maintenance support, move-in coordination, utility setup assistance, and exclusive access to neighborhood events and local partner discounts. We act as your single point of contact for all home-related needs — from a leaking faucet at midnight to recommending the best dry cleaner in your new neighborhood.",
  },
  {
    id: "property-verification",
    question: "How does the property verification work?",
    answer:
      "Every property undergoes a 50-point inspection before being listed on our platform. Our certified assessors verify air quality standards, structural integrity, appliance functionality, plumbing and electrical safety, and neighborhood livability scores. We also run title and ownership checks so you can sign with complete confidence.",
  },
  {
    id: "virtual-tours",
    question: "Can I tour properties virtually?",
    answer:
      "Absolutely. Every listing includes a 4K Matterport 3D walkthrough that lets you explore every room at your own pace. We also offer live video walkthrough sessions with our concierge agents, available seven days a week, so you can ask questions in real time and get an honest perspective before committing to a physical visit.",
  },
  {
    id: "booking-viewing",
    question: "How do I book an in-person viewing?",
    answer:
      "Select any listing and tap 'Schedule a Viewing'. You'll be able to choose from available time slots — typically within 24 to 48 hours. A dedicated concierge agent will confirm your appointment, meet you at the property, and accompany you throughout the tour. There's no obligation to proceed after a viewing.",
  },
  {
    id: "lease-terms",
    question: "What are the standard lease terms?",
    answer:
      "Most of our listings offer flexible lease terms ranging from 6 months to 24 months. Short-term stays of 1 to 5 months are available on select Signature listings, typically at a modest premium. Month-to-month options can be negotiated directly with property owners through your concierge agent. All leases are reviewed by our legal team before being presented to you.",
  },
  {
    id: "payments",
    question: "How do rent payments and security deposits work?",
    answer:
      "Rent is collected monthly through our secure resident portal, which supports bank transfers, debit cards, and major credit cards. Security deposits are held in a regulated escrow account and returned within 14 business days of move-out, pending a condition inspection. We provide a transparent move-in condition report so there are no disputes at the end of your lease.",
  },
  {
    id: "concierge-included",
    question: "Is concierge support included with every listing?",
    answer:
      "All properties on EstateConcierge include our Essential Concierge tier at no extra cost — covering 24/7 emergency maintenance response, move-in support, and a dedicated agent for the first 30 days. Select Signature listings include our Premium Concierge tier, which adds lifestyle services such as home cleaning scheduling, grocery delivery partnerships, and priority restaurant reservations.",
  },
  {
    id: "list-property",
    question: "Can I list my property on EstateConcierge?",
    answer:
      "Yes. We accept applications from property owners whose homes meet our design, location, and condition standards. The process starts with a complimentary property assessment by one of our curators. If accepted, we handle professional photography, 3D scanning, listing copy, and tenant screening. We charge a management fee only when your property is occupied — no upfront costs.",
  },
];
