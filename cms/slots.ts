export type Slot = { name: string; section: string; label: [string, string]; hint: [string, string]; video?: boolean; many?: boolean };

export const slots: Slot[] = [
  { name: "heroVideo", section: "hero", video: true, label: ["Video (computer)", "Video (calculator)"], hint: ["MP4 video at the top of the home page. If there is no video at all, the cover photo is shown.", "Video MP4 în partea de sus a paginii principale. Dacă nu există niciun video, se afișează fotografia de copertă."] },
  { name: "heroMobileVideo", section: "hero", video: true, label: ["Video (phone)", "Video (telefon)"], hint: ["MP4 video for phones. If empty, the computer video is used.", "Video MP4 pentru telefoane. Dacă lipsește, se folosește video-ul pentru calculator."] },
  { name: "heroPhoto", section: "hero", label: ["Cover photo", "Fotografie de copertă"], hint: ["Shown while the video loads, or instead of the video if there is none.", "Afișată cât se încarcă video-ul sau în locul video-ului, dacă nu există."] },
  { name: "philosophyPhoto", section: "philosophy", label: ["Background photo", "Fotografie de fundal"], hint: ["Shown on the right of the philosophy and certifications screen.", "Afișată în dreapta ecranului filosofie și certificări."] },
  { name: "slides", section: "people", many: true, label: ["Slideshow photos", "Fotografii slideshow"], hint: ["Photos that change behind this section. Add, remove or drag to reorder.", "Fotografiile care se schimbă în fundalul secțiunii. Adăugați, ștergeți sau trageți pentru a schimba ordinea."] },
  { name: "landVideo", section: "land", video: true, label: ["Video", "Video"], hint: ["If added, the video plays instead of the photo.", "Dacă este adăugat, video-ul rulează în locul fotografiei."] },
  { name: "landPhoto", section: "land", label: ["Background photo", "Fotografie de fundal"], hint: ["Background of the land section.", "Fundalul secțiunii pământ."] },
  { name: "mosaic", section: "process", many: true, label: ["Mosaic photos", "Fotografii mozaic"], hint: ["The first 6 photos are shown, in this order. Drag to reorder.", "Se afișează primele 6 fotografii, în această ordine. Trageți pentru a schimba ordinea."] },
  { name: "storyHero", section: "story", label: ["Top banner photo", "Fotografia din banner"], hint: ["Photo at the top of the Our story page.", "Fotografia din partea de sus a paginii Povestea noastră."] },
  { name: "founderPhoto", section: "story", label: ["Founder photo", "Fotografia fondatorului"], hint: ["Tall photo next to the founder's name and words.", "Fotografia înaltă de lângă numele și cuvintele fondatorului."] },
  { name: "founderPhotoSmall", section: "story", label: ["Photo behind the quote", "Fotografia din spatele citatului"], hint: ["Wide photo shown darkened behind the quote band.", "Fotografie lată, afișată întunecat în spatele citatului."] },
  { name: "certPageHero", section: "certPage", label: ["Top banner photo", "Fotografia din banner"], hint: ["Photo at the top of the certifications page.", "Fotografia din partea de sus a paginii certificări."] },
];
