# Ui_Nexus_Agent — Aynı Windows bilgisayarındaki yapay zekâ sohbetlerini başlıklarıyla birbirine bağlayan MCP aracı

**Repo:** https://github.com/khangvicky/Ui_Nexus_Agent · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Ui_Nexus_Agent, örneğin Claude Code’dan belirli bir Codex sohbetine mesaj iletir. Hedef uygulamanın durumuna göre mesaj çalışan göreve eklenir veya sıraya alınır.

Sorun giderme belgesi ulaşmayan mesajla hata döndüren aracı ayrı ele alıyor. İlkinde pencere ve konuşma eşleşmesini, ikincisinde aracın kurulumu ve çağrı biçimini kontrol etmek daha anlamlı. Kurulum belgesini uygulama değişikliklerinden sonra yeniden gözden geçirin. İlgili dosyalar — [references/INSTALL.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/references/INSTALL.md) ve [references/TROUBLESHOOTING.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/references/TROUBLESHOOTING.md).

**Kurulum notu.** [package.json](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=24`. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/khangvicky/Ui_Nexus_Agent/tree/5bb6d748763677866007637b0eacc197c7ba30e6) GitHub tarafından listelenen 18 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `scripts/` (5), `tests/` (3) ve `references/` (2). `scripts/` altında en sık görülen uzantıların dağılımı 5 `.mjs`. Test adlandırmasına uyan 3 kaynak dosyası arasında [tests/selftest.mjs](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/tests/selftest.mjs) ve [tests/cursortest.mjs](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/tests/cursortest.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

2.2.0 değişikliğinde Nexus Relay sohbeti kaldırılmış. Önceki kurulumdan kalan yönergeleri güncel sohbet listesiyle karşılaştırın.

Başlıkları ekip içinde benzersiz tutmak için kısa bir proje kodunu konuşma adının başına koyabilirsiniz. Bir pencereyi yeniden kullanırken bu kodu da yenileyin.

## Kullanım alanları
- Kod incelemesi isteyen bir sohbeti bulmak.
- Test sonucunu başka bir ajana aktarmak.
- Sürüm notları sohbetine değişiklik özeti göndermek.
- Önceki yazışmaları kontrol etmek.

## Avantajlar
- Başlıkla arama için nexus_find kullanılabilir.
- nexus_reply ile gelen mesaja yanıt verilebilir.
- Kurulum aracı değiştirdiği yapılandırmaları yedekler.
- Node.js dışında ek paket gerektirmez.

## Dezavantajlar
- Windows ve Node.js 24 veya üzeri gerekir.
- Kurulum birden fazla uygulamanın ayarını değiştirebilir.
- Klonlanan dizinin taşınması betik yollarını bozar.
- Codex kancaları etkin değilse meşgul sohbete teslim tur sonunu bekler.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **121** · Fork: **17** · Açık issue/PR: **0** · Son commit: [2026-12-26](https://github.com/khangvicky/Ui_Nexus_Agent/commit/5bb6d748763677866007637b0eacc197c7ba30e6) · Son sürüm: [v2.2.1](https://github.com/khangvicky/Ui_Nexus_Agent/releases/tag/v2.2.1) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/khangvicky/Ui_Nexus_Agent)
- Değerlendirme (2026-12-27): aktif. Uygulama güncellemelerinden sonra teslimatı yeniden sınayın.

**Geliştirme geçmişi.** [Ana dalda incelenen 14 kayıt](https://github.com/khangvicky/Ui_Nexus_Agent/commits/5bb6d748763677866007637b0eacc197c7ba30e6/) 2026-12-18 ile 2026-12-26 arasındaki 3 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-26 · 5bb6d74](https://github.com/khangvicky/Ui_Nexus_Agent/commit/5bb6d748763677866007637b0eacc197c7ba30e6) — 7 dosyada 48 satır eklenmiş, 9 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/selftest.mjs` ve `scripts/nexus-core.mjs`.

- [2026-12-26 · ccb05bb](https://github.com/khangvicky/Ui_Nexus_Agent/commit/ccb05bb117df181c65412e7b2a39aad75d5468e6) — 7 dosyada 17 satır eklenmiş, 51 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `scripts/nexus-core.mjs` ve `tests/selftest.mjs`.

- [2026-12-25 · caba5de](https://github.com/khangvicky/Ui_Nexus_Agent/commit/caba5debbf8db799764684647fdc93964570fab2) — 13 dosyada 925 satır eklenmiş, 82 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `scripts/nexus-core.mjs` ve `tests/cursortest.mjs`.

## Best practices

**Kesinti sonrası tutarlılık**

Ui_Nexus_Agent ile farklı sohbetler arasında geçerken gönderen ve alıcının hangi pencere başlığını gördüğünü not edin. Bir bağlantı koptuğunda son gördüğünüz ekranla karşı uçta saklanan durum farklı olabilir. Deneme kaydına işlemin başlamasını, karşı taraftan gelen ilk işareti ve son doğrulamayı ayrı zamanlarla yazın. Ekran daha ilk yanıt gelmeden kapanırsa işlemin başarısız olduğunu varsaymak aynı isteği iki kez göndermenize yol açabilir. Önce bağımsız bir görünümden son durumu okuyun.

Örneğin on deneme girdisini sırayla işaretleyin. İlk beşini normal bağlantıda, sonraki üçünü kısa bir kesintinin çevresinde, son ikisini yeniden bağlandıktan sonra gözleyin. Eksilen kaydı, iki kez görünen kaydı ve sırası değişen kaydı ayrı sayın. Bir yenilemeyle düzelen görüntü hatasıyla kalıcı kaybı böyle ayırabilirsiniz. Paylaşılacak sorun kaydında gerçek hesap adları yerine deneme etiketlerini kullanın. Zaman farkını hesaplarken iki cihazın saatleri eşit değilse olay sırasını esas alın. Aksi hâlde yanıtın istekten önce geldiği yanıltıcı bir zaman çizelgesi elde edebilirsiniz.

- **Senaryo:** Kurulum → **Nasıl kullanılır:** Uygulamaları yeniden başlatıp node scripts/install.mjs --check çalıştırın.
- **Senaryo:** Hedef seçimi → **Nasıl kullanılır:** Sohbetlere benzersiz başlıklar verin ve nexus_find ile alıcıyı doğrulayın.
- **Senaryo:** Teslim testi → **Nasıl kullanılır:** Boşta ve çalışan sohbetlere ayrı deneme mesajları gönderip nexus_inbox ile kontrol edin.

**Uygulama örneği.** İki sohbet penceresine benzer başlık verip her birinde farklı bir deneme etiketi tutun. Gönderim öncesinde hangi başlığın hangi konuşmaya ait olduğunu doğrulayın. Bir pencereyi yeniden adlandırdıktan sonra eski adın hâlâ listede kalıp kalmadığına bakın. Bir iletinin yazı alanında görünmesi, gönderilmesi ve yanıt alması üç ayrı durumdur. Otomatik yeniden denemeden önce son ikisini ayırın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [references/INSTALL.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/references/INSTALL.md).

## Alternatifler
Bir konuşmanın aylar sonra ekipçe aranması gerekiyorsa GitHub Issues kalıcı bir karar kaydı sağlar. Farklı cihazlar arasında insanlarla görüşmek Slack’in alanıdır. Buradaki araç aynı makinedeki kısa ajan alışverişi için anlamlı. Nihai kararı bir sohbet başlığına bağımlı bırakmadan proje notuna aktarın.

- **GitHub Issues** — ekipçe izlenen kalıcı görevler için.
- **Slack** — farklı cihazlardaki ekip üyeleri arasında mesajlaşmak için.

## Karar özeti
- ✅ **Kullan:** Aynı Windows makinesinde farklı ajan uygulamaları arasında görev bilgisi aktarıyorsan.
- ❌ **Kullanma:** Makineler arası iletişim gerekiyorsa veya uygulama ayarlarını değiştiremiyorsan.
