// ─────────────────────────────────────────────────────────────
//  All wedding details live here. Edit this file to update the site.
//  Items marked  // TODO  are placeholders waiting for real details.
// ─────────────────────────────────────────────────────────────

export const site = {
  // The address the site is published at (used for link previews and QR codes).
  url: "https://fandlwedding.vercel.app", // TODO swap for the custom domain once it's set up
  // Used in file names for downloads, e.g. "Francis-and-Linda-Invitation.jpg".
  slug: "Francis-and-Linda",
  themeColor: "#3b1258",
};

export const couple = {
  // Short names: the monogram, menu, page titles and messages.
  groom: "Francis",
  bride: "Linda",
  // Full names, as printed on the invitation.
  groomFull: { first: "Francis Kormla", last: "Balame" },
  brideFull: { first: "Linda Kutorkor", last: "Neequaye" },
  families: ["Balame", "Neequaye"],
  hashtag: "", // TODO e.g. "#FrancisAndLinda2026" (hidden while empty)
};

// Ghana is UTC+0, so the "Z" times below are local Accra time.
export const wedding = {
  date: "2026-12-19T13:30:00Z", // from the official invitation
  calendarEnd: "2026-12-19T17:00:00Z", // TODO end time
  displayDate: "Saturday, 19th December 2026",
  shortDate: "19 December 2026",
  weekday: "Saturday",
  month: "December",
  day: "19",
  daySuffix: "th",
  year: "2026",
  displayTime: "1:30pm",
  timeNote: "Prompt",
};

export const invitation = {
  // Wording from the official invitation card.
  line1: "Together with their families",
  families: "The families of",
  line2: "joyfully invite you to celebrate the marriage of",
  // From the save the date.
  tagline: "Together in love and in purpose",
  motto: "Two hearts… One journey",
};

export const scripture = { text: "Love is patient, love is kind.", ref: "1 Corinthians 13:4" };

export const photos: {
  couple: Photo | null;
  saveTheDate: Photo | null;
  invitation: Photo | null;
} = {
  // Cropped from the final save the date.
  couple: { src: "/couple.jpg", width: 829, height: 867, alt: "Francis and Linda" },
  saveTheDate: {
    src: "/save-the-date.jpg",
    width: 1024,
    height: 1536,
    alt: "Save the date: Francis Kormla Balame & Linda Kutorkor Neequaye, 19 December 2026, Overcomers Nation Church, Tesano",
  },
  // The couple's actual invitation artwork.
  invitation: {
    src: "/invitation.jpg",
    width: 1024,
    height: 1536,
    alt: "Invitation: together with their families, the families of Balame and Neequaye joyfully invite you to celebrate the marriage of Francis Kormla Balame and Linda Kutorkor Neequaye on Saturday 19th December 2026 at 1:30 PM prompt, Overcomers Nation Church, Tesano",
  },
};

type Photo = { src: string; width: number; height: number; alt: string };

// Put photos in public/gallery/ and list them here. The gallery appears once there is one.
export const gallery: Photo[] = [
  { src: "/gallery/gallery-1.jpg", width: 771, height: 1080, alt: "Francis & Linda in smock, pre-wedding shoot" },
  { src: "/gallery/gallery-2.jpg", width: 771, height: 1080, alt: "Francis & Linda, pre-wedding shoot" },
  { src: "/gallery/gallery-3.jpg", width: 771, height: 1080, alt: "Francis & Linda, pre-wedding shoot" },
  { src: "/gallery/gallery-4.jpg", width: 1080, height: 771, alt: "Francis & Linda in traditional wear, pre-wedding shoot" },
  { src: "/gallery/gallery-5.jpg", width: 1080, height: 771, alt: "Francis & Linda in traditional wear, cheek to cheek" },
  { src: "/gallery/gallery-6.jpg", width: 771, height: 1080, alt: "Francis & Linda in red, standing together" },
  { src: "/gallery/gallery-7.jpg", width: 771, height: 1080, alt: "Francis & Linda in red, face to face" },
  { src: "/gallery/gallery-8.jpg", width: 719, height: 1080, alt: "Francis & Linda walking hand in hand" },
  { src: "/gallery/gallery-9.jpg", width: 771, height: 1080, alt: "Francis & Linda in traditional wear, portrait" },
];

// The couple's vendors, credited on the site.
export const vendors = [
  { role: "Decor", name: "MasterMind Events" },
  { role: "Style A Bride", name: "Regal by Atitirew" },
  { role: "Bridal Accessories", name: "Bjays Bridals" },
  { role: "Groom & Bridal Wardrobe", name: "MiAbi Bridals" },
  { role: "Makeup", name: "Dottys Salon" },
];

export const venues = [
  {
    label: "Ceremony",
    name: "Overcomers Nation Church",
    address: "Opposite Ayrton Drugs, Tesano, Accra",
    time: "1:30 PM",
    mapQuery: "Overcomers Nation Church, Tesano, Accra",
    confirmed: true,
  },
];

export const schedule = [
  // TODO confirm with the couple
  { time: "1:00 PM", title: "Guest Arrival", note: "Kindly be seated before the ceremony begins." },
  { time: "1:30 PM", title: "Marriage Ceremony", note: "Overcomers Nation Church, Tesano. The service starts promptly." },
  { time: "After the service", title: "Photographs & Celebration", note: "Celebrate the newlyweds and join the photos." },
];

// From the official wedding programme (line-up only; no times).
export const orderOfService: {
  item: string;
  by?: string[];
  lyrics?: { stanza?: number; label?: string; lines: string[] }[];
}[] = [
  { item: "Tongues", by: ["Samuel Opare"] },
  { item: "Prayers into Ceremony", by: ["Michael Ameyaw"] },
  { item: "2nd Prayer into Ceremony", by: ["Alex Teye Ametepey"] },
  { item: "Groom & Groom's Men Walk In (Song: Goodness of God)", by: ["MC Welcomes","ONC Choir"] },
  { item: "Opening Prayer", by: ["Bright Mamene"] },
  { item: "Slow & Fast Praise Songs", by: ["ONC Choir"] },
  { item: "Introduction of Pastors & Other Dignitaries", by: ["Ps Wisdom Akakpo"] },
  { item: "First Offering (Church)", by: ["ONC Choir"] },
  { item: "First Hymn: To God Be The Glory", by: ["ONC Choir"] },
  { item: "Bridal Procession (Song: See What the Lord Has Done)", by: ["ONC Choir"] },
  { item: "Music Ministration", by: ["ONC Choir"] },
  { item: "Word Ministration", by: ["Rev Dr Ebenezer Okronipa"] },
  { item: "Officiation", by: ["Rev Dr Ebenezer Okronipa"] },
  { item: "Blessing of Marriage", by: ["Rev Dr Ebenezer Okronipa"] },
  { item: "Communion", by: ["Rev Dr Ebenezer Okronipa"] },
  { item: "Signing of Marriage Certificate", by: ["ONC Choir"] },
  { item: "Praises & 2nd Offering (Couple)", by: ["ONC Choir"] },
  { item: "Presentation to Congregation", by: ["Rev Dr Ebenezer Okronipa"] },
  { item: "Announcements", by: ["MC/Pastor"] },
  { item: "Closing Prayer", by: ["Rev Dr Ebenezer Okronipa"] },
  { item: "Benediction", by: ["Rev Dr Ebenezer Okronipa"] },
  { item: "Bridal Recession", by: ["MC/Pastor"] },
];

export const church = {
  name: "Overcomers Nation Church",
  short: "ONC",
};

// Officiating ministers. Text after the first comma (church, title) shows smaller under the name.
export const ministers: { church: string; names: string[] }[] = [
  {
    church: "Officiating Ministers",
    names: [
      "Rev. Dr. Ebenezer Okronipa",
      "Rev. Prosper Kofi Geraldo",
      "Apostle Kofi Aidoo",
      "Apostle James Amartey",
      "Pastor Wisdom Yao Akakpo",
      "LP Mrs. Esther Okronipa",
    ],
  },
  {
    church: "Other Ministers",
    names: [
      "Rev. Wisdom M. K. Balamey, General Overseer of Truth Chapel Ministries International, Accra",
      "Rev. Mrs. Victoria Wilson Balamey, The Truth Chapel Ministries International, Accra",
      "Prophet Livingstone Balamey, Founder and Leader of Restituted Life Chapel International, Accra",
      "Pastor Roderick Ankrah, Daybreak Chapel International, Dansoman",
      "Pastor Henry Ankrah, Grace Chapel International, Accra",
    ],
  },
];

// Wedding photo programme: the order of the group photos after the service.
export const photoProgramme: string[] = [
  "Couple with officiating Ministers",
  "Couple with Counselors",
  "Couple with bride's parents",
  "Couple with groom's parents",
  "Couple with bride's family",
  "Couple with groom's family",
  "Couple with both families combined",
  "Couple with siblings of bride",
  "Couple with siblings of groom",
  "Couple with Management and Staff of UESD",
  "Couple with Staff of DITSO, UESD",
  "Couple with Staff of DOSA, UESD",
  "Couple with Management and Staff of BAFRAN Investment",
  "Couple with Staff of IITA",
  "Couple with Executives of NDC Adenta Constituency",
  "Couple with the Squad (KNUST)",
  "Couple with Old Students (Bride & Groom)",
  "Couple with ONBI 1st Cohort and Lecturers",
  "Couple with Landlord & Tenants, Ebey Easy's house, Somanya",
  "Couple with friends of the bride",
  "Couple with friends of the groom",
  "Couple with little brides & ring bearer",
  "Couple with bridesmaids",
  "Couple with groomsmen",
  "Couple with bridal party (full group)",
  "Couple with close friends",
  "Couple with ONC members",
];

export const dressCode = {
  title: "Colours of the Day",
  note: "Formal or traditional attire. Our colours are royal purple, tomato red and light green, if you'd like to match.", // TODO confirm wording
  colours: [
    { name: "Royal Purple", hex: "#5B2084" },
    { name: "Tomato Red", hex: "#E0442E" },
    { name: "Light Green", hex: "#B9DC8C" },
  ],
};

export const gifts: {
  intro: string;
  accounts: { method: string; rows: { label: string; value: string }[] }[];
} = {
  intro: "Your presence is the greatest gift. Should you wish to bless us further, here are a few ways.",
  accounts: [
    {
      method: "Mobile Money",
      rows: [
        { label: "Name", value: "Linda Kutorkor Neequaye" },
        { label: "MTN MoMo", value: "0249888322" },
        { label: "Telecel Cash", value: "0204752124" },
      ],
    },
    {
      method: "Bank Transfer",
      rows: [
        { label: "Account name", value: "Linda Kutorkor Neequaye" },
        { label: "Account number", value: "0159338673018" },
        { label: "Bank", value: "Republic Bank – Koforidua Branch" },
      ],
    },
  ],
};

export const faqs = [
  {
    q: "What time should I arrive?",
    a: "Please arrive by 1:00pm so you're seated before the ceremony begins at 1:30pm prompt.",
  },
  {
    q: "Where is the church?",
    a: "Overcomers Nation Church, opposite Ayrton Drugs, Tesano, Accra. Tap \"Open in Maps\" in the venue section for directions.",
  },
  {
    q: "What should I wear?",
    a: "Formal or traditional attire. Our colours of the day are royal purple, tomato red and light green.",
  },
  {
    q: "Who can I contact for inquiries?",
    a: "Please call or WhatsApp Bright on 054 602 4584 or Esther on 024 653 1897.",
  },
];

export const note = {
  body: "We are so grateful to God for bringing us together, and for each of you who has loved, prayed for and walked with us. We can't wait to celebrate this day with you.", // TODO from the couple
  signoff: "With love, Francis & Linda",
};

// Paste a YouTube or Facebook Live link here to show the "Watch live" section.
export const livestream = { url: "", platform: "YouTube" }; // TODO

// Put a song at public/music.mp3 and set enabled: true. It starts when a guest opens the gate.
export const music = { enabled: true, src: "/music.mp3" };

// The heavy effects. Each can be switched off here. All of them stay off for guests whose
// phone asks for reduced motion.
export const effects = {
  petals: true, // rose petals drifting down the page
  sparkles: true, // twinkling gold dust in the purple sections
};
