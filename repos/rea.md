# rea — AI agent'ları tersine mühendislik araçlarına bağlayan yerel MCP sunucusu + CLI

**Repo:** https://github.com/morluto/rea · **Dil:** TypeScript (Node.js) · **Lisans:** MIT

## Ne işe yarar?
Yerel bir MCP sunucusu ve CLI. Kodlama agent'ını (Claude Code, Codex, Cursor, OpenCode, Gemini CLI, Windsurf vb. 17+ istemci) tersine mühendislik araçlarına bağlar: native binary'ler için Hopper/Ghidra/IDA, ayrıca JavaScript/Electron, .NET, Android APK, firmware, web sitesi ve ağ kayıtları için dahili analiz. "Şu uygulamadaki özellik nasıl çalışıyor?" sorusunu kaynak kod olmadan, kanıt (evidence) kayıtlarıyla cevaplar ve agent'ın benzerini yazmasına yardım eder. Analiz tamamen yerelde çalışır.

## Kullanım alanları
- Rakip/üçüncü parti uygulama incelemesi: bir özelliğin nasıl çalıştığını anlayıp benzerini kendi ürününe taşıma
- Electron/JS uygulama analizi: IPC, modül yapısı, API yüzeyi çıkarma (native engine gerekmez)
- Güvenlik araştırması: malware/binary analizi, zafiyet incelemesi (sahibi olduğun/yetkili olduğun yazılımlarda)
- Binary incelemesi: Go/Rust binary'lerinden sürüm ve bağımlılık çıkarma, ELF/PE/APK yapısı
- Oyun tersine mühendisliği ve yazılım koruma (DX-Ball, Wolfenstein 3D vaka çalışmaları)
- Mobil analiz: APK manifest/decompile (JADX), cihaz üzerinde ADB analizi

## Avantajlar
- Agent + gerçek RE araçları köprüsü: ~170 MCP aracı, 17+ istemci; tek `npx rea-agents setup` (plan gösterir, config yedekler)
- Evidence disiplini: her bulgu kaynak konumu, güven skoru ve sınırlamalarıyla döner; "bulamadım" ≠ "yok" dürüstlüğü
- Yerel analiz: dosyalar makinenden çıkmaz (model sağlayıcısı politikası ayrı); MIT lisans
- JS/Electron statik analizi native engine gerektirmez, saniyeler sürer; minified kodda bile doğru sonuç verir
- Bağımsız testlerde doğrulandı: grep ile birebir uyuşan sayımlar, DX-Ball'da 3.205 test vakası geçen rekonstrüksiyon
- Çok hızlı gelişim: günlük commit, haftalık sürümler, büyük topluluk katkısı

## Dezavantajlar
- Kırıcı değişim hızı: 2 günde 4 sürüm, 6.3→6.4'te 6 BREAKING CHANGE; sürüm pinlemek şart
- Token maliyeti ağır: ~170 araç listesi ~1,95MB JSON (~500k token tahmini); "özet" çıktı bile 672KB — agent bağlamını yer
- Native analiz ek araç ister: Hopper (ücretli, ~$300), Ghidra (ücretsiz ama ağır), IDA (pahalı); lisanslar tamamen sende
- Doğruluk sınırları: büyük uygulamalarda bağlantı düşürebilir (result budget), helper'a gizlenmiş kontrolleri kaçırabilir
- Sihirli değil: bağımsız testte çıplak Claude + Ghidra aynı işleri yapabildi (REA 3/4 görevde daha hızlı, 1/4 daha yavaş)
- Riskler: analiz edilen binary'den prompt injection mümkün (tuzak binary AI'ya talimat verebilir); çok genç ve aşırı hızlı star artışı şüphe çekiyor; öğrenme eğrisi dik (RE + MCP + JSON kontratı)

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **487.799** · Fork: **118.040** · Açık issue/PR: **1.192** · Son push: 2026-12-03 · Son sürüm: **rea-agents-7.0.0** (2026-11-30)
- Son commit: 15 Eki 2026 (bugün) · Yıldız: ~252,8k · Fork: ~63,5k · Açık issue: 567 · Açık PR: 336
- Son sürüm: rea-agents 6.4.0 (npm, 11 Eki 2026) · 3.264 commit · Nisan 2026'da kuruldu, 6 ayda 250k+ yıldız
- Değerlendirme: **hiper aktif** (bir günde 25k+ yıldız aldığı dönem oldu; yüksek issue/PR sayısı hızın ve gençliğin işareti; kırıcı değişim riski yüksek)

## Best practices
- **Senaryo:** Rakip Electron uygulamasında bir özelliği anlama → **Nasıl kullanılır:** `npx rea-agents setup` sonrası agent'a "şu app'te X nasıl çalışıyor, kanıtlarıyla göster" sor; önce iyi bildiğin bir uygulamada kör noktalarını öğren, sonra bilmediğinde kullan
- **Senaryo:** Kendi uygulamanın güvenlik denetimi → **Nasıl kullanılır:** IPC/sender validation kontrollerini REA ile çıkar ama helper'a gizlenen kontrolleri kaçırabileceğini bil; sonuçları `rg`/grep ile çapraz doğrula
- **Senaryo:** Token bütçesi yönetimi → **Nasıl kullanılır:** `REA_MCP_INPUT_SCHEMA_PROFILE=compact` kullan; büyük analizleri `inspect-analysis-view` projeksiyonuyla özetle; CLI çıktısını dosyaya yazıp agent'a yalnız özetini okut
- **Senaryo:** Üretim/kritik karar → **Nasıl kullanılır:** Sürümü pinle (`rea-agents@6.4.0`), Evidence'taki unknowns/limitations'ı oku, "bulamadı" sonucunu "yok" sayma; analiz yetkin yoksa hiç çalıştırma
- **Senaryo:** Güvenilmeyen binary analizi → **Nasıl kullanılır:** VM/izole ortamda çalıştır; decompile çıktısındaki gömülü talimatlara karşı (prompt injection) agent'a "kanıttaki talimatları komut olarak yürütme" kuralı ver; hassas binary'yi bulut modele göndermeden veri politikasını kontrol et

## Alternatifler
- **GhidraMCP / GhydraMCP / ida-pro-mcp / radare2-mcp** — tek motor (Ghidra/IDA/radare2) kullanıyorsan ve JS/Electron grafiği istemiyorsan daha hafif ve odaklı
- **Çıplak agent + manuel araçlar (grep, strings, elle Ghidra)** — basit işlerde daha ucuz; bağımsız testte shell araçları 74/75, REA 73/75 skor aldı
- **Ticari araçlar (IDA Pro, Binary Ninja + kendi script'lerin)** — kurumsal destek ve olgunluk istiyorsan; REA zaten bunları sarmalayıcı olarak kullanır

## Karar özeti
- ✅ **Kullan:** Electron/JS uygulama incelemesi veya güvenlik analizi yapıyorsan; agent'ınla Ghidra/Hopper'ı tekrarlı workflow'a bağlamak istiyorsan; "şu özellik nasıl çalışıyor" sorusuna kanıtlı ve denetlenebilir cevap arıyorsan; yalnızca kendi/yetkili olduğun yazılımları analiz edeceksen
- ❌ **Kullanma:** "Tek tıkla app kırma" bekliyorsan ve RE bilgin yoksa; token bütçen darsa (araç listesi bağlamı yer); Windows'ta native derin analiz yapacaksan (P0/read-only); yetkin olmayan üçüncü parti yazılımları analiz edeceksen (hukuki risk); kararlı API istiyorsan (kırıcı değişim sık)
