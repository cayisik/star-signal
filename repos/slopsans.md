# Slop Sans — İngilizce klişelerin altını yazarken çizen yazı tipi

**Repo:** https://github.com/context-dot-dev/slopsans · **Dil:** Python · **Lisans:** Font SIL OFL, kod için belirtilmemiş

## Ne işe yarar?
Slop Sans belirli sözcük dizilerini OpenType kurallarıyla tanıyıp altlarını çizer. Tarayıcı editöründe işaretlenen ifadeyi bağlam içinde okuyup değiştirmeye siz karar verirsiniz.

Konumlandırma dosyasında skor tablosunun hazırlanmasını, kontrol betiğinde şekillendirme ve gösterim adımlarını inceleyin. Bir ifade sözlükte olsa bile uygulamanın kullandığı metin motoru beklenen görünümü üretmeyebilir. Aynı örneği başka bir düzenleyicide açmak bu ayrımı anlamaya yardım eder. İlgili dosyalar — [positioning.py](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/positioning.py) ve [eval/check.py](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/eval/check.py).

**Kurulum notu.** [requirements.txt](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/requirements.txt) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `brotli`, `fonttools`, `greenlet`, `pillow` ve `playwright` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/context-dot-dev/slopsans/tree/af4222c3fc2cca9315d18497eb586ce90ff28d8c) GitHub tarafından listelenen 114 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `eval/` (50), `training/` (19) ve `playground/` (14). `eval/` altında en sık görülen uzantıların dağılımı 30 `.json`, 12 `.py` ve 4 `.png`.

Önek diziniyle ilgili değişiklik metin eşleştirmeyi hızlandırmayı hedefliyor. Tam sözcüğün sonuna harf eklediğinizde ilk dizinin daha uzun bir kelimenin parçası olduğunu düşünün. Önceki uyarı o anda kaybolmalı. Bir kez de son harfi silip eski işaretin geri geldiğine bakın.

Ekipte bir kişi yazı tipini yüklememişse aynı belgede alt çizgileri görmeyebilir. Yayın öncesi ortak düzeltme kararı alınacak ifadeleri yazı tipinden bağımsız belge yorumlarına taşıyın.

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

**Geliştirme geçmişi.** [Ana dalda incelenen 11 kayıt](https://github.com/context-dot-dev/slopsans/commits/af4222c3fc2cca9315d18497eb586ce90ff28d8c/) 2026-12-22 ile 2026-12-24 arasındaki 3 ayrı güne dağılıyor. Bunların 4 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-24 · af4222c](https://github.com/context-dot-dev/slopsans/commit/af4222c3fc2cca9315d18497eb586ce90ff28d8c) — 4 dosyada 271 satır eklenmiş, 64 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `build.py` ve `eval/phrase_perf.py`.

- [2026-12-23 · 7a1b1f0](https://github.com/context-dot-dev/slopsans/commit/7a1b1f05c76eeb37c98d56ee669c15d8055b04d8) — 2 dosyada 24 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md` ve `CITATION.cff`.

- [2026-12-23 · 728f36d](https://github.com/context-dot-dev/slopsans/commit/728f36db322daebc8d9a322725c06a6c29c8c7f7) — 4 dosyada 68 satır eklenmiş, 2 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `playground/app/style.css` ve `playground/app/context-dev-logo-blue-black.svg`.

## Best practices

**Arayüzü farklı koşullarda sınama**

Slop Sans için aynı sözcük grubunu tarayıcıda ve yerel bir metin düzenleyicisinde yan yana açın. Önce sistemin varsayılan yazı ve ekran ölçeğiyle küçük bir örnek kaydedin. Ardından yalnızca bir ayarı değiştirin. Yakınlaştırma, pencere genişliği ve giriş yöntemi aynı anda değişirse hatanın hangi koşulda ortaya çıktığını anlamak güçleşir. Bir ikinci ekrana geçerken işletim sisteminin kendiliğinden değiştirdiği ölçek değerlerini de not alın. Ekran görüntüsünü paylaşırken fiziksel piksel sayısıyla uygulamanın kullandığı mantıksal genişliği ayırın.

Uyarıların kaçının gerçekten düzenlemeye yol açtığını bulmak için kendi yazılarınızdan kısa bir örneklem alın. Başka kişilerden yapılan alıntıları ve terim olarak kullandığınız kalıpları ayrı işaretleyin. İşaretlerin çoğu bu iki grupta kalıyorsa yazı tipini bütün yayın akışına yerleştirmek yerine ilk taslak aşamasıyla sınırlayabilirsiniz. Son metni normal okuma yazı tipiyle tekrar kontrol etmek, çizgilerin dikkat dağıttığı sırada gözden kaçan cümle sorunlarını görmenizi sağlar.

- **Senaryo:** Kurulum testi → **Nasıl kullanılır:** “Let that sink in” yazıp alt çizginin göründüğünü kontrol edin.
- **Senaryo:** Uzun yazı → **Nasıl kullanılır:** Pasaj kontrolü için metni 45–160 kelimelik bölümlerde inceleyin.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Dosyayı dışa aktarıp son okumayı yayın fontuyla yapın.

**Uygulama örneği.** Aynı İngilizce klişeyi düz yazıda, alıntıda ve iki satıra bölünmüş hâlde gösterin. Yazı tipini değiştirince işaretin kaybolup metnin aynı kaldığını kontrol edin. Alıntı içindeki ifade yazarın üslubuna dair yanlış sinyal verebilir. İşaretli sözcükleri otomatik silmek yerine her birinin cümlede neyi anlattığını sorun. Türkçe bir paragrafta çizgi görünmemesinden özgünlük sonucu çıkarılamaz.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Bir ekipte uyarının belgeye eklenmesi ya da otomatik incelemeyi durdurması gerekiyorsa Vale kuralları daha görünür bir kayıt bırakır. Slop Sans ise yazarken anlık işaret almak için seçilebilir. LanguageTool benzeri denetimle birlikte kullandığınızda dil bilgisi yanlışlarını üslup tercihlerinden ayrı tutun.

- **LanguageTool** — yazım ve dil bilgisi denetimi için.
- **Vale** — ekibe özel yazım kurallarını CI içinde uygulamak için.

## Karar özeti
- ✅ **Kullan:** İngilizce taslakta klişeleri yazarken görmek istiyorsan.
- ❌ **Kullanma:** Bir metni kimin yazdığını kanıtlamak veya Türkçe dil bilgisi denetlemek istiyorsan.
