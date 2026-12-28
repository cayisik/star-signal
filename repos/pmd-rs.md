# pmd-rs — Markdown belgelerini sayfa düzeni doğrulanabilen PMD dosyalarına dönüştüren Rust araçları

**Repo:** https://github.com/portable-markdown/pmd-rs · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
pmd-rs, Portable Markdown biçiminin referans uygulamasıdır. Sayfa düzenini belgeye kaydedebilir ve PDF ya da SVG üretmeden önce içerikle hâlâ uyumlu olduğunu denetleyebilirsiniz.

## Kullanım alanları
- Sürüm notlarını PDF olarak dağıtmak.
- Form şablonundan kişiye özel belge üretmek.
- Web önizlemesi için her sayfayı SVG olarak almak.

## Avantajlar
- Ayrıştırıcı harici bağımlılık gerektirmez.
- WebAssembly modülü aynı kodu tarayıcıya taşır.
- Yazma yarıda kalırsa eski çıktı korunur.

## Dezavantajlar
- PMD daha katı sözdizimi kullanır. Kaynağın biçimlendirmesi değişebilir.
- Test örnekleri ayrı bir Git alt modülündedir.
- `--as-recorded` güncelliğini yitirmiş bir düzeni denetlemeden çizebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **508** · Fork: **22** · Açık issue/PR: **4** · Son commit: [2026-12-23](https://github.com/portable-markdown/pmd-rs/commit/19c7a36d85b435e87b32398a389c2f27dcedbf6c) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/portable-markdown/pmd-rs)
- Değerlendirme (2026-12-28): Aktif. GitHub sürümü yayımlanmadığından tekrarlanabilir derlemeler için commit sabitleyin.

## Best practices
- **Senaryo:** Dönüşüm → **Nasıl kullanılır:** `pmd compile notes.md notes.pmd` sonrasında dipnotları karşılaştırın.
- **Senaryo:** Yayın → **Nasıl kullanılır:** PDF üretmeden önce `pmd check notes.pmd` çalıştırın.
- **Senaryo:** Form → **Nasıl kullanılır:** `fill` çıktısını ayrı dosyaya yazıp şablonu koruyun.

## Alternatifler
- **Pandoc** — çok sayıda belge biçimi arasında dönüşüm için.
- **Typst** — özel dizgi kuralları için.
- **WeasyPrint** — HTML ve CSS ile PDF üretmek için.

## Karar özeti
- ✅ **Kullan:** Belgeyle birlikte kaydedilen sayfa düzenini doğrulamak istiyorsan.
- ❌ **Kullanma:** Markdown kaynağının birebir korunması gerekiyorsa.
