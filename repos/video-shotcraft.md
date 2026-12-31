# video-shotcraft — Claude Code ve Codex için, gerçek ekran görüntülerinden Remotion ile düzenlenebilir ürün tanıtım filmi yapan ajan becerisi

**Repo:** https://github.com/Vincentwei1021/video-shotcraft · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Claude Code veya Codex'e "ürünüm için bir tanıtım filmi yap" demek yeterli: beceri gerçek sayfalarınızı yakalar, 124 hazır çekim kartından (toplam 150 çekim) uygun hareket tariflerini seçer, senaryo tahtasını kurar, Remotion ile her kareyi kodla çizer, ritme göre kesip ses tasarımını ekler, kare kare kontrol edip bitmiş MP4'ü teslim eder. Yapay zekâ ile video üretmez; her kare kendi ekran görüntünüz ve metninizden çizildiği için yazılar bozulmaz, marka renkleri korunur ve film sonradan kod üzerinde düzenlenebilir durumda kalır. Kurulum: `npx skills add Vincentwei1021/video-shotcraft` ya da repoyu `~/.claude/skills/` / `~/.codex/skills/` altına symlinklemek.

## Kullanım alanları
- Yazılım ürünü lansmanı için 1920×1080, 30 fps, müzikli ve ses efektli tanıtım filmi (tek MP4 + tam Remotion kaynağı)
- Hazır "Ink Press" şablonuna kendi ekran görüntüleri, metinleri ve logosunu yerleştirerek hızlı üretim
- Galeriden (`vincentwei1021.github.io/video-shotcraft`) ismen çekim seçerek belirli bir hareketi kendi ürününe uyarlama
- Teslim sonrası Motion Workbench'te çekim/metin/altyazı/ses parçalarını düzenleyip yeniden dışa aktarma
- İsteğe bağlı: JianYing (CapCut Çin sürümü) düzenlenebilir taslak çıktısı veya Upload-Post ile sosyal medyada yayınlama

## Avantajlar
- Kodla çizilen kareler gerçek ekran görüntüsünden geldiği için arayüz metni/fiyatlar bozulmaz; AI video üreteçlerindeki bulanık veya uydurma yazı sorunu yok
- 124 kart / 150 çekimlik, içinden isimle seçilebilen tarif kitaplığı ve canlı önizleme galerisi (10 kategori: açılış, kamera, geçiş, tipografi, UI girişi, etkileşim, veri, ışık, ritm, kapanış)
- Doğrulanmış Ink Press şablonu ile en kestirme yol; beceri ayrıca işi yapan ajandan ayrı bir "gözden geçiren" ajanla kare kontrolü (QA) yapar
- Sadece düz MP4 değil: düzenlenebilir Remotion React projesi + tarayıcıda CapCut tarzı Motion Workbench editörü birlikte gelir
- Apache-2.0 lisansı ile beceri ve demo kodu ticari kullanıma açık; 28 bin yıldızına rağmen açık issue sayısı çok düşük (8)

## Dezavantajlar
- Altındaki Remotion'ın kendi lisansı var: 3 kişiden kalabalık kâr amaçlı şirketler ücretli şirket lisansı ödemek zorunda; beceri ücretsiz olsa da toplam maliyet sıfır değil
- Resmi destek yalnızca yatay 1920×1080 çıktı — dikey Reels/TikTok formatı belgelenmemiş; dikey isteyen her çekimi ajana tek tek yeniden yazdırmak zorunda (bağımsız bir blog denemesinde mümkün ama yavaş ve ek kota harcıyor)
- Yavaş ve kaynak yoğun: aynı blog denemesinde bir film 20–27 dakika sürdü, proje başına yaklaşık 500 MB paket indiriliyor; karton karşılaştırmasında kurulum 51 MB / 660 dosya ölçüldü
- Ses tarafı eksik: 5 hazır BGM var ama anlatım (seslendirme) yok — anlatımlı iş için kardeş repo `video-talkcraft` gerekiyor; efektler Freesound'dan dosya dosya lisansla (CC BY ise künye şart) indiriliyor
- `SKILL.md` ve iç üretim belgeleri Çince ağırlıklı, Workbench rehberi yalnızca Çince; macOS'ta doğrulanmış, headless Linux'ta ek ayarlar (`--concurrency=1` gibi) gerekiyor, Windows belgelenmiyor
- Sayılara dikkat: etiketli semver sürüm yok, son release etiketi görsel amaçlı `showcase-media`; güvenilir kullanım için commit sabitlemek gerekebilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **28.314** · Fork: **2.568** · Açık issue/PR: **8** · Son commit: **2026-12-21** · Son sürüm: **showcase-media** (2026-09-01) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-21; son GitHub release'i sürüm etiketi değil, 2026-09-01 tarihli showcase-media medya etiketi; yıldız 28.180 → 28.314.

## Best practices
- **Hızlı ilk film (şablon yolu):** "Ink Press şablonuyla lansman filmi yap" deyin → ekran görüntüleri, metin ve logo doğrulanmış şablona yerleşir; sıfırdan senaryo uğraşından hızlıdır.
- **Çekimi ismen isteme:** Galeriden beğendiğiniz kart adını (ör. `spotlight-hero-card`, `card-stack`) ismen söyleyin → ajan o tarifin demo kodunu okuyup ürününüze uyarlar, kendi uydurduğu hareketten daha öngörülebilir sonuç alır.
- **Soru sormasını istemiyorsanız:** Tek seferde "autonomous free creation (otonom serbest üretim)" modunu baştan belirtin → becerinin üç üretim modu sorusu atlanır.
- **Kare kontrolünü kapatmayın:** İsteminizde gözden geçiren ajanın son kontrolünü atlamayın deyin → bağımsız blog denemesinde bile küçük yazı okunaksızlığı, kesilen efekt sesi gibi kusurlar bu turda yakalanmış.
- **Dikey format:** 9:16 istiyorsanız ilk mesajda açıkça söyleyin ve ajandan değişiklikleri not etmesini isteyin → resmi yol yatay olduğu için her çekim uyarlanır; disk alanını ve hızı önceden hesaba katın.

## Alternatifler

- **[explainroo](https://star-signal.winternai.workers.dev/repos/explainroo/)** — yerel araçlarla anlatımlı video ve ürün demosu üreten kodlama ajanı iş akışı.
- **[openfilm](https://star-signal.winternai.workers.dev/repos/openfilm/)** — kodlama ajanını video ajanına çeviren, filmi HTML sayfaları ve düzenlenebilir film.html olarak yazan açık kaynak araç.
- **[viral-hook-launch](https://star-signal.winternai.workers.dev/repos/viral-hook-launch/)** — Bir web sitesi bağlantısından yedi saniyelik kısa bir ürün tanıtımı hazırlamak istiyorsanız.

## Karar özeti
- ✅ **Kullan:** Claude Code/Codex kullanıyorsan, gerçek ürün sayfalarından keskin ve markaya uygun bir lansman/tanıtım filmi istiyorsan; filmin düzenlenebilir kaynak koduyla birlikte gelmesi ve çekimleri isimle seçebilmek senin için değerliyse.
- ❌ **Kullanma:** Şirketin 3 kişiden kalabalık ve Remotion lisans ücreti ödemek istemiyorsan; dikey Reels/TikTok filmini tek tıkla, hızlı ve ek uğraşsız çıkarmak şartsa; seslendirmeli film ya da Windows'ta sorunsuz kurulum bekliyorsan.
