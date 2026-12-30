# design-hillclimb — Arayüz değişikliklerini bağımsız model puanlarıyla sınayan ajan becerisi

**Repo:** https://github.com/amElnagdy/design-hillclimb · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
design-hillclimb, tek arayüz ekranını farklı yapay zekâ modellerine puanlatıp adım adım iyileştiren ajan becerisidir. Kodlayan ajan kendi işini puanlayamaz. Üç hakem yalnız ekran görüntüsünü ve tasarım hedefini görür; yeni sürüm kaybederse değişiklik geri alınır. İstersen dosya değiştirmeden yalnız eleştiri raporu alabilirsin.

## Kullanım alanları
- Fiyat sayfasındaki dikkat sırasını düzeltmek.
- Ayarlar ekranı için bağımsız görüş almak.
- Yeni ve eski tasarımı kör karşılaştırmak.
- Kod değiştirmeden arayüz denetimi yapmak.

## Avantajlar
- **Çıkar çatışmasını azaltır:** kodu yazan model hakem olamıyor.
- **Puan oynaklığını ölçer:** ilk ekran iki kez değerlendiriliyor.
- **Yalnız iyi görünmek yetmez:** çoğunluk yeni sürümü seçmeli ve puan anlamlı düşmemeli.
- **Geri alınabilir** ve MIT lisanslı.

## Dezavantajlar
- **Çok çağrı harcar:** üç hakemle başlangıç ve dört tur 30 değerlendirme demek.
- **Model beğenisi kullanıcı sonucu değildir:** satış, hata oranı veya öğrenme kolaylığını kanıtlamaz.
- **Ekran görüntüsü dış modellere gider;** müşteri verisini gizlemelisin.
- **Resimdeki metin hakemi yönlendirebilir:** istem enjeksiyonuna karşı uyarı PR #1'de bekliyor.
- **Klavye ve hareket sonradan ayrıca denenmeli;** bakım 12 Aralık'ta durmuş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **267** · Fork: **22** · Açık issue/PR: **1** · Son commit: [2026-12-12](https://github.com/amElnagdy/design-hillclimb/commit/b339976333ea47fb85fc8483bb823443a765912c) · Son sürüm: yok · Son push: 2026-12-12 · Arşiv: hayır · [GitHub](https://github.com/amElnagdy/design-hillclimb)
- Değerlendirme (2026-12-30): **durgun** — 12 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, hakem turu çalıştırılmadı.

## Best practices
- **Senaryo:** Düşük bütçe → **Nasıl kullanılır:** Önce "report only" iste, üç hakemin ortak bulduğu tek sorunu elle düzelt.
- **Senaryo:** Adil karşılaştırma → **Nasıl kullanılır:** Her turda aynı sahte veri, dil, pencere ve hata durumunu kullan.
- **Senaryo:** Son karar → **Nasıl kullanılır:** Kazanan ekranı en az beş gerçek kullanıcıyla ve yalnız klavyeyle dene.

## Alternatifler
- **impeccable** — Ajanın bilinen tasarım hatalarını daha az çağrıyla bulmasını istiyorsan.
- **axe-core** — Erişilebilirlik için tekrarlanabilir denetim arıyorsan.
- **Kullanıcı testi** — Tasarımın gerçekten işe yarayıp yaramadığını öğreneceksen.

## Karar özeti
- ✅ **Kullan:** Tek önemli ekranı bütçeli biçimde farklı modellerin eleştirisiyle geliştireceksen.
- ❌ **Kullanma:** Ekran gizliyse, gerçek kullanıcı kanıtı gerekiyorsa veya otuz model çağrısı pahalıysa.
