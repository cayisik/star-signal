# Slop Sans — İngilizce klişelerin altını yazarken çizen yazı tipi

**Repo:** https://github.com/context-dot-dev/slopsans · **Dil:** Python · **Lisans:** Font SIL OFL, kod için belirtilmemiş

## Ne işe yarar?
Slop Sans belirli sözcük dizilerini OpenType kurallarıyla tanıyıp altlarını çizer. Tarayıcı editöründe işaretlenen ifadeyi bağlam içinde okuyup değiştirmeye siz karar verirsiniz.

## Kullanım alanları
- Bülten girişindeki klişeleri bulmak.
- Markdown taslağını gözden geçirmek.
- Yazı atölyesinde kalıp ifadeleri göstermek.
- Web editörüne görsel uyarı eklemek.

## Avantajlar
- Yazı tipi tek başına model gerektirmez.
- Editör metni tarayıcıda tutar.
- Çevrimdışı editör de bulunur.
- Taslakları dosya olarak indirebilirsiniz.

## Dezavantajlar
- Kalıp eşleşmesi yazarı belirleyemez.
- Uygulamanın bağlamsal OpenType seçeneklerini desteklemesi gerekir.
- İngilizce test sonuçları Türkçe için ölçüt sunmaz.
- Editörün pasaj kontrolü en az 45 kelimelik metinlerin ilk 160 kelimesiyle sınırlıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **734** · Fork: **23** · Açık issue/PR: **5** · Son commit: [2026-12-24](https://github.com/context-dot-dev/slopsans/commit/af4222c3fc2cca9315d18497eb586ce90ff28d8c) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/context-dot-dev/slopsans)
- Değerlendirme (2026-12-27): aktif. Test kümesinin bir kısmı kuralları geliştirmekte de kullanılmış.

## Best practices
- **Senaryo:** Kurulum testi → **Nasıl kullanılır:** “Let that sink in” yazıp alt çizginin göründüğünü kontrol edin.
- **Senaryo:** Uzun yazı → **Nasıl kullanılır:** Pasaj kontrolü için metni 45–160 kelimelik bölümlerde inceleyin.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Dosyayı dışa aktarıp son okumayı yayın fontuyla yapın.

## Alternatifler
- **LanguageTool** — yazım ve dil bilgisi denetimi için.
- **Vale** — ekibe özel yazım kurallarını CI içinde uygulamak için.

## Karar özeti
- ✅ **Kullan:** İngilizce taslakta klişeleri yazarken görmek istiyorsan.
- ❌ **Kullanma:** Bir metni kimin yazdığını kanıtlamak veya Türkçe dil bilgisi denetlemek istiyorsan.
