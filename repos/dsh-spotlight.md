# dsh-spotlight — DSH Web için ⌘K komut paleti: slash komutları, oturumlar, görünür eylemler ve eklenti ayarları tek listede

**Repo:** https://github.com/0xsline/dsh-spotlight · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH Web'de ⌘K (Windows/Linux'ta Ctrl+K) ile arama paleti açıyor; slash komutlarını, son oturumları, o anda sayfada görünen eyleme dönük öğeleri (buton, menü, sekme) ve kurulu eklenti ayarlarını tek listede tarıyor. Seçimi kendisi çalıştırmıyor, bulduğu yerel öğeye devrediyor; ikinci bir komut kaydı tutmuyor, yalnız `/spotlight` komutunu native menüye ekliyor. Palet host'un `sessions`, `remote.commands`, `pluginInventory` ve `commandUi` servislerinden besleniyor; bir kategori hata verirse yalnız o kategori düşüyor.

DSH'de komutlar, oturumlar, ayarlar ve eklenti envanteri ayrı yüzeylerde duruyor; Spotlight bunları tek kutuda birleştirip klavyeden erişilir hale getiriyor. Yerleşik aramanın yerine geçmiyor, dağınık giriş noktalarının üstüne katman koyuyor.

**Kurulum notu.** [package.json](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node ^22.19.0 || >=24.0.0`. Paketin tanımladığı betikler arasında `build`, `test` ve `typecheck` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/0xsline/dsh-spotlight/tree/b3565e8629d9a393d764681e96f4c41100cc12fa) GitHub tarafından listelenen 58 dosyanın 17 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `.agents/` (14), `src/` (11) ve `tests/` (10). `.agents/` altında en sık görülen uzantıların dağılımı 7 `.md` ve 7 `.yaml`. Test adlandırmasına uyan 8 kaynak dosyası arasında [tests/dom.ts](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/tests/dom.ts) ve [tests/harness.ts](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/tests/harness.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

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
- **Veri tarihi 2026-12-22:** Yıldız: **23** · Fork: **7** · Açık issue/PR: **8** · Son commit: **2026-08-24** · Son sürüm: **yok** · Son push: 2026-08-24 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — Son commit ve push 2026-08-24'te (2026-08-24), GitHub sürümü yok; 8 açık issue/PR birikmiş durumda.

**Geliştirme geçmişi.** [Ana dalda incelenen 19 kayıt](https://github.com/0xsline/dsh-spotlight/commits/b3565e8629d9a393d764681e96f4c41100cc12fa/) 2026-08-11 ile 2026-08-24 arasındaki 5 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-08-24 · b3565e8](https://github.com/0xsline/dsh-spotlight/commit/b3565e8629d9a393d764681e96f4c41100cc12fa) — 4 dosyada 30 satır eklenmiş, 1 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/package.spec.ts` ve `README.md`.

- [2026-08-24 · 471dee2](https://github.com/0xsline/dsh-spotlight/commit/471dee2c528bc7203669f3e540d38181b657abe4) — 3 dosyada 19 satır eklenmiş, 14 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `pnpm-lock.yaml` ve `package.json`.

- [2026-08-14 · dd7ef5e](https://github.com/0xsline/dsh-spotlight/commit/dd7ef5ed160aa1a624559de16eafd4ea9406d7ed) — 3 dosyada 28 satır eklenmiş, 16 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `README.zh.md`.

## Best practices
- **Senaryo:** Hızlı kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add "@0xsline/dsh-spotlight"` ile npm sürümünü kur, `prepare` derlemesiyle uğraşma; sonra `dsh --profile web` başlat.
- **Senaryo:** Kısayol çakışması → **Nasıl kullanılır:** Paleti aç, alt bilgideki **Shortcut** denetimine tıklayıp yeni kombinasyonu kaydet; sıfırlamak için **Reset**.
- **Senaryo:** Güncel DSH ile kullanım → **Nasıl kullanılır:** Önce `/spotlight` ve `⌘K`'yı dene; komut kaydı kırıksa PR #13'teki değişikliği yerelde uygulayıp test et.
- **Senaryo:** Arayüz güncellemesi sonrası → **Nasıl kullanılır:** Sonuçlar eksikse `src/spotlight/discovery.ts` seçicilerini güncel DOM'a göre düzelt, sürümü sabitle.

**Uygulama örneği.** Bir oturum adıyla komut adını aynı sözcükle başlatın. Arama sonrasında sonuç türünü yalnız klavyeyle ayırt edebildiğinizi kontrol edin. Escape ile vazgeçtiğinizde odak önceki giriş alanına dönmeli ve yazdığınız taslak korunmalı. Panelde görünmeyen bir eylem için önce ana arayüzdeki kullanılabilirliği denetleyin.

İlgili kaynak — [docs/dsh-plugin-contracts.md](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/docs/dsh-plugin-contracts.md).

## Alternatifler
- **DSH'nin yerleşik slash menüsü ve oturum listesi** — yalnız komut çalıştırmak ve oturum değiştirmek yeterliyse.
- **Tarayıcı yer imi / kısayolu** — belirli bir DSH ekranına tek tuşla dönmek için.
- **Raycast veya Alfred (macOS)** — DSH dışındaki uygulamalarla ortak tek palet istiyorsan.

## Karar özeti
- ✅ **Kullan:** Klavye odaklı çalışıyorsan, çok oturum açıyorsan ve DSH sürümünü sabitleyip küçük kırılmaları göze alabiliyorsan.
- ❌ **Kullanma:** Güncel DSH 0.2.x hattında "kur ve unut" istikrarı arıyorsan; görünür klavye vurgusu senin için şartsa.
