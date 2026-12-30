# nanolize — Kod tabanını sadeleştiren ve Blender sahneleri üreten ajan araçları

**Repo:** https://github.com/NVlabs/nanolize · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
nanolize, NVIDIA araştırma ekibinin yayımladığı üç parçalı bir ajan araç setidir. Ana araç, bir kod tabanını daha az kodla yeniden yazar ve korumak istediğin davranışları eskiyle karşılaştırır. `nano-coding` becerisi ajanın baştan sade kod yazmasına yardım eder. Nano Code2Video ise sahne tarifinden Blender kodu ve film üreten ajanları yönetir.

Üç kullanım yolu birbirinden bağımsızdır. En hafifi tek `SKILL.md` dosyasını ajan klasörüne kopyalamaktır; arka plan hizmeti gerekmez. Var olan depoyu küçültmek için Python 3.11+ ve Git ile komut satırı aracı kurulur. Film düzeni ise en ağır yoldur: Blender 4.5 LTS, FFmpeg, Slurm ve ortak disk ister. README ücretli işe girmeden önce taklit ajanlarla iki saniyelik CPU denemesi yapmanı öneriyor.

Burada "nano" küçük yapay zekâ modeli anlamına gelmez. Amaç, aynı işi daha kısa ve anlaşılır kodla yaptırmaktır. Aracın faydası, kaybolmasını istemediğin davranışları ne kadar iyi tarif ettiğine bağlıdır.

## Kullanım alanları
- Şişmiş bir projeyi ayrı çalışma ağacında sadeleştirmek.
- Yeni projede ajanın gereksiz katman yazmasını azaltmak.
- Kodla üretilen videonun görüntüsünü bozmadan betiğini küçültmek.
- Ders için bir örnek projeyi okunabilir boyuta indirmek.
- Slurm kümesinde Blender filmi üretmek.
- Ajanın yazdığı iki sürümden hangisinin daha okunabilir olduğunu karşılaştırmak.
- Film üretiminde model harcaması ile kart saatini önceden planlamak.

## Avantajlar
- **Asıl dosyalarına dokunmaz:** yeniden yazma yalıtılmış çalışma ağacında yapılır.
- **Davranış karşılaştırır:** koruyacağın yetenekleri seçersin; videoda görüntü ve ses kontrol edilir.
- **Beceriler ayrı alınabilir:** küme veya arka plan hizmeti olmadan kopyalayıp kullanabilirsin.
- **Yayımlanan sonuçlar güçlü:** 9 Python deposunda ortalama %45,3, 14 çok dilli depoda %58,8 daha az token bildiriliyor.
- **Maliyeti saklamıyor:** film örneklerinin model ve GPU harcaması tablo olarak verilmiş.
- **Dört saniyelik örnek var:** bir bilyenin masada yuvarlandığı sahne, büyük film başlatmadan bütün düzeni denemeyi sağlıyor.
- **Birden çok ajan destekleniyor:** Claude Code, Codex, Gemini/Antigravity ve Cursor için ayrı beceri klasörleri yazılmış.
- **Çalışma kendi kopyasında toplanıyor:** film düzeni ayrı kopya istiyor; asıl deponun geçmişiyle karışmıyor.
- **Beceriyi denemek geri alınabilir:** `nano-coding` yalnız kopyalanan bir talimat dosyasıdır; beğenmezsen klasörü silmen yeterlidir ve projene çalışma zamanı bağımlılığı eklemez.

## Dezavantajlar
- **macOS'ta dikkat:** bir kullanıcı, işin yüzlerce süreç açıp günde üç kez sistemi çökerttiğini bildiriyor; kayıt açık ([#114](https://github.com/NVlabs/nanolize/issues/114)).
- **Film üretimi çok pahalı olabilir:** 30 saniyelik bir örnek yaklaşık 704 dolar, 422 saniyelik film 15.585 dolar model maliyeti göstermiş; GPU ücreti hariç.
- **Film düzeni ağır:** Linux, Slurm ve tek düğümde dört CUDA GPU istiyor.
- **Yalnız seçilen davranış korunur:** test etmediğin özellik sessizce kaybolabilir.
- **Büyük depoda geç hata:** 32 MiB kayıt sınırı aşılınca iş 20-34 dakika sonra düşebiliyor ([#116](https://github.com/NVlabs/nanolize/issues/116)).
- **Sürüm yayımlanmıyor;** ajan oturumları ayrıca ücretli.
- **Vitrindeki sonuç tek denemenin çıktısı değil:** tabloda aynı yapımın destek oturumları, birden fazla koşusu ve elle kurgusu birlikte sayılıyor.
- **macOS'ta kopyalama pahalı:** Linux'a özgü `cp` seçeneği çalışmadığı için her kontrol `node_modules` klasörünü kopyalayabiliyor (#117).
- **Dosya adı bile işi durdurabilir:** içinde iki nokta bulunan izlenen dosya yapı dizinini kesiyor (#115); önce depodaki adları tara.
- **Token azalması kolay bakım garantisi değil:** kısa kod daha soyut olabilir; ekip yeni kodu okuyup açıklayabilmeli.
- **Maliyet tablosu gözdağı değil gerçek uyarı:** 30 saniyelik "The Rooftop Pear Tree" 8.534 dolar model harcamış. Kısa video süresi, düşük bütçe anlamına gelmiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **4.563** · Fork: **373** · Açık issue/PR: **30** · Son commit: [2026-12-30](https://github.com/NVlabs/nanolize/commit/8e7d3a89d32c5876847bc0dd93efb474f0e287f9) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/NVlabs/nanolize)
- Değerlendirme (2026-12-30): **aktif** — 4 Aralık 2026'da açıldı, düzeltmeler sürüyor. Kazanç oranları ekibin kendi örneklerinden. Belgeler ve kayıtlar okundu, araç çalıştırılmadı.

## Best practices
- **Senaryo:** En ucuz başlangıç → **Nasıl kullanılır:** Yalnız `nano-coding` becerisini kur ve küçük bir görevde önce/sonra farkına bak.
- **Senaryo:** Var olan depo → **Nasıl kullanılır:** `nanolize doctor` çalıştır, temiz Git kopyası ver ve kaybolmaması gereken davranışları tek tek seç.
- **Senaryo:** macOS → **Nasıl kullanılır:** Kayıt kapanana kadar paralelliği düşük tut, başka ağır işleri kapat veya Linux makinede çalıştır.
- **Senaryo:** Video projesi → **Nasıl kullanılır:** Tek boyutla yetinme; dikey ve yatay teslim için `sizes=all`, birebir sonuç için `accept=exact` kullan.
- **Senaryo:** Koruma listesi → **Nasıl kullanılır:** Komut çıktısı, hata mesajı, veri biçimi ve çevrimdışı davranışı ayrı ayrı yaz; yalnız ana testlerin geçmesine güvenme.
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Önce tek modüle çalıştır, harcanan token'ı kaydet ve bütün depo tahminini bundan çıkar; oturumu denetimsiz bırakma.
- **Senaryo:** Kabul → **Nasıl kullanılır:** Yeni sürümü ana dala almadan bir hafta gölge ortamda çalıştır, performans ve hata günlüklerini eskiyle kıyasla.
- **Senaryo:** Test hazırlığı → **Nasıl kullanılır:** Yeniden yazmadan önce gerçek kullanıcı akışından beş örnek çıktı kaydet. Yeni kod yalnız birim testini geçiyor, bu çıktıları bozuyorsa sadeleştirmeyi kabul etme.
- **Senaryo:** Küme kullanımı → **Nasıl kullanılır:** Paylaşılan klasördeki dosya izinlerini ajanlardan önce gözden geçir; `site.json` içeriğini depoya koyma ve ücretli `supply` komutundan önce tahmini oku.

## Alternatifler
- **ponytail** — Ajanın az kod yazması için yalnız hafif bir beceri istiyorsan.
- **cinecode** — Küme kurmadan kodla kısa film yapmak istiyorsan.
- **Elle yeniden düzenleme** — Testleri zayıf ve kritik bir projede her adımı görmek istiyorsan.
- **repomix** — Kodu değiştirmeden yalnız ajana verilecek bağlamı küçültmek istiyorsan.
- **knip** — JavaScript projesinde kullanılmayan dosya ve bağımlılıkları bulman yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Testleri iyi olan bir projeyi ölçülü biçimde küçültmek veya ajana daha sade kod alışkanlığı vermek istiyorsan.
- ❌ **Kullanma:** Testin yoksa, tek dizüstüyle film düzenini kuracaksan veya ajan harcamasını sınırlayamıyorsan.
