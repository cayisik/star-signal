# ProcThreeTree — Tarayıcıda düzenlenebilir ağaçlar ve orman sahneleri üreten TreeGen Studio

**Repo:** https://github.com/SamG-Coder/ProcThreeTree · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TreeGen Studio, tarayıcıda ağaç, bitki, kaya ve orman sahnesi hazırlatan bir araçtır. Her ağaç boy, yaş, dal, kabuk ve yaprak ayarlarını tutan bir tariften üretilir; bu yüzden sonradan değiştirebilirsin. Kitaplığında 2.277 model bulunuyor. Sonucu Unity, Unreal, Godot, Blender, Roblox veya Three.js'e aktarabilirsin.

## Kullanım alanları
- Oyun sahnesine özgün ağaçlar eklemek.
- Aynı ağacın genç ve yaşlı hâlini üretmek.
- Uzak görünüm için hafif sprite ve ayrıntı seviyesi hazırlamak.
- Arazi, çim ve sarmaşıkla tam sahne kurmak.
- Three.js içinde rüzgârla sallanan ağaç üretmek.

## Avantajlar
- **Düzenlenebilir tarif:** çıktı alsan bile ağacı yeniden büyütüp değiştirebilirsin.
- **Yerel çalışır:** model ve doku yüklenmez; çevrimdışı sürüm var.
- **Geniş aktarım:** GLB, FBX, OBJ, USDZ, LOD, çarpışma, rüzgâr ve Nanite desteği.
- **Motor eklentileri hazır:** Unity, Unreal, Godot ve Blender için ayrı paketler var.
- **MIT lisansı** ürettiğin bitkileri ticari projede kullanmana izin veriyor.

## Dezavantajlar
- **Türkçe yok:** çevrimdışı sürümün dil listesinde Türkçe bulunmuyor; kitaplık araması özgün ve bilimsel adlarla çalışıyor.
- **WebGL2 zorunlu;** büyük sahneler zayıf ekran kartını zorlayabilir.
- **Bilimsel benzetim değil:** gerçek türe benzer görünüm üretir, büyümeyi doğrulamaz.
- **Motor sürümüne bağlı:** sahne projeleri Unity 6, Unreal 5.9, Godot 4.5+ ve Blender 5.2+ için hazırlanmış.
- **Lisans notu gerekir:** README dosyalarla MIT metnini eklemeni söylüyor. Dışarıdan aldığın doku kendi lisansını korur.
- **Çok hızlı sürüm:** kısa sürede 2.33'e gelmiş; projede paket sürümünü sabitlemek gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.231** · Fork: **311** · Açık issue/PR: **3** · Son commit: [2026-12-30](https://github.com/SamG-Coder/ProcThreeTree/commit/0a246aff3b4439c457edbe6ea6d10490749690b3) · Son sürüm: [v2.33.0](https://github.com/SamG-Coder/ProcThreeTree/releases/tag/v2.33.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/SamG-Coder/ProcThreeTree)
- Değerlendirme (2026-12-30): **çok aktif** — 11 Aralık 2026'da açıldı ve yalnız birkaç açık kaydı var. Belgeler incelendi, dışa aktarma denenmedi.

## Best practices
- **Senaryo:** Oyun ormanı → **Nasıl kullanılır:** Üç dört ağaçla başla, hedef telefonda LOD ve kare hızını ölç, sonra çoğalt.
- **Senaryo:** Düzenleme → **Nasıl kullanılır:** GLB ile birlikte tarifi ve tohum değerini sakla.
- **Senaryo:** Motor aktarımı → **Nasıl kullanılır:** Rüzgâr, çarpışma ve yaprak saydamlığını tek ağaçta kontrol et.
- **Senaryo:** Three.js → **Nasıl kullanılır:** npm komutundaki sürümü sabitle; aynı tohumla sonucu ekran görüntüsünden karşılaştır.

## Alternatifler
- **SpeedTree** — Büyük stüdyoda yerleşik bitki üretim hattı istiyorsan.
- **Blender Geometry Nodes** — Kuralları Blender içinde kendin kuracaksan.
- **Hazır varlık paketi** — Ağaçları değiştirmeyeceksen ve zamanın azsa.

## Karar özeti
- ✅ **Kullan:** Oyun veya web sahnesi için değiştirilebilir, ücretsiz ve çok çeşitli bitkiler istiyorsan.
- ❌ **Kullanma:** Botanik doğruluk, Türkçe arayüz veya WebGL2'siz cihaz desteği gerekiyorsa.
