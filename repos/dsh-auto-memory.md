# dsh-auto-memory — kendiliğinden hatırlayan, iddialı ama alpha olgunluğunda bir hafıza sistemi

**Repo:** https://github.com/Aik358/dsh-auto-memory · **Dil:** JavaScript · **Lisans:** BSD-3-Clause

## Ne işe yarar?
DSH için "proaktif çağrışımsal hafıza" iddiasındaki bir eklenti. Modelin araç çağırmasını beklemeden konuşmayı host tarafında izliyor, ilgili anıyı sonraki turdan önce sabit bir sınırdan enjekte ediyor. Dört katmanlı dosya deposu (`~/.dsh/memory/MEMORY.md`, iş alanı notları, günlük loglar, yansımalar), her turda neyin saklanacağına karar veren bir alt ajan ve bağlam dolduğunda "özet sıkıştırma" yerine dört bölümlü devir notu (`handoff` + `PLAN.md` beyaz tahta) üretiyor.

## Kullanım alanları
- Haftalar süren projelerde pencere değişse de durumu, denenen yolları ve sıradaki adımı korumak.
- "Geçen hafta bu hataya neden girmiştik" gibi zaman odaklı geri çağırma (`memory_recall`, 30 günlük pencere).
- Tekrarlayan iş akışlarını beceriye dönüştürmek ve benzer işte kontrol listesi olarak önerilmesi.
- Konuşmadan deadline çıkarıp takvime yazmak ve tamamlanana kadar hatırlatmak.
- Claude Code, Codex, WorkBuddy, CodeBuddy oturumlarından hafıza devralmak (yalnızca yol işaretçisi).
- Gece/gözetimsiz uzun koşularda selamlama ve küçük konuşmayı kapatmak (unattended mode).

## Avantajlar
- Modelden bağımsız ve yerel-first: hafıza diskte düz Markdown, bulut yok; zorunlu bağımlılık yok (`@huggingface/transformers` opsiyonel).
- Prefix-cache dostu: sistem promptu bayt-stabil, değişen kısım runtime snapshot'ında; geçmiş her turda yeniden kodlanmıyor.
- Üç kademeli erişim ölçülmüş: lexical BM25 R@5 0.200, e5-small ~130 MB ile 0.850, BGE-M3 563 MB ile 0.925; 0 GB katman her zaman çalışıyor.
- Denetlenebilirlik: her aktivasyon kararının kanıt zinciri var; Recall review sekmesinde A/P/S/H/E notlandırılabiliyor.
- Yazma hijyeni ciddi: mojibake (34 özellikli tablo), tekrar, JSON enjeksiyonu ve base64 kalıntısı kapıları; append 8.000, rewrite 200.000 karakter.
- BSD-3-Clause ve 186 yıldız / 18 fork / 6 katkıcı: topluluk ilgisi bu yaştaki bir eklenti için gerçek.

## Dezavantajlar
- **Olgunluk riski en büyük sorun.** Son sürüm `v3.4.0-alpha.5`, yalnızca GitHub'da; npm'deki kararlı sürüm 3.3.17. Alpha.3, 48 açık issue'nun 21'ini kapatıp 17'ye indirdi; alpha.4 "12 yeni hata" ve "yükleme zinciri %100 bozuk" ifadelerini içeriyor; alpha.5 tek bir "sessizce diğer çalışma alanlarını kirletme" hatasını düzeltiyor. Yani veri kaybı sınıfı hatalar hâlâ aktif.
- **Temiz kurulum kırılganlığı:** son commit (31 Ekim), `lib/index.js`'in statik import ettiği iki modülün repoda olmadığını ve clone sonrası `ERR_MODULE_NOT_FOUND` alındığını anlatıyor. Etiketli sürüm temiz klonda çalışmıyordu.
- **Boyut ve karmaşıklık:** depo 356.899 KB (≈349 MB): ekran görüntüleri, GIF'ler, makaleler, skin'ler ve Python tarafı. Panel 12 sekme, 19 araç, 73 route, 160 config anahtarı; `MemoryEngine` ~11.900 satır tek dosya (#468), 443 smoke testi kendi harness'ını kuruyor (#469).
- **Veri gizliliği:** hafıza düz Markdown; sır filtreleri olsa da yanlış yazılmış token dosyaya düşebilir. Dış kaynak taraması "sadece yol işaretçisi" dese de diğer AI'ların oturum dizinlerine erişiyor.
- **Pazarlama dili ağır:** README yoğun mecazla yazılmış ("she remembers, unbidden"); ölçüm iddiaları kendi makalelerine dayanıyor, bağımsız doğrulama yok.
- `engines` alanı yok, DSH sürüm uyumu README'de garanti edilmiyor; Python katmanı ayrı venv ve 563 MB model istiyor, kaldırması elle `rm -rf ~/.dsh/python-engine` gerektiriyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **217** · Fork: **24** · Açık issue/PR: **30** · Son commit: **2026-12-16** · Son sürüm: **v3.4.10** (2026-12-16) · Son push: 2026-12-19 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son sürüm 16 Aralık 2026'da (v3.4.10, 2026-12-16), son push 19 Aralık'ta; 26 Kasım'daki v3.4.6'dan v3.4.10'a dört patch adımı ilerlemiş, 30 açık issue/PR kuyruğu sürüyor.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** npm'deki kararlı 3.3.17'yi kur (`pnpm add @a9i5k4/dsh-auto-memory@latest`); alpha'yı yedekli ayrı profilde dene.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `~/.dsh/profiles/web` içinde `pnpm add`, `package.json`'daki `dsh.profile.bundles` dizisine ekle, `dsh web`'i yeniden başlat; `ERR_PNPM_IGNORED_BUILDS` görürsen `pnpm approve-builds`.
- **Senaryo:** Geri alma → **Nasıl kullanılır:** `~/.dsh/memory` ve `~/.dsh/dsh-auto-memory.json`'u yedekle; alpha'dan çıkarken ikisini de sakla; Python için `rm -rf ~/.dsh/python-engine`.
- **Senaryo:** Gürültüyü azaltma → **Nasıl kullanılır:** Ayarlardan proaktif hatırlamayı kıs, `injectBudgetChars` 8000 → 4000, `recentDaysInjected: 1`; devir eşiğini 0.75'te bırak (host 0.80'de sıkıştırır).
- **Senaryo:** Denetim → **Nasıl kullanılır:** Recall review sekmesinde H (harmful) işaretlenen teslimatları haftalık gözden geçir; `Scan dirty tokens` ile tara.

Projeye özgü bir terimi iki ayrı çalışma alanında farklı anlamlarda kullanın. Yeni oturum açıp terimin anlamını sorun. Yanıtın doğru dizindeki geçmişe dayandığını ve diğer projenin bilgisini taşımadığını kontrol edin.

## Alternatifler

- **[dsh-memento](https://star-signal.winternai.workers.dev/repos/dsh-memento/)** — DSH oturumları arasında taşınacak bilgileri onaylamak, bellek bütçesini sınırlamak ve kayıtları yerel SQLite veritabanında denetlemek istiyorsanız.
- **[dsh-memory](https://star-signal.winternai.workers.dev/repos/dsh-memory/)** — DSH konuşmalarından çıkarılan bilgileri birbirine bağlı Markdown dosyalarında okuyup değişiklikleri elle denetlemek istiyorsanız.

## Karar özeti
- ✅ **Kullan:** Yedekli profilde test etmeyi göze alıyorsan; uzun soluklu, tek makineli projelerde bağlam sürekliliği kritikse; yerel ve ücretsiz semantik erişim istiyorsan.
- ❌ **Kullanma:** Üretim veya gizli iş yükünde; veri kaybı toleransın yoksa; 350 MB repo ve 12 sekmeli panel istemiyorsan; kararlı sürüm ve düşük issue sayısı arıyorsan.
