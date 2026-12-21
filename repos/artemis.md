# artemis — doğal dil talimatlarını gerçek Android cihazlarda çalışan otomasyona çeviren Google ajanı

**Repo:** https://github.com/google/artemis · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
ARTEMIS, "Ayarlar'ı aç, pil seviyesini söyle" ya da "APK'yı kur, giriş yapıp açılan popup'ları kontrol et" gibi doğal dil talimatlarını, bağlı bir Android telefon veya emülatörde adım adım uygulanan otomasyona çevirir. Ekranı erişilebilirlik ağacı, OCR ve görsel modellerle algılar; her adımı ajanlar aracılığıyla planlar, uygular ve gerekirse doğrular. Aynı aracı CLI, web konsolu, MCP sunucusu (Antigravity, Claude Code, Codex, Windsurf) ve Python SDK olarak kullanılabiliyor. README'ye göre Google Research'ün AndroidWorld kıyaslamasında %99+ görev tamamlama oranı bildiriyor.

## Kullanım alanları
- Mobil uygulama testi: kayıt/giriş, ödeme akışı, popup ve çökme kontrolü gibi senaryoları kod yazmadan koşmak
- AI kodlama asistanına "gerçek telefon" vermek: MCP üzerinden Antigravity/Claude Code/Codex'in cihazı sürmesi, Logcat ve ekran görüntüsü toplaması
- CI/pytest akışına doğal dil testleri eklemek: `artemis-client` Python SDK ile sonuç ve trace ID üzerinden assert
- Uzun soluklu keşifsel (exploratory) ve kararlılık testleri: Pro profiliyle 100+ adımlı senaryolar, plan ve nihai rapor
- Web konsolundan görsel izleme: canlı ekran yansıtma, adım telemetrisi, yürütme tekrarı (replay)
- AndroidWorld gibi mobil ajan kıyaslamalarında referans ajan koşturmak

## Avantajlar
- Google imzası ve Apache-2.0: ticari kullanıma uygun, kurumsal hukuk engeli düşük
- Çok modlu hedefleme: erişilebilirlik indeksi + OCR + koordinat/görsel yedek; Compose, Flutter ve Canvas gibi özel arayüzlerde de çalışmaya çalışır
- Somut performans iddiası: AndroidWorld'de %99+ (kendi raporladığı), Flash profilinde adım başına ~3–5 sn
- İki hız profili: Flash hızlı ve token dostu; Pro planlama, güvenlik önlemi, hata sonrası toparlama ve raporlama sunar
- Geniş entegrasyon: MCP sunucusu, web konsolu, CLI, Python SDK ve `rules.md` ile ajan davranış kuralları tek pakette
- Kurulum kolaylığı: `./start.sh` / `.\start.bat` ADB, scrcpy, FFmpeg ve `uv` bağımlılıklarını otomatik kurup cihaz sihirbazını açar

## Dezavantajlar
- Model ve API anahtarı şart: varsayılan yapılandırma Google `gemini-3.8-flash`; GPT-4o, Claude, Qwen-VL gibi sağlayıcılar destekli olsa da ücretli anahtar gerekir
- Görsel konumlandırma için özel model şartı: `config/artemis.jsonc`, obje dedektöründe `gemini-robotics-er-2-preview` gibi ER modelleri olmadan koordinat tespitinin başarısız olacağını açıkça yazıyor; bu, "tamamen yerel/ücretsiz" beklentisini zayıflatır
- Sağlayıcı yapılandırması kırılgan: Aralık 2026'da açılan issue'larda OpenAI uyumlu sağlayıcıda Flash'ın Gemini API anahtarı istediği, Pro'da `OPENAI_API_KEY` eksikliğinin planlayıcıyı blokladığı bildiriliyor
- Telefona yardımcı servis kurar: erişilebilirlik servisi (Artemis Accessibility Helper) yükler; UIAutomator2'ye manuel dönüş veya kurulumu kapatma ayarı var, ama cihazda ek izin/uyarı oluşur
- Sürüm ve paketleme olgunluğu yok: hiç release/tag yok; kurulum kaynaktan `uv` ile yapılıyor, PyPI paketi yok
- Bakım durağanlaşmış görünüyor: Eylül sonundan beri commit yok, 77 açık issue ve ~127 açık PR birikmiş; Aralık'ta açılan hata bildirimleri yanıtsız

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **19.245** · Fork: **2.197** · Açık issue/PR: **204** (77 issue + ~127 PR) · Son commit: **29 Eylül 2026** · Son push: 1 Ekim 2026 · Son sürüm: **yok** (release/tag 404)
- Değerlendirme: **durgun** — 13 Ağustos 2026'da açıldı, ilk 7 haftada yoğun geliştirildi (19K+ yıldız), ancak son commit'in üzerinden ~3 ay geçti ve hiç sürüm yayınlanmadı.

## Best practices
- **İlk deneme (tek cihaz, düşük risk):** USB hata ayıklaması açık bir emülatör/telefon bağla → `./start.sh` → `uv run artemis doctor` ile ortamı doğrula → `uv run artemis run "Open Settings, find Battery and tell me current level" --profile flash` ile basit görevi dene.
- **IDE ajanına bağlama:** `uv run artemis mcp --install claude` veya `--install antigravity` ile MCP'yi kur; `mcp_server/rules.md` içeriğini ilgili ajanın kural dosyasına ekle (aynı kuralları iki yere kopyalama, bağlam israfı).
- **Anahtarları doğru sağlayıcıya tanımla:** `.env` içinde kullandığın sağlayıcının anahtarını (Gemini için `GOOGLE_API_KEY`, OpenAI için `OPENAI_API_KEY`) açıkça ver; karışık sağlayıcıda Flash/Pro'nun yanlış anahtar aramaması için `config/artemis.jsonc` içindeki `default` sağlayıcısını kullandığın sağlayıcıya çevir.
- **Profil seçimi:** Rutin ve deterministik akışlarda `--profile flash` (hızlı, ucuz); çok adımlı, doğrulama gerektiren akışlarda `--profile pro` ve `--verification-level final` kullan.
- **Cihaz hijyeni:** Test cihazında `artemis helper status` ile yardımcıyı takip et; kurulum istemiyorsan `.env`e `ARTEMIS_HELPER_AUTO_INSTALL=false`, alternatif olarak `ARTEMIS_HIERARCHY_BACKEND=uiautomator` yaz. Gerçek kullanıcı hesapları yerine test hesabı kullan.

## Alternatifler
- **Appium** — mevcut Selenium/Appium tabanlı, deterministik ve yıllardır olgun test altyapını sürdürmek istiyorsan
- **Maestro** — YAML ile basit, hızlı ve ücretsiz mobil UI akışları yeterliyse (LLM maliyeti yok)
- **mobile-use** — ARTEMIS'in bazı bölümlerini zaten `third_party/` altında kullandığı, açık kaynak mobil ajan çatısını doğrudan denemek istiyorsan
- **UiAutomator2 / Espresso** — yalnızca Android'in kendi test API'leriyle kırılgan olmayan, LLM'siz testler yazacaksan
- **DroidRun** — Android'i ajanlara açan alternatif bir açık kaynak projeyi karşılaştırmak istiyorsan
- **AndroidWorld** — rakip değil, benchmark: kendi ajanını ARTEMIS ile aynı görevlerde ölçmek için

## Karar özeti
- ✅ **Kullan:** Gerçek Android cihazda doğal dilden otomasyon ve keşifsel test istiyorsan; Claude Code/Codex/Antigravity gibi IDE ajanlarına MCP ile telefon erişimi vermek istiyorsan; Apache-2.0 lisanslı, Google kaynaklı bir başlangıç noktası arıyorsan; API anahtarı maliyetini göze alabiliyorsan.
- ❌ **Kullanma:** Tamamen yerel, ücretsiz ve anahtarsız çalışması şartsa; kararlı sürüm, PyPI paketi ve düzenli bakım taahhüdü arıyorsan; kırılgan olmayan, yıllardır olgun bir CI test altyapısı (Appium/Maestro) yeterliyse; cihaza erişilebilirlik servisi kurulamayacak kadar kısıtlı bir ortamdaysan.
