export type Tool = {
  slug: string;
  name: string;
  icon: string;
  headline: string;
  summary: string;
  points: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const TOOLS: Tool[] = [
  {
    slug: "auto-replies",
    name: "Auto Replies",
    icon: "message",
    headline: "Reply to every comment and DM, even while you sleep",
    summary:
      "Pick a post, choose a trigger word, and Railvex sends your link or message to everyone who asks for it.",
    points: [
      { title: "Keyword triggers", text: "Send a reply only when someone uses the word you choose." },
      { title: "Links that land", text: "Share a product, a form or a free download right in the chat." },
      { title: "Follow first", text: "Ask people to follow you before they receive the link." },
    ],
    faqs: [
      { q: "Which posts can I use it on?", a: "Reels, posts, stories and live sessions on your connected account." },
      { q: "Can I write a different reply for each post?", a: "Yes. Every post can have its own trigger word and message." },
      { q: "Will it reply to old comments?", a: "It replies to comments that arrive after you switch it on." },
    ],
  },
  {
    slug: "products",
    name: "Digital Products",
    icon: "package",
    headline: "Sell what you know in a few minutes",
    summary:
      "Create a simple checkout page for your course, guide, template or session and share the link anywhere.",
    points: [
      { title: "One page, one link", text: "A clean page with your price, description and a pay button." },
      { title: "Your price, your rules", text: "Set a fixed price, a discount, or let buyers pay what they want." },
      { title: "Instant delivery", text: "Buyers receive their file or booking details right after paying." },
    ],
    faqs: [
      { q: "What can I sell?", a: "Files, courses, paid sessions, templates and anything else you can deliver online." },
      { q: "Can I offer discount codes?", a: "Yes, you can create codes with a limit and an end date." },
      { q: "Can I change how the page looks?", a: "You can set the cover, colours and wording of each page." },
    ],
  },
  {
    slug: "lead-magnets",
    name: "Lead Magnets",
    icon: "magnet",
    headline: "Give something useful, get a contact back",
    summary:
      "Offer a checklist, guide or free download in exchange for a name and email, and build your list on its own.",
    points: [
      { title: "Free downloads", text: "Share a file once someone fills in your short form." },
      { title: "Your list grows", text: "Every sign-up appears in Leads, ready to export." },
      { title: "Ready-made layouts", text: "Start from a layout and change the words and picture." },
    ],
    faqs: [
      { q: "Do people have to pay?", a: "No. Lead magnets are free for your audience." },
      { q: "Where do the contacts go?", a: "They are added to your Leads page automatically." },
      { q: "Can I ask my own questions?", a: "Yes, you choose which details the form collects." },
    ],
  },
  {
    slug: "scheduler",
    name: "Scheduler",
    icon: "calendar",
    headline: "Plan your month once, post on time every day",
    summary:
      "Pick a day and time, add your caption and media, and your post goes out without you opening the app.",
    points: [
      { title: "A month at a glance", text: "See every planned post on one calendar and spot the gaps." },
      { title: "Move things around", text: "Drag a post to another day when plans change." },
      { title: "Pairs with Auto Replies", text: "Attach a reply to a planned post before it goes live." },
    ],
    faqs: [
      { q: "What can I plan?", a: "Photos, reels and carousels with their captions." },
      { q: "How many posts can I plan?", a: "As many as you like on the Pro plan." },
      { q: "Can I edit a planned post?", a: "Yes, any time before it is published." },
    ],
  },
];

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
