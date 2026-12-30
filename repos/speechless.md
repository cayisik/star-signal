# Speechless — Mac kamerasıyla dudak hareketlerini İngilizce metne çeviren çevrimdışı dikte uygulaması

**Repo:** https://github.com/andytyler/speechless · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Speechless mikrofonu kullanmadan Mac kamerasından dudak hareketlerini okur. Sağ Option tuşunu basılı tutup İngilizce bir cümle söyleyin. Önizleme ekranın üstünde belirir ve tuşu bırakınca metin imlecin bulunduğu yere yapıştırılır.

Dudak bölgesini hazırlayan kodda yumuşatma ve dönüşüm, noktalama tarafında ayrı bir işçi bulunuyor. Yanlış okunan kelimeler baş hareketiyle birlikte artıyorsa kırpma bölgesine, doğru kelimeler yanlış bölünüyorsa son metin düzenlemesine odaklanın. İlgili dosyalar — [Engine/flcrops.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Engine/flcrops.py) ve [Engine/punctuation.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Engine/punctuation.py).

**Depo yapısı.** [İncelenen sürümde](https://github.com/andytyler/speechless/tree/4daee8985574f964437d9e2fedc8a8fbed4e52a6) GitHub tarafından listelenen 91 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `Sources/` (27), `Tests/` (23) ve `Engine/` (16). `Sources/` altında en sık görülen uzantıların dağılımı 27 `.swift`. Test adlandırmasına uyan 23 kaynak dosyası arasında [Tests/Engine/test_live.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Tests/Engine/test_live.py) ve [Tests/Engine/test_punctuation.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Tests/Engine/test_punctuation.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- Ortak ofiste sesinizi yükseltmeden kısa bir yanıt hazırlamak.
- Gürültülü bir ortamda mikrofon kullanmadan not almak.
- Playground içinde farklı cümlelerin nasıl çözüldüğünü metin alanına yazmadan sınamak.

## Avantajlar
- Hazır uygulama, tanıma ve otomatik noktalama için gereken dosyaları içerir. Normal dikte çevrimdışı çalışır.
- Sağ Option'a çift dokunarak tuşu basılı tutmadan dikte edebilirsiniz.
- Esc ile yapıştırmayı iptal edebilirsiniz. Uygulama dikte geçmişi tutmaz.

## Dezavantajlar
- Apple Silicon ve macOS 14 veya üzeri gerekir. Yalnızca İngilizce desteklenir.
- Kamera ve Erişilebilirlik izni ister. Yüzün görünmesi gerekir ve benzer dudak hareketleri yanlış kelime üretebilir.
- Pano ve hedef uygulama metni saklayabilir. İsteğe bağlı Practise six phrases modunda altı eşleşme tamamlanınca ağız bölgesinin altı sessiz klibi ve cümle kimlikleri sunucuya gönderilir.
- Kaynaktan derleme için 4,85 GB FLARE ağırlıklarının dönüştürülmesi gerekir. Model koşulları ayrıca belgelenmiştir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **140** · Fork: **10** · Açık issue/PR: **6** · Son commit: [2026-12-22](https://github.com/andytyler/speechless/commit/4daee8985574f964437d9e2fedc8a8fbed4e52a6) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/andytyler/speechless)
- Değerlendirme (2026-12-27): aktif, araştırma önizlemesi. Kendi ışık koşullarınızda doğruluğu ölçün.

**Geliştirme geçmişi.** [Ana dalda incelenen 8 kayıt](https://github.com/andytyler/speechless/commits/4daee8985574f964437d9e2fedc8a8fbed4e52a6/) aynı güne (2026-12-22) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-22 · 4daee89](https://github.com/andytyler/speechless/commit/4daee8985574f964437d9e2fedc8a8fbed4e52a6) — 1 dosyada 7 satır eklenmiş, 7 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-12-22 · 433e5ce](https://github.com/andytyler/speechless/commit/433e5ce1c6701a55c14ff3ee7a9ebc4bf8db9435) — 4 dosyada 43 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `script/verify_camera.py` ve `script/build_and_run.sh`.

- [2026-12-22 · 554d59d](https://github.com/andytyler/speechless/commit/554d59dab889afb26ddae5b7b3992875372bea48) — 7 dosyada 87 satır eklenmiş, 27 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Sources/Speechless/Views/Onboarding.swift` ve `Tests/SpeechlessTests/ModelSetupTests.swift`.

## Best practices

**Konuşma ile sonuç arasındaki fark**

Speechless için dudakların tamamının kadrajda kaldığı ve yüzün eşit aydınlandığı kısa bir kayıtla başlayın. Deneme metnini üç parçaya bölün. İlk parçada gündelik bir cümle, ikincisinde proje adıyla bir numara, üçüncüsünde anlamı değiştiren bir olumsuzluk olsun. Her parçayı normal hızınızda söyleyin. Daha sonra aynı cümleleri araya kısa duraklamalar koyarak yineleyin. Uzun duraklamanın cümle sonu sayılması, devamındaki düzeltmenin önceki ifadeye bağlanmasını engelleyebilir. Bu yüzden yalnız kelime sayısını tutturmaya bakmak eksik bir ölçü verir.

Özellikle kişi adları ve tarihler için ayrı bir hata listesi tutun. Yüz sözcüklük bir metinde tek yanlış sözcük düşük hata oranı verir. Yanlış sözcük teslim günü ise metni kullanmadan önce yine düzeltmek zorundasınız. Toplam süreye konuşmayı başlatma, sonucu bekleme, düzeltme ve hedefte doğrulama zamanını dahil edin. İlk denemeyi hazırlık süresiyle, sonrakileri hazır durumdaki süreyle raporlayın. Sonucun gerçekten zaman kazandırıp kazandırmadığını görmek için aynı bilgiyi elle yazarak da ölçün.

- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Playground içinde günlük işinizden on kısa cümle deneyin ve kaçında düzeltme gerektiğini sayın.
- **Senaryo:** Mesaj yazma → **Nasıl kullanılır:** Önce bir taslağa yapıştırın. Özellikle isim, sayı ve olumsuzlukları kontrol edin.
- **Senaryo:** Görüntü paylaşmama → **Nasıl kullanılır:** Normal diktede kalın. Yarım kalan eğitim setini Skip ile atın. Önceki paylaşımlar için Settings → Remove shared clips seçeneğini kullanın.

**Uygulama örneği.** Aynı İngilizce cümleyi önden ve hafif yandan, eşit ışıkta sessizce söyleyin. Kelime hatalarını noktalama hatalarından ayrı sayın. Dudakları benzer görünen sözcükler arasında dil modeli bağlama göre seçim yapabilir. Beklenmeyen bir özel ad ekleyip denemeyi yineleyin. Cümlenin akıcı olması adı doğru okuduğu anlamına gelmez. Özellikle kısa iletilerde göndermeden önce adları elle kontrol edin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Mikrofon kullanabildiğiniz bir ortamda aynı metni macOS Dikte ile deneyin. Kameraya bakarak sessiz söylemenin sağladığı yararı düzeltme süresiyle birlikte değerlendirin. MacWhisper ise zaten ses içeren kayıtları işler. İki tür girdinin farklı bilgi taşıması hata oranını doğrudan kıyaslamayı zorlaştırır.

- **macOS Dikte** — sesli konuşabiliyorsanız ve kameraya bakmak istemiyorsanız.
- **MacWhisper** — önceden kaydedilmiş ses dosyalarını metne çevirmek için.

## Karar özeti
- ✅ **Kullan:** Apple Silicon Mac'te sessizce kısa İngilizce taslaklar yazmak ve sonuçları kontrol etmek istiyorsan.
- ❌ **Kullanma:** Türkçe dikte, Intel Mac desteği veya kontrol gerektirmeyen bir transkript gerekiyorsa ya da kamera izni veremiyorsan.
