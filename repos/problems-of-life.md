# problems-of-life — Bilimsel sorularda hesapları kaynaklardan ayıran araştırma asistanı

**Repo:** https://github.com/tinyhumansai/problems-of-life · **Dil:** TypeScript · **Lisans:** GPL-3.0

## Ne işe yarar?
Problems of Life, ajanın bilimsel bir sorudaki hesapları `totum` programıyla kontrol etmesini sağlar. Cevabı üçe ayırır: denetlenen hesap, kaynaktan alınan bilgi ve bilinmeyen kısım. Kişisel çalışmayı yerelde tutar; istersen açık bir probleme cevap göndermene de yardım eder.

## Kullanım alanları
- Fizik hesabının adımlarını kontrol etmek.
- Bilimsel makale ve klinik kayıt aramak.
- Büyük soruyu küçük iddialara ayırmak.
- Açık bir biçimsel probleme cevap yazmak.

## Avantajlar
- **Cevabı dürüstçe böler:** hesaplanan ve yalnız kaynakta yazan bilgi karışmıyor.
- **Hatalı satırı gösterir:** totum hangi iddianın geçmediğini belirtiyor.
- **Araştırma kaynakları bağlı:** Europe PMC, OpenAlex, arXiv ve ClinicalTrials.gov aranabiliyor.
- **Göndermeden önce sorar:** özel defter kendiliğinden yayımlanmıyor.

## Dezavantajlar
- **Hesap doğru olsa da varsayım yanlış olabilir:** denetim deney veya tıbbi öneri yerine geçmez.
- **Yayımlanan bazı hedefler hatalı bildirilmiş:** bir hedefin kendi örneğinde yanlış olduğu karşı örnekle anlatılıyor ([#97](https://github.com/tinyhumansai/problems-of-life/issues/97)).
- **Yaklaşık 20 eski problem kanıtlanamıyor:** sürüm değişince sabitlenmiş ifadeler uyumsuz kalmış (#76).
- **Kripto tarafına dikkat:** depo bir topluluk tokenini tanıyor, tahmin piyasası planlıyor; yeni sözleşmeler denetlenmemiş ve yayımlanmamış.
- **GPL-3.0 koşulları:** kodu dağıtılan ürününe katarken kaynak paylaşma yükümlülüğünü kontrol et.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **34** · Fork: **57** · Açık issue/PR: **13** · Son commit: [2026-12-30](https://github.com/tinyhumansai/problems-of-life/commit/a534850aa1f4c90e9d481fddda85041e4fa37e73) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/tinyhumansai/problems-of-life)
- Değerlendirme (2026-12-30): **etkin** — son değişiklik 29 Aralık 2026'da, resmî sürüm yok. Belgeler ve kayıtlar incelendi, problem çözdürülmedi.

## Best practices
- **Senaryo:** İlk soru → **Nasıl kullanılır:** Sonucu bildiğin basit bir hız hesabını sor ve birimleri kontrol et.
- **Senaryo:** Araştırma → **Nasıl kullanılır:** `Sourced` bölümündeki her önemli iddiayı özgün makalede aç.
- **Senaryo:** Açık problem → **Nasıl kullanılır:** Uğraşmadan önce hedef kimliğini açık kayıtlarda ara; hatalı tanım olabilir.

## Alternatifler
- **Lean** — Daha olgun bir sistemle biçimsel matematik kanıtı yazacaksan.
- **Jupyter** — Hesabı ve grafiği kendi yazdığın kodla inceleyeceksen.
- **Zotero** — Makale toplama ve kaynakça düzenleme yeterliyse.

## Karar özeti
- ✅ **Kullan:** Bilimsel cevapta hesaplanan, kaynaktan alınan ve bilinmeyen kısımları ayrı görmek istiyorsan.
- ❌ **Kullanma:** Tıbbi karar, deneysel kanıt veya yatırım fikri arıyorsan.
