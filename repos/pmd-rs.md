# pmd-rs — Markdown belgelerini sayfa düzeni doğrulanabilen PMD dosyalarına dönüştüren Rust araçları

**Repo:** https://github.com/portable-markdown/pmd-rs · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
pmd-rs, Portable Markdown (PMD) adlı belge biçiminin Rust ile yazılmış ana aracıdır. PMD, okunabilir metnin yanında sayfaların tam yerleşimini de saklayabilir. Araç Markdown'ı bu biçime çevirir, yerleşimin metinle hâlâ uyuştuğunu denetler ve PDF veya SVG üretir. Form alanı doldurma ve tablo hesaplarını yenileme komutları da var.

## Kullanım alanları
- Not veya kılavuzu tekrar üretilebilir PDF'ye çevirmek.
- Belgenin son değişiklikten sonra kaydığını yakalamak.
- Form şablonunu komut satırından doldurmak.
- Tarayıcıda sayfaları SVG olarak göstermek.

## Avantajlar
- **Uyumsuz yerleşimi engeller:** metin değişmiş ama kayıtlı sayfa eskiyse normal çıktı üretmez.
- **Tek kaynak:** metin ve sayfa düzeni aynı okunabilir dosyada kalabilir.
- **Güvenli yazma:** işlem yarım kalırsa önceki dosya korunuyor.
- **Her yerde kullanılabilir:** komut satırı ve WebAssembly aynı çekirdeği paylaşıyor; lisans MIT.

## Dezavantajlar
- **Markdown'dan daha katı:** HTML ve bazı yazımlar düz metne dönüşür; kaynağın biçimi değişir.
- **Dil desteği eksik:** yerleşik yazı tipleri `œ` gibi harfler için belgeyi reddedebiliyor ([#7](https://github.com/portable-markdown/pmd-rs/issues/7)); Çince, Japonca ve Korece yazı tipi yok.
- **Matematik çizimi tamamlanmamış;** katkı PR olarak bekliyor.
- **`--as-recorded` denetimi atlar:** eski yerleşimi yeni metin sanabilirsin.
- **Yeni biçim:** alıcının PMD görüntüleyicisi olmayabilir; paylaşımda PDF gerekir. Hazır sürüm yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **512** · Fork: **23** · Açık issue/PR: **5** · Son commit: [2026-12-30](https://github.com/portable-markdown/pmd-rs/commit/049de689500be2c2b7e80f6e6b7f09ac986185f9) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/portable-markdown/pmd-rs)
- Değerlendirme (2026-12-30): **genç, orta tempoda** — 11 Aralık 2026'da açıldı, son değişiklik 23 Aralık. Belgeler ve kayıtlar incelendi, belge derlenmedi.

## Best practices
- **Senaryo:** Türkçe belge → **Nasıl kullanılır:** ğ, ı, İ, ş ve tabloları içeren kısa dosyayı çevir, PDF'yi gözle kontrol et.
- **Senaryo:** Yayın → **Nasıl kullanılır:** PDF'den hemen önce `pmd check` çalıştır; `--as-recorded` seçeneğini otomasyonda kullanma.
- **Senaryo:** Form → **Nasıl kullanılır:** Şablonun üstüne yazma, doldurulmuş kopyayı ayrı dosyaya çıkar.

## Alternatifler
- **Pandoc** — Word, HTML ve çok sayıda biçim arasında çeviri yapacaksan.
- **Typst** — Güçlü sayfa tasarımı ve matematik istiyorsan.
- **WeasyPrint** — Belgen zaten HTML ve CSS ise.

## Karar özeti
- ✅ **Kullan:** Metin ile sayfa yerleşiminin birlikte saklanıp denetlenmesi senin için önemliyse.
- ❌ **Kullanma:** Herkesin tanıdığı düzenlenebilir biçim, olgun matematik veya bütün diller için hazır yazı tipi gerekiyorsa.
