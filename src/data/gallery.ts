// Gallery page photos: Dr. Sandhu's own picks from the Nov 2026 practice shoot (file names match the shoot).
export const galleryTopics = [
  { key: "practice", label: "Our Office" },
  { key: "care", label: "Care with Dr. Sandhu" },
  { key: "team", label: "Our Team" },
  { key: "building", label: "Find Us" },
] as const;
export type GalleryTopic = (typeof galleryTopics)[number]["key"];

export interface GalleryPhoto { src: string; alt: string; title: string; topic: GalleryTopic; big?: boolean }

const p = (name: string) => `/images/gallery/${name}.webp`;

export const galleryPhotos: GalleryPhoto[] = [
  { src: p("dsc-9027"), alt: "Reception with an olive tree and the Oceanside Dermatology & Aesthetics sign", title: "Welcome to Oceanside", topic: "practice" },
  { src: p("dsc-9112"), alt: "Dr. Sophia Sandhu laughing with a patient in her exam room", title: "A warm welcome", topic: "care" },
  { src: p("dsc-9051"), alt: "Bright waiting room with curved wooden chairs and a pendant light", title: "Our waiting room", topic: "practice" },
  { src: p("dsc-9280"), alt: "Dr. Sandhu and a team member talking in the hallway", title: "A close-knit team", topic: "team" },
  { src: p("dsc-9115"), alt: "Dr. Sophia Sandhu talking with a patient in the exam room", title: "Time to talk it through", topic: "care" },
  { src: p("dsc-9033"), alt: "Reception desk under the Oceanside sign", title: "Reception", topic: "practice" },
  { src: p("dsc-9352"), alt: "Dr. Sandhu performing a laser treatment with an assistant", title: "Advanced laser care", topic: "care" },
  { src: p("dsc-9296"), alt: "Dr. Sandhu and a team member reviewing a tablet together", title: "Planning your visit", topic: "team" },
  { src: p("dsc-9081"), alt: "Team member working at the front desk", title: "Our front desk", topic: "practice" },
  { src: p("dsc-9153"), alt: "Dr. Sandhu explaining a treatment to a patient", title: "Clear explanations", topic: "care" },
  { src: p("dsc00033"), alt: "Oceanside Dermatology & Aesthetics storefront on Hawthorne Blvd", title: "On Hawthorne Blvd", topic: "building" },
  { src: p("dsc-9369"), alt: "Dr. Sandhu treating a patient with a laser", title: "Precise treatments", topic: "care" },
  { src: p("dsc-9254"), alt: "Team member and Dr. Sandhu sharing a laugh in the hallway", title: "Working together", topic: "team" },
  { src: p("dsc-9097"), alt: "Front desk with the Oceanside logo and a team member at work", title: "Easy check-in", topic: "practice" },
  { src: p("dsc-9178"), alt: "Dr. Sandhu examining a patient's face", title: "A closer look", topic: "care" },
  { src: p("dsc00015"), alt: "Entrance to the Oceanside Dermatology & Aesthetics office", title: "Our entrance", topic: "building" },
  { src: p("dsc-9148"), alt: "Dr. Sandhu smiling while talking with a patient", title: "Relaxed visits", topic: "care" },
  { src: p("dsc-9297"), alt: "Dr. Sandhu and a team member reviewing notes on a tablet", title: "Here to help", topic: "team" },
  { src: p("dsc-9093"), alt: "Team member at the reception desk", title: "Friendly faces", topic: "practice" },
  { src: p("dsc-9326"), alt: "Laser treatment room with Dr. Sandhu and her assistant", title: "Our treatment room", topic: "care" },
  { src: p("dsc00010"), alt: "Oceanside Dermatology & Aesthetics building from the parking lot", title: "Easy parking", topic: "building" },
  { src: p("dsc-9333"), alt: "Dr. Sandhu preparing a laser treatment", title: "Thorough care", topic: "care" },
  { src: p("dsc00003"), alt: "Glass front of the Oceanside Dermatology & Aesthetics office", title: "Find us in Torrance", topic: "building" },
];
