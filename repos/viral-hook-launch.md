# viral-hook-launch — Tek web sitesi linkinden 7 saniyelik lansman videosu üreten ajan becerisi (agent skill — ajana eklenen hazır iş tarifi)

**Repo:** https://github.com/atharvamhaske/viral-hook-launch · **Dil:** TypeScript · **Lisans:** MIT (kod için; examples içindeki Meadows/gofunc ad, logo ve desenler kapsam dışı)

## Ne işe yarar?
viral-hook-launch, bir web sitesi linkini alıp yaklaşık 7 saniyelik, 1920×1080 ve 60 fps bir lansman videosuna (launch video — ürün tanıtım filmi) çeviren bir ajan becerisidir (skill). Logo hep merkezde kalır; etrafında çok hızlı başlayıp yavaşlayan 30 sahne kesilir ve ürün adı sonda iner. Beceri sitenin adını, logosunu, marka rengini, yazı tiplerini, başlığını ve ekran görüntülerini okur; ajansız da `brand` ve `render` adımlarıyla elle çalıştırılabilir (Remotion — React tabanlı video üretimi).

## Kullanım alanları
- Ürün lansman kancası: "https://your-site.com için viral hook launch videosu yap" istemi ile `out/hook.mp4` alma
- Ajansız elle üretim: `skills/viral-hook-launch/film` klasörünü kopyalayıp `npm run brand -- <site>`, `src/brand.json` düzeltme, `npm run render` ve `npm run sheet` ile kontrol sayfası çıkarma
- Marka bilgisini elle düzeltme: bulunan her şeyi içeren `src/brand.json`'da kelimeleri, paleti (`palette`) ve yazı tiplerini düzenleme
- Sosyal medya gönderisi: X üzerinde paylaşmak için sessiz, hızlı kesimli 7 saniyelik tek formatlık film; galeriye (viralhooklaunch.lol) ekleme
- Kendi ürünün için şablon: iki elle yapılmış örnek (Meadows, gofunc) aynı filmin beceri hâli olduğundan biçimi inceleme

## Avantajlar
- Tek linkten tam süreç: ajanı `npx skills add atharvamhaske/viral-hook-launch` ile kurup istemi vermek yeterli; marka okunur, kelimeler kendi metninizden yazılır, film render edilir ve her sahne denetlenir
- Marka duyarlı üretim: logo üst çubuktan ya da site simgesinden alınır ve açık/koyu/marka renginde okunabilir tutulur; renk düğme/başlıklardaki en güçlü renkten seçilir, yazı tipleri ve telefon/dizüstü ekran görüntüleri siteden gelir
- Düzeltilebilir ara ürün: her şey `src/brand.json` içindedir; sıra dışı sitede yanlış tahmin edilse bile kelimeler ve palet elden geçirilebilir
- Ajansız yol var: Node 22.18+ ile `film` klasöründen elle çalıştırılabilir, ffmpeg yalnızca kontrol sayfası (sheet) içindir
- Örnek ve galeri kanıtı: Meadows ve gofunc filmleri MP4 ve GIF olarak repoda, viralhooklaunch.lol'de başkalarının yaptığı filmler duvar hâlinde
- Küçük ve odaklı: iki katkıcı, TypeScript/JavaScript; hazır tek şablon, öğrenme eğrisi neredeyse yok

## Dezavantajlar
- Çok yeni ve şablona kilitli: 23 Aralık 2026'da açıldı, 27 Aralık itibarıyla sürüm yok, 321 yıldız; tek biçim var (logo merkezde, 30 kesme), farklı anlatı kalıbı yok
- Sessiz film ve müzik telifi: film sessiz gelir, haklarına sahip olduğunuz dosyayı siz eklersiniz; örnekler başkalarının müziğine kesildiği için ses repoda yoktur
- Işık hassasiyeti riski: ilk saniye açık/koyu arasında hızlı keser; ışıkla tetiklenen nöbet riski taşıyanlarda zararlı olabilir, paylaşırken belirtmek gerekir
- Marka çıkarımı hataya açık: alışılmadık sitelerde logo, renk, font ve ekranlar yanlış okunabilir; `brand.json` düzeltmesi zorunludur
- Remotion lisans sınırı: Remotion bireyler ve küçük şirketler için ücretsizdir; büyük şirketler lisans almalıdır — bu maliyet ve koşul viral-hook-launch dışındandır
- Yalnızca kendi ürünün için: logo/font/ekran görüntüleri sahiplerininkidir; başkasının markası için film üretmek lisans dışı ve izinsiz kullanım riski taşır (examples bu kapsama dahil değildir)

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **321** · Fork: **21** · Açık issue: **1** · Son commit: [2026-12-27](https://github.com/atharvamhaske/viral-hook-launch/commit/ddb8051e5cc962a0d0f6da6c5d3304111debbfeb) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/atharvamhaske/viral-hook-launch)
- Değerlendirme (2026-12-27): **aktif** — 23 Aralık'ta açıldı ve 27 Aralık'ta aynı gün commit/push var, 321 yıldız topladı; ancak sürümsüzlük ve tek şablon olgunluk iddiasını sınırlar.

## Best practices
- **Senaryo:** Ajanla ilk üretim → **Nasıl kullanılır:** `npx skills add atharvamhaske/viral-hook-launch` ile kurun, "make a viral hook launch video for https://your-site.com" deyin; sonucu `out/hook.mp4` olarak alın
- **Senaryo:** Ajansız elle çalışma → **Nasıl kullanılır:** `film` klasörünü kopyalayın, Node 22.18+ ile `npm install`, `npm run brand -- <site>` çalıştırın; `src/brand.json`'daki kelimeleri düzeltip `npm run render` ve `npm run sheet` yapın
- **Senaryo:** Marka yanlış okunduysa → **Nasıl kullanılır:** `src/brand.json` içinde logo kaynağını, en güçlü rengi, yazı tiplerini ve paleti (`palette`) elden geçirin; film yalnızca marka rengi + siyah/beyaz kullanır
- **Senaryo:** Sesi ekleme → **Nasıl kullanılır:** Haklarına sahip olduğunuz ses dosyasını siz ekleyin; örnekler sessizdir, başkalarının müziğini kullanmayın
- **Senaryo:** Paylaşırken uyarı → **Nasıl kullanılır:** İlk saniye hızlı açık/koyu kesmeleri içerdiğinden paylaşım yazınıza ışık hassasiyeti uyarısı ekleyin ve yalnızca sahibi olduğunuz ürünlerin filmini yapın

## Alternatifler
- **Remotion'ı kendiniz yazmak** — her sahneyi ve zamanlamayı tam denetlemek istiyorsan; burada tek şablon hazır gelir, Remotion lisans koşulu yine geçerlidir
- **El yapımı prodüksiyon (After Effects/Premiere)** — marka filmi ve müzik hakları dahil tam kontrol istiyorsan; hız ve otomasyon burada yok, maliyet kat kat büyük
- **HyperFrames / kodla film araçları** — genel bir ürün filmi anlatısı istiyorsan; burada tek kesme kalıbı (logo merkezde, 30 sahne) hazırdır
- **Şablonlu sosyal medya video araçları (Canva vb.)** — sürükle-bırak ile hızlı çeşit istiyorsan; site okuyan marka çıkarımı ve 7 saniyelik kesme düzeni burada yoktur

## Karar özeti
- ✅ **Kullan:** Kendi ürününüzün sitesi için, ajana istem verip 7 saniyelik hızlı kesimli lansman filmi almak istiyorsanız; `brand.json` düzeltmesini ve sessiz filime kendi sesinizi eklemeyi kabul ediyorsanız.
- ❌ **Kullanma:** Farklı anlatı ve sahne düzenleri bekliyorsanız (tek şablon var); müzik haklarını çözmeden başkalarının sesine kesilmiş film paylaşacaksanız; büyük şirket Remotion lisansını ödemek istemiyorsanız; ya da başkası adına marka filmi üretecekseniz.
