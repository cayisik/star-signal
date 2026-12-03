# dsh-plugin-choice-refresh — `ask_user_question` kartına "seçenekleri yenile / daha fazla seçenek" düğmeleri ekleyen niş bir arayüz eklentisi

**Repo:** https://github.com/Pasumao/dsh-plugin-choice-refresh · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH ajanı `ask_user_question` / `ask_user_choice` ile çoktan seçmeli soru sorduğunda seçenek kartının altına iki düğme ekliyor. **🔄 Yeniden üret** mevcut soruyu iptal edip oturuma `【系统 · 选项刷新】` (sistem · seçenek yenileme) kullanıcı mesajı enjekte ediyor; model bu talimatı okuyup farklı açıdan 5–8 yeni seçenekle soruyu yeniden soruyor. **➕ Daha fazla** aynı yolla mevcut seçenekleri koruyup toplamı 6–10'a tamamlıyor. Yeni araç kaydı yok, çekirdeğe müdahale yok; `conversation.composer` zincirine priority −300 ile giren saf istemci kodu. Plan inceleme kartı (`plan-review`) resmi panele bırakılıyor, `dsh-plugin-image-tools` görselleri destekleniyor.

## Kullanım alanları
- Ajan üç seçenek sunmuş ama hiçbiri istediğin yönde değilse tek tıkla başka açıdan sormak.
- "Hangisiyle devam edelim?" gibi sorularda listeyi genişletmek.
- Tasarım yönü, isim, dosya düzeni gibi kararlarda hızlı varyasyon üretmek.
- Plan onayı ve resmi akışları bozmadan yalnız soru kartlarını iyileştirmek.

## Avantajlar
- Sıfır yapılandırma: API anahtarı, ortam değişkeni, ayar dosyası yok; düğme metinleri `ctx.locale` üzerinden Çince/İngilizce.
- Araç kaydı açmadığı ve çekirdeği değiştirmediği için çakışma yüzeyi dar; imaj seçenek kartlarıyla uyumlu.
- Model-agnostik: davranış tamamen enjekte edilen kısa kullanıcı mesajına dayanıyor.
- `npm run smoke` (selfcheck + sahte istemci) ile temel doğrulama yapılmış; `lib/` derlenmiş halde geliyor.
- CHANGELOG'da protokol değişiklikleri (0.1.2-rc.1 `pendingInteraction`, `.answer()` / `.cancel()`) ayrıntılı.

## Dezavantajlar
- **"Yumuşak" çözüm:** model talimatı yorumlar ve soruyu yeniden kurar; bazen sorunun kendisini değiştirir, bazen istenen sayıda seçenek üretmez. Garanti yok.
- Enjekte edilen sistem mesajı sohbette görünür ve oturum geçmişine yazılır; her tıklama kalıcı iz bırakır.
- README'deki "ekosistemdeki tek seçenek geliştirme eklentisi" iddiası doğrulanabilir bir veri değil.
- **Topluluk doğrulaması yok:** 1 yıldız, 0 fork, 0 açık issue, 0 PR, tek katkıcı; hata bildirimi gelirse düzeltileceğinin garantisi yok.
- DSH 0.1.2-rc.1 üzerinde test edilmiş; bugünkü hat 0.2.x. `conversation.composer` zinciri ve `remote` ad alanı değiştiğinde sessizce çalışmayabilir.
- 4 Eylül'den beri commit yok; depo 0.1.6'da, npm'de 0.1.7 (10 Eylül) yayınlanmış — sürüm izi tutarsız.
- README ve kod "AI destekli üretim" olarak işaretli; denetlenmemiş davranış eklemek istemeyenler için inceleme gerekir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **1** · Fork: **0** · Açık issue/PR: **0** · Son push: 2026-09-04 · Son sürüm: **v0.1.6** (2026-09-04)
- Son commit: **4 Eylül 2026** · Yıldız: **1** · Açık issue: **0** · Son sürüm: **v0.1.6 (4 Eylül 2026)**, toplam 5 release
- Değerlendirme: **durgun** — iki aydır commit yok, tek katkıcı, hiç issue/PR trafiği oluşmamış; canlı topluluk projesi değil, kişisel kolaylık eklentisi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-plugin-choice-refresh` ile kur, tarayıcıyı yenile (profilde `dsh-client-hmr` varsa yeniden başlatma gerekmez).
- **Senaryo:** Seçenekler ıskaladı → **Nasıl kullanılır:** 🔄'ye bir kez bas, yeni soruyu bekle; sonuç yine kötüyse ikinci kez basmak yerine serbest metinle ne istediğini yaz.
- **Senaryo:** Liste çok kısa → **Nasıl kullanılır:** ➕'ya bas; gelen seçeneklerin numaralandığını ve öncekilerin korunduğunu kontrol et.
- **Senaryo:** DSH güncellemesi sonrası → **Nasıl kullanılır:** Düğmeler yoksa eklentiyi kapat, `lib/client.js` içindeki slot kaydını ve `pendingInteraction` alanını güncel sözleşmeyle karşılaştır.

## Alternatifler
- **Serbest metin cevabı** — kartı kapatıp "başka üç seçenek ver, X ekseninde" yazmak aynı işi garantili yapar.
- **Kendi slash komutun** — sık kullandığın soru tipleri için hazır komut tanımlamak daha öngörülebilir.
- **Yerleşik DSH soru kartı** — sorular nadiren ıskalıyorsa ek eklentiye gerek yok.

## Karar özeti
- ✅ **Kullan:** Çoktan seçmeli sorularla sık çalışıyorsan ve "bir tıkla başka açıdan sor" kolaylığını denemek istiyorsan.
- ❌ **Kullanma:** Sonucun deterministik olmasını istiyorsan, oturum geçmişine sistem mesajı yazılmasını istemiyorsan veya bakımı süren bir eklenti arıyorsan.
