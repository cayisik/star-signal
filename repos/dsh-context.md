# dsh-context — DSH oturumlarının bağlam penceresini görselleştiren ve yöneten eklenti

**Repo:** https://github.com/bowenliang123/dsh-context · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
DeepSeek Harness (DSH) oturumlarında modelin bağlam penceresinin neyle dolduğunu gösteren bir eklenti. Sistem promptu, araç tanımları, kullanıcı mesajları, enjekte edilen bağlam, beceri (skill) enjeksiyonları, araç çağrıları, akıl yürütme ve yanıtlar token bazında ayrıştırılıyor; sayılar sohbet kutusundaki resmî bağlam halkasıyla aynı projeksiyondan (`contextPressure` / `contextBreakdown`) okunuyor. Üstüne oturumlar arası kullanım/maliyet paneli, `/context` komutu ve çok ajanlı ekipler için ayrı bir "Fleet" sekmesi ekliyor.

## Kullanım alanları
- **Bağlam şişmesi teşhisi:** Uzun oturumda hangi kategorinin (ör. MCP araç şemaları veya skill içerikleri) pencereyi doldurduğunu adım adım görmek.
- **Maliyet ve önbellek analizi:** 7/30 günlük token, tahmini maliyet, önbellek isabet oranı ve TTFT dağılımını oturum kartlarından okumak.
- **Çok ajanlı iş akışları:** Fleet sekmesinde ana ajan, ebeveyn ve alt ajanların canlı bağlamını, görev panosunu ve mesajlaşma kayıtlarını izlemek.
- **Denetim:** Hangi dosyanın okunduğu/yazıldığı, hangi kabuk komutunun çalıştığı ve nasıl sonuçlandığının kaydını tutmak.
- **Kurumsal standart:** Preferences kartındaki System Prompt Prefix/Suffix ile tüm oturumlara (alt ajanlar dahil) ortak rol/davranış metni eklemek.

## Avantajlar
- **Resmî sayılarla tutarlı:** Doluluk ve kompozisyon, DSH'nin kendi token projeksiyonundan okunuyor; paneldeki yüzde ile sohbet halkası çelişmiyor.
- **Beş ayrı giriş:** Bağlam İçgörüleri sayfası, Context sekmesi, sağ kenar çubuğu paneli, `/context` komutu ve Preferences kartı — aynı verinin farklı ölçekleri.
- **Derin kırılım:** Context Browser'da her araç şeması `tool-*`, `dsh-*`, `mcp:<sunucu>` veya kayıtlı eklenti kimliğiyle etiketleniyor; yanıtlar Thinking/Tools/Answer olarak filtrelenebiliyor.
- **Ölçeklenebilir tasarım:** Özet projeksiyonu önbellekte küçük tutuluyor, ağır ayrıntılar talep üzerine kalıcı loglardan yeniden toplanıyor; üst sınırlar (1500 adım, 300 tur, 400 olay vb.) var.
- **Aktif ve disiplinli bakım:** 100+ sürüm, 11 katkıcı, sıfır açık issue; sürüm notları ve `docs/compatibility.md` gerçek sürüm kanıtı içeriyor.
- **Apache-2.0 ve i18n:** İngilizce + Basitleştirilmiş Çince arayüz; ticari kullanıma uygun lisans.

## Dezavantajlar
- **Sürüm kilidi:** Yalnızca DSH `0.2.0-rc.2+`, `0.2.1-rc.2+` ve `0.2.2-rc.1+` (V4 log formatı) destekleniyor; `0.1.7` hattı düşürülmüş. DSH'nin iç projeksiyon şemalarına bağımlı olduğu için çekirdek güncellemelerinde kırılma riski yüksek.
- **Geniş veri erişimi:** Oturum loglarını, dosya yollarını, kabuk komutlarını, araç çıktılarını ve mesaj gövdelerini okuyup arayüzde gösteriyor. README'de ağ çıkışı beyan edilmiyor; veriler yerel oturum loglarından ve projeksiyon önbelleğinden okunuyor, ancak ekran paylaşımı veya kayıt sırasında hassas içerik (müşteri verisi, iç dosya yolları, komut çıktıları) görünür hale geliyor.
- **Sistem promptuna kalıcı müdahale:** Prefix/Suffix her istekte tüm ajanlara ekleniyor; yanlış yapılandırma token maliyetini sürekli artırır ve davranışı tüm oturumlarda değiştirir.
- **Tahmin ≠ fatura:** Kategori dağılımı DSH'nin sabit yoğunluk sezgisine dayanıyor; maliyet models.dev fiyat listesinden türetiliyor ve DeepSeek için yoğun saatte 2 kat çarpan uygulanıyor. Faturalanan tutar ayrıca doğrulanmalı.
- **Çok hızlı sürüm temposu:** Yaklaşık üç ayda 0.82.0'a ulaşan sürüm çizgisi, her güncellemede regresyon riski demek; geri alma/uyumluluk matrisi kullanıcıya kalıyor.
- **Tek kişi ağırlıklı geliştirme:** 1.289 commit'in neredeyse tamamı tek geliştiriciye ait; tek kişiye bağımlılık yüksek.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **5.626** · Fork: **262** · Açık issue/PR: **0** · Son push: 2026-12-02 · Son sürüm: **v0.90.1** (2026-12-02)
- Son commit: **5 Kasım 2026** · Yıldız: **4.198** · Açık issue: **0** · Son sürüm: **v0.82.0** (5 Kasım 2026, 100+ sürüm)
- Değerlendirme: **aktif** — sürüm ile commit aynı gün; 179 fork, 11 katkıcı, açık issue/PR yok, sürüm notları ve uyumluluk dokümanı düzenli.

## Best practices
- **Senaryo:** Bağlam neden doldu? → **Nasıl kullanılır:** Context sekmesi → Context Trend'de `Step` + `Delta` seç; dikey düşüşleri (compaction) işaretlerinden bul; ardından Context Browser'da Tools kategorisini boyuta göre sıralayıp kullanılmayan `mcp:` şemalarını devre dışı bırak.
- **Senaryo:** Maliyet düşürme → **Nasıl kullanılır:** Bağlam İçgörüleri sayfasında 30 günlük aralık seç; önbellek isabeti düşük ve token kullanımı yüksek oturumları filtrele; Token Stats'ta reasoning/tool-call payını kontrol et.
- **Senaryo:** Çok ajanlı ekip → **Nasıl kullanılır:** Fleet sekmesinde Agent Network'ten alt ajanı seç; görev panosu ve Communications kaydı o ajanla sınırlanır; tamamlanan işin maliyetini Context Stats'taki Agent Network hücresinden doğrula.
- **Senaryo:** Kurumsal prompt standardı → **Nasıl kullanılır:** Preferences → System Prompt Prefix/Suffix alanlarını doldur; önce tek oturumda bir tur atıp token artışını ölç, sonra tüm profile uygula; boş bırakınca devre dışı kalır.
- **Senaryo:** DSH yükseltmesi → **Nasıl kullanılır:** `dsh plugin --profile web update dsh-context@latest` çalıştır; `docs/compatibility.md` ve `package.json` içindeki `dsh.compatibility.dshReleases` girdilerini yeni sürümle karşılaştır; eşleşmiyorsa DSH'yi sabitle.

## Alternatifler
- **DSH'nin yerleşik bağlam halkası ve oturum istatistikleri** — yalnızca "ne kadar yer kaldı" sorusu yeterliyse, ek eklenti ve ek veri erişimi gereksiz.
- **dsh-TUI** — terminalde canlı bağlam çubuğu, TPS ve oturum maliyeti yeterliyse tarayıcı paneline gerek yok.
- **dsh-milestone / dsh-meow-cachebilling** — süre/TTFT veya faturalama odaklı daha dar eklentiler; kapsamlarını kurmadan önce doğrula.
- **Harici gözlem (OpenTelemetry, sağlayıcı paneli)** — kurum çapında, oturum dışı maliyet muhasebesi gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Uzun ve çok ajanlı DSH oturumlarında bağlam/maliyet teşhisi, araç şeması denetimi ve ekip genelinde sistem promptu standardı için; DSH `0.2.x` hattında ve sürümü sabitleyebiliyorsan.
- ❌ **Kullanma:** DSH `0.1.7` veya desteklenmeyen bir sürümdeysen; oturum loglarının ekranda görünmesini istemediğin paylaşımlı/uzaktan oturumlarda; yalnızca anlık doluluk göstergesi yeterliyse.
