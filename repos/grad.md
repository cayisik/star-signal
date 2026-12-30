# grad — Belirli görevler için dil modellerini ince ayardan dağıtıma taşıyan araçlar

**Repo:** https://github.com/Gradiated/grad · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
grad, kendi örnek verinle küçük bir dil modelini tek bir işe uyarlamanı sağlayan araçtır. Model yönlendirme, güvenlik sınıflandırması veya belirli yanıt biçimi gibi dar işlere odaklanır. Veriyi içe aktarır, eğitim maliyetini önceden gösterir, eğitir, sonra modeli indirmeni ya da yayınlamanı sağlar. Yerelde, kendi Kubernetes kümende veya ücretli Gradiated hizmetinde çalışabilir.

Akış dört komut etrafında toplanır. Veri kümesini içeri alırsın, `--plan` ile maliyeti görürsün, eğitimi başlatırsın ve sonra sonucu indirir ya da yayınlarsın. README'deki küçük örnek, 0,8 milyar parametreli modele Yoda gibi konuşmayı öğretiyor ve maliyeti yaklaşık 0,02 dolar gösteriyor. Bu, öğretici bir örnektir; şirket verisiyle yapılacak işin fiyatı değildir.

Buradaki temel karar "eğitebilir miyim?" değil, "eğitmem gerekiyor mu?" olmalıdır. İyi yazılmış istem veya basit kural aynı sonucu veriyorsa yeni modeli işletmek gereksiz bakım getirir.

## Kullanım alanları
- Destek taleplerini doğru modele yönlendiren sınıflandırıcı eğitmek.
- Küçük modele sabit bir yanıt biçimi öğretmek.
- Üretim kayıtlarını temizleyip eğitim verisine çevirmek.
- LoRA ağırlığını indirip kendi sunucunda çalıştırmak.
- Eğitim işini Python, TypeScript, Go veya Rust'tan başlatmak.
- Langfuse veya Braintrust kayıtlarını örnek kümeye dönüştürmek.
- Aynı görevde küçük ve büyük modelin hata biçimini karşılaştırmak.
- Eğitim öncesi beklenen harcamayı ekip onayına sunmak.

## Avantajlar
- **Önce maliyet gösterir:** `--plan`, eğitimi başlatmadan ayar ve tahmini ücreti verir.
- **Harcama sınırı var:** `--max-cost-usd` ile üst sınır koyabilirsin.
- **Modele bağlı kalmazsın:** ağırlık indirilebilir ve vLLM'de çalıştırılabilir.
- **Hazır tarifler:** yönlendirme, karar modeli ve temel ince ayar için başlangıç ayarları bulunuyor.
- **MIT lisanslı** ve yerel arayüzü var.
- **Küçük ölçüyle başlanabiliyor:** `--max-cost-usd` sınırı ve kısa örnek veri kümesi, bütün kaydı göndermeden akışı denemeyi sağlıyor.
- **Sonucu elinde tutabiliyorsun:** LoRA dosyasını indirip uygun temel modelle başka bir sunucuda çalıştırmak mümkün. Hizmet kapanınca modele erişimin tümüyle bitmek zorunda değil.
- **SDK düzeni tekrar edilebilir:** aynı eğitim işini Python, TypeScript, Go ve Rust ile kaydetmek ve daha sonra çalıştırmak mümkün.
- **İstek ve modelin yanında planı da görüyorsun:** `grad runs plan` yalnız ücret değil, veri ve eğitim ayarlarını da başlatmadan önce çıkarıyor.

## Dezavantajlar
- **Beta sürüm:** komut ve tarifler sürümler arasında değişebilir.
- **Başarı veriye bağlı:** "100-1000 kat ucuz" sözü her iş için geçerli değil; kendi testin olmadan karar verilemez.
- **Değerlendirme hataları açık:** seçim puanlayıcısı yanlış cevabı ödüllendirebiliyor ([#337](https://github.com/Gradiated/grad/issues/337)); Python SDK'da tur sınırı düşebiliyor (#331).
- **Tercih verisi yeterince denetlenmiyor:** aynı veya boş yanıt çiftleri için düzeltme bekliyor (#342).
- **Kolay yol barındırılan hizmete gidiyor:** giriş ve hesap gerektirir, verinin nerede işlendiğini kontrol etmelisin.
- **Yerel eğitim donanım ister;** her ekran kartı veya model boyu uygun olmaz.
- **Yanlış puanlayıcı kötü modeli iyi gösterebilir:** açık kayıtta örnekte geçen "B" yanıtı, gerçek cevap başka olsa da ödül alabiliyor. Otomatik puan tek başına yeterli değil.
- **Kendi verini hazırlamak asıl iştir:** araç indirme ve eğitim adımını kolaylaştırır. Çelişen etiketleri, kişisel bilgiyi ve gereksiz kayıtları kendiliğinden doğru temizlediğini varsayma.
- **Yerel kurulum hizmet gibi kolay değildir:** kendi kümeni işletince kullanıcı girişi, ekran kartı ve model depolama sorumluluğu da sana geçer.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.744** · Fork: **113** · Açık issue/PR: **40** · Son commit: [2026-12-30](https://github.com/Gradiated/grad/commit/4d92e5b09d70e54d5b40a1541da41fe9fa65493d) · Son sürüm: [v0.13.0](https://github.com/Gradiated/grad/releases/tag/v0.13.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/Gradiated/grad)
- Değerlendirme (2026-12-30): **aktif** — 26 Kasım 2026'da açıldı, 0.13.0 yayımlandı. Değerlendirme düzeltmeleri PR olarak bekliyor. README ve kayıtlar incelendi, eğitim yapılmadı.

## Best practices
- **Senaryo:** Uygun iş seçmek → **Nasıl kullanılır:** Önce iyi bir istemle hazır modeli ölç. Aynı hata sürüyorsa ve yeterli etiketli örneğin varsa eğit.
- **Senaryo:** Veri → **Nasıl kullanılır:** Son haftayı ayrı test kümesi yap; yinelenen ve çelişen örnekleri eğitimden önce temizle.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** `--plan` sonucunu kaydet, sonra küçük `--max-cost-usd` ile tek deneme başlat.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Otomatik puanlara ek olarak en az 50 yanıtı elle okuyup eski modele dönüş yolunu hazır tut.
- **Senaryo:** İlk seçim → **Nasıl kullanılır:** On farklı gerçek girdi için hazır modeli ölç. En az üç farklı hata türü çıkmıyorsa istem ve kural düzeltmesini, eğitimden önce bitir.
- **Senaryo:** Veri ayırma → **Nasıl kullanılır:** Aynı müşteriden gelen kayıtları eğitim ve teste birlikte koyma. Böyle bir sızıntı, modelin yeni kullanıcıda da başarılı olduğu yanılgısını yaratır.
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Plan çıktısını ve gerçek harcamayı ayrı yaz. İşe küçük üst sınırla başla, sonra yalnız ölçülen iyileşme maliyeti karşılıyorsa büyüt.
- **Senaryo:** Yayın sonrası → **Nasıl kullanılır:** Eski sürümü açık tut. Önce trafiğin küçük bölümünde yeni modeli sına ve yanlış yanıtların nedenini incele.

## Alternatifler
- **TRL** — Python'da eğitim döngüsünü kendin yönetmek istiyorsan.
- **Axolotl** — Yapılandırma dosyasıyla yaygın bir ince ayar aracı arıyorsan.
- **Hazır modele iyi istem** — Etiketli verin azsa veya iş sık değişiyorsa.
- **OpenRouter** — Eğitim yapmadan birkaç hazır modeli ortak API'den karşılaştıracaksan.
- **Hugging Face AutoTrain** — Eğitim altyapısını kendin kurmadan tanıdık bir hizmet arıyorsan.

## Karar özeti
- ✅ **Kullan:** Tekrarlanan dar bir işin, temiz örneklerin ve ölçülebilir başarı ölçütün varsa.
- ❌ **Kullanma:** Yalnız hazır model kullanacaksan, veri hazır değilse veya beta değişikliklerini kaldıramayacaksan.
