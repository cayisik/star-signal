# fast-justify — Web metnini paragrafın tamamını hesaba katarak iki yana yaslayan TypeScript kitaplığı

**Repo:** https://github.com/aidenybai/fast-justify · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
fast-justify, metnin satırlarını gazete veya kitap gibi iki yana yaslarken satır sonlarını hesaplayan TypeScript kitaplığıdır. Her satırı ayrı doldurmak yerine bütün paragrafa bakar. Metni ekrana çizmez; harf genişliklerini sen verirsin, kitaplık nereden bölüneceğini söyler.

## Kullanım alanları
- Canvas üzerinde düzgün paragraf çizmek.
- PDF veya dergi aracı yapmak.
- Uzun metindeki büyük boşlukları azaltmak.
- Satır bölme yöntemlerini karşılaştırmak.

## Avantajlar
- **Paragrafın tamamına bakar:** Knuth–Plass yöntemi satır aralarını daha dengeli dağıtmayı amaçlar.
- **Çizim aracından bağımsız:** Canvas, SVG veya başka sistemle kullanılabilir.
- **Heceleme eklenebilir:** İngilizce için hazır modül var.
- **MIT lisanslı** ve küçük bir işi hedefliyor.

## Dezavantajlar
- **Türkçe heceleme hazır değil:** kendi heceleme işlevini vermezsen satırlar kaba bölünebilir.
- **Ölçme ve çizme senin işin:** tek satırlık CSS çözümü değildir.
- **Yazı yönü sınırlı:** yalnız soldan sağa metin var; Arapça, İbranice ve CJK için uygun değil.
- **Bitişik harfler kapatılmalı:** `fi` gibi ligatürler ölçü ile çizimi uyuşmaz yapabilir.
- **Çok erken sürüm:** 0.0.7'de arayüz değişebilir; 11 Aralık'tan beri güncelleme yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **170** · Fork: **1** · Açık issue/PR: **0** · Son commit: [2026-12-11](https://github.com/aidenybai/fast-justify/commit/ef16eda0ed3bd560efb8972b6b5d351a301267a9) · Son sürüm: [fast-justify@0.0.7](https://github.com/aidenybai/fast-justify/releases/tag/fast-justify%400.0.7) (2026-12-11) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/aidenybai/fast-justify)
- Değerlendirme (2026-12-30): **durgun** — son değişiklik 11 Aralık 2026'da. Belgeler incelendi, paragraf veya hız testi yapılmadı.

## Best practices
- **Senaryo:** İlk test → **Nasıl kullanılır:** Aynı yazı tipi ve genişlikte CSS `justify` ile kitaplığın sonucunu yan yana koy.
- **Senaryo:** Türkçe → **Nasıl kullanılır:** Kendi heceleme işlevini ekleyip uzun ve bileşik sözcükleri dene.
- **Senaryo:** Canvas → **Nasıl kullanılır:** Ölçerken ve çizerken aynı yazı tipi, ağırlık ve ligatür ayarını kullan.

## Alternatifler
- **CSS `text-wrap: pretty`** — Normal web sayfasında daha iyi satır sonu yeterliyse.
- **Pretext** — Metin ölçme ve satır düzeni için daha geniş bir yol istiyorsan.
- **Typst** — Amacın doğrudan düzgün PDF belgesi hazırlamaksa.

## Karar özeti
- ✅ **Kullan:** Kendi metin çizim sistemini yazıyor ve soldan sağa paragrafı dengeli yaslamak istiyorsan.
- ❌ **Kullanma:** Hazır web sayfası stili, sağdan sola yazı veya kutudan Türkçe heceleme bekliyorsan.
