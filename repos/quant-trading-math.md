# quant-trading-math — Nicel işlem matematiğini Python örnekleriyle öğreten rehber

**Repo:** https://github.com/51bodila/quant-trading-math · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Bu repo, nicel al-sat stratejilerinin temel matematiğini 10 seviyede ve 50 formülde öğretir. Her formül için sade anlam, hesaplı örnek, mülakat sorusu ve test edilmiş bir Python işlevi var. `qtmath-check` komutu günlük getiri dosyanı okuyup sonucun şans olup olamayacağını sorgular. MCP sunucusu ise yapay zekâ ajanının hesabı kafadan değil bu işlevlerle yapmasını sağlar.

## Kullanım alanları
- Nicel analist mülakatına çalışmak.
- Bir geri testin istatistiksel olarak ne kadar zayıf olduğunu görmek.
- Opsiyon fiyatı, Kelly oranı ve riske maruz değeri hesaplamak.
- Claude, Codex veya Cursor'a doğrulanmış finans hesapları vermek.
- Çok sayıda strateji denemenin yarattığı yanılgıyı öğretmek.

## Avantajlar
- **Öğrenme ve kod bir arada:** formülü okuyup aynı işlevi hemen çalıştırabilirsin.
- **Kapsamlı test:** README 152 işlev ve 226 test sayıyor.
- **Hafif:** yalnız numpy ve scipy istiyor, API anahtarı gerekmiyor.
- **Şansı hesaba katar:** `--trials 50` ile en iyi denemeyi seçmenin etkisi düzeltilir.
- **MIT lisanslı.**

## Dezavantajlar
- **Kontrol aracı kandırılabiliyor:** aynı satırlar iki kez verilince karar "umut verici"den "gerçek"e çıkıyor; düzeltme [PR #10](https://github.com/51bodila/quant-trading-math/pull/10)'da bekliyor.
- **Kuyruk riski eksik hesaplanabilir:** aynı PR, 99 sakin gün ve bir %10 kayıpta beklenen kaybın yanlışlıkla %0 çıktığını gösteriyor.
- **Görsel ile kod uyuşmuyor:** formül sayfasındaki yarı ömür hesabı eski ([#4](https://github.com/51bodila/quant-trading-math/issues/4)).
- **Veri hatasını göremez:** geleceğe bakma, unutulan komisyon ve piyasa değişimi kontrol dışı.
- **Bakım yavaş:** 10 Aralık'tan beri ana dal değişmemiş, düzeltmeler PR olarak duruyor.
- **İşlem sistemi değil:** veri çekmez, emir göndermez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **4.212** · Fork: **909** · Açık issue/PR: **9** · Son commit: [2026-12-10](https://github.com/51bodila/quant-trading-math/commit/19e52378e8ac499bd833d51c35bb6efbadf4315c) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/51bodila/quant-trading-math)
- Değerlendirme (2026-12-30): **durgunlaşmış** — 9 Aralık 2026'da açıldı, son değişiklik ertesi gün. Yıldızı yüksek, ama bilinen hesap hataları açık. MCP dosyasının güncel sürümü sözdizimi denetiminden geçti; testler tarafımızdan çalıştırılmadı.

## Best practices
- **Senaryo:** Ders → **Nasıl kullanılır:** Aynı getiriyi `--trials 1` ve `--trials 50` ile çalıştırıp karardaki farkı tartış.
- **Senaryo:** Strateji kontrolü → **Nasıl kullanılır:** Yinelenen satırları temizle, denediğin bütün varyasyonları say ve sonucu ikinci bir kütüphaneyle doğrula.
- **Senaryo:** Kuyruk riski → **Nasıl kullanılır:** PR #10 birleşene kadar geçmiş beklenen kaybı küçük bir örnekte elle hesapla.
- **Senaryo:** Ajan kullanımı → **Nasıl kullanılır:** MCP ile çağrılan işlevi ve birimleri yanıtta göstertip oran ile yüzdeyi karıştırmasını önle.

## Alternatifler
- **QuantStats** — Hazır performans raporu ve grafik istiyorsan.
- **Backtrader** — Stratejiyi geçmiş veriyle simüle etmek istiyorsan.
- **freqtrade** — Kripto için çalışan bot altyapısı arıyorsan.

## Karar özeti
- ✅ **Kullan:** Risk ve strateji matematiğini kodla öğrenmek, sonuçlarını da sorgulayarak kullanmak istiyorsan.
- ❌ **Kullanma:** Gerçek para kararını tek komuta bağlayacaksan veya hazır al-sat botu arıyorsan.
