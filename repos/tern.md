# tern — Terminal oturumlarını ve proje dosyalarını aynı pencerede tutar

**Repo:** https://github.com/stencil-hq/tern · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Tern, terminali, dosya düzenleyiciyi, Git görünümünü ve ajan sohbetini aynı pencerede tutan Rust tabanlı bir uygulamadır. Kabuklar pencerede değil arka plan hizmetinde çalışır; pencereyi kapatınca iş sürer. Aynı oturuma masaüstü, telefon veya tarayıcıdan bağlanabilirsin. Electron veya gömülü tarayıcı motoru kullanmaz.

## Kullanım alanları
- Uzun derlemeyi pencere kapansa da sürdürmek.
- Kod, Markdown, PDF ve terminali yan yana görmek.
- Uzak sunucudaki oturuma telefon veya tarayıcıdan bağlanmak.
- `git`, `docker` ve `kubectl` çıktısını tablo hâlinde okumak.
- `tern split`, `run` ve `capture` ile düzeni betikten kurmak.

## Avantajlar
- **Geniş platform desteği:** macOS, Windows, Linux, iPhone, iPad, Android ve tarayıcı.
- **Terminalle uyumlu:** kitty protokollerini ve tmux denetim kipini destekliyor.
- **Ajanla çalışmaya uygun:** Claude Code, Codex, Copilot ve ACP ajanları kendi blokunda açılır.
- **Genişletilebilir:** Luau eklentileri ve dört dilde SDK var.
- **İmzalı güncelleme listesi** kullanıyor ve MIT lisanslı.

## Dezavantajlar
- **Yeniden başlatma sihirli değil:** klasör ve ekran geçmişi döner, ama bilgisayar kapanınca çalışan süreç devam etmez.
- **Geçmişte gizli bilgi kalabilir:** kaydedilen ekran çıktısında anahtar veya özel yol bulunabilir.
- **Uzak bağlantı aracı kullanır:** doğrudan yol bulunana kadar trafik Stencil'in aktarım sunucusundan geçer.
- **Çok özellik, çok yüzey:** yalnız hızlı terminal isteyen için ağır ve öğrenmesi uzun.
- **Başarım tablosu üreticinin:** Ghostty'ye karşı 8 akışın 6'sında öne geçtiği bildirilse de toplam CPU'da Ghostty 6 akışta daha az harcamış.
- **Kaynaktan derleme** özel nightly Rust ve dışarıdan indirilen test dosyaları istiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **3.579** · Fork: **426** · Açık issue/PR: **980** · Son commit: [2026-12-29](https://github.com/stencil-hq/tern/commit/8f0e950fffff73ac59633f6afd1ce60aa079b50b) · Son sürüm: [v1.0.7](https://github.com/stencil-hq/tern/releases/tag/v1.0.7) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/stencil-hq/tern)
- Değerlendirme (2026-12-30): **çok aktif** — 8 Aralık 2026'da açıldı, 1.0.7'ye geldi ve düzeltmeler sürekli geliyor. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** Süreklilik testi → **Nasıl kullanılır:** Bir sayaç başlat, pencereyi kapatıp aç ve sayının ilerlediğini gör. Bilgisayar yeniden başlayınca işin sürmesini bekleme.
- **Senaryo:** Uzak sunucu → **Nasıl kullanılır:** Önce deneme makinesinde `tern remote setup` kullan ve aktarım sunucusunun şirket kuralına uyduğunu kontrol et.
- **Senaryo:** Hata paylaşmak → **Nasıl kullanılır:** `tern capture` çıktısından anahtarları, kullanıcı adlarını ve özel yolları temizle.
- **Senaryo:** tmux'tan geçiş → **Nasıl kullanılır:** Eski düzenini bırakmadan bir hafta yan yana kullan; sık komutlarını tek tek taşı.

## Alternatifler
- **tmux** — Yalnız sunucuda, her yerde çalışan metin tabanlı oturum istiyorsan.
- **WezTerm** — Lua ile ayarlanan olgun bir terminal arıyorsan.
- **cmux** — Mac'te ajan oturumlarına odaklı terminal yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Terminal, dosya ve ajanları kalıcı bir çalışma alanında birleştirip farklı cihazlardan açmak istiyorsan.
- ❌ **Kullanma:** Sade bir terminal, yalnız SSH'ta çalışan araç veya aktarım sunucusuz garanti istiyorsan.
