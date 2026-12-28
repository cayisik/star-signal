# rustify — Rust’a taşınan kodu özgün programla karşılaştıran Mac uygulaması

**Repo:** https://github.com/erkamyaman/rustify · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Rustify bir fonksiyonu, komut satırı uygulamasını veya HTTP sunucusunu seçtiğiniz kodlama aracına Rust dilinde yeniden yazdırır. Uygulama geçişinde aynı girdileri iki sürümde çalıştırıp sonuçları karşılaştırır.

## Kullanım alanları
- Yavaş bir fonksiyonun taşınmaya değer olup olmadığını ölçmek.
- Bir API’nin örnek yanıtlarını karşılaştırmak.

## Avantajlar
- Assess görünümü zamanın nerede harcandığını gösterir.
- JSON karşılaştırması nesne anahtarlarının sırasını yok sayarken dizi sırasını korur.

## Dezavantajlar
- Hazır Mac paketi Apple Silicon içindir.
- Ajan ve iş yükü kullanıcı yetkileriyle çalışır. Başarılı karşılaştırma yalnızca denenen girdileri kapsar.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **254** · Fork: **29** · Açık issue/PR: **5** · Son commit: [2026-12-27](https://github.com/erkamyaman/rustify/commit/c4d28a24c9056ce149c654444708aeb6792036c5) · Son sürüm: [v0.4.1](https://github.com/erkamyaman/rustify/releases/tag/v0.4.1) (2026-12-23) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/erkamyaman/rustify)
- Değerlendirme (2026-12-28): Sürüm sonrası geliştirme aktif. Üretilen Rust kodunu ayrıca inceleyin.

## Best practices
- **Senaryo:** Profil → **Nasıl kullanılır:** Assess içinde gerçekçi bir iş yükü ölçün.
- **Senaryo:** CLI → **Nasıl kullanılır:** Boş ve hatalı girdileri de kaydedin.
- **Senaryo:** Biçim → **Nasıl kullanılır:** Çıktı boşlukları önemliyse değere göre JSON karşılaştırmasını kapatın.

## Alternatifler
- **Criterion.rs** — Rust fonksiyonlarını ölçmek için.
- **hyperfine** — iki komutun çalışma sürelerini karşılaştırmak için.

## Karar özeti
- ✅ **Kullan:** Tekrarlanabilir örneklerle bir Rust geçişini sınayacaksan.
- ❌ **Kullanma:** Test eşleşmesini tüm davranışların korunduğuna kanıt sayman gerekiyorsa.
