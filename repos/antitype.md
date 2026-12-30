# Antitype — Mac’te görev yürüten ajanla kendi sesiniz ve avatarınız üzerinden görüntülü görüşme aracı

**Repo:** https://github.com/dominikbraun/antitype · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Antitype tek fotoğraftan canlı avatar oluşturur ve kısa bir kayıttan sesinizi üretir. Ajan Mac’te fare ve klavyeyi kullanırken telefondan arayıp görevin durumunu sorabilirsiniz.

Ayar dosyasıyla çekirdek testleri birlikte incelendiğinde ortam değişkenlerinin korunması ve tırnak içeren değerlerin okunması gibi ayrıntılar görülüyor. Bir bağlantı yapılandırması beklenenden farklıysa çalışan süreçteki değerlerin dosyadan önce gelip gelmediğini gizli bilgileri paylaşmadan kontrol edin. İlgili dosyalar — [antitype.toml](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/antitype.toml) ve [tests/test_core.py](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/tests/test_core.py).

**Kurulum notu.** [pyproject.toml](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.12,<3.13`. Bağımlılık bildiriminde `mlx-audio`, `mlx-whisper`, `huggingface-hub`, `livekit-agents[anam,anthropic,silero]` ve `anthropic` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/dominikbraun/antitype/tree/65582c621203494d7992ea0baf300fd8b4ef4f97) GitHub tarafından listelenen 33 dosyanın 8 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `antitype/` (17), `spikes/` (5) ve `web/` (2). `antitype/` altında en sık görülen uzantıların dağılımı 17 `.py`. Test adlandırmasına uyan 1 kaynak dosyası arasında [tests/test_core.py](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/tests/test_core.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

Sesin yerelde oluşturulması görüntünün de aynı yerde işlendiği anlamına gelmiyor. README, canlı avatar için fotoğrafın Anam hizmetine yüklendiğini belirtiyor. Görüşme kurmadan önce bu aktarımı ayrı değerlendirin.

Bir telefon görüşmesinin bitişiyle devredilen işin sonlanmasını ayrı olaylar olarak ele alın. Durdurma davranışını açıkça anlamadan toplantı veya ileti gönderimi gibi dışarıya etkisi olan görevleri vermeyin.

## Kullanım alanları
- TextEdit’te kısa bir özet hazırlatmak.
- Masaüstü görevini telefondan takip etmek.
- Kendi sesinizle konuşan bir arayüz denemek.
- Görüntülü görüşmede ajan etkileşimini araştırmak.

## Avantajlar
- Qwen3-TTS ses üretimini Mac’te yapar.
- LiveKit üzerinden telefon ve bilgisayardan görüşme yapılabilir.
- Uygulama engelleme listesi ve acil durdurma sunar.
- Kurulum ve ses denemesi için ayrı komutlar vardır.

## Dezavantajlar
- Apple Silicon işlemcili Mac gerekir.
- LiveKit Cloud, Anam ve Anthropic anahtarları gerekir.
- Fotoğraf Anam’a gider. Claude API ekranı inceleyebilir.
- Masaüstü kontrolü ve durdurma için geniş macOS izinleri ister.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **295** · Fork: **56** · Açık issue/PR: **1** · Son commit: [2026-12-21](https://github.com/dominikbraun/antitype/commit/65582c621203494d7992ea0baf300fd8b4ef4f97) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/dominikbraun/antitype)
- Değerlendirme (2026-12-27): aktif. Paketlenmiş sürüm olmadığı için denediğiniz commit’i kaydedin.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/dominikbraun/antitype/commits/65582c621203494d7992ea0baf300fd8b4ef4f97/) 2026-12-19 ile 2026-12-21 arasındaki 2 ayrı güne dağılıyor. Bunların 1 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-21 · 65582c6](https://github.com/dominikbraun/antitype/commit/65582c621203494d7992ea0baf300fd8b4ef4f97) — 2 dosyada 0 satır eklenmiş, 368 satır silinmiş. Değişen dosyalar — `BRIEF.md` ve `PLAN.md`.

- [2026-12-21 · 72cb036](https://github.com/dominikbraun/antitype/commit/72cb036b3b6c0a58151546d4089b2e054d952088) — 1 dosyada 23 satır eklenmiş, 40 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-12-21 · b257c88](https://github.com/dominikbraun/antitype/commit/b257c8856999aa0bf735c2a9c4582f90be32a688) — 1 dosyada 201 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `LICENSE`.

## Best practices

**Konuşma ile sonuç arasındaki fark**

Antitype görüşmesinde sesli yanıtın içeriğiyle masaüstüne yansıyan işlemi iki bağımsız gözlem olarak tutun. Deneme metnini üç parçaya bölün. İlk parçada gündelik bir cümle, ikincisinde proje adıyla bir numara, üçüncüsünde anlamı değiştiren bir olumsuzluk olsun. Her parçayı normal hızınızda söyleyin. Daha sonra aynı cümleleri araya kısa duraklamalar koyarak yineleyin. Uzun duraklamanın cümle sonu sayılması, devamındaki düzeltmenin önceki ifadeye bağlanmasını engelleyebilir. Bu yüzden yalnız kelime sayısını tutturmaya bakmak eksik bir ölçü verir.

Görüşme sırasında konuşmayı yarıda kesip isteği değiştirdiğinizde iki ayrı gecikme ölçün. İlki avatarın önceki cevabı söylemeyi bırakmasına, ikincisi bilgisayardaki işin durmasına kadar geçen süredir. Sesin susması tek başına görevi geri almıyor olabilir. Bir denemede yalnızca boş bir belge açtırın ve bağlantı kesildikten sonra ekranda kaç belge bulunduğunu kontrol edin. Ses, görsel temsil ve işlem kanallarını bağımsız değerlendirmek hatalı bir onayı erken yakalamanızı sağlar.

- **Senaryo:** Ses hazırlığı → **Nasıl kullanılır:** 8–12 saniyelik mono 24 kHz kayıtla birebir dökümünü eşleştirip `uv run antitype test-voice` çalıştırın.
- **Senaryo:** İlk açılış → **Nasıl kullanılır:** `prefetch` ardından `onboard` ile modelleri ve izinleri kontrol edin.
- **Senaryo:** Kontrol denemesi → **Nasıl kullanılır:** Hassas uygulamaları engelleyip boş bir TextEdit belgesinde durdurmayı sınayın.

**Uygulama örneği.** Kendi görüntünüzle kapalı bir denemede asistandan boş bir not açmasını isteyin. Konuşulan yanıtın bittiği an ile notun gerçekten açıldığı anı ayrı kaydedin. Avatarın onay vermesi görevin tamamlandığına dair görsel bir izlenim yaratabilir. Görüşme kesildiğinde arka planda kalan görevin durumunu bilgisayardan denetleyin. İkinci kez istemeden önce ilk isteğin uygulanıp uygulanmadığını kontrol edin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Bir iş yalnızca önceden tanımlı tek kısayol gerektiriyorsa avatar üretimi ve görüşme gecikmesi gereksiz maliyet getirebilir. LiveKit Agents tarafında ise görüşme altyapısını kendi ürününüze göre biçimlendirebilirsiniz. Antitype için asıl deneme, kullanıcı ekranın başında değilken hangi görevleri güvenle devredebileceğini anlamaktır.

- **LiveKit Agents** — görüşme akışını kendiniz tasarlamak için.
- **macOS Kestirmeler** — önceden tanımlı yerel görevler için.

## Karar özeti
- ✅ **Kullan:** Apple Silicon Mac’te görüntülü görüşmeyle takip edebileceğin bir ajan prototipi istiyorsan.
- ❌ **Kullanma:** Fotoğrafın ve ekran içeriğinin cihazda kalması gerekiyorsa.
