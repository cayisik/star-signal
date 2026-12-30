# fcode — Terminal ve masaüstünde aynı kodlama oturumunu sürdüren Rust aracı

**Repo:** https://github.com/ftooling/fcode · **Dil:** Rust · **Lisans:** AGPL-3.0-or-later

## Ne işe yarar?
fcode, terminal, masaüstü uygulaması ve kod düzenleyicisinden kullanılabilen yerel bir kodlama ajanıdır. Aynı oturumu farklı arayüzlerde sürdürür ve geçmişi bilgisayarında saklar. Kendi API anahtarını veya Ollama gibi yerel model sunucusunu bağlayabilirsin. Değişikliği geri alma, ayrı Git kopyasında deneme ve komutları yalıtma özellikleri vardır.

## Kullanım alanları
- Terminalde başlayan işi masaüstünde incelemek.
- Yerel modelle kod sorusu sormak.
- Riskli değişikliği ayrı çalışma ağacında denemek.
- Büyük işi birkaç ajana paylaştırmak.

## Avantajlar
- **Sınır yoksa durur:** işletim sistemi yalıtımı başlayamazsa komut çalışmıyor.
- **Eski dosyayı ezmemeye çalışır:** okunan satırlar değişmişse düzenleme reddediliyor.
- **Geri alma ve deneme:** `/undo` ile `--worktree=try` var.
- **Çok platform:** Windows, macOS ve Linux; model seçimi geniş.

## Dezavantajlar
- **WSL ve SSH oturumlarında yalıtım yok:** README bunu henüz desteklemediğini söylüyor.
- **Tüm dosya yazımında boşluk:** okunduktan sonra değişen dosyanın ezilmesini engelleme isteği hâlâ açık (#139).
- **Uzun iş yeniden başlamayı bütünüyle sürdüremez:** makine kapanması ve sağlayıcı sınırı desteği isteniyor (#148).
- **Paralel ajan pahalı olabilir** ve aynı işi tekrarlayabilir.
- **İmzalama tamamlanmamış;** Windows dosyasını SHA-256 ile doğrula. AGPL koşullarını ürüne katmadan önce incele.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **362** · Fork: **12** · Açık issue/PR: **36** · Son commit: [2026-12-30](https://github.com/ftooling/fcode/commit/b16c47026ee0a52d87adc940c4e5ae440fe901b3) · Son sürüm: [v1.0.10](https://github.com/ftooling/fcode/releases/tag/v1.0.10) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/ftooling/fcode)
- Değerlendirme (2026-12-30): **çok aktif** — 17 Aralık 2026'da açıldı, 1.0.10 yayımlandı ve 1.1 hazırlanıyor. Belgeler ve kayıtlar incelendi, araç kurulmadı.

## Best practices
- **Senaryo:** İlk iş → **Nasıl kullanılır:** `fcode doctor`, sonra `fcode run --worktree=try` ile küçük bir hata düzelt ve farkı oku.
- **Senaryo:** Uzak makine → **Nasıl kullanılır:** SSH veya WSL'de ayrı kullanıcı ya da kapsayıcı kullan; fcode'un kendi sınırına güvenme.
- **Senaryo:** Paralel iş → **Nasıl kullanılır:** Dosyaları çakışmayan iki görev ver, model maliyetini tek ajanla karşılaştır.

## Alternatifler
- **a0lite** — Daha küçük ve kolay okunur terminal ajanı istiyorsan.
- **Codex CLI** — OpenAI hesabınla daha yerleşik bir araç kullanacaksan.
- **Aider** — Git merkezli basit kod düzenleme yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Aynı kodlama oturumunu birkaç arayüzde, kendi modelinle sürdürmek istiyorsan.
- ❌ **Kullanma:** SSH'ta zorunlu yalıtım, kusursuz uzun oturum veya serbest lisanslı gömülebilir çekirdek gerekiyorsa.
