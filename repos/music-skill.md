# music-skill — ajanın her notu yazıp örneklenmiş enstrümanlar ve synth'lerle çaldığı, düzenlenebilir enstrümantal müzik üretim becerisi

**Repo:** https://github.com/owoevan-dev/music-skill · **Dil:** Python · **Lisans:** MIT (üç plugin hostu GPL-3.0; örnekler CC0)

## Ne işe yarar?
Bir Agent Skill (Claude Code/Codex'te plugin, diğer ajanlarda `npx skills`): ajana düz sözle istediğiniz müziği söylersiniz, ajan her notu proje dosyasına yazar, sistem partitürü plana ve enstrümanların tuş aralıklarına karşı denetler, örneklenmiş enstrümanlar ve synth'lerle çalıp miks/master yapar, bölümleri ölçüp sürümler arası farkı çıkarır. Ses üreten bir model yoktur — "üretme, bestele". Çıktı: MP3/WAV/FLAC, MIDI, parça başı stem'ler ve proje dosyası; bir notu beğenmezseniz değiştirip yeniden render alırsınız (genellikle sadece o parça yeniden sentezlenir). Yalnızca enstrümantal müzik, şarkı sözü yok.

## Kullanım alanları
- Oyun müziği: RPG kasaba teması, korku sahnesi loop'u (Godot/RPG Maker'ın aradığı WAV/Ogg loop noktalarıyla), katmanlı oyun döngüleri
- Video açılış/doküman fonu: anime açılış tarzı TV boyu parça, başlık ekranı için 90 saniyelik enstrümantal
- Tür rehberleri: piyano, orkestra, rock, jazz, elektronik, lo-fi, oyun ve anime için yazım kılavuzlarıyla parça üretme
- Remix ve düzenleme: "33. ölçüde nakarat çok yoğun, sadeleştir ve yeniden çal", "son sürümden beri ne değişti"
- Dışa aktarım: MIDI + stem'lerle kendi DAW'ınızda son dokunuş, piano-roll videosu
- Genişletme: kendi VST3 synth/effect'leriniz, SFZ kütüphaneleri, kendi kayıtlarınız veya kodlu plugin'ler

## Avantajlar
- Düzenlenebilirlik derine işlenmiş: notlar proje dosyasında, `review` plan sapmalarını, sert aralıkları, paralel beşli/oktavları sorar; `compare` tek not değişikliğini çıktının her dosyasında bulur; parça önbelleği değişmeyen bölümleri yeniden sentezlemez
- Kalite kapıları hem kural hem ölçümle: performans insanlaştırma (zamanlama/loudness sürüklenmesi, legato, gitar bend, piyano pedal), LUFS hedefine master, bölüm bölüm loudness/spektrum/stereo ölçümü; BS.1770 referans tonunda -3,01 LUFS okuması belgeli
- Lisansı temiz ses bankaları: 32 bankanın kayıtları CC0 / kamu malı / kısıtsız kullanım (VSCO2, VCSL, Salamander, Iowa...), standart kurulumla yapılan müzik atıfsız ticarileşebilir; örnek besteler ve kayıtlar CC0
- Gizlilik ve bütünlük tasarımı bilinçli: telemetri/hesap/yükleme yok, render çevrimdışı; indirilen her araç ve banka sabit hash ile doğrulanır, indirme hostları kilitli, redirect'ler reddedilir (plugin bankası istisnası adlandırılır)
- Kanıtlanabilir örnekler: altı parça tek detaylı istek + birden çok revizyon turunda, kimse notlara dokunmadan üretilmiş (Claude Opus 5.6); aynı isteklerde altı modelin ürettiği parça örnekleri ayrı release'te — model farkını kendiniz dinleyebilirsiniz (o örnekler eski 0.7.0 sürümüyle yapılmış)
- Testler gerçek render'a kadar: `selfcheck.py` 367 kontrol (renderersiz 282), tek notluk revizyonda yalnız ilgili parçanın sentezlendiğini ve farkın doğru dosyalara yayıldığını sınar; CI Ubuntu/macOS/Windows

## Dezavantajlar
- Ajan duyamaz: skill ajana dinlediğini asla söyletmez; `review` partitür-plan kurallarına ve ölçümlere bakar, kulağa değil — iyi duyulup duyulmadığı değerlendirmesi tamamen sizindir, model seçimi sonucu büyük ölçüde belirler (bakımcı Claude Opus/Sonnet önerir, tek dinleyici yargısı)
- v0.20.0 ön sürüm ve tek kişilik: 67 katkının tamamı tek geliştiricide; 1.0 yolculuğu fikir bolluğundan uzamış (README: 0,6–0,8 sonrası 1.0 planı ertelenmiş), PR kabul aralığı şimdilik dar
- Kurulum ağırlığı: tüm bankalar ~4 GB indirme / ~10 GB kurulum (kaynaklar silinmezse ~14 GB boş alan), lite katman kayıplı kopyalar ~1,7/1,2 GB yer kaplar; tüm kurulum klasörü 1–15 GB arası; çevrimdışı/sıfırlanan sandbox'ta kalıcı kurulum tutulamıyor
- Zaman maliyeti model ve tura bağlı: "hızlı" 5–10 dk, varsayılan (1–2 revizyon) 10–30 dk, on tur "polish" 83 dk sürmüş; max effort aynı hızlı isteği 2,3 katına çıkarmış — makine meşgulken ölçülen süreler iyimser olabilir
- Ses bankalarının sınırları müziğe yansır: bas tek velocity katmanı, yaylılar yavaş atak, marimba/ksilofon/pikolo seyrek örneklenmiş, örneklenmiş gitar bend'i tüm örneği taşır; çelik telli akustik gitar, koro ve erhu/đàn tranh dışında Doğu Asya enstrümanı yok — bu parçalar seyrek MS Basic GM'e düşer
- Determinizm ve platform pürüzleri: Surge XT osilatörleri rastgele fazdan başlar (aynı parça her sentezde az farklıdır, önbellek bir çekim tutar), VST3 Windows'ta sınanmış, sfizz Linux/macOS'ta elle kurulur; macOS'ta loop Ogg'si için `ffmpeg-full` gerekir
- Lisans sorumluluğu sizde: eklediğiniz kayıt/VST3/plugin kendi şartlarını taşır, ajanla yazılan müziğin telif durumu ülkenize göre değişir (README açıkça söyler); kod çalıştıran plugin `--code` ile sandbox'sız, kendi haklarınızla koşar

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **533** · Fork: **57** · Açık issue: **0** · Açık PR: **0** · Son commit: [2026-12-29](https://github.com/owoevan-dev/music-skill/commit/b124abc5f0b0f642a67b3a3ea390bb568f931c50) · Son sürüm: [v0.20.0](https://github.com/owoevan-dev/music-skill/releases/tag/v0.20.0) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/owoevan-dev/music-skill)
- Değerlendirme (2026-12-30): **aktif** — 29 Aralık'ta v0.20.0 ve aynı gün README güncellemesi çıktı; tek katkıcı, proje 2 Kasım 2026'da açıldı (~8 hafta) ve hâlâ 0.x bandında.

## Best practices
- **Senaryo:** Oyun loop'u üretme → **Nasıl kullanılır:** "RPG'm için bir dakikalık loop kasaba teması: recorder, harp, hafif yaylılar" deyin; loop noktaları Godot/RPG Maker biçiminde WAV/Ogg'a gömülür — macOS'ta Ogg için `ffmpeg-full` kurulu olduğundan emin olun
- **Senaryo:** Hız/kalite ayarı → **Nasıl kullanılır:** Kısa denemede "hızlıca, birkaç dakikada" (5–10 dk, revizyonsuz kaba sürüm), ciddi işte tur sayısını adlandırın (örn. 3 tur); varsayılanı bir kez söyleyin ("artık hızlı olmadıkça hızlı") — her ajana ayrı kez söylemek gerekir
- **Senaryo:** Model seçimi → **Nasıl kullanılır:** Claude Opus/Sonnet ile başlayın; takılırsanız aynı isteği başka modelle tekrarlayıp `examples-5` release'indeki altı modelin parçalarını dinleyerek karar verin — ajan dinleyemediği için son kulak sizinki
- **Senaryo:** Büyük kurulumda yer kazancı → **Nasıl kullanılır:** `--only orchestra,band,vcsl,rusty` veya `--tier lite` ile gerekli bankaları seçin, ihtiyaç duyulan eksik banka hatası gerekli komutu söyler; Surge kataloğunu `--no-surge-catalog` ile 50 patch'e indirin
- **Senaryo:** Parça revizyonu → **Nasıl kullanılır:** "33. ölçüyü sadeleştir" gibi not bazlı isteyin; `compare` farkı listeler, yalnız değişen parça yeniden sentezlenir — sonra MIDI/stem'leri DAW'ınıza alıp son dokunuşu orada yapın

## Alternatifler
- **Suno / Udio gibi ses üretim modelleri** — şarkı sözü, vokal ve hızlı taslak istiyorsanız; karşılığında düzenlenebilir MIDI/partisyon ve lisans netliği yok
- **sfx-skill** — aynı yazarın ses efekti becerisi; müzik değil efekt (Godot/Unity/Unreal/Roblox/web export) istiyorsanız
- **piano-paraphrase** — solo piyano düzenlemeleri (parmak numaralarıyla partisyon) istiyorsanız; deneysel ve yalnız piyano
- **earshot** — müzik değil ses efekti üretimi/dinlemesi istiyorsanız
- **DAW'da elle besteleme** — tam elle kontrol ve insan yorumu istiyorsanız; karşılığında ajan hızı yok, notların tamamı sizden

## Karar özeti
- ✅ **Kullan:** Oyun/videoya enstrümantal fon müziği üretip MIDI/stem olarak düzenlemek, loop noktalarını motora gömmek ve lisansı temiz CC0 bankalarla atıfsız kullanmak istiyorsanız; sonucu kulağınızla yargılamaya hazırsanız.
- ❌ **Kullanma:** Vokal/şarkı sözü bekliyorsanız (yalnız enstrümantal), ajanın "dinleyip beğenmesini" karar sanacaksanız, 10 GB+ kuruluma ya da 10–80 dakikalık üretim turlarına yer/zamanınız yoksa, ya da çelik telli akustik gitar, koro veya erhu/đàn tranh dışındaki Doğu Asya enstrümanları şartsa.
