# anneal — Rust kodunun davranışını Lean 4 ile doğrulama

**Repo:** https://github.com/google/anneal · **Dil:** Lean · **Lisans:** BSD-2-Clause, Apache-2.0 veya MIT (seçimlik)

## Ne işe yarar?
Anneal, Google'ın Rust kodu için geliştirdiği biçimsel doğrulama aracıdır. Kodunu, beklenen davranışın tanımını ve bu tanımın ispatını birlikte denetler. Sonunda neyin kanıtlandığını, neyin varsayıldığını ve neyin tutmadığını ayıran bir rapor verir. Asıl hedefi, derleyicinin denetleyemediği `unsafe` Rust kodudur; ispatlar Lean 4 ile yazılır.

## Kullanım alanları
- `unsafe` işlevlerin güvenlik koşullarını makineye denetletmek.
- Bölme veya dizin erişimi gibi sınır davranışlarını kesin tanımlamak.
- Kod değişince eski ispatın hâlâ geçerli olduğunu görmek.
- Kütüphane incelemesinde hangi varsayımlara güvenildiğini belgelemek.
- Biçimsel doğrulama öğrenmek veya araştırmak.

## Avantajlar
- **Varsayımlar gizlenmez:** rapor kanıtlanan ile kabul edilen kısmı ayırır.
- **Bellek güvenliğinin ötesi:** kendi davranış kurallarını da ifade edebilirsin.
- **İspatı bulan ile denetleyen ayrı:** hatalı bir ispat betiği doğrulamayı bozar, ama yanlış sonucu çekirdekten geçirememesi hedeflenir.
- **Kendi modeli de sınanıyor:** Miri ve `rustc` ile farklılık testleri ve mutasyon testleri var.
- **Ajan becerileri:** şartname yazma ve ispat büyütme için hazır yönergeler bulunuyor.

## Dezavantajlar
- **Alfa sürüm:** README, doğruluk için güvenilir hakem olmadığını, hata bulmada yararlı olduğunu açıkça yazıyor.
- **Lean bilgisi gerekir:** şartnameler şimdilik Rust dosyasında değil, ayrı Lean modüllerinde.
- **Kapsam sınırlı:** ham işaretçi ve dilim desteği deneysel; evrensel karşılık ispatları işaretçisiz temel profili kapsıyor.
- **Rust dışı kod denetlenmez:** FFI ve satır içi assembly varsayım olarak yazılmalı.
- **Yanlış şartname yanlış güven verir:** tanımlamadığın davranış ispatın dışında kalır.
- **Düzenli sürüm yok:** GitHub'daki son sürüm bir CI motoru etiketi.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **4.924** · Fork: **167** · Açık issue/PR: **563** · Son commit: [2026-12-22](https://github.com/google/anneal/commit/67c96c46aa870c93d8bb0d4df4c82c163db879af) · Son sürüm: [ci-engine-36e62be82a5c](https://github.com/google/anneal/releases/tag/ci-engine-36e62be82a5c) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/google/anneal)
- Değerlendirme (2026-12-30): **aktif araştırma** — 24 Kasım 2026'da açıldı; açık PR'ların çoğu ispat kapsamını genişletiyor. Ana dalda son değişiklik 22 Aralık. Belgeler incelendi, ispat çalıştırılmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Tek, küçük ve işaretçisiz bir işlev seç; önce yanlış şartname verip aracın reddettiğini gör.
- **Senaryo:** Kod inceleme → **Nasıl kullanılır:** Rapordaki her varsayımın yanına onu kimin, nasıl sağladığını yaz.
- **Senaryo:** `unsafe` kütüphane → **Nasıl kullanılır:** Anneal'ı Miri, fuzz testi ve insan incelemesinin yerine değil yanına koy.
- **Senaryo:** Sürekli denetim → **Nasıl kullanılır:** Kaynak commit'ini ve Rust/Lean sürümlerini sabitle; araç değişince ispatları yeniden denetle.

## Alternatifler
- **Kani** — Lean yazmadan sınırlı model denetimi istiyorsan.
- **Verus** — Şartnameyi Rust kodunun içinde yazmak istiyorsan.
- **Miri** — Çalışan testlerdeki tanımsız davranışı bulmak yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Lean bilen bir ekipte küçük ve kritik bir Rust işlevini derinlemesine inceliyorsan.
- ❌ **Kullanma:** Otomatik güvenlik onayı, hızlı kurulum veya tüm Rust özelliklerini kapsayan olgun bir araç arıyorsan.
