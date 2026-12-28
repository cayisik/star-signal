# solidcraft — saf Rust ile yazılmış, masaüstü + web + MCP destekli açık kaynak parametrik 3D CAD

**Repo:** https://github.com/tangency-labs/solidcraft · **Dil:** Rust · **Lisans:** Apache-2.0 (README: MIT OR Apache-2.0 çift lisans)

## Ne işe yarar?
SolidCraft, Fusion 360 tarzı parametrik 3D modelleme akışını (kısıtlı eskiz → ölçü → extrude/revolve/fillet → düzenlenebilir zaman çizelgesi) kendi yazdığı saf Rust B-rep çekirdeğiyle sunan açık kaynak bir CAD uygulaması. Windows, macOS, Linux ve tarayıcıda (WebAssembly/WebGPU) çalışır; parça, yüzey, sac metal, plastik gövde, kaynaklı çerçeve, montaj, teknik resim, render ve 3D baskıya slicer'a gönderme özellikleri içerir. En ayırt edici tarafı: arayüzdeki her işlem JSON komutu olduğu için CLI, Python ve yerleşik MCP sunucusu üzerinden AI ajanları tarafından fare taklidi olmadan sürülebilir; eklentiler WebAssembly ile sandbox'ta çalışır.

## Kullanım alanları
- Tek parça / muhafaza / braket / kutu tasarımı ve 3D baskı (STEP, STL, 3MF, OBJ, glTF, OpenUSD içe-dışa aktarım)
- Sac metal parçalar (flanş, büküm, açınım, DXF düz desen) ve plastik gövde detayları (boss, snap-fit)
- Montajlar: eklemler, hareketli dişli/kam, çakışma kontrolü, patlatılmış görünüm, malzeme listesi (BOM)
- AI ajanıyla kod/komut üzerinden parametrik CAD üretmek (MCP sunucusu + Agent sohbet paneli)
- Rust uygulamasına gömülebilir CAD/geometri çekirdeği veya otomasyon hattı (headless CLI, Python)
- FreeCAD (.FCStd) ve Rhino dosyalarını okuyup STEP/URDF (robotik) olarak dışa verme

## Avantajlar
- Lisans cömert: MIT OR Apache-2.0, ticari kullanıma uygun; tek `.sc` tasarım dosyası
- Tarayıcıda kurulumsuz deneme + masaüstü uygulaması; Windows/macOS/Linux/Web dört platform
- Komut katmanı birebir aynı: UI, CLI, Python, MCP — ajan güdümlü modelleme ve tekrarlanabilir script için güçlü
- Şeffaf doğruluk ölçümü: `docs/oracle.md` referans parça kontrolü (90/90 geçti raporu) ve CI
- Hızlı teslimat: 2,5 ayda 0.1 → 0.69, neredeyse her gün sürüm/nightly
- Geniş format desteği ve FreeCAD/Rhino içe aktarımı ile mevcut iş akışına köprü

## Dezavantajlar
- Çok genç (Ekim 2026'da açıldı) ve tüm sürümler `prerelease`; proje kendi metninde breaking change uyarısı yapıyor
- Issue yükü devasa: 5.296 açık issue + 1.656 açık PR; sorun takibi zor, çoğu issue ajan/otomasyon kokan tekrar niteliğinde
- Bağımsız kıyaslamada geometri çekirdeği olgun değil: taslaklı (draft'lı) kalıp parçasında FreeCAD %99.5 uyum / 1 reddedilen işlemle ~2 dk, SolidCraft %97.1 / 15 geri alınan işlemle ~14 dk (tek koşu, yön güvenilir)
- CAM, FEM/simülasyon, olgun teknik resim paketi ve serbest yüzeyler henüz yok/çok yeni (Forms 0.68'de geldi)
- Ekosistem boş: FreeCAD'in 20 yıllık eğitim/forum/makro birikimi yok; takıldığında çözüm bulmak zor
- Web sürümü tarayıcı deposuna yazar; önemli işi dışa aktarmadan arşivlemek riskli

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **22.507** · Fork: **3.289** · Açık issue/PR: **7.105** · Son commit: **2026-12-22** · Son sürüm: **v0.69.1** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son sürüm v0.69.1 aynı gün (2026-12-22) çıkmış; yıldız 1 günde 22.411'den 22.507'ye, açık issue/PR 6.952'den 7.105'e ulaşmış.

## Best practices
- **İlk deneme:** Tarayıcıda `solidcraft.io/app` aç → paketli örnek tasarımı yükle → bir parametreyi değiştirip zaman çizelgesinin yeniden kurulmasını izle → beğenirsen masaüstü sürümünü kur. Kurulumdan önce 10 dakikalık değerlendirme yeter.
- **AI ajanıyla modelleme:** MCP sunucusunu yerel, token korumalı ve yalnız izin verilen klasörlerle aç (`docs/mcp.md`); ajana serbest çizim yerine komut listesini (`docs/features.md`) ver, her adımda hacim/kütle kontrolü iste. Atomik komut bloğu hata olursa hepsini geri alır.
- **Sürüm sabitleme:** Prerelease hızı yüksek olduğundan üretim işinde belirli bir v0.x sürümünü sabitle, `.sc` dosyalarını git'e al, yükseltmeden önce eski dosyanın yeni sürümde açılıp ölçülerin korunduğunu doğrula.
- **Hassas parça kontrolü:** Kritik parçalarda çekirdeğe güvenmeden önce STEP'i FreeCAD/başka bir araçta açıp hacim, kütle merkezi ve sınır kutusunu karşılaştır; taslaklı/kalıp parçalarında FreeCAD'i ana araç tut.
- **Baskıya giden iş:** Tek parça + 3D baskı için SolidCraft'ta modelle → slicer'a doğrudan gönder; CAM, FEM veya resmi çizim gerekiyorsa STEP dışa aktarıp işi FreeCAD'de bitir (geçmiş kaybolur).

## Alternatifler
- **FreeCAD** — olgun geometri çekirdeği, CAM/FEM/TechDraw ve 20 yıllık ekosistem gerekiyorsa; üretim işlerinde şimdilik daha güvenli
- **Onshape / Fusion 360** — bulut işbirliği, olgun montaj ve resmi destek şartsa (kapalı kaynak/abonelik)
- **CadQuery / build123d** — yalnız Python kodlu, başsız parametrik CAD ve otomasyon yeterliyse
- **OpenSCAD** — basit, kod tabanlı, deterministik modelleme ve STL çıktısı kâfiyse (karmaşık yüzey/fillet yok)
- **SolveSpace** — çok hafif, kısıtlı eskiz odaklı masaüstü parametrik modelleyici istiyorsan
- **Plasticity** — serbest yüzey / tasarım odaklı, ticari ama uygun fiyatlı alternatif arıyorsan

## Karar özeti
- ✅ **Kullan:** Açık kaynak, ücretsiz parametrik CAD öğrenmek veya 3D baskı için parça/muhafaza modellemek istiyorsan; AI ajanı veya script ile CAD otomasyonu denemek istiyorsan; MIT/Apache lisansı ve tek dosyalık taşınabilir tasarım önemliyse.
- ❌ **Kullanma:** CAM, FEM, olgun teknik resim veya karmaşık serbest yüzey gibi üretim hattı çıktıları gerekiyorsa; kararlı API/dosya formatı ve düşük issue yükü şartsa; ekosistem/topluluk desteği olmadan takıldığında çaresiz kalmak istemiyorsan.
