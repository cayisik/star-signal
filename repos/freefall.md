# freefall — Sesli komutlarla masaüstünde işlem yapan ekran ajanı

**Repo:** https://github.com/walidboulanouar/freefall · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Freefall ekrandaki değişiklikleri izler ve isteğinizi tıklama, yazma veya kaydırma adımlarına çevirir. Mac uygulamasında Control ve Boşluk tuşlarına basarak konuşabilirsiniz.

Kıyas tablosu planlayıcıları hazır görevler üzerinden ele alırken eylem testleri başarısız tuş birleşiminde hangi tuşların bırakılacağını da sınıyor. Planın doğru çıkmasıyla klavyenin işlem sonrasında temiz durumda kalması iki farklı gereksinimdir. Özellikle kesilen işlemlerde ikincisini deneyin. İlgili dosyalar — [BENCHMARKS.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/BENCHMARKS.md) ve [tests/test_act.py](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/tests/test_act.py).

**Kurulum notu.** [pyproject.toml](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.11`. Bağımlılık bildiriminde `mcp`, `pywin32`, `annotated-types`, `attrs` ve `cffi` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/walidboulanouar/freefall/tree/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88) GitHub tarafından listelenen 1737 dosyanın 10 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (972), `app/` (325) ve `src/` (152). `tests/` altında en sık görülen uzantıların dağılımı 557 `.py`, 350 `.json` ve 33 `.html`. Test adlandırmasına uyan 775 kaynak dosyası arasında [tests/waits.py](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/tests/waits.py) ve [tests/conftest.py](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/tests/conftest.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 5 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/.github/workflows/ci.yml) ve [.github/workflows/codeql.yml](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/.github/workflows/codeql.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Sürüm notlarındaki işlem sayısı azalmasını okurken model önbelleğinin açık olup olmadığına bakın. Aynı ekranda art arda verilen komutlarla her defasında farklı uygulamada başlayan görevlerin yararlanabileceği geçmiş farklıdır.

Arka arkaya iki kez açılan bir uygulama kimi zaman yeni bir pencere üretir. Aynı görevi ikinci kez çalıştırdığınızda mevcut pencerenin yeniden kullanılıp kullanılmadığını ve ilk taslağın korunup korunmadığını denetleyin.

## Kullanım alanları
- Belge okurken sayfayı sesle kaydırmak.
- Sekmeler arasında geçiş yapmak.
- Bir forma taslak metin girmek.
- Bir işlemin nerede geciktiğini incelemek.

## Avantajlar
- Basit komutlar model yanıtı beklemez.
- Yerel Whisper ses kaydını Mac'te işleyebilir.
- Özel mod yakalamayı seçilen uygulamayla sınırlar.
- Esc tuşuna iki kez basınca işlemler durur.

## Dezavantajlar
- Bulut modeli ekran içeriğini alabilir.
- Yerel ses tanıma, planlayıcının da yerel çalışacağını garanti etmez.
- Odak değişirse metin yanlış alana gidebilir.
- Canlı mod bağlantı yavaşladığında ses kaçırabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **45.975** · Fork: **7.531** · Açık issue/PR: **2.562** · Son commit: [2026-12-27](https://github.com/walidboulanouar/freefall/commit/9c899c04a16f013cac4e5ec325580dcf4c4253e4) · Son sürüm: [v0.3.2](https://github.com/walidboulanouar/freefall/releases/tag/v0.3.2) (2026-12-26) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/walidboulanouar/freefall)
- Değerlendirme (2026-12-28): aktif. Odak sorunları için açık bildirimler var.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/walidboulanouar/freefall/commits/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/) 2026-12-25 ile 2026-12-30 arasındaki 6 ayrı güne dağılıyor. Bunların 3 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · 548a009](https://github.com/walidboulanouar/freefall/commit/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88) — 192 dosyada 14484 satır eklenmiş, 549 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_kv_cache_and_ax_diff.py` ve `tests/test_navigation_and_save.py`.

- [2026-12-29 · a8736be](https://github.com/walidboulanouar/freefall/commit/a8736beca0d2d4df174b64be39eb5420415d6919) — 13 dosyada 160 satır eklenmiş, 20 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_doctor_data_folder.py` ve `tests/test_brain.py`.

- [2026-12-29 · 0190d87](https://github.com/walidboulanouar/freefall/commit/0190d87f8503d3372f59c4e2fd270655caf0fc03) — 23 dosyada 3608 satır eklenmiş, 171 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_issue_2595_element_type.py` ve `src/freefall/brain/loop.py`.

## Best practices

**Ekran değiştiğinde ne olur?**

Freefall tarafında canlı sesle işlem başlatılan anı, sistemin gerçekten ilk tıklamayı ürettiği andan ayırın. Bir ekran görevini değerlendirirken gözlem, karar ve uygulama anlarını ayrı kaydedin. Örneğin bir liste ilk açıldığında satırlar boş olabilir. Metin geldikten sonra yeni bir satır başa eklenirse seçim bir sıra aşağı kayar. Ajanın ilk görüntüye göre doğru görünen kararı son görüntüde yanlış olabilir. Böyle bir denemede başarı koşulunu hedefin sıra numarasıyla tanımlamak yerine işlem sonunda görünmesi gereken içeriği yazın.

Canlı kullanımda “dur” dediğiniz anla son fare olayının gerçekleştiği an arasındaki farkı gözleyin. Bunun için boş bir çizim alanında birbirinden uzak iki hedef kullanabilirsiniz. İlkine ulaşıldıktan sonra müdahale edin. İkinci hedefe hareket devam ediyorsa sesin algılanması, planın kesilmesi ve bekleyen girişlerin temizlenmesi arasındaki ayrımı araştırın. İşletim sistemini de sonuçla birlikte yazın. README, Windows ve Linux paketlerini önizleme olarak ayırıyor.

- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Dry-run modunda önerilen hedefleri kontrol edin.
- **Senaryo:** Yazışma → **Nasıl kullanılır:** Boş bir taslak açın ve gönderme onayından önce alıcıyı doğrulayın.
- **Senaryo:** Gecikme → **Nasıl kullanılır:** freefall replay ile model ve uygulama yanıt sürelerini karşılaştırın.

**Uygulama örneği.** İlk denemede görünür tek bir pencere ve boş bir not kullanın. İkinci denemede aynı pencerenin önüne ilgisiz bir belge yerleştirin. Ekranın tamamını paylaşma izninin hangi anda istendiğini ve reddedildiğinde görevin nerede durduğunu yazın. Sadece başarı yüzdesi bu farkı örter. Bir komutun çalışması için beklenenden geniş görüntü erişimi gerekiyorsa günlük kullanım maliyetine bu kararı da katın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/walidboulanouar/freefall/blob/548a00995765f6f5c8c3d8b6a3b9ddf98026ba88/SECURITY.md).

## Alternatifler
Keyboard Maestro ile sabit bir makroyu izlerken hangi adımın çalışacağı önceden bellidir. Freefall gibi ekran yorumlayan bir ajan ise değişen konumlarda yeniden karar verebilir. Aynı görevi iki farklı pencere düzeninde deneyerek bu esnekliğin ek bekleme süresine ve izinlere değip değmediğine bakın.

- **macOS Sesle Denetim** — sabit gezinme komutları için.
- **Keyboard Maestro** — aynı adımları tekrarlayan Mac makroları için.

## Karar özeti
- ✅ **Kullan:** Ekrana göre değişen işleri sesle yönlendirebiliyor ve sonucu denetleyebiliyorsan.
- ❌ **Kullanma:** Her çalıştırmada aynı adımların hatasız yürütülmesi gerekiyorsa.
