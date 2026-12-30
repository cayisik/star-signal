# design-hillclimb — Arayüz değişikliklerini bağımsız model puanlarıyla sınayan ajan becerisi

**Repo:** https://github.com/amElnagdy/design-hillclimb · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
design-hillclimb, tek arayüz ekranını farklı yapay zekâ modellerine puanlatıp adım adım iyileştiren ajan becerisidir. Kodlayan ajan kendi işini puanlayamaz. Üç hakem yalnız ekran görüntüsünü ve tasarım hedefini görür; yeni sürüm kaybederse değişiklik geri alınır. İstersen dosya değiştirmeden yalnız eleştiri raporu alabilirsin.

Tur başlamadan üç ile beş ölçüt seçilir ve sonuna kadar değiştirilmez. Örneğin "fiyat ilk bakışta anlaşılıyor mu?" gibi bir soru kullanılır. İlk ekran iki kez puanlanır; aynı hakem aynı resme 7 ve 8 verebiliyorsa bir puanlık oynama gerçek iyileşme sayılmaz. Sonraki turda eski ve yeni ekran etiketsiz, karışık sırayla gösterilir.

Yeni ekranın kalması için iki şart vardır: hakemlerin çoğu onu seçmeli ve hiçbir puan gürültü sınırından fazla düşmemeli. Kaybeden değişiklik üst üste yamanmaz, geri alınır. İki tur boyunca hiçbir şey tutulmazsa süreç durup karar için sana döner.

## Kullanım alanları
- Fiyat sayfasındaki dikkat sırasını düzeltmek.
- Ayarlar ekranı için bağımsız görüş almak.
- Yeni ve eski tasarımı kör karşılaştırmak.
- Kod değiştirmeden arayüz denetimi yapmak.
- Tasarımcının bulunmadığı küçük ekipte ilk eleştiri listesini çıkarmak.
- "Daha modern yap" isteğini ölçülebilir birkaç soruya dönüştürmek.
- Eski ekranın hangi bölümünün korunması gerektiğini anlamak.

## Avantajlar
- **Çıkar çatışmasını azaltır:** kodu yazan model hakem olamıyor.
- **Puan oynaklığını ölçer:** ilk ekran iki kez değerlendiriliyor.
- **Yalnız iyi görünmek yetmez:** çoğunluk yeni sürümü seçmeli ve puan anlamlı düşmemeli.
- **Geri alınabilir** ve MIT lisanslı.
- **Yarım tur kaybolmuyor:** bir hakem yanıt vermezse diğer oylar saklanıyor ve eksik kişi yeniden çağrılıyor. Bütün turun parası boşa gitmiyor.
- **Elle kullanım yolu var:** otomatik bağlantı kurmak istemezsen araç hakem klasörleri hazırlıyor, sonuçları sen toplayıp hesaplatıyorsun.
- **Karar geçmişi okunuyor:** "üçüncü turda ne oldu?" sorusuna kayıtlı puan ve cümlelerle dönebiliyorsun; ekran görüntüsü tek başına kalmıyor.
- **Kesin sınırlar yazılmış:** ajan boş kalan hakem yerine kendisi puan veremiyor ve seçmediğin modeli sessizce ekleyemiyor.

## Dezavantajlar
- **Çok çağrı harcar:** üç hakemle başlangıç ve dört tur 30 değerlendirme demek.
- **Model beğenisi kullanıcı sonucu değildir:** satış, hata oranı veya öğrenme kolaylığını kanıtlamaz.
- **Ekran görüntüsü dış modellere gider;** müşteri verisini gizlemelisin.
- **Resimdeki metin hakemi yönlendirebilir:** istem enjeksiyonuna karşı uyarı PR #1'de bekliyor.
- **Klavye ve hareket sonradan ayrıca denenmeli;** bakım 12 Aralık'ta durmuş.
- **Üç model aynı alışkanlığı taşıyabilir:** farklı şirketlerden olsalar bile kart, boşluk ve büyük başlık gibi yaygın görünümü ödüllendirebilirler.
- **Tek ekran bütün ürünü anlatmaz:** ödeme sayfası daha yüksek puan alırken önceki adımla tutarlılığı bozulabilir. Akışı ayrıca kontrol etmelisin.
- **Dokuz puan hedefi yanıltıcı olabilir:** hedefe ulaşmak için kullanıcıya gereken yoğun bilgi sadeleştirilip gizlenebilir.
- **Örnek veri sonucu değiştirir:** kısa isimlerle güzel duran sayfa, gerçek adlar ve hata iletileriyle dağılabilir; hakem yalnız gösterdiğini görür.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **267** · Fork: **22** · Açık issue/PR: **1** · Son commit: [2026-12-12](https://github.com/amElnagdy/design-hillclimb/commit/b339976333ea47fb85fc8483bb823443a765912c) · Son sürüm: yok · Son push: 2026-12-12 · Arşiv: hayır · [GitHub](https://github.com/amElnagdy/design-hillclimb)
- Değerlendirme (2026-12-30): **durgun** — 12 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, hakem turu çalıştırılmadı.

## Best practices
- **Senaryo:** Düşük bütçe → **Nasıl kullanılır:** Önce "report only" iste, üç hakemin ortak bulduğu tek sorunu elle düzelt.
- **Senaryo:** Adil karşılaştırma → **Nasıl kullanılır:** Her turda aynı sahte veri, dil, pencere ve hata durumunu kullan.
- **Senaryo:** Son karar → **Nasıl kullanılır:** Kazanan ekranı en az beş gerçek kullanıcıyla ve yalnız klavyeyle dene.
- **Senaryo:** Ölçüt yazmak → **Nasıl kullanılır:** "Şık olsun" yerine "yeni kullanıcı aylık fiyatı beş saniyede bulsun" gibi soru seç. En fazla beş ölçütle başla ve tur ortasında ekleme.
- **Senaryo:** Resim hazırlığı → **Nasıl kullanılır:** Gerçek adları uydurma verilerle değiştir, ama uzunluklarını koru. Hem dolu hem hata hem de küçük ekran görüntüsü ver.
- **Senaryo:** Hakem seçimi → **Nasıl kullanılır:** Üç farklı üreticiden model kullan ve sürümlerini yaz. Kodlayan modelin başka adla hakem olmadığını da kontrol et.
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Dört turlu işte başlangıçla birlikte 30 çağrıyı hesapla. İlk raporda herkes aynı üç sorunu söylüyorsa tura başlamadan bunları düzelt.
- **Senaryo:** Geri alma → **Nasıl kullanılır:** Her değişikliği ayrı commit yap. Menü iyileşti ama renk kötüleştiyse ikisini birlikte kaybetmeden yalnız renk düzenini geri alabil.
- **Senaryo:** Bitiş → **Nasıl kullanılır:** Klavye, büyütme, uzun metin ve gerçek görev denemesini tamamla. Hakem puanı yükselirken kullanıcı daha yavaşsa eski ekranı tercih et.

## Alternatifler
- **impeccable** — Ajanın bilinen tasarım hatalarını daha az çağrıyla bulmasını istiyorsan.
- **axe-core** — Erişilebilirlik için tekrarlanabilir denetim arıyorsan.
- **Kullanıcı testi** — Tasarımın gerçekten işe yarayıp yaramadığını öğreneceksen.
- **UserTesting** — Model yerine gerçek kişilerin sesli geri bildirimini toplamak istiyorsan.
- **Percy** — Beğeni değil, sürümler arasında istenmeyen görsel farkı yakalamak gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Tek önemli ekranı bütçeli biçimde farklı modellerin eleştirisiyle geliştireceksen.
- ❌ **Kullanma:** Ekran gizliyse, gerçek kullanıcı kanıtı gerekiyorsa veya otuz model çağrısı pahalıysa.
