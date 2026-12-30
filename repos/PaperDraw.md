# PaperDraw — LaTeX makaleleri için şekil ve tablo hazırlayan ajan iş akışı

**Repo:** https://github.com/xzx34/PaperDraw · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
PaperDraw, LaTeX ile yazılan akademik makaleye şekil ve tablo hazırlayan bir ajan iş akışıdır. Makalenin ilk ana şekli için dört ayrı çizer bağımsız taslak yapar, sen birini seçersin. Seçilen taslak düzeltilir, bir kez denetlenir ve makaleye yerleştirilir. Kalan grafik ve tablolar aynı renk ve yazı düzenine uyar. Claude Code ve Codex ile çalışır.

## Kullanım alanları
- Yöntemi anlatan ana şekli hazırlamak.
- Deney sonuçlarını grafik veya tabloya dönüştürmek.
- Bütün makalede ortak renk ve yazı kullanmak.
- Ek bölümündeki dağınık görselleri düzenlemek.
- Farklı modellerin tasarım önerilerini karşılaştırmak.

## Avantajlar
- **Son seçim insanda:** ajan tek tasarımı dayatmak yerine dört seçenek gösteriyor.
- **Makaleyi bütün görür:** şekiller ayrı ayrı güzel olmak yerine birlikte planlanıyor.
- **Görevler ayrılmış:** çizim, kontrol ve yerleştirme farklı çağrılarda yapılıyor.
- **Zevk ayarlanabilir:** renk, yazı ve yoğunluk kurallarını değiştirebilirsin.
- **Apache 2.0 lisanslı.**

## Dezavantajlar
- **Çok model çağrısı:** dört taslak ve düzeltmeler kotayı veya API ücretini artırır.
- **Tek kontrol yetmeyebilir:** yanlış eksen, ters ok veya hatalı sayı gözden kaçabilir.
- **Hazır makale bekler:** yöntem ve sonuçlar belirsizse şekil yalnız belirsizliği süsler.
- **Kurulum ister:** Python 3.10+, Chrome/Chromium ve çalışan LaTeX düzeni gerekir.
- **Tekrar üretim güçleşebilir:** ajan çizimi her çalıştırmada farklı olabilir; veri grafiğinde kaynak kodu saklamak önemli.
- **Dergi kuralı garantisi yok:** yazı boyu, renk ve yapay zekâ bildirim koşullarını sen kontrol etmelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.327** · Fork: **72** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/xzx34/PaperDraw/commit/a35dad39ad33a7f6e1b14fcfeea69d45e2c4a09d) · Son sürüm: [v1.1](https://github.com/xzx34/PaperDraw/releases/tag/v1.1) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/xzx34/PaperDraw)
- Değerlendirme (2026-12-30): **aktif, küçük ekip** — 16 Aralık 2026'da açıldı, 1.1 yayımlandı, son değişiklik 23 Aralık. README incelendi, makale üzerinde denenmedi.

## Best practices
- **Senaryo:** Ana şekil → **Nasıl kullanılır:** Dört taslağı makaledeki gerçek genişlikte ve siyah-beyaz çıktıda karşılaştır.
- **Senaryo:** Deney grafiği → **Nasıl kullanılır:** Her sayıyı ve ekseni özgün CSV ile ikinci bir kişiye kontrol ettir; çizim kodunu da sakla.
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Önce tek şekille dene ve harcamayı ölç, sonra tüm makaleyi planlat.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Temiz bir LaTeX derlemesi yap, şekil atıflarını ve derginin yapay zekâ kuralını kontrol et.

## Alternatifler
- **Matplotlib** — Veri grafiğini kodla ve birebir yeniden üretmek istiyorsan.
- **PGFPlots** — Grafiğin doğrudan LaTeX içinde kalmasını istiyorsan.
- **Inkscape** — Şemayı kendin, tam denetimle çizeceksen.

## Karar özeti
- ✅ **Kullan:** Bitmeye yakın bir LaTeX makalesinde görsel bütünlük istiyor ve taslakları kendin seçeceksen.
- ❌ **Kullanma:** Yalnız bir grafik gerekiyorsa, model ücreti istemiyorsan veya sayıları denetleyecek zamanın yoksa.
