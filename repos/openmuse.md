# OpenMuse — kendi tarayıcısı, terminali ve dosyalarıyla çalışan, kendi sunucunda barındırabileceğin kişisel ajan

**Repo:** https://github.com/CopilotKit/openfuse · **Dil:** TypeScript · **Lisans:** MIT (depo); CopilotKit Intelligence ayrı ve MIT dışı

> ↻ 2026-12-03: proje `openmuse` adından `openfuse` adına geçti (repo: `CopilotKit/openmuse` → `CopilotKit/openfuse`). Bu dosya arşivde `openmuse` slug'ıyla kalıyor. Analiz 2026-10-23 tarihli; bugün 6.647 yıldız.

## Ne işe yarar?

OpenMuse, Meta Muse tarzı bir "kişisel ajan" uygulamasının açık kaynak iskeleti. Ajana kalıcı bir Chromium tarayıcısı, isteğe bağlı izole Linux terminali ve dosya alanı veriyor; ajan işi planlıyor, riskli adımlarda onay istiyor ve sonucu uygulama içinde gösteriyor. Tek kod tabanı iOS, Android ve web'de çalışıyor; sunucu, görev işçisi ve tarayıcı işçisi sana ait.

## Kullanım alanları

- Meta Muse benzeri kişisel ajanı kendi sunucunda/verinde çalıştırmak.
- Ajan ürünü geliştiren ekipler için çalışan başlangıç şablonu (Expo/React Native + Hono + AG-UI).
- Tarayıcıda araştırma, sayfa okuma, form doldurma ve PDF işleme akışları.
- Gmail/Google Takvim üzerinden taslak, gönderim ve etkinlik oluşturma (her adım onaylı).
- Fiyat/stok/metin değişimi takibi ve bildirim; banka CSV'sinden harcama analizi.
- İnsan onaylı (human-in-the-loop) otomasyon prototipleri: plan, duraklat, devam et, iptal, yeniden dene.

## Avantajlar

- MIT lisanslı, tam kaynak; kendi altyapında çalıştırıp değiştirebiliyorsun.
- Ciddi mimari: dayanıklı görevler, SQL lease ile kesinti kurtarma, onay ve makbuz kayıtları.
- Tek kod tabanıyla iOS, Android ve web; aynı ajan oturumu üç yerde de izlenebiliyor.
- "Take control" ile ajanın açtığı tarayıcı oturumunu devralıp elle devam edebiliyorsun.
- Dürüst doğrulama kültürü: 154 test, gerçek Chromium ve Docker smoke testleri; eksikler `VERIFICATION.md` ve `ROADMAP.md`'de açıkça yazılı.
- Render'a tek tıkla dağıtım var; yerel örnek modu model, Google hesabı ve Docker istemiyor.

## Dezavantajlar

- **Alpha:** canlı model kalitesi, gerçek Google hesabı, Rich Threads replaysi ve Android cihaz testi henüz "pending".
- **Bulut bağımlılığı:** her modda `CPK_INTELLIGENCE_API_KEY` gerekiyor; sohbet geçmişi CopilotKit'in barındırdığı Intelligence servisinde. Bu servis MIT lisansı kapsamında değil. Tamamen offline çalıştıran PR #94 hâlâ açık.
- **Tek kullanıcı:** paylaşılan erişim anahtarıyla korunan tek sahip var; çok kullanıcılı kimlik, saklama politikası ve dışa aktarma yok.
- **Kurulum ağır:** Node 24, pnpm 11.19, üç servis, Docker/Chromium, PGlite için 512 MB'dan fazla RAM ve Google OAuth yapılandırması gerekiyor.
- **Kapsam sınırlı:** otonom ödeme/rezervasyon yok, terminalin ağ erişimi kapalı, yalnızca desteklenen AcroForm PDF'leri dolduruluyor (OCR yok).
- **Çok genç ve oynak:** 15 Eylül 2026'da oluşturuldu, release/tag yok, 125 commit; API'ler değişebilir. Telemetri varsayılan açık (PostHog) ve web araması sorguları Parallel'a gidiyor. Ayrıca aynı adı taşıyan `diggerhq/openmuse` ile karıştırma riski var.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **6.725** · Fork: **993** · Açık issue/PR: **70** · Son commit: **2026-12-09** · Son sürüm: **yok** · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son push 2026-12-21 ve son commit 2026-12-09, yayınlanmış GitHub sürümü yok; 15 Eylül 2026'da açılan repo 6.725 yıldıza ulaştı, 70 açık issue/PR ile alpha geliştirmesi sürüyor.

## Best practices

- **Hızlı değerlendirme:** Model, Google hesabı ve Docker olmadan yerel örnek modunu çalıştır; "Complete the permission slip" senaryosuyla görev/onay/PDF akışını yaklaşık yarım saatte gör.
- **Kendi ajan ürününü kurma:** Fork'la, `apps/mobile` arayüzünü kendi markana uyarla, `apps/server` görev motorunu ve AG-UI katmanını koru; modeli `AGENT_BACKEND=model` + `OPENAI_BASE_URL` ile LiteLLM/OpenRouter gibi bir geçide bağla.
- **Üretime alma:** Render blueprint'ini veya compose dosyasını kullan; Standard plan + kalıcı disk seç, `OPENMUSE_ACCESS_KEY` en az 24 karakter, `TOKEN_ENCRYPTION_KEY` 32 rastgele byte (base64) olsun, HTTPS ve kısıtlı ağ erişimi uygula.
- **Tarayıcı işçisi:** `WORKER_TOKEN` aynı değerle hem API'de hem worker'da tanımlansın; worker'ı public açma, kalıcı Chromium profillerini yedekle, "Take control" için kısa ömürlü imzalı linkleri koru.
- **Gmail/Takvim:** Önce Google test kullanıcısıyla OAuth'u doğrula; her gönderim/değişiklik için saklanan inceleme (stored review) akışını atlama; belirsiz dış yazımdan sonra otomatik yeniden deneme yapma.
- **Gizlilik önceliği:** Gerçek Gmail'e bağlanmadan önce PR #94'ün birleşmesini bekle veya yerel thread kalıcılığını kendin uygula; telemetriyi kapat.

Tarayıcıyı kapatıp ajanı yeniden başlatın. Deneme sitesindeki oturumun, indirilen belgelerin ve açık sekmelerin hangilerinin yeni göreve taşındığını kontrol edin. Farklı kullanıcıların dosyalarını ayrı tutun.

## Alternatifler

- **[openbot](https://star-signal.winternai.workers.dev/repos/openbot/)** — her AI çalışanına kendi bilgisayarını veren, kendi sunucunda çalışan açık kaynak "AI coworker" platformu.
- **[OpenDots](https://star-signal.winternai.workers.dev/repos/OpenDots/)** — Kendi bilgisayarına sahip, sürekli açık AI çalışma arkadaşları için açık kaynak iskelet.
- **[rakazo](https://star-signal.winternai.workers.dev/repos/rakazo/)** — kendi sunucunda çalışan, her botuna ayrı bilgisayar ve hafıza veren açık kaynaklı AI takım arkadaşı platformu.

## Karar özeti

- ✅ **Kullan:** Kendi sunucunda çalışan bir kişisel ajan ürünü prototiplemek, onaylı tarayıcı/e-posta/PDF otomasyonu mimarisini öğrenmek veya MIT lisanslı bir başlangıç iskeleti arayan geliştirici/ekipsen.
- ❌ **Kullanma:** Teknik olmayan bir kullanıcı için "kur ve unut" günlük asistan arıyorsan, %100 offline/gizlilik zorunluysa, çok kullanıcılı bir dağıtım kuracaksan veya otonom ödeme/rezervasyon bekliyorsan.
