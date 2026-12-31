# SakanaCode — Terminalde çalışan ve Rust uygulamalarına gömülebilen kodlama ajanı

**Repo:** https://github.com/SakanaAI/SakanaCode · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Sakana Code, Sakana AI'nin terminalde çalışan açık kaynak kodlama ajanıdır. İstersen aynı ajan çekirdeğini kendi Rust uygulamana da bağlayabilirsin. Komut satırı kod okur, dosya düzenler ve etkileşimsiz görev çalıştırır. Standart kullanımda Sakana hesabı veya API anahtarı gerekir. Şirket yazılımı açıkça deneysel ve destek garantisiz olarak tanımlıyor.

Komut satırı `sakana login` ile Sakana hesabına bağlanır ve normal sohbetten dosya düzenlemeye geçer. Uzak veya görüntüsüz bilgisayarda API anahtarını elle yapıştırma yolu da var. Aynı çekirdek `sakanacode-core` olarak ayrı duruyor; ekip kendi masaüstü veya Rust arayüzünü yazabilir. Bu esneklik, ana komut satırı güvenliyse kendi uygulamanın da otomatik güvenli olduğu anlamına gelmez.

Projenin yalıtımını çalıştırmadan önce `sakana doctor` ile denetlemek gerekir. Linux'ta gerekli çekirdek özelliği yoksa yalnız kurulumun tamamlanması, ajan komutlarının güvenle sınırlandırıldığı sonucunu vermez.

## Kullanım alanları
- Terminalde test hatasını araştırmak.
- Etkileşimsiz kod inceleme işi çalıştırmak.
- Rust veya TypeScript arayüzüne ajan eklemek.
- Ekibe özel araç modülü geliştirmek.
- Bir derleme hatasını yazılı komuttan tek çıktıyla açıklatmak.
- Ajan denetimini kendi editör eklentisinin içinde kullanmak.
- Japonca ve İngilizce kullanan küçük ekipte aynı belgeden çalışmak.

## Avantajlar
- **Çekirdek ayrı:** terminal arayüzü olmadan uygulamaya gömülebiliyor.
- **Sistem denetimi:** `sakana doctor` yalıtımın çalışıp çalışmadığını gösterir.
- **SSH'ta giriş kolay:** API anahtarı elle verilebilir.
- **Kullanıcı belgeleri İngilizce ve Japonca;** birinci taraf kod Apache 2.0.
- **Lisans yolu ayrıntılı:** birinci taraf kod Apache 2.0, kopyalanan parça ve bağımlılıklar kendi lisansıyla kalıyor. Resmî ikili program hepsini listeleyen komut sunuyor.
- **SSH girişi önceden düşünülmüş:** tarayıcı açılmayan sunucuda `--manual` seçeneği var. Yine de anahtarı terminal geçmişine yazmadan kullanmalısın.
- **Kaynak bölümleri ayrılmış:** `cli/` ve `core/` klasörleri, komut arayüzünü değiştirmeden çekirdeği okuyacak geliştiriciye daha açık yol veriyor.
- **Bağımsız otomasyon komutu var:** etkileşimli ekranı açmadan soruyu alıp sonuç dosyası üreten `exec` yolu, kontrollü CI denemesi için uygun.
- **Belirsiz destek saklanmıyor:** şirket hızlı yanıt veya düzenli yayın sözü vermediğini başta söylüyor; geçici denemeyi ürün gibi sunmuyor.

## Dezavantajlar
- **Araç eklentisinde ciddi açık bildirimi:** `system` adlı modülün ana uygulamanın API anahtarını okuyabildiği bildirilmiş ([#173](https://github.com/SakanaAI/SakanaCode/issues/173)).
- **Windows'ta güven sorusu eksik:** projedeki talimatlara güvenip güvenmediğinin sorulmadığı açık kayıtta yer alıyor ([#170](https://github.com/SakanaAI/SakanaCode/issues/170)).
- **Git parolaları tam korunmayabilir:** düz metin kimlik dosyaları için düzeltme bekliyor (#172).
- **Resmî kurulum yalnız macOS ve Linux;** Linux yalıtımı 6.2+ çekirdek istiyor.
- **Hesap ve bulut modeline bağlı;** GitHub'da sürüm listesi yok ve özellikler değişebilir.
- **Güncelleme akışında açık güvenlik sorusu var:** eski sürümün imzalı güncelleme gibi sunulmasını önleme konusunda #176 kaydı bekliyor. Otomatik yenilemeyi denetimsiz bırakma.
- **Projede güven kararı eksik sınanabilir:** yabancı depodaki talimatlar uyarı vermeden okunuyorsa yalnız `sakana doctor` sonucu yeterli koruma değildir.
- **Eklenti yetkisini ada bağlama:** kötü niyetli modülün `system` adıyla anahtara ulaşabildiği bildirimi, zararsız görünen ismin güven kanıtı olmadığını gösteriyor.
- **Hesap kotası tüketimi görünmez olabilir:** ekipler farklı görevlerden tek hesaba bağlanırsa hangi işin ücretini kimin harcadığı ayrıca izlenmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **358** · Fork: **49** · Açık issue/PR: **94** · Son commit: [2026-12-29](https://github.com/SakanaAI/SakanaCode/commit/7e05ec924e74ef377576fa12b88cb1fe55a43d62) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/SakanaAI/SakanaCode)
- Değerlendirme (2026-12-30): **aktif ama güvenlik düzeltmeleri bekliyor** — 10 Aralık 2026'da açıldı, son değişiklik 29 Aralık. Belgeler ve açık kayıtlar incelendi; açıklar bizde yeniden üretilmedi.

## Best practices
- **Senaryo:** Deneme → **Nasıl kullanılır:** Gizli bilgi bulunmayan geçici kopyada çalıştır, önce `sakana doctor` sonucunu oku.
- **Senaryo:** Eklenti → **Nasıl kullanılır:** #173 kapanana kadar bilinmeyen araç modülü kurma; anahtarı yalnız düşük bakiyeli deneme hesabından ver.
- **Senaryo:** Windows → **Nasıl kullanılır:** Yabancı depoyu açmadan `AGENTS.md`, `CLAUDE.md` ve beceri dosyalarını kendin incele.
- **Senaryo:** Hesap ayrımı → **Nasıl kullanılır:** Üretim anahtarı yerine düşük harcama sınırlı ayrı hesap kullan. Bittiğinde anahtarı iptal et ve `~/.local/bin` dışındaki kurulum parçalarını kontrol et.
- **Senaryo:** Yalıtım sınavı → **Nasıl kullanılır:** Ajandan zararsız bir geçici klasörün dışında dosya oluşturmasını iste. İzin sınırının gerçekten reddettiğini görmeden önemli depoyu açma.
- **Senaryo:** CI denemesi → **Nasıl kullanılır:** `sakana exec` ile yalnız okunur kod incelemesi ver, sonra çıktı biçimi ve başarısız dönüş kodunu sınayan küçük bir betik yaz.
- **Senaryo:** Yabancı depo → **Nasıl kullanılır:** Talimat dosyalarını, görünmeyen `.sakana` ayarını ve olası eklentileri başka programla önce oku. "Bu proje güvenli mi?" sorusunu ajana ilk iş olarak yaptırma.
- **Senaryo:** Eklenti → **Nasıl kullanılır:** #173 düzelene kadar `system` adındaki modülü yükleme. Diğer eklentinin okuduğu dosyaları ve bağlandığı adresi ayrı hesapta kaydet.
- **Senaryo:** Sürüm → **Nasıl kullanılır:** GitHub'daki değişikliği ve kendi doğruladığın kurulum özetini yaz. Otomatik yenileme kapatılabiliyorsa ekip pilotunda kapat, sonra küçük değişiklikleri tek tek al.

## Alternatifler

- **[deepseek-harness](https://star-signal.winternai.workers.dev/repos/deepseek-harness/)** — Model, araçlar, oturum kaydı ve hatta ajan döngüsünün bile eklenti (plugin) olduğu, tamamen bileştirilebilir açık kaynaklı bir ajan çalışma zamanı.
- **[jcode](https://star-signal.winternai.workers.dev/repos/jcode/)** — Rust ile yazılmış, kaynak verimliliğine odaklı terminal AI coding agent harness'ı.
- **[grok-build](https://star-signal.winternai.workers.dev/repos/grok-build/)** — SpaceXAI'nin (eski xAI) Rust ile yazılmış, tam ekran TUI'lı terminal kodlama ajanı ve ajan çalışma zamanı.
- **[lumo-code](https://star-signal.winternai.workers.dev/repos/lumo-code/)** — Terminalde veri maskeleme ve değişiklik inceleme sunan kod ajanı.

## Karar özeti
- ✅ **Kullan:** Sakana modelini gözetimli bir deneme projesinde kullanmak veya ajan çekirdeğini araştırmak istiyorsan.
- ❌ **Kullanma:** Yabancı eklenti ve depo açacaksan, çevrimdışı çalışacaksan veya kararlı kurumsal destek bekliyorsan.
