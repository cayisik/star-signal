# problems-of-life — Bilimsel sorularda hesapları kaynaklardan ayıran araştırma asistanı

**Repo:** https://github.com/tinyhumansai/problems-of-life · **Dil:** TypeScript · **Lisans:** GPL-3.0

## Ne işe yarar?
Problems of Life, ajanın bilimsel bir sorudaki hesapları `totum` programıyla kontrol etmesini sağlar. Cevabı üçe ayırır: denetlenen hesap, kaynaktan alınan bilgi ve bilinmeyen kısım. Kişisel çalışmayı yerelde tutar; istersen açık bir probleme cevap göndermene de yardım eder.

Bir örnek düşün: "İki bira içtim, kanımdaki alkol ne zaman sıfıra yaklaşır?" Ajan soruyu hesaplanabilir parçalara ayırır, `totum` diliyle yazar ve kendi bilgisayarında denetler. Cevabın `Checked` bölümünde geçen hesap, `Sourced` bölümünde makale bilgisi, `Unknown` bölümünde ise bilinmeyenler bulunur. Kilon veya içkinin gerçek miktarı yanlış girilmişse doğru hesap bile seni araç kullanmaya uygun göstermez.

Büyük başlıklar da aynı şekilde ele alınır. "Kanseri çöz" tek programla kanıtlanmaz; küçük bir doz hesabı veya makaledeki tek iddia ayrı kontrol edilir. Bir parçanın geçmesi bütün sorunun çözüldüğünü anlatmaz. Projenin en yararlı yanı bu sınırı cevapta açıkça yazmasıdır.

Kurulum için uv ya da Python 3.9 ve pipx yeter. Claude Code içinde eklenti olarak da alınabilir. Hazır örnekler alkolün neden sabit hızla azaldığını, nikotin poşetinin neden farklı etki ettiğini ve lutetium-177'nin 14 günde ne kadar azaldığını anlatır. Bunlar hesap örneğidir; kişinin vücudunda aynı sonucun çıkacağı anlamına gelmez.

## Kullanım alanları
- Fizik hesabının adımlarını kontrol etmek.
- Bilimsel makale ve klinik kayıt aramak.
- Büyük soruyu küçük iddialara ayırmak.
- Açık bir biçimsel probleme cevap yazmak.
- Alkol veya ilaç miktarı formülündeki sayı ilişkisini öğrenmek.
- Bir makaledeki iddia ile ispatlanan hesabı ayırmak.
- Öğrenciye "bilmiyoruz" sonucunu da gösteren çalışma hazırlamak.

## Avantajlar
- **Cevabı dürüstçe böler:** hesaplanan ve yalnız kaynakta yazan bilgi karışmıyor.
- **Hatalı satırı gösterir:** totum hangi iddianın geçmediğini belirtiyor.
- **Araştırma kaynakları bağlı:** Europe PMC, OpenAlex, arXiv ve ClinicalTrials.gov aranabiliyor.
- **Göndermeden önce sorar:** özel defter kendiliğinden yayımlanmıyor.
- **Kurulum planı önceden görülüyor:** `pol install` hangi ajanlara ekleneceğini gösteriyor; `pol doctor` eksik parçayı söylüyor.
- **Örnek kitaplığı geniş:** 351 doğa programı aranabiliyor. Boş dosyadan başlamak yerine benzer hesabın yazımını inceleyebiliyorsun.
- **Ret sonucu da öğretici:** örnekte kesin olmayan üslü sayı önce kabul edilmiyor. Program hesabı sessizce yuvarlamak yerine nedenini gösteriyor.
- **Çalışma yerelde başlıyor:** özel defterdeki makale notu ve denetlenen parça, sen göndermeyi seçmeden siteye gitmiyor.

## Dezavantajlar
- **Hesap doğru olsa da varsayım yanlış olabilir:** denetim deney veya tıbbi öneri yerine geçmez.
- **Yayımlanan bazı hedefler hatalı bildirilmiş:** bir hedefin kendi örneğinde yanlış olduğu karşı örnekle anlatılıyor ([#97](https://github.com/tinyhumansai/problems-of-life/issues/97)).
- **Yaklaşık 20 eski problem kanıtlanamıyor:** sürüm değişince sabitlenmiş ifadeler uyumsuz kalmış (#76).
- **Kripto tarafına dikkat:** depo bir topluluk tokenini tanıyor, tahmin piyasası planlıyor; yeni sözleşmeler denetlenmemiş ve yayımlanmamış.
- **GPL-3.0 koşulları:** kodu dağıtılan ürününe katarken kaynak paylaşma yükümlülüğünü kontrol et.
- **Totum yeni bir dil:** geçme sonucunu anlamak için sıradan Python hesabından fazla bilgi gerekir ve destek alabileceğin topluluk daha küçüktür.
- **Kişisel sağlık sorusu ajana gider:** `totum` yerelde çalışsa bile kullandığın ajan sağlayıcısı sorudaki bilgiyi görebilir.
- **Ödül çözüm sözü değildir:** puan, token veya büyük başlık, iddianın bilimsel değerini ve laboratuvarda doğrulandığını göstermez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **34** · Fork: **57** · Açık issue/PR: **13** · Son commit: [2026-12-30](https://github.com/tinyhumansai/problems-of-life/commit/a534850aa1f4c90e9d481fddda85041e4fa37e73) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/tinyhumansai/problems-of-life)
- Değerlendirme (2026-12-30): **etkin** — son değişiklik 29 Aralık 2026'da, resmî sürüm yok. Belgeler ve kayıtlar incelendi, problem çözdürülmedi.

## Best practices
- **Senaryo:** İlk soru → **Nasıl kullanılır:** Sonucu bildiğin basit bir hız hesabını sor ve birimleri kontrol et.
- **Senaryo:** Araştırma → **Nasıl kullanılır:** `Sourced` bölümündeki her önemli iddiayı özgün makalede aç.
- **Senaryo:** Açık problem → **Nasıl kullanılır:** Uğraşmadan önce hedef kimliğini açık kayıtlarda ara; hatalı tanım olabilir.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `pol install` planını oku, sonra `pol doctor` çalıştır. İstemediğin ajan ayarına ekleme yapılacaksa devam etme.
- **Senaryo:** Sayı kaynağı → **Nasıl kullanılır:** Hesaba giren her değerin yanına birim ve kaynak yaz. Miligram ile gramı karıştıran denetim, düzgün ama yararsız cevap üretir.
- **Senaryo:** Sağlık → **Nasıl kullanılır:** Sonucu ilaç almak, tedavi değiştirmek veya araç kullanmak için kullanma. Gerekirse doktora yalnız soruyu hazırlayan not olarak götür.
- **Senaryo:** Karşı örnek → **Nasıl kullanılır:** Bilinen yanlış bir hesabı da ver. Totum bunu geçiriyorsa yazdığın iddia düşündüğünden daha zayıf olabilir.
- **Senaryo:** Makale okuma → **Nasıl kullanılır:** Özeti değil, yöntemi ve denek sayısını kontrol et. Ajanın bağlantı eklemesi bütün makaleyi doğru yorumladığını göstermez.
- **Senaryo:** Yayınlama → **Nasıl kullanılır:** GitHub imzasıyla gitmeden önce adını, özel notu ve hedef tanımını oku. Gönderimin herkese açık olduğunu kabul ederek onay ver.
- **Senaryo:** Küçük başlangıç → **Nasıl kullanılır:** Örneklerden birini aç, tek sayıyı değiştir ve hangi satırın reddedildiğini oku. Totum dilini öğrenmeden kendi büyük sorunu ajana yazdırma; doğru görünen iddianın ne söylediğini açıklayamayabilirsin.
- **Senaryo:** Ödül ve token → **Nasıl kullanılır:** Bilimsel katkıyı değerlendirirken token fiyatını ayrı tut. Yayında olmayan sözleşmeden kazanç bekleyerek iş planı kurma.

## Alternatifler
- **Lean** — Daha olgun bir sistemle biçimsel matematik kanıtı yazacaksan.
- **Jupyter** — Hesabı ve grafiği kendi yazdığın kodla inceleyeceksen.
- **Zotero** — Makale toplama ve kaynakça düzenleme yeterliyse.
- **Wolfram Alpha** — Bilinen formülü ve birimleri hızlıca hesaplamak yeterliyse.
- **Elicit** — Hesap ispatından çok makale bulma ve karşılaştırma yapacaksan.

## Karar özeti
- ✅ **Kullan:** Bilimsel cevapta hesaplanan, kaynaktan alınan ve bilinmeyen kısımları ayrı görmek istiyorsan.
- ❌ **Kullanma:** Tıbbi karar, deneysel kanıt veya yatırım fikri arıyorsan.
