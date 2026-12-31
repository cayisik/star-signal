# sculta — AI ajanları için saf Rust, CLI/MCP üzerinden çalışan hafif ve headless 3D modelleme motoru

**Repo:** https://github.com/wrong-nebula/sculta · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
Sculta, AI ajanlarının Blender'ın ağır Python arayüzü (`bpy`) yerine kısa bir bildirim diliyle (`Sculta-Pipe`: `box(4, 2, 0.4) | cut(cyl(0.5, 1))`) su geçirmez 3D parçalar üretmesini sağlayan tek ikili (binary) bir modelleme motorudur. CLI, npm/WASM paketi ve 4 araçlı bir MCP sunucusu olarak çalışır; modelin sonucunu kısa metin raporuyla bildirir (hacim, delik sayısı, manifold durumu), GLB/STEP/3MF/STL gibi formatlara dışa aktarır ve GPU'suz önizleme PNG'si ile boyutlu SVG teknik resim çizer. Aralık 2026 başında "Forma" adıyla açılıp bir hafta sonra yeniden adlandırılmıştır.

## Kullanım alanları
- Kodlama ajanlarıyla flanş, braket, kutu/muhafaza, adaptör gibi parametrik mekanik parçalar üretmek (kesin ölçüler, delik desenleri, `mm` birimi)
- 3D baskıya hazır su geçirmez katı üretimi ve `.3mf`/`.stl`/`.step` dışa aktarımı
- 20 format arasında dönüştürme: GLB, USDZ, FBX, STEP, DXF/SVG 2B↔3B ekstrüzyon ve kesit çıkarma dahil
- Agent döngüsünde hızlı deneme-yanılma: katı (strict) modda hatalı boolean'u geri alma, `lint` ile temas/gediği denetimi
- Edge/serverless ve hava boşluklu (air-gapped) ortamlarda WASM ile önizleme üretimi (Cloudflare Workers, tarayıcı, lambda)

## Avantajlar
- Ajan dostu arayüz: kırılgan köşe/yüz indeksleri yerine anlamsal seçiciler (`top_rim`, `vertical` vb.); kısa `inspect`/`lint` raporları modelin okuyup düzeltmesini kolaylaştırır
- Küçük ve bağımlılıksız: saf Rust çekirdek, sıfır yeni bağımlılık iddiası, npm üzerinden kurulum saniyeler sürüyor (bağımsız testte de doğrulandı)
- Katı varsayılan güvenlik: manifold CSG boolean'larında araç kayarsa işlemi geri alır, çıkış kodu 3 ile hata verir; işlemsel snapshot'lar
- Geniş format desteği: 20 formatta içe/dışa aktarım, birim ve Y-up/Z-up dönüşümü, çok parçalı sahne koruma; STEP'te basit yüzeylerde analitik (düzlem/silindir vb.) kaldırma
- GPU'suz üretim araçları: 4 görünümlü stüdyo PNG önizleme ve boyutlu SVG blueprint aynı çalıştırmada

## Dezavantajlar
- Çok yeni ve hızlı değişiyor: 2 Aralık 2026'da açıldı (19 günde ~34,6B yıldız — büyüme hızı istisnai, olgunluk değil); sık sürüm, sürüm sabitleme şart, PR'lar kapalı (yalnız issue üzerinden katkı)
- README sayıları üretici ölçümü ve bağımsız testlerde tartışmalı: indirilen WASM/native dosyalar başlıktakinden büyük ölçüldü (~1,7 MB WASM / ~4,1 MB native'e karşı ~0,8/~1,7 MB iddiası), token kazancı soğuk ajanda tersine dönebiliyor (dil önceden yüklenmezse `SKILL.md`/`spec` keşfi maliyeti yiyor)
- Gerçek B-rep CAD çekirdeği değil: çift hassasiyetli çokyüzlü (polyhedral) ağ çekirdeği; STEP analitik kaldırması basit yüzeylerde iyi ama gerçek NURBS filetoları için CadQuery/OpenCASCADE gerekir; yuvarlak delikler segment sayısına duyarlı (uygunluk kritikse `segs` artır)
- Blender yerine geçmez: heykel, doku/PBR render, rigging, animasyon yok — bunlar ayrı companion projelere bırakılmış; boolean kenar durumları ve fuzz bulguları sürüyor (örn. karmaşık kontur birleşimi sorunları)
- Lisans kısıtı: GPL-3.0 (copyleft) — motoru kapalı ürüne gömerken dikkat; gevşetme önerisi (MIT/Apache) issue'da görüşülüyor ama mevcut lisans GPL
- Yüzey tutarsızlıkları: `inspect` komutu npm/WASM paketinde yok (native'e özel); MCP tarafında konak süreç dosya okuma sınırına dikkat — ajanın adlandırdığı yolları host süreç çözer

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **35.454** · Fork: **2.713** · Açık issue/PR: **280** · Son commit: **2026-12-22** · Son sürüm: **v0.4.7** (2026-12-14) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve push 2026-12-22, son sürüm v0.4.7 2026-12-14; 20 günlük repoda 35.454 yıldız ve 280 açık issue/PR var.

## Best practices
- **Ajanla parça üreteceksin:** Önce ajana `SKILL.md`/`sculta spec` çıktısını yüklet (soğuk keşif token maliyetini tersine çeviriyor) → `npx -y sculta-3d eval --strict --out parca.glb --render onizleme.png` ile katı modda çalıştır, `WT=ok` ve beklenen `g=` (delik) sayısını doğrula.
- **3D baskı:** `units("mm")` ilan et → STEP/3MF dışa aktar, dilimleyici öncesi `sculta lint --json` ile iç içe geçme/temas denetimi yap; kritik deliklerde silindir segmentini artır.
- **2B'den 3B'ye:** `sculta convert logo.svg --extrude 5 -o isaret.3mf` — delik yuvalama otomatik; lazer/CNC için `sculta-cad convert parca.step --section 0 -o kesit.dxf`.
- **Sürüm sabitle:** Kurulumu belirli sürüme kilitle (örn. v0.4.7), `main` dalını izleme; değişiklik günlüğünü her yükseltmede kontrol et.

Delikli bir parça üretirken önce dış ölçüleri, ardından deliğin çapını ve merkezini kaydedin. Kesme işleminden sonra parçayı iki açıdan inceleyin. Dışa aktarılan modeli hedef uygulamada yeniden açıp ölçü birimini ve deliğin gerçekten açık olduğunu kontrol edin.

## Alternatifler

- **[bob](https://star-signal.winternai.workers.dev/repos/bob/)** — Ajanların betikle 3B model üretip denetlemesini sağlayan motor.
- **[GeoMeshy](https://star-signal.winternai.workers.dev/repos/GeoMeshy/)** — kodla üç boyutlu oyun modelleri oluşturma.

## Karar özeti
- ✅ **Kullan:** AI ajanı çok sayıda küçük, kesin ölçülü ve su geçirmez mekanik parça (flanş, braket, muhafaza) üretmeli ve kısa metin raporlarıyla kendi hatasını düzeltmeli; hafif sunucusuz/edge ortamda GLB-STEP-3MF çıktısı şartsa.
- ❌ **Kullanma:** Tam Blender sahnesi, animasyon/rigging veya sanatsal render gerekiyorsa; hassas NURBS CAD doğruluğu şartsa; GPL-3.0 lisansı ürünle bağdaşmıyorsa; haftalık-sürüm hızına ve 322 açık issue'ya tahammül edemeyeceksen.
