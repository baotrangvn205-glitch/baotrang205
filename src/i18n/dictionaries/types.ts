export type TimelineItem = {
  role: string;
  org: string;
  period: string;
  start: string; // ISO yyyy-mm, used for <time>
  points: string[];
  highlight?: { value: string; label: string };
};

export type WorkBrandKey = "avora" | "hiwagyu";

export type WorkClip = {
  id: number;
  brand: string;
  brandKey: WorkBrandKey;
  title: string;
  tag: string;
  summary: string;
  duration: string;
  file: string;
};

export type WorkChannel = {
  brand: string;
  brandKey: WorkBrandKey;
  platform: string;
  handle: string;
  image: string;
  alt: string;
  stats: { value: string; label: string }[];
  summary: string;
};

export type Dictionary = {
  meta: { title: string; description: string; keywords: string[] };
  nav: { work: string; about: string; experience: string; skills: string; activities: string; contact: string; menu: string; close: string; language: string; skip: string };
  hero: {
    greeting: string;
    name: string;
    role: string;
    intro: string;
    status: string;
    ctaPrimary: string;
    ctaCv: string;
    stories: string[];
    photoAlt: string;
  };
  work: {
    title: string;
    subtitle: string;
    filterLabel: string;
    filterAll: string;
    brands: Record<WorkBrandKey, string>;
    play: string;
    close: string;
    prev: string;
    next: string;
    openFull: string;
    viewScreenshot: string;
    channelsTitle: string;
    channelsSubtitle: string;
    clips: WorkClip[];
    channels: WorkChannel[];
  };
  about: {
    title: string;
    body: string;
    education: { title: string; major: string; school: string; faculty: string; period: string; gpaLabel: string; gpa: string };
    facts: { value: string; label: string }[];
  };
  experience: { title: string; items: TimelineItem[] };
  research: { title: string; role: string; period: string; topic: string; points: string[] };
  skills: {
    title: string;
    groups: { name: string; items: { name: string; detail?: string }[] }[];
  };
  certificates: { title: string; items: { date: string; name: string }[] };
  activities: { title: string; items: { name: string; detail: string }[] };
  interests: { title: string; items: string[] };
  contact: {
    title: string;
    body: string;
    email: string;
    phone: string;
    location: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    copy: string;
    copied: string;
  };
  footer: { rights: string; backToTop: string };
};
