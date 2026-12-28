# m3e-canvas — tarayıcıda Material 3 Expressive ekranları çizen ve bunları AI kodlama prompt'una dönüştüren taslak aracı

**Repo:** https://github.com/lnkiai/m3e-canvas · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
m3e-canvas, gerçek Material 3 Expressive bileşenleriyle (buton, FAB, kart, alt sayfa, seçici vb.) telefon ve masaüstü ekranlarını sürükle-bırakla çizmeni sağlayan, tamamen tarayıcıda çalışan bir taslak (sketchpad) aracıdır. Ekranları birbirine bağlayıp tıklayarak akışı önizleyebilir, tema ve renk paletini tek yerden ayarlayabilir ve tasarımın tamamını seçtiğin dilde (Türkçe dahil değil; İngilizce, Japonca, Çince, Korece) kısa bir brief'e çevirip Claude Code, Codex, Gemini CLI veya Cursor gibi araçlara yapıştırabilirsin. İsteğe bağlı MCP sunucusuyla ajanın ekranları kendisi tasarlayıp sana açılabilir bir link döndürebilir. Kurulum yok, hesap yok: `lnkiai.github.io/m3e-canvas` adresinden açılır ya da `npm install && npm run dev` ile yerelde çalışır.

## Kullanım alanları
- Yeni bir mobil/web uygulamasına başlarken ajanın önüne net bir ekran ve akış brief'i koymak ("şu 4 ekran, şu geçişlerle")
- Material 3 Expressive görünümünü (7 palet, seed renk, açık/koyu, 3 kontrast seviyesi, spring hareket) hızlıca denemek
- Tıklanabilir akış önizlemesiyle paydaşlara/ekibe fikri göstermek (paylaşım linki veya PNG ekran görüntüsü)
- Claude Code / Codex gibi bir ajana MCP üzerinden ekran tasarlatmak, sonra aynı linki geri verip uygulamayı yazdırmak
- Prompt'u hedef platforma (Android veya web) göre düzenleyip kaydetmek; projeleri JSON olarak dışa/içe aktarmak

## Avantajlar
- Sıfır sürtünme: statik Next.js dışa aktarımı, tarayıcıda çalışır; veriler tarayıcıda (localStorage benzeri proje listesi) kalır, sunucu/hesap gerekmez
- Gerçek M3 Expressive parçaları: 30+ bileşen, manyetik bağlama, katman/grup, 4dp grid, hizalama kılavuzları, "Tidy" tek tuşla düzen
- Prompt üretimi işin özü: satırları, üst üste binmeleri ve hizaları metne döküyor; Android/web hedefi seçilebiliyor, çıktı düzenlenebiliyor
- MCP entegrasyonu ve ajan talimatı (`agent.md`) hazır: `npx -y m3e-canvas@latest setup` ile bağlanıyor
- MIT lisansı, sponsorluk dışında özellik kilidi yok; 4 dilde arayüz, klavye kısayolları, PWA olarak kurulabilir
- Olgun sürüm: v1.0.0 (23 Kasım 2026) yayınlanmış, katkı rehberi ve GitHub Discussions açık

## Dezavantajlar
- Niyet olarak Figma/Stitch değil: gerçek bir tasarım dosyası, vektör düzenleme veya SVG dışa aktarım yok (açık issue #447); üretilen çıktı yalnızca prompt ve JSON
- Prompt dili Türkçe değil: İngilizce, Japonca, Çince ve Korece destekleniyor; Türkçe brief için çıktıyı elle çevirmen gerekir
- Tarayıcı bağımlılığı: projeler yalnızca o tarayıcının deposunda; cihaz/tarayıcı değişince JSON export/import şart, ekip içi gerçek zamanlı işbirliği yok
- Mobilde editör kısıtlı: telefon/tablette tek sabit ekran ve sadece butonlardan oluşan bir düzenleyici var; tam deneyim masaüstü tarayıcı gerektiriyor
- AI yardımcısı "kendi anahtarını getir" modeli: OpenAI/Claude/Gemini/DeepSeek anahtarı tarayıcıdan doğrudan sağlayıcıya gider; kurumsal ortamda anahtar yönetimi ve veri politikası ayrıca değerlendirilmeli
- Yalnızca Material 3 Expressive evrenine bağlı: iOS/özel tasarım sistemi hedefleyen projelerde parça kütüphanesi işine yaramaz

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.252** · Fork: **1.262** · Açık issue/PR: **9** · Son commit: **2026-11-25** · Son sürüm: **v1.0.0** (2026-11-23) · Son push: 2026-12-01 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-11-25, son push 2026-12-01 ve son sürüm v1.0.0 (2026-11-23); 11,3 bin yıldız ve 9 açık issue/PR ile düşük bakım yükü.

## Best practices
- **Sıfırdan MVP planı:** `lnkiai.github.io/m3e-canvas`'ı aç → 3-5 ekranı parçalarla çiz → tıklama hedeflerini bağla → Preview ile akışı dene → Prompt'u kopyala, hedefi Android/web seç → Claude Code/Codex'e yapıştır. Ajan çıktısını aynı ekranlarla karşılaştır.
- **Ajanı tasarımcı olarak kullanma:** MCP'yi kur (`npx -y m3e-canvas@latest setup`) → ajana "Pantry tarifi uygulaması için 4 ekran çiz" dedirt → dönen linki tarayıcıda aç, düzelt → aynı linki ajana geri verip "bu tasarımı uygula" de.
- **Tema tutarlılığı:** Theme sekmesinde tek seed renk + kontrast seviyesi + köşe stili seç, tüm parçaları bundan türet; Prompt'a tema notunu ekle ki üretilen kod aynı paleti kullansın.
- **Yedekleme:** Her oturum sonunda Projects → Export all ile JSON yedeği al; paylaşım için "share link" yerine JSON dosyasını da sakla, çünkü veri tarayıcı deposunda.
- **Prompt kalitesi:** Prompt'u kopyalamadan önce düzenle; her parçanın davranış notunu ("bu buton sepete ekler") doldur ki ajan tahmin yürütmesin. Model seçiminde brief'in uzunluğunu gözet.

## Alternatifler
- **Google Stitch / Figma Make** — daha görsel, hazır UI üretimi ve ekip işbirliği istiyorsan (bulut bağımlılığı ve hesap şartıyla)
- **Figma (M3 kit'leriyle)** — gerçek tasarım dosyası, geliştirici teslimi ve ekip çalışması ana ihtiyaçsa
- **matraic/m3e** — bu reponun README'sinde de önerdiği, Material 3 Expressive'i Lit web bileşenleri + React bağları olarak sunan kütüphane; taslak değil doğrudan kodla geliştirmek istiyorsan
- **Beer CSS** — Material Design 3'ü düz CSS çatısı olarak kullanmak istiyorsan
- **Excalidraw / tldraw** — Material'e özel bileşen gerekmiyorsa, sadece hızlı wireframe ve akış şeması yeterliyse
- **Elle yazılmış prompt / Markdown spec** — bağımlılıksız, tamamen metin tabanlı brief yeterliyse

## Karar özeti
- ✅ **Kullan:** Material 3 (özellikle Expressive) bir Android/web uygulamasını AI kodlama ajanına tarif edeceksen; ekran ve akışı görsel kurup prompt'a çevirmek işini hızlandıracaksa; kurulum/hesap istemeyen, tarayıcıda çalışan hafif bir taslak aracı arıyorsan; ajanı MCP ile tasarım sürecine katmak istiyorsan.
- ❌ **Kullanma:** Material 3 dışı bir tasarım sistemi veya iOS hedefliyorsan; Türkçe prompt çıktısı şartsa (desteklenen diller arasında yok); gerçek zamanlı ekip işbirliği, sürüm geçmişi veya vektör/SVG dışa aktarım gerekiyorsa; telefon/tabletten tam düzenleme yapmayı bekliyorsan.
