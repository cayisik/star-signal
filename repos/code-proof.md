# code-proof — Lean 4 ile program davranışını inceleyen doğrulama araçları

**Repo:** https://github.com/facebookresearch/code-proof · **Dil:** Lean · **Lisans:** Apache-2.0 metni + "ML modeli geliştirmek için değildir" notu

## Ne işe yarar?
code-proof, Meta araştırma ekibinin kod hatalarını Lean 4 ile aramak için hazırladığı ajan becerisidir. Üç yol sunar: `breeze` birkaç işlevi dakikalar içinde modelleyip hata arar, `flight` birden çok işlev ve protokolü inceler, `cert` ise C kodunda belirli hataların olmadığını ispatlamaya çalışır. Bulunan karşı örnek gerçek kodda yeniden çalıştırılır.

## Kullanım alanları
- Bir işlevin açıklamasına uyup uymadığını denetlemek.
- Kuyruk veya önbellekte sıra ve sınır hatası aramak.
- C kitaplığındaki tanımsız davranışı araştırmak.
- Kod incelemesinde kanıtın sınırını yazmak.

## Avantajlar
- **Hata iddiası sınanıyor:** karşı örnek gerçek programda tekrarlanmazsa hata sayılmıyor.
- **Üç derinlik:** dakikalık denetim ile haftalık ispat aynı şey gibi sunulmuyor.
- **Sadeleştirmeler görünür:** `LEDGER.md` hangi ayrıntının dışarıda kaldığını kaydediyor.
- **Çok ajanla kullanılabilir;** Claude Code, Codex, Pi, Cursor ve diğerleri için kurulum var.

## Dezavantajlar
- **"Kanıtlandı" bütün kod güvenli demek değil:** breeze ve flight sonucu, kurulan modelin doğruluğuyla sınırlı.
- **Cert çok dar:** yalnız C ve Linux x86-64; taşma, sonsuz döngü ve bazı eşzamanlılık sorunları kapsam dışında.
- **Uzun sürebilir:** flight ve cert günler veya haftalar istiyor.
- **Dil destekleri eksik:** 15 dil örneği tam dil tanımı değil, gerektikçe genişletiliyor.
- **Lisans notu belirsiz:** dosyanın başındaki makine öğrenmesi kısıtının hukuki etkisi soruluyor, yanıt yok ([#4](https://github.com/facebookresearch/code-proof/issues/4)).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **568** · Fork: **38** · Açık issue/PR: **1** · Son commit: [2026-12-18](https://github.com/facebookresearch/code-proof/commit/a9855841611852b50c570ee90a2f27e60556946c) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/facebookresearch/code-proof)
- Değerlendirme (2026-12-30): **araştırma projesi** — 9 Aralık 2026'da açıldı, son değişiklik 18 Aralık. Belgeler ve lisans incelendi, ispat çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `breeze` ile küçük, yan etkisiz bir işlev seç ve beklenen davranışı tek cümleyle yaz.
- **Senaryo:** Hata bulunduğunda → **Nasıl kullanılır:** Karşı örneği normal teste çevir; düzeltmeden önce başarısız olduğunu gör.
- **Senaryo:** Rapor → **Nasıl kullanılır:** Kullanılan yolu, varsayımları ve denetlenmeyen durumları sonuçla birlikte yaz.

## Alternatifler
- **anneal** — Özellikle Rust ve `unsafe` kodu için ispat istiyorsan.
- **Hypothesis** — Python'da rastgele girdilerle hızlı test yetiyorsa.
- **Frama-C** — Olgun bir C doğrulama ortamı ve sözleşme dili arıyorsan.

## Karar özeti
- ✅ **Kullan:** Net tanımlı bir davranışta gizli hata arıyor ve ispatın sınırlarını okuyabiliyorsan.
- ❌ **Kullanma:** Bütün uygulamaya otomatik güvenlik mührü, hızlı C ispatı veya tartışmasız standart lisans gerekiyorsa.
