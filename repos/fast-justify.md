# fast-justify — Web metnini paragrafın tamamını hesaba katarak iki yana yaslayan TypeScript kitaplığı

**Repo:** https://github.com/aidenybai/fast-justify · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
fast-justify, Knuth–Plass algoritmasıyla bir paragrafın satır sonlarını birlikte seçer. Uygulamanız sözcükleri ölçer ve dönen harf ve sözcük aralıklarıyla satırları çizer.

## Kullanım alanları
- Dar haber sütunlarında aşırı boşlukları azaltmak.
- Büyük baş harfin çevresine metin yerleştirmek.
- E-kitap okuyucusunda sütun genişliğini değiştirmek.

## Avantajlar
- Genişlik değişince hazırlanmış ölçümler yeniden kullanılabilir.
- Her satır farklı genişlik alabilir.
- İsteğe bağlı heceleme ve optik kenar hizalama sunar.

## Dezavantajlar
- Ölçüm ve çizim kodunu uygulama sağlar.
- Yazı tipi değişince ölçümleri yenilemek gerekir.
- Satırları ayrı bloklara bölmek metin seçimini zorlaştırabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **170** · Fork: **1** · Açık issue/PR: **0** · Son commit: [2026-12-11](https://github.com/aidenybai/fast-justify/commit/ef16eda0ed3bd560efb8972b6b5d351a301267a9) · Son sürüm: [fast-justify@0.0.7](https://github.com/aidenybai/fast-justify/releases/tag/fast-justify%400.0.7) (2026-12-11) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/aidenybai/fast-justify)
- Değerlendirme (2026-12-28): Aktif, erken 0.0.x sürümlerinde.

## Best practices
- **Senaryo:** Web fontu → **Nasıl kullanılır:** `prepare` çağrısından önce fontun yüklenmesini bekleyin.
- **Senaryo:** Boyut değişimi → **Nasıl kullanılır:** Yeni genişlikle `breakLines` çağrısını yineleyin.
- **Senaryo:** Heceleme → **Nasıl kullanılır:** `getLineText` çıktısına ikinci bir tire eklemeyin.

## Alternatifler
- **CSS text-align** — basit paragraflar için.
- **CSS text-wrap: balance** — kısa başlıkları dengelemek için.
- **Typst** — baskıya yönelik sayfa düzeni için.

## Karar özeti
- ✅ **Kullan:** Web yayınında sözcük aralıklarını ve kırılma noktalarını kendin yönetmek istiyorsan.
- ❌ **Kullanma:** JavaScript olmadan tarayıcının doğal metin akışı gerekiyorsa.
