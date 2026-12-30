# claude-exit — Claude Code oturumlarını yedekleme ve kurulumu kaldırma betikleri

**Repo:** https://github.com/0xSero/claude-exit · **Dil:** Shell · **Lisans:** MIT

## Ne işe yarar?
claude-exit, Claude Code konuşmalarını ve ayarlarını yedekleyip programı bilgisayardan kaldırmak için yazılmış üç Bash betiğidir. İlki arşiv oluşturur, ikincisi Claude dosyalarını siler, üçüncüsü yedeği geri yükler. Yerel konuşmaların varsayılan 30 günlük süreden sonra silinmesini de ertelemeye çalışır. Şu anki sürümde yedek ve önizleme hataları bulunduğu için körlemesine kullanılmamalı.

## Kullanım alanları
- Claude Code geçmişini yeni bilgisayara taşımayı incelemek.
- `.claude` dışında kalan ayar dosyasını yedeklemek.
- Kaldırılacak dosyaların listesini çıkarmak.
- Kendi yedekleme betiğine örnek almak.

## Avantajlar
- **Ana dizin dışını da hatırlar:** `~/.claude.json` kapsanıyor.
- **Bütünlük denetimi:** dosya sayısı ve sağlama toplamı karşılaştırılıyor.
- **Şifreleme seçeneği:** arşiv GPG ile korunabiliyor.
- **Kısa ve okunabilir;** ağ isteği yalnız senin istediğin kopyalama için, lisans MIT.

## Dezavantajlar
- **Yedek eksik olabilir:** bekleyen düzeltme; hook, görev, iş ve bazı Claude Desktop oturumlarının arşive girmediğini bildiriyor, kaldırma betiği ise bu klasörleri silebiliyor ([PR #4](https://github.com/0xSero/claude-exit/pull/4)).
- **Önerilen önizleme çalışmıyor:** `purge.sh --dry-run` tek başına hata veriyor; kod yine `--yes` istiyor. Bunu kaynakta doğruladık.
- **Yanlış süreci kapatabilir:** aynı PR, komutunda "anthropic" geçen başka programların da hedef olabildiğini söylüyor.
- **Arşivde sır bulunabilir:** dosya izinlerini ve şifrelemeyi kendin kontrol et.
- **Windows ana dalda doğrudan desteklenmiyor;** macOS'ta ek araç gerekebilir. Bakım 10 Aralık'ta durmuş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **458** · Fork: **40** · Açık issue/PR: **5** · Son commit: [2026-12-10](https://github.com/0xSero/claude-exit/commit/48e51211b2bf0f2de98e5ab570a97e9818bc3353) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/0xSero/claude-exit)
- Değerlendirme (2026-12-30): **durgun ve riskli** — 10 Aralık 2026'da açıldı, aynı gün son kez değişti. Kod ve açık PR'lar incelendi, silme betiği çalıştırılmadı.

## Best practices
- **Senaryo:** Yedek → **Nasıl kullanılır:** Önce bütün `~/.claude`, `~/.claude.json` ve Claude Desktop klasörlerini genel bir yedekleme aracıyla kopyala.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** Kopyayı ayrı kullanıcıda aç, eski bir oturumu ve özel ayarlarını tek tek bul.
- **Senaryo:** Kaldırma → **Nasıl kullanılır:** PR #4 birleşene kadar `purge.sh` yerine Claude'un kendi kaldırma yolunu kullan.

## Alternatifler
- **Time Machine** — Mac'in bütününü geri dönülebilir biçimde yedekleyeceksen.
- **restic** — Şifreli ve düzenli klasör yedeği istiyorsan.
- **Elle kopyalama** — Yalnız konuşma ve ayar dosyalarını taşıyacaksan.

## Karar özeti
- ✅ **Kullan:** Betikleri okuyup yalnız yedekleme mantığını örnek alacak ve sonucu ayrıca doğrulayacaksan.
- ❌ **Kullanma:** Tek kopyan buysa, güvenli önizleme bekliyorsan veya silme işlemini denetlemeden çalıştıracaksan.
