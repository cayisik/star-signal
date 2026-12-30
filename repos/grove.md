# Grove — düzeltmelerden öğrenen ve araç talimatlarını sürümleyen yapay zekâ çalışma alanı

**Repo:** https://github.com/charles-grove/grove · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Grove düzeltmelerinizi örneklere dönüştürüp aracın talimatlarını yeniden yazar. Yeni sürümü ancak ayrı tuttuğu örneklerde eskisinden daha iyi sonuç verirse saklar.

İstemci motorunda call, stream ve runTool yollarını, sunucuda ise openDb girişini izleyebilirsiniz. Yanıtın ekranda akması, bir aracın gerçekten çağrılması ve değişikliğin sonraki oturuma kaydedilmesi farklı aşamalardır. Hata raporunda son başarılı aşamayı yazmak kapsamı daraltır. İlgili dosyalar — [lib/engine.ts](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/lib/engine.ts) ve [server/db.js](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/server/db.js).

**Kurulum notu.** [package.json](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `@anthropic-ai/sdk`, `@fontsource-variable/source-serif-4`, `@modelcontextprotocol/sdk`, `dompurify` ve `marked` yer alıyor. Paketin tanımladığı betikler arasında `test`, `dev`, `build` ve `test:ui` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/charles-grove/grove/tree/955e48fa957c782dba23b58ce388c95695663fc1) GitHub tarafından listelenen 136 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `public/` (50), `components/` (16) ve `server/` (12). `public/` altında en sık görülen uzantıların dağılımı 24 `.svg`, 19 `.webp` ve 5 `.png`. Test adlandırmasına uyan 13 kaynak dosyası arasında [test/ui.mjs](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/test/ui.mjs) ve [test/ui2.mjs](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/test/ui2.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

Sunucuyu bir ekip için açmadan önce aynı talimatın kişisel ve paylaşılan alanda nasıl göründüğünü karşılaştırın. Tek bir müşteri için verilen düzeltmenin diğer kişilerin yanıtlarını değiştirmesi istenmeyebilir.

Bir düzeltmenin kalıcı olmasını istiyorsanız yalnızca örnek yanıttaki değişikliği saklamayın. Yeni davranışın geçerli olmadığı istisnayı da örnekleyin. Böylece her cevabın aynı biçime zorlanmasını önleyebilirsiniz.

## Kullanım alanları
- Tekrarlanan müşteri yanıtlarını düzenlemek.
- Bir mektubu sadeleştirmek.
- Belgeden kaynak göstererek soru yanıtlamak.
- Kabul edilen yanıtın kaydını doğrulamak.

## Avantajlar
- Talimat sürümlerini okuyup geri alabilirsiniz.
- Belgedeki ilgili pasajı gösterir.
- Sohbet dışındaki değişiklikler için onay ister.
- Kabul kayıtları bağımsız olarak doğrulanabilir.

## Dezavantajlar
- Yerel kurulum Node.js 22 veya üzerini gerektirir.
- Claude API kullanımı maliyet doğurabilir.
- Az sayıda örnek yeni sürümü değerlendirmeyi zorlaştırır.
- Kabul kaydı yanıtın doğruluğunu garanti etmez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **115** · Fork: **0** · Açık issue/PR: **0** · Son commit: [2026-12-28](https://github.com/david-pigent/self-improving-ai-tools/commit/955e48fa957c782dba23b58ce388c95695663fc1) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/charles-grove/grove)
- Değerlendirme (2026-12-27): aktif, henüz GitHub sürümü yok. Kurulumda commit'i sabitleyin.

**Geliştirme geçmişi.** [Ana dalda incelenen 10 kayıt](https://github.com/charles-grove/grove/commits/955e48fa957c782dba23b58ce388c95695663fc1/) 2026-12-23 ile 2026-12-28 arasındaki 2 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-28 · 955e48f](https://github.com/charles-grove/grove/commit/955e48fa957c782dba23b58ce388c95695663fc1) — 1 dosyada 1 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-12-23 · d59df59](https://github.com/charles-grove/grove/commit/d59df59aaad674f974e0a2be6b8bf76bef751c9f) — 1 dosyada 3 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-12-23 · 85134d2](https://github.com/charles-grove/grove/commit/85134d2fcb03e91af7d73249961577c5bede4f8f) — 1 dosyada 0 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `public/logo-x.png`.

## Best practices

**Yanıtın dayanağını izleme**

Grove içinde yeni bir ders kaydederken önceki talimatın doğru çalıştığı bir örneği de koruyun. İncelemede kullanacağınız kısa metnin üç özelliğini önceden yazın. Değişmemesi gereken bir olgu, yorum yapılabilecek bir görüş ve kaynakta hiç geçmeyen bir iddia seçin. İlkinde tam doğruluk, ikincisinde gerekçenin anlaşılır olması, üçüncüsünde ise bilginin eksik olduğunun belirtilmesi gerekir. Aynı ölçüyü üçüne birden uygulamak akıcı bir cevabı olduğundan güvenilir gösterebilir.

Bir yanıtın kayda geçirilme zamanı ile yanıtın doğru olması farklı sorulardır. Grove’un makbuzunu sakladığınızda daha sonra hangi metin üzerinden konuştuğunuzu belirleyebilirsiniz. İçerikte bir tarih hatalıysa kaydın bulunması hatayı düzeltmez. Bu nedenle kabul edilen örneklerin yanında sonradan yanlış bulunanları da bir değerlendirme kümesinde saklayın. Yeni talimat sürümünü daha önce görmediği örnekler üzerinde karşılaştırmak, yalnız geçmişteki cevabı tekrar eden bir değişikliği fark etmenize yardım eder.

- **Senaryo:** Üslup → **Nasıl kullanılır:** Tekrarlanan bir hatayı düzeltip yeni talimatı eski sürümle karşılaştırın.
- **Senaryo:** Belge sorusu → **Nasıl kullanılır:** Yanıtı paylaşmadan önce alıntıyı kaynak paragrafla karşılaştırın.
- **Senaryo:** Gerileme → **Nasıl kullanılır:** Yeni sürüm eski bir örnekte hata yaparsa önceki talimatı geri yükleyin.

**Uygulama örneği.** Bir destek yanıtında ürün kodunun ilk satırda yer almasını isteyin. Düzeltme sonrasında farklı kod içeren ikinci bir talep hazırlayın. Sistem yeni kodu doğru konuma koyuyorsa biçim kuralını aktarmış olabilir. İlk müşterinin kodunu tekrarlarsa örnekle kural birbirine karışmıştır. Önceki talimat sürümüne dönüp aynı ikinci talebi yeniden değerlendirmek, değişikliğin gerçekten hangi davranışı etkilediğini görmenize yardım eder.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/charles-grove/grove/blob/955e48fa957c782dba23b58ce388c95695663fc1/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Ekip yalnızca belirli bir belgeye dayanan soruları yanıtlıyorsa belge araması yeterli olabilir. Talimatlar düzenli olarak değişiyorsa promptfoo ile aynı örnekleri her sürümde çalıştırmak uygun bir tamamlayıcıdır. Grove içinde yaptığınız düzeltmeyi dışarıda sakladığınız küçük bir değerlendirme kümesiyle karşılaştırmanız eski hataların dönüşünü görünür kılar.

- **AnythingLLM** — önceliğiniz belge sohbetiyse.
- **promptfoo** — istemleri otomatik bir test sürecinde karşılaştırmak için.

## Karar özeti
- ✅ **Kullan:** Sık tekrarlanan işlerde düzeltmelerin araç talimatlarına nasıl yansıdığını izlemek istiyorsan.
- ❌ **Kullanma:** Tamamen çevrimdışı Claude kullanımı veya doğruluğu garanti edilmiş yanıtlar gerekiyorsa.
