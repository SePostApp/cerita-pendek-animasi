import { mkdirSync, writeFileSync } from "node:fs";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
// This story is 756 characters: a complete arc (weekly stains, the clean
// shirt, the note, the recognition) in concrete, drawable scenes.
const STORY = `Setiap Senin, kemeja abu-abu itu datang dengan noda baru. Tanah merah. Cat biru. Oli hitam. Kapur putih.

Sari, 19 tahun, menebak-nebak di balik mesin cuci laundry ibunya di Yogyakarta: petani? pelukis? montir? guru?

Senin demi Senin, noda-noda itu jadi teka-teki favoritnya. Ia membayangkan lelaki itu berlari di sawah, mengecat langit di kanvas, memperbaiki mesin yang meraung.

Suatu Senin, kemeja itu datang bersih. Sempurna. Terlipat rapi, dengan secarik kertas di dalamnya:

"Terima kasih sudah memperhatikan. Noda-noda itu dari seminggu mengajar anak-anak — kebun sekolah, kelas seni, genset rusak, papan tulis. Hari ini saya pensiun. Mampirlah ke SD Melati, Nak. — Pak Darma."

Sari menatap namanya. Pak Darma. Guru yang dulu mengajarinya membaca.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
