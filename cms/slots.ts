export type Slot = { name: string; section: string; label: [string, string]; hint: [string, string]; video?: boolean; many?: boolean };

const share = (name: string, section: string, page: [string, string], fallback: [string, string]): Slot => ({
  name,
  section,
  label: ["Share image (Facebook, social networks)", "Imagine pentru distribuire (Facebook, rețele sociale)"],
  hint: [
    `Picture shown when ${page[0]} is shared on Facebook, WhatsApp or other networks. Recommended size: 1200 × 630 px. If empty, ${fallback[0]} is used. After changing it, paste the page link into the Facebook Sharing Debugger and press Scrape Again.`,
    `Imaginea afișată când ${page[1]} este distribuită pe Facebook, WhatsApp sau alte rețele. Dimensiune recomandată: 1200 × 630 px. Dacă lipsește, se folosește ${fallback[1]}. După schimbare, lipiți linkul paginii în Facebook Sharing Debugger și apăsați Scrape Again.`,
  ],
});

const bottles: [string, string] = ["a picture of the five bottles", "o imagine cu cele cinci sticle"];
const banner: [string, string] = ["the top banner photo", "fotografia din banner"];

export const slots: Slot[] = [
  { name: "heroVideo", section: "hero", video: true, label: ["Video (computer)", "Video (calculator)"], hint: ["MP4 video at the top of the home page. Recommended size: 1920 × 1080 px (horizontal), maximum 20 MB. If there is no video at all, the cover photo is shown.", "Video MP4 în partea de sus a paginii principale. Dimensiune recomandată: 1920 × 1080 px (orizontal), maximum 20 MB. Dacă nu există niciun video, se afișează fotografia de copertă."] },
  { name: "heroMobileVideo", section: "hero", video: true, label: ["Video (phone)", "Video (telefon)"], hint: ["MP4 video for phones. Recommended size: 1080 × 1920 px (vertical), maximum 20 MB. If empty, the computer video is used.", "Video MP4 pentru telefoane. Dimensiune recomandată: 1080 × 1920 px (vertical), maximum 20 MB. Dacă lipsește, se folosește video-ul pentru calculator."] },
  { name: "heroPhoto", section: "hero", label: ["Cover photo", "Fotografie de copertă"], hint: ["Shown only when there is no video.", "Afișată doar când nu există niciun video."] },
  { name: "philosophyPhoto", section: "philosophy", label: ["Background photo", "Fotografie de fundal"], hint: ["Shown on the right of the philosophy and certifications screen.", "Afișată în dreapta ecranului filosofie și certificări."] },
  { name: "slides", section: "people", many: true, label: ["Slideshow photos", "Fotografii slideshow"], hint: ["Photos that change behind this section. Add, remove or drag to reorder.", "Fotografiile care se schimbă în fundalul secțiunii. Adăugați, ștergeți sau trageți pentru a schimba ordinea."] },
  { name: "landVideo", section: "land", video: true, label: ["Video", "Video"], hint: ["MP4, recommended size 1920 × 1080 px (horizontal), maximum 20 MB. If added, the video plays instead of the photo.", "MP4, dimensiune recomandată 1920 × 1080 px (orizontal), maximum 20 MB. Dacă este adăugat, video-ul rulează în locul fotografiei."] },
  { name: "landPhoto", section: "land", label: ["Background photo", "Fotografie de fundal"], hint: ["Background of the land section. Shown only when there is no video.", "Fundalul secțiunii pământ. Afișată doar când nu există niciun video."] },
  { name: "mosaic", section: "process", many: true, label: ["Mosaic photos", "Fotografii mozaic"], hint: ["The first 6 photos are shown, in this order. Drag to reorder.", "Se afișează primele 6 fotografii, în această ordine. Trageți pentru a schimba ordinea."] },
  { name: "storyHero", section: "story", label: ["Top banner photo", "Fotografia din banner"], hint: ["Photo at the top of the Our story page.", "Fotografia din partea de sus a paginii Povestea noastră."] },
  { name: "founderPhoto", section: "story", label: ["Founder photo", "Fotografia fondatorului"], hint: ["Tall photo next to the founder's name and words.", "Fotografia înaltă de lângă numele și cuvintele fondatorului."] },
  { name: "founderPhotoSmall", section: "story", label: ["Photo behind the quote", "Fotografia din spatele citatului"], hint: ["Wide photo shown darkened behind the quote band.", "Fotografie lată, afișată întunecat în spatele citatului."] },
  { name: "certPageHero", section: "certPage", label: ["Top banner photo", "Fotografia din banner"], hint: ["Photo at the top of the certifications page.", "Fotografia din partea de sus a paginii certificări."] },
  share("homeShare", "hero", ["the home page", "pagina principală"], bottles),
  share("storyShare", "story", ["the Our story page", "pagina Povestea noastră"], banner),
  share("certShare", "certPage", ["the certifications page", "pagina Certificări"], banner),
  share("winesShare", "collection", ["the All wines page", "pagina Toate vinurile"], bottles),
  share("newsShare", "news", ["the News page", "pagina Noutăți"], ["the photo of the latest news", "fotografia celei mai noi știri"]),
  share("privacyShare", "privacy", ["the privacy policy page", "pagina Politica de confidențialitate"], ["the home page image", "imaginea paginii principale"]),
  share("cookieShare", "cookiePolicy", ["the cookie policy page", "pagina Politica cookie"], ["the home page image", "imaginea paginii principale"]),
];
