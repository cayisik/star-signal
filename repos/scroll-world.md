# scroll-world — markayı scroll ile içine dalınan, kesintisiz AI üretimi 3D dünya açılış sayfasına çeviren ajan becerisi

**Repo:** https://github.com/oso95/scroll-world · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Claude Code, Codex ve `SKILL.md` uyumlu ajanlar için hazırlanmış bir "beceri" paketidir: Apple ürün sayfalarındaki gibi, sayfayı kaydırdıkça kameranın dışarıdan sahneye dalıp kesintisiz biçimde sonraki sahneye uçtuğu bir tanıtım sayfası üretir. Görüntü gerçek zamanlı 3D değildir; AI ile üretilmiş izometrik diorama durakları ve kamera videoları, scroll konumuna göre zamanı ilerletilen (scrub) bir vanilya JS motoruyla oynatılır. En kritik parçası "seam rule" (dikiş kuralı): sahne bağlantı klipleri orijinal görsellerden değil, komşu kliplerin gerçekten render edilmiş son/ilk karelerinden üretilir; böylece geçişlerde atlama olmaz. Araç, çizimleri Higgsfield (veya ChatGPT aboneliğiyle Codex CLI) ile videoları varsayılan olarak Monid (Seedance; yedekte Higgsfield/Kling) üzerinden ücretli olarak üretir.

## Kullanım alanları
- Marka hikâyesi ve ürün lansmanı açılış sayfaları: üretim hattını sahneler boyunca tek uçuşla anlatmak (Pearl & Co. çay dükkânı, BELVEDERE konut demo)
- Fiziksel mekânı olan işletmeler için etkileşimli tanıtım: otel, restoran zinciri, fabrika, lojistik, gayrimenkul
- Tasarım stüdyoları ve ajanslar için teklif öncesi hızlı, etkileyici ön izleme/prototip
- Mobil için ayrıca 9:16 dikey klip zinciri üretip telefonlarda kırpılmış görüntü yerine doğal çerçeve sunmak
- Next.js, Vue, düz HTML veya Python ile sunulan sayfalara bağımsız `scrub-engine.js` dosyasını taşımak (çerçeve bağımsız)

## Avantajlar
- Zor kısmı (kare hizalı dikiş + tutarlı sanat yönetimi + promptlar + scrub motoru) tek prosedüre paketler; repoda `SKILL.md` ve 5 referans dosyası var, bağımlılık yığını yok
- Scroll motoru hafif ve taşınabilir: blob-seek, tembel yükleme, dikişlerde crossfade; `prefers-reduced-motion` ve CSP gibi gerçek saha tuzakları belgelenmiş
- Harcamadan önce maliyet kapısı: sahneleri, kamera stilini, mobil seçeneği sorar; tahmini tutarı canlı bakiyeyle karşılaştırıp onay almadan üretim yapmaz
- Görüntü üretimini abonelikle karşılamak mümkün: Codex CLI varsa duraklar GPT Image ile ChatGPT aboneliği üzerinden üretilebilir
- MIT lisansı, framework bağımsızlığı; 2026'da kısa sürede büyük ilgi gördü (X'te 500B+ görüntülenme paylaşımları, birçok topluluk incelemesi)

## Dezavantajlar
- Ücretli dış servislere bağımlı: varsayılan Monid'de 6 sahnelik 1080p zincir ≈ 27 $; Higgsfield kredileri yedek faturayı paylaşır, mobil zincir video üretimini yaklaşık ikiye katlar. Ücretsiz/yerel tam çalışmaz
- Tekrarlanabilirlik yok: içerik veya sahne değişince video yeniden üretilir; her iterasyon para + bekleme. "Yazıyı değiştir, sayfa güncellensin" akışı yok
- Bakım riski: 29 Temmuz 2026'dan beri commit yok, hiç sürüm yayınlanmamış, 11 açık issue'nun bir kısmı spam; kısa ömürlü dış API'lere (Monid/Higgsfield) bağımlılık kırılgan
- Üretim kalitesi garanti değil: AI video nesne kayması, kirli kapanış, 503 hataları ve Seedance içerik filtresi tur atmalarını gerektirebilir
- Ağır medya ve performans: mobilde çözme/seek takılabilir (mobil hâlâ beta); video ağırlığı SEO, erişilebilirlik ve düşük bant genişliği için ayrı iş ister
- Her siteye uymaz: gerçek zamanlı etkileşim, veri, form veya sık değişen içerik gereken SaaS/kurumsal siteler için pahalı bir gösteriş; en az 5–7 güçlü fiziki sahne hikâyesi gerekir

## Repo sağlığı
- Son commit: 29 Temmuz 2026 · Yıldız: **11.958** · Açık issue: **11** · Son sürüm: yok (release 404)
- Değerlendirme: durgun — 6 Temmuz 2026'da açıldı, ~5 aydır yeni commit yok; 11 açık issue içinde CSP/`prefers-reduced-motion` ve kare oranı uyumsuzluğu gibi gerçek hatalar yanıtsız duruyor.
- Repo hacmi çok küçük (~49 KB skill, 13 commit): tek bakımcılı, hızlı parlayıp durmuş bir proje.

## Best practices
- **İlk denemeyi küçük tut:** 3 sahne + yalnız masaüstü ile başla; maliyet tahmini onay ekranını gör, akışı (uçuş, metin, CTA) doğrulamadan mobil 9:16 zinciri açma.
- **Sanat yönetimini sabitle:** Onaylamadan önce tüm sahne duraklarını üret ve tutarlılığı (stil öneki, ışık, palet) denetle; beğenmediklerini video üretimine geçmeden yeniden dene.
- **Dikişleri gerçek kareyle kilitle:** Bağlantı kliplerini orijinal görselden değil, `ffmpeg` ile çıkarılmış komşu klip sınır karelerinden üret; `scrub-engine.js` crossfade'ine güvenip bu adımı atlama.
- **Yayın öncesi saha kontrolü:** CSP `media-src` iznini, `prefers-reduced-motion` davranışını, poster'ları ve gerçek iPhone Safari'de scroll/seek takılmasını test et; video'yu modern codec + poster ve lazy-load ile sun.
- **Sürdürülebilir üretim:** Üretilen klipleri/sahneleri depoda sürümle ve `scrub-engine.js` dosyasını projeye kopyalayıp sabitle; harici CLI şemaları değişirse tek noktadan yamala, yeniden üretime mecbur kalma.

## Alternatifler
- **ScrollyVideo.js** — videoyu zaten kendin çektiysen/ürettiysen; sadece scroll-scrub oynatıcı yeterli, dikiş ve prompt hattına gerek yok
- **GSAP ScrollTrigger + görüntü dizisi / Three.js** — gerçek etkileşim, sürekli kontrol veya mobilde hafif kare dizisi istiyorsan; ağır video yüklemesi olmadan benzer etki
- **Framer / Webflow / basit açılış sayfası şablonu** — bütçe kısıtlı, sık güncellenen standart kurumsal siteye yeter; bu araç "tankla sinek avlamak" olur
- **Doğrudan AI video araçları (Higgsfield, Seedance, Kling) + elle kurgu** — sadece bir-iki video değeri istiyorsan, ajan becerisi ve yapılandırılmış boru hattı fazlalık
- **Geleneksel motion/3D stüdyo** — marka kritik, özgün ve yüksek kaliteli prodüksiyon gerektiren işlerde; scroll-world prototip hızlandırıcıdır, stüdyonun yerini tutmaz

## Karar özeti
- ✅ **Kullan:** Fiziki sahnesi olan marka için etkileyici bir açılış sayfası prototipi istiyorsan, AI görüntü/video üretim bütçesi (en az onlarca dolar) ve bekleme süresi sorun değilse; Claude Code/Codex ile kurup kare hizalı dikiş ve maliyet kapısı prosedürünü doğrudan devralmak istiyorsan.
- ❌ **Kullanma:** Ücretsiz/yerel çözüm veya sık güncellenen içerik gerekiyorsa; dış servis faturalarına ve durgun bakım riskine tahammül yoksa; gerçek zamanlı etkileşim/veri/form gerekiyorsa; uzun süreli aktif bakım ve sürüm güvencesi arıyorsan.
