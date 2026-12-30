# mazat — oyunlar için iskeletli VRM karakter düzenleyicisi

**Repo:** https://github.com/maravillalabs/mazat · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Mazat, oyunlar için Chibi, Anime veya PS2 tarzında iskeletli karakter hazırlatan bir düzenleyicidir. Tarayıcıda saç, yüz, kıyafet ve renk seçer; sonucu VRM olarak alırsın. Düzenlenebilir proje JSON dosyasında kalır. Masaüstü paketiyle çevrimdışı kullanabilir veya ajanla var olan karakterin çeşitlerini üretebilirsin.

## Kullanım alanları
- Oyundaki yan karakter çeşitlerini hazırlamak.
- Kostüm renklerini aynı karakterde karşılaştırmak.
- VRM modelini Three.js, Unity veya Godot'a taşımak.
- Ajanla küçük kıyafet değişikliği yapmak.

## Avantajlar
- **Hızlı başlangıç:** hazır beden, saç ve kıyafetler var.
- **Projeyi sonra düzenleyebilirsin:** `.avatar.json` katmanları koruyor.
- **Oyun kamerası denemesi:** modeli hazır sahnede uzaktan görebilirsin.
- **MIT kaynak ve ticari karakter kullanımı** belirtiliyor.

## Dezavantajlar
- **Üç tarz odağı var:** gerçekçi insan veya özel yaratık için sınırlı.
- **VRM geri açılınca her katman dönmez;** `.avatar.json` dosyasını kaybetme.
- **Dış saç ve kıyafetin lisansı ayrıdır;** ticari projede kaynağını yaz.
- **Motorun VRM desteği gerekebilir:** her oyun motoru aynı saç ve gölgeyi göstermez.
- **Masaüstü paketi Python, ajan aracı Node.js ister;** paylaştığın JSON gömülü modelini de içerebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **229** · Fork: **56** · Açık issue/PR: **0** · Son commit: [2026-12-30](https://github.com/maravillalabs/mazat/commit/9b1d42a93d1ac96f98878bb40704cdbf3b2e0862) · Son sürüm: [studio-9b1d42a93d1a](https://github.com/maravillalabs/mazat/releases/tag/studio-9b1d42a93d1a) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/maravillalabs/mazat)
- Değerlendirme (2026-12-30): **aktif** — 17 Aralık 2026'da açıldı ve sık masaüstü paketi yayımlıyor; açık kayıt görünmüyor. Belgeler incelendi, karakter dışa aktarılmadı.

## Best practices
- **Senaryo:** İlk karakter → **Nasıl kullanılır:** Düşük ayrıntılı kıyafet seç, VRM'yi hedef motora alıp saç ve omuz hareketini kontrol et.
- **Senaryo:** Çeşitler → **Nasıl kullanılır:** Ajana yalnız kumaş rengini değiştirmesini söyle, eski proje dosyasını ayrı sakla.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** JSON içinde özel model veya lisanslı doku olup olmadığını kontrol et.

## Alternatifler
- **VRoid Studio** — Anime saç ve yüzünü daha ayrıntılı çizeceksen.
- **humanoit** — Gerçekçi beden, giysi kalıbı ve daha geniş çıktı istiyorsan.
- **Blender** — Özgün karakter geometrisini elle kuracaksan.

## Karar özeti
- ✅ **Kullan:** Oyun için üç hazır tarzdan birinde hızlı ve düzenlenebilir VRM karakter istiyorsan.
- ❌ **Kullanma:** Gerçekçi portre, tamamen özgün geometri veya her motorda aynı görünüm gerekiyorsa.
