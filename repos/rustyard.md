# Rustyard — Kullandığınız yazılımlara Rust ile yazılmış alternatifler bulan uygulama mağazası

**Repo:** https://github.com/rustyardorg/rustyard · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Rustyard, kullandığın programların Rust ile yazılmış alternatiflerini bulan ve kuran ücretsiz bir uygulama mağazasıdır. "grep" veya "vscode" yazınca ripgrep ya da Zed gibi seçenekleri, ne kadar benzediğini ve neyi yapamadığını gösterir. Pencereli uygulama ve komut satırı olarak Windows, macOS ve Linux'ta çalışır. MCP ile ajanın da kataloğu sorgulayabilir.

## Kullanım alanları
- Bildiğin bir aracın Rust karşılığını aramak.
- İki uygulamayı özellik özellik karşılaştırmak.
- Yönetici izni istemeden kullanıcı hesabına kurmak.
- Kurulu Rust uygulamalarını toplu güncellemek.
- Ajanına yazılım kataloğu ve onaylı kurulum vermek.

## Avantajlar
- **Eksikleri de gösteriyor:** birebir değişim ile yalnız benzer aracı ayırıyor.
- **İndirmeyi doğrular:** yayımlanan sağlama toplamı denetleniyor, sürümler üç sistemde test kurulumundan geçiyor.
- **Gizli:** hesap, telemetri ve arka plan hizmeti yok.
- **Hafif arayüz:** Electron veya tarayıcı motoru kullanmıyor.
- **Türkçe README** ve MIT lisansı var.

## Dezavantajlar
- **Yalnız Rust uygulamaları:** Homebrew veya WinGet'in yerini tek başına almaz.
- **Sağlama toplamı güven demek değildir:** dosyanın değişmediğini gösterir, uygulamanın zararsız olduğunu kanıtlamaz.
- **Topluluk kaydı:** uygulama eklemek dört satırlık PR ile yapılabiliyor; kaynağı yine kontrol etmelisin.
- **Komut değiştirme şaşırtabilir:** `ls` yerine `eza` gelince betiklerin farklı çıktı alabilir.
- **Bazı kanallar hazır değil:** WinGet ve AUR paketleri README'ye göre henüz kabul bekliyor.
- **Çok genç:** iki haftada 0.57'ye gelmiş, 1.0 değil.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.028** · Fork: **196** · Açık issue/PR: **62** · Son commit: [2026-12-30](https://github.com/rustyardorg/rustyard/commit/2b68c1e3ce86a6f7d1e92e117e4f5c9e40ad2ac6) · Son sürüm: [v0.57.0](https://github.com/rustyardorg/rustyard/releases/tag/v0.57.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/rustyardorg/rustyard)
- Değerlendirme (2026-12-30): **çok aktif** — 14 Aralık 2026'da açıldı; açık PR'ların çoğu kataloğa uygulama ekliyor. Belgeler incelendi, kurulum yapılmadı.

## Best practices
- **Senaryo:** Araç değiştirmek → **Nasıl kullanılır:** Önce `rustyard compare` ile eksiklere bak, eski aracı silmeden iki hafta yan yana kullan.
- **Senaryo:** Betik güvenliği → **Nasıl kullanılır:** `rustyard replace` kullanmadan önce otomasyonlarını dene; sorun olursa `restore` ile dön.
- **Senaryo:** Ajanla kurulum → **Nasıl kullanılır:** Ajanın seçimini uygulamanın GitHub sayfası ve yayıncısıyla karşılaştırmadan onay verme.
- **Senaryo:** Ekip → **Nasıl kullanılır:** Uygulama sürümlerini yaz ve toplu güncellemeyi önce tek bilgisayarda dene.

## Alternatifler
- **Homebrew** — Rust dışındaki araçları da yöneteceksen.
- **WinGet / Scoop** — Windows'ta geniş ve yerleşik paket kaynağı istiyorsan.
- **Cargo** — Rust aracını kaynağından kendin derleyeceksen.

## Karar özeti
- ✅ **Kullan:** Bildiğin araçlara Rust alternatifi arıyor ve eksiklerini görerek denemek istiyorsan.
- ❌ **Kullanma:** Bütün sistem paketlerini tek yerden yönetecek veya kurumsal onaylı bir mağaza arıyorsan.
