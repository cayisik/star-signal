# DSH Vision Toolkit — metin tabanlı DSH modellerine görsel araç ve beceri kazandıran eklenti

**Repo:** https://github.com/Anionex/dsh-vision-toolkit · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DeepSeek Harness'ta yalnızca metin kabul eden modellere 10 görsel araç ve `vision-skills` becerisi ekliyor: görsel soru-cevap, uzun ekran görüntüsü OCR'ı, koordinat bulma (grounding), kırpma, SVG, piksel farkı ve HTML render. Görüntüyü anlamak için yapılandırılmış bir görsel modele istek atıyor; kırpma, SVG ve piksel işlerini yerel Python çalışma zamanında yapıyor. Web'de görsel yapıştırılınca model otomatik `(Vision Toolkit)` varyantına geçiyor; oturum geçmişi korunuyor.

## Kullanım alanları
- Uzun sohbet/ekran görüntülerini sırayla OCR'layıp konuşmacı ve zaman damgalarını korumak
- Ekran görüntüsünden veya taslaktan HTML/CSS arayüz yeniden kurmak ve `vision_pixel_diff` ile yaklaşmak
- Buton/ikon koordinatlarını bulup GUI otomasyonuna beslemek
- İkon/logo/illüstrasyonu saydam PNG veya düzenlenebilir SVG'ye çevirmek, arka plan kaldırmak
- Beyaz tahta/şemayı Mermaid veya Graphviz gibi yapısal koda dönüştürmek
- Yerel bir HTML sayfasını belirli viewport'ta veya tam sayfa olarak render etmek

## Avantajlar
- **Tek çatıda 10 araç:** `vision_glance`, `vision_ground`, `vision_detect`, `vision_crop`, `vision_trace`, `vision_pixel_diff`, `vision_long_screenshot_ocr`, `vision_extract_foreground`, `vision_dominant_colors`, `vision_html_screenshot`. Koordinatlar orijinal pikselde `x1,y1,x2,y2`; grounding çıktısı doğrudan kırpma/izlemeye besleniyor.
- **Göreve duyarlı açıklama:** genel caption yerine kullanıcı mesajından veya modelin belirttiği nedenden bir "focus hint" üretiliyor; hata/buton gibi mevcut adıma odaklanan daha kısa bir açıklama hedefleniyor.
- **DSH entegrasyonu:** Web'de yapıştırma, Settings → Vision Toolkit, Artifacts önizlemesi, `/vision-skills` ve Headless profil desteği; metin-only rotalar otomatik varyanta geçiyor.
- **Sağlayıcı esnekliği:** OpenAI Chat Completions/Responses ve Anthropic Messages; kendi base URL'in, `reasoningEffort`, oturum başlıkları. API anahtarı DSH Credential referansı; Settings sırrı tarayıcıya geri okumuyor.
- **Yerel ve izole çalışma:** sistem Python 3.11+ varsa onu kullanıyor, yoksa hash doğrulamalı ~35 MB Python indiriyor; Pillow/NumPy/vtracer izole venv'e kuruluyor. Chrome yalnızca HTML render için gerekli.
- **Aktif bakım:** 42 sürüm, geniş test paketi, gerçek Profile CI hattı ve uyumluluk matrisi; upstream snapshot pinli, çalışma zamanında `main` çekilmiyor.

## Dezavantajlar
- **Varsayılan sağlayıcı yazarın sunucusu:** `provider.baseUrl` varsayılanı `https://vision.anionex.me/v1`, model `gemini-3.7-flash`, kimlik referansı `ANIONEX_FREE_VISION`. Anahtar gerekmiyor ama görseller varsayılan olarak bu servise gidiyor; gizli ekran görüntüleri için kendi endpoint'in şart. README ücretsiz servisin 429 dönebileceğini söylüyor.
- **Sürüm kilidi ve tek kişi riski:** peer aralığı `0.2.1-rc.3`'te bitiyor. DSH 0.2.1-rc.5'te altı `@deepseek-ai/*` paketi çözülemediği için `ERR_MODULE_NOT_FOUND` alınıyor (#185); #183–#187 arasında dört hub kaydı daha var; 383 commit yazara, kalanı 7 katkıcıya ait.
- **İlk kurulum ağ/disk gerektiriyor:** bağımsız Python ve bağımlılıklar önce Tencent aynalarından, olmazsa GitHub/PyPI'dan geliyor. Venv yeniden kurulumu profil açılışını 120 saniyelik host sınırının üstüne taşıyabiliyor; 15 dakikalık bayat kilit sonraki denemeleri de düşürüyor (#182).
- **Varsayılan `timeoutMs=30000`:** yavaş sağlayıcıda tek bir upstream denemesinden kısa kalabiliyor; kuyruk ve yürütme ayrı bütçeler (#166). Yükseltmeyi unutursan istekler ve retry'lar erken kesiliyor.
- **Windows ve depolama sınırları:** salt-okunur çalışma alanında tüm görsel araçlar duruyor (#169); paylaşılan `storageDir` Windows'ta ACL doğrulanamadığı için reddediliyor; model seçicide çift grup hatası da var (#168).
- **Maliyet ve veri:** her inceleme ayrı multimodal istek; bağlam birikmiyor, uzun OCR çok istek demek. `reasoningEffort` token ve gecikmeyi artırıyor; `store: false` yalnızca Responses'ta geçiyor, sağlayıcının saklama politikası ayrıca geçerli.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **960** · Fork: **49** · Açık issue/PR: **2** · Son push: 2026-11-29 · Son sürüm: **v0.1.54** (2026-11-29)
- Son commit: **26 Ekim 2026** · Yıldız: **926** · Açık issue: **10** · Son sürüm: **v0.1.48** (26 Ekim 2026, 42 sürüm)
- Değerlendirme: **aktif ama uyumluluk baskısı altında** — 2,5 ayda 42 sürüm var, issue'lar 3 Kasım'a kadar açılmış; ancak son commit 10 günlük ve açık issue'ların çoğu DSH rc uyumu.

## Best practices
- **Senaryo:** Kurulum öncesi uyumluluk → **Nasıl kullanılır:** `dsh --version` ile sürümü kontrol et; `package.json` içindeki `dsh.compatibility.dsh` listesinde yoksa DSH'yi desteklenen bir rc'ye sabitle (#185).
- **Senaryo:** Gizli görseller → **Nasıl kullanılır:** Settings → Vision Toolkit'te özel sağlayıcı tanımla; yerel LM Studio/Ollama için `/v1` ekli adres kullan. Yerleşik ücretsiz sağlayıcıyı hassas olmayan görsellerde bırak.
- **Senaryo:** Kurulum doğrulama → **Nasıl kullanılır:** `dsh plugin --profile web add @anionex/dsh-vision-toolkit` sonrası DSH'yi yeniden başlat; Settings'te **Test vision model** çalıştır. Bu, gerçek bir görsel isteği yapar; `/models` yanıtı yeterli değil.
- **Senaryo:** Yavaş sağlayıcı → **Nasıl kullanılır:** `timeoutMs` değerini 90.000'e çıkar; logda `queueMs`/`upstreamMs` ayrımına bak, sorun kuyruktaysa eşzamanlılığı düşür.
- **Senaryo:** UI yeniden kurma → **Nasıl kullanılır:** `/vision-skills` ile `vision_glance` → `vision_crop`/`vision_trace` → `vision_html_screenshot` → `vision_pixel_diff` döngüsünü kur; her geçişte farkı ölç.
- **Senaryo:** Windows → **Nasıl kullanılır:** yazılabilir bir çalışma alanı seç, `storageDir` alanını boş bırak; HTML render için Chrome/Chromium/Edge kur.

## Alternatifler
- **DSH'nin yerleşik `read_image` aracı + görsel yetenekli model** — model zaten multimodal ise eklentiye, Python çalışma zamanına ve ek sağlayıcıya gerek yok.
- **agent-vision-toolkit (upstream)** — DSH dışındaki ajanlar/CLI'lar için aynı görsel iş akışı; DSH Settings/Artifacts entegrasyonu yok.
- **Tesseract veya PaddleOCR** — tamamen yerel OCR; veri dışarı çıkmaz ama semantik soru-cevap ve UI restorasyonu yok.
- **Playwright + pixelmatch** — deterministik ekran görüntüsü ve piksel farkı; model maliyeti yok, görsel yorumlama yok.
- **Doğrudan sağlayıcı API'si (OpenAI/Anthropic/Gemini)** — daha az katman ve tam kontrol; DSH araç/skill entegrasyonunu elle kurmak gerekir.

## Karar özeti
- ✅ **Kullan:** Metin-only bir DSH modeliyle görsel soru-cevap, OCR, UI restorasyonu veya GUI koordinatı gerekiyorsa; DSH sürümü desteklenen listede ve sağlayıcı seçimini bilinçli yaptıysan.
- ❌ **Kullanma:** Gizli ekran görüntülerini varsayılan ücretsiz servise göndermek istemiyorsan; DSH 0.2.1-rc.5 veya listede olmayan bir rc kullanıyorsan; sıfır kurulum ve sıfır maliyet bekliyorsan.
