# motionmaxxing — AI ajanlarına "motion designer elinden çıkmış görünümlü" video ürettiren bir agent skill

**Repo:** https://github.com/Tejashmakwana/motionmaxxing · **Dil:** JavaScript (Node + Python scriptleri) · **Lisans:** Apache-2.0 (gömülü GSAP istisnası var)

## Ne işe yarar?
motionmaxxing, Claude Code veya `SKILL.md` okuyan herhangi bir AI ajanına hareketli grafik (motion graphics) prodüksiyonu öğreten bir skill klasörü. Bir web sitesi verirsiniz; marka kimliğini (logo, renk, tipografi, ekran görüntüleri) otomatik yakalar, fikri ve storyboard'u çıkarır, filmi düz HTML + GSAP ile kurar ve Chrome + ffmpeg ile yerel olarak frame frame render eder. Çıktı: `final.mp4`, düzenlenebilir `index.html`, storyboard ve "ne yaptım, ne eksik" raporu.

## Kullanım alanları
- Ürün sitesinden 15-30 sn'lik launch filmi / ürün tanıtımı üretmek
- Marka sting'i ve kinetic typography parçaları (ör. 6 sn'lik, gerçek 3D'li tek "hero" an)
- Eldeki "mid" AI videosunu puanlayıp (slop / mid / maxxed) gate'lerle onarma
- Sosyal medya için dikey (1080x1440) tanıtım filmleri
- Motion tasarım öğrenimi: ölçülmüş ease/kural kütüphanesini referans olarak okumak
- Render sonrası otomatik QA: ölü frame, "page chrome", uzun end-card tespiti

## Avantajlar
- Gerçek bir sorunu çözüyor: "AI videosu slayt gibi görünür" — 53 profesyonel motion anının frame-frame ölçümünden çıkan ~150 kural ve 12 ölçülmüş ease ile somut çözüm sunuyor
- Kendini denetliyor: script'li gate'ler (G0-G5) sayı basıyor; ajanın "güzel oldu" deme lüksü yok, `NOTE.md`'de sayıları alıntılamak zorunda
- Tamamen yerel ve hafif: sıfır npm bağımlılıklı Node/Python scriptleri, Chrome + ffmpeg; bulut yok, ücret yok (opsiyonel ElevenLabs hariç)
- Çıktı kilitli değil: düzenlenebilir `index.html` + deterministik (seek-safe) Motion runtime — video değil, kaynak teslim ediliyor
- Agent-agnostik: SKILL.md okuyan her ajanla çalışır; Claude Code şart değil
- Dokümantasyon örnek düzeyde dürüst: `KNOWN-LIMITS.md` gate'lerin göremediklerini, `HOW-IT-WAS-BUILT.md` ise araştırma metodunu ve zayıflıklarını açıkça yazıyor

## Dezavantajlar
- Bakım geçmişi yok: repo 6 Ekim 2026'da açıldı, tüm içerik aynı gün 2 commit'te push edildi; 9 gündür güncelleme yok, hiç release/tag, açık issue/PR yok — "devamı geliyor" vaadi henüz doğrulanmadı
- Render performansı: WebGL sahneler 1080p'de ~7-11 fps; tam film render'ı yavaş, shutter/blur maliyeti katlıyor
- Gate'ler kısmi: G1 ve G4 gözle denetleniyor; lint canvas/görsel içindeki yazıyı göremiyor; "9/10 A/B" sonucu tek rater'lı — benchmark değil, sinyal
- Lisans nüansı: repo Apache-2.0 ama gömülü GSAP "GreenSock Standard License" ile geliyor (açık kaynak değil) — ticari kullanımda şartları ayrıca kontrol edilmeli
- Ajan + shell erişimi şart: import edilen bir kütüphane değil; hata ayıklama yükü ajana biniyor, klasik API yok
- Tarz/tür sınırı: ölçümler kısa SaaS launch klipleri (3-7 sn) üzerinden; kurumsal/sinematik türlere istatistikler taşınmayabilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **2.350** · Fork: **249** · Açık issue/PR: **5** · Son commit: **2026-10-06** · Son sürüm: **yok** · Son push: 2026-10-06 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve son push 2026-10-06'da (2026-10-06) kalmış; 2.350 yıldıza rağmen açılış gününden beri yeni commit veya sürüm yok.

## Best practices
- **Senaryo:** Sitenizden launch filmi → **Nasıl kullanılır:** `/motionmaxxing <URL> için 20 sn'lik launch filmi yap; önce fikri ve storyboard'u göster` — inşaat öncesi onay kapısını kullanın, değişiklik ucuzken fikir aşamasında isteyin
- **Senaryo:** Ürünün gerçek UI'ı yakalanamıyor → **Nasıl kullanılır:** runtime'ın `native-ui` modülüyle gerçek oranlı iPhone/lock screen yeniden kurun; G1 için metin ≥ 0.04 H, parça ≥ 0.55 W olsun
- **Senaryo:** Eldeki AI videosunu düzeltmek → **Nasıl kullanılır:** `draft.mp4` + `index.html` verip "slop/mid/maxxed puanla, gate'leri çalıştır, düzelt" deyin; `NOTE.md`'deki G0-G5 sayılarını doğrulayın
- **Senaryo:** Kendi QA hattınıza gate katmak → **Nasıl kullanılır:** `look.py` ve `lint.mjs`'i bağımsız çalıştırın (ölü frame > 3, end hold > 1.4 sn, page chrome = kırmızı) ve CI'da render sonrası çağırın
- **Senaryo:** Sesli film → **Nasıl kullanılır:** `ELEVENLABS_API_KEY` ile `voice.py` → `sync.mjs` → `mix.py` (-14 LUFS / -1 dBTP) zincirini kurun; kısa sfx'lerde normaliser bozabildiği için kulağınızla kontrol edin

## Alternatifler

- **[cinecode](https://star-signal.winternai.workers.dev/repos/cinecode/)** — Bir filmi sahne sahne kodlamak ve her karenin nasıl çizildiğini ajanla birlikte değiştirmek isteyenler için uygun.
- **[cinetic](https://star-signal.winternai.workers.dev/repos/cinetic/)** — Kısa bir proje tarifinden yola çıkarak filmle birlikte sonradan değiştirebileceğiniz kaynak kodu da üretir.
- **[openfilm](https://star-signal.winternai.workers.dev/repos/openfilm/)** — kodlama ajanını video ajanına çeviren, filmi HTML sayfaları ve düzenlenebilir film.html olarak yazan açık kaynak araç.
- **[hyperframes](https://star-signal.winternai.workers.dev/repos/hyperframes/)** — HTML/CSS ile yazılan sayfaları deterministik MP4 videoya çeviren açık kaynak, ajan-öncelikli video render framework'ü.
- **[motionscript](https://star-signal.winternai.workers.dev/repos/motionscript/)** — JavaScript ve TypeScript sahnelerini videoya dönüştüren komut satırı aracı.

## Karar özeti
- ✅ **Kullan:** Claude Code (veya SKILL.md okuyan bir ajan) kullanıyorsanız ve hızlıca "karar verilmiş" görünümlü tanıtım filmleri üretmek istiyorsanız; yerel, ücretsiz, düzenlenebilir HTML çıktısı istiyorsanız; motion kurallarını öğrenmek veya QA gate'lerini ödünç almak istiyorsanız
- ❌ **Kullanma:** Uzun vadeli bakım/kararlılık güvencesi arıyorsanız (9 günlük repo, tek push); ticari üretimde GSAP lisans istisnasını hukuk onayı olmadan üstlenemiyorsanız; After Effects / broadcast pipeline'ına entegrasyon şartsa; film değil gerçek çekim / AI video üretimi istiyorsanız
