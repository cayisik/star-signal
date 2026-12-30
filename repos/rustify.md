# rustify — Rust’a taşınan kodu özgün programla karşılaştıran Mac uygulaması

**Repo:** https://github.com/erkamyaman/rustify · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Rustify, var olan işlevi, komut satırı programını veya HTTP sunucusunu Rust'a taşımaya yardım eden masaüstü uygulamasıdır. Önce programın zamanı nerede harcadığını ölçebilir. Sonra seçtiğin yapay zekâ aracına görevi verir; eski ve yeni sürümü aynı girdilerle çalıştırıp sonuçlarını karşılaştırır. Kod kendi çalışma kopyasında kalır.

## Kullanım alanları
- Rust'a taşımanın gerçekten hız kazandırıp kazandırmayacağını ölçmek.
- Küçük komut satırı aracını yeniden yazmak.
- Eski ve yeni API yanıtlarını karşılaştırmak.
- Taşıma görevini ajansız, yalnız planla incelemek.

## Avantajlar
- **Ölçümden başlar:** yavaş bölüm küçükse baştan taşımamayı önerebiliyor.
- **Aynı girdilerle tekrar:** çıktı ve HTTP durum farkını bulabiliyor.
- **Asıl kod ayrı:** ajan başka çalışma kopyasında yazıyor.
- **Yapay zekâsız görev dosyası** hazırlayabilir; lisans MIT.

## Dezavantajlar
- **Eşleşme tam kanıt değildir:** yalnız verdiğin girdiler sınanır.
- **Çalıştırılan programa kendi yetkilerin verilir:** yabancı repoda komut başlatma.
- **İptal eksik:** çalışan iş yükü ve alt süreçleri durdurma kaydı hâlâ açık ([#15](https://github.com/erkamyaman/rustify/issues/15)).
- **Hazır Mac paketi Apple silicon için;** imzalama ve Linux masaüstü testi henüz tamamlanmamış.
- **Pro puanı dış servise ölçüm gönderir;** yalnız ihtiyacın varsa kullan. Kod ajanı ayrıca ücretlenebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **258** · Fork: **29** · Açık issue/PR: **5** · Son commit: [2026-12-27](https://github.com/erkamyaman/rustify/commit/c4d28a24c9056ce149c654444708aeb6792036c5) · Son sürüm: [v0.4.1](https://github.com/erkamyaman/rustify/releases/tag/v0.4.1) (2026-12-23) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/erkamyaman/rustify)
- Değerlendirme (2026-12-30): **aktif, erken aşama** — 17 Aralık 2026'da açıldı, 0.4.1 yayımlandı, son değişiklik 27 Aralık. Belgeler ve kayıtlar incelendi, taşıma yapılmadı.

## Best practices
- **Senaryo:** Karar → **Nasıl kullanılır:** Önce Assess ile gerçek iş yükünü ölç; işlev toplam sürenin %10'uysa bütünü iki kat hızlanmaz.
- **Senaryo:** Komut satırı → **Nasıl kullanılır:** Boş, bozuk, büyük ve Türkçe girdi örneklerini kaydet; hata çıktısını da karşılaştır.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Güvenmediğin depoyu kapsayıcıda çalıştır, ağ ve gizli değişkenleri kapat.

## Alternatifler
- **hyperfine** — Taşımadan önce yalnız iki komutun hızını karşılaştıracaksan.
- **Criterion.rs** — Hazır Rust işlevini ayrıntılı ölçeceksen.
- **Elle küçük geçiş** — Yavaş tek işlevi kendi testlerinle taşıman daha kolaysa.

## Karar özeti
- ✅ **Kullan:** Açık davranış örnekleri olan küçük bir programı Rust'a taşımadan ölçmek ve sonra sınamak istiyorsan.
- ❌ **Kullanma:** Güvenilmeyen kod çalıştıracaksan veya test geçişini bütün davranışın kanıtı sayacaksan.
