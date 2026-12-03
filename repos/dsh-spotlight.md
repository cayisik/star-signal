# dsh-spotlight — DSH Web için ⌘K komut paleti: slash komutları, oturumlar, görünür eylemler ve eklenti ayarları tek listede

**Repo:** https://github.com/0xsline/dsh-spotlight · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH Web'de ⌘K (Windows/Linux'ta Ctrl+K) ile arama paleti açıyor; slash komutlarını, son oturumları, o anda sayfada görünen eyleme dönük öğeleri (buton, menü, sekme) ve kurulu eklenti ayarlarını tek listede tarıyor. Seçimi kendisi çalıştırmıyor, bulduğu yerel öğeye devrediyor; ikinci bir komut kaydı tutmuyor, yalnız `/spotlight` komutunu native menüye ekliyor. Palet host'un `sessions`, `remote.commands`, `pluginInventory` ve `commandUi` servislerinden besleniyor; bir kategori hata verirse yalnız o kategori düşüyor.

DSH'de komutlar, oturumlar, ayarlar ve eklenti envanteri ayrı yüzeylerde duruyor; Spotlight bunları tek kutuda birleştirip klavyeden erişilir hale getiriyor. Yerleşik aramanın yerine geçmiyor, dağınık giriş noktalarının üstüne katman koyuyor.

## Kullanım alanları
- Çok sayıda açık oturum arasında fare kullanmadan geçiş yapmak.
- `/compact`, `/clear` gibi komutları ada göre aramak.
- Eklenti ayarlarına ve "Settings / Plugins / New chat" eylemlerine hızlı erişmek.
- Kısayolu kendi alışkanlığına göre değiştirmek.

## Avantajlar
- Tek kısayol, tek liste; ok tuşları, Enter ve Escape ile tam klavye kullanımı.
- Native komutları ve DOM öğelerini kullanıyor, kendi komut kaydını açmıyor.
- Deterministik fuzzy arama; komut, oturum, eylem ve eklenti ayarı ayrı gruplanıyor.
- Kaldırılınca dinleyicileri, stilleri ve DOM düğümlerini temizliyor; sunucuda kalıcı durum yok.
- Vitest testleri (`discovery`, `mount`, `search`, `client`) ve `typecheck`/`build` betikleri var.

## Dezavantajlar
- **Durgun:** son commit **24 Ağustos 2026**, yaklaşık 2,5 aydır hareket yok; GitHub release'i hiç yok, npm'deki sürüm 0.0.2.
- Altı açık PR birikmiş: klavye vurgusu, IME Enter davranışı, Ctrl-N/P gezinme, karanlık mod, doğrudan kısayollar, DSH 0.1.5 komut sözleşmesi. Hiçbiri birleştirilmemiş.
- Issue #14 tam olarak bunu söylüyor: klavye seçiminde görsel vurgu yok (`aria-selected` set edilmiyor).
- DOM seçicilerine ve servis sözleşmelerine bağlı; DSH Web arayüzü değişince palet sessizce eksik sonuç gösterebilir.
- `peerDependencies` yalnız `cordis` ve `schemastery`; DSH sürüm aralığı beyan edilmemiş, uyumsuz host'ta açık hata yerine davranış bozulması görülür.
- Git'ten kurulum `prepare` ile yerelde derleme yapıyor; betikler kapalıysa 0.0.2 npm sürümüne mahkûlsun.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **23** · Fork: **7** · Açık issue/PR: **8** · Son push: 2026-08-24 · Son sürüm: yok
- Son commit: **24 Ağustos 2026** · Yıldız: **23** · Açık issue: **2** (6 açık PR) · Son sürüm: **yok** (npm 0.0.2)
- Değerlendirme: **durgun** — 23 yıldız ve 7 fork'a rağmen 2,5 aydır commit yok, altı PR yanıtsız; 3 katkıcı, ana geliştirici 12 commit.

## Best practices
- **Senaryo:** Hızlı kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add "@0xsline/dsh-spotlight"` ile npm sürümünü kur, `prepare` derlemesiyle uğraşma; sonra `dsh --profile web` başlat.
- **Senaryo:** Kısayol çakışması → **Nasıl kullanılır:** Paleti aç, alt bilgideki **Shortcut** denetimine tıklayıp yeni kombinasyonu kaydet; sıfırlamak için **Reset**.
- **Senaryo:** Güncel DSH ile kullanım → **Nasıl kullanılır:** Önce `/spotlight` ve `⌘K`'yı dene; komut kaydı kırıksa PR #13'teki değişikliği yerelde uygulayıp test et.
- **Senaryo:** Arayüz güncellemesi sonrası → **Nasıl kullanılır:** Sonuçlar eksikse `src/spotlight/discovery.ts` seçicilerini güncel DOM'a göre düzelt, sürümü sabitle.

## Alternatifler
- **DSH'nin yerleşik slash menüsü ve oturum listesi** — yalnız komut çalıştırmak ve oturum değiştirmek yeterliyse.
- **Tarayıcı yer imi / kısayolu** — belirli bir DSH ekranına tek tuşla dönmek için.
- **Raycast veya Alfred (macOS)** — DSH dışındaki uygulamalarla ortak tek palet istiyorsan.

## Karar özeti
- ✅ **Kullan:** Klavye odaklı çalışıyorsan, çok oturum açıyorsan ve DSH sürümünü sabitleyip küçük kırılmaları göze alabiliyorsan.
- ❌ **Kullanma:** Güncel DSH 0.2.x hattında "kur ve unut" istikrarı arıyorsan; görünür klavye vurgusu senin için şartsa.
