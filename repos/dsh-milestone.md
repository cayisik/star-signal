# dsh-milestone — uzun DSH sohbetlerinde her soruyu Git grafiği gibi işaretleyen zaman çizelgesi

**Repo:** https://github.com/SnowCrescenter-tech/dsh-milestone · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH web arayüzünün sağına, her kullanıcı mesajı için bir nokta çizen bir şerit ekliyor. Noktanın üzerine gelince mesaj önizlemesi, saat, tur numarası, süre, TTFT (ilk token'a kadar geçen süre), tok/s ve token sayısı görünüyor; tıklayınca o mesaja atlıyor. Tüm oturumu kapsayan liste, tam metin araması, yer imi ve `#msg=` bağlantıları da var; şerit istenirse sürüklenebilen yarı saydam bir topa dönüşüyor.

**Kurulum notu.** [package.json](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-session-projection` ve `zod` yer alıyor. Paketin tanımladığı betikler arasında `build`, `typecheck`, `test` ve `test:watch` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/SnowCrescenter-tech/dsh-milestone/tree/3bdd8d1327f30b64a1119aeb62c752ef1e12c713) GitHub tarafından listelenen 98 dosyanın 12 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (79), `assets/` (3) ve `qa/` (3). `src/` altında en sık görülen uzantıların dağılımı 49 `.ts` ve 30 `.tsx`. Test adlandırmasına uyan 47 kaynak dosyası arasında [qa/surface.spec.ts](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/qa/surface.spec.ts) ve [src/test/setup.ts](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/src/test/setup.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/.github/workflows/ci.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- 50-100+ turluk oturumlarda "17. turdaki o soru neredeydi" aramasını kaydırarak değil tıklayarak çözmek
- Tur bazında TTFT ve tok/s verisine bakıp yavaş yanıtları ayıklamak
- Oturumun tamamında kelime arayıp `Enter` ile eşleşmeler arasında dolaşmak
- Sık dönülen soruları yıldızlayıp `#msg=` bağlantısıyla paylaşmak

## Avantajlar
- Kurulumu `shell.overlay` slotuna yapıyor; harness kaynağını yamalamıyor, host tarafı boş.
- README 459 test, `typecheck` ve üç platformda CI bildiriyor; depoda `vitest` yapılandırması ve `ci.yml` var.
- Nokta listesi oturum projeksiyonundan geldiği için arama, DOM'a yüklenmiş pencereyle sınırlı değil; 500+ turluk oturumda tüm geçmiş taranabiliyor.
- v0.7.2'de eski bir noktaya tıklanınca eksik geçmiş 20 sayfaya kadar otomatik yükleniyor; önce sessizce hiçbir şey olmuyordu.
- Son commit, TTFT'yi `dsh-llm` bağımlılığı yerine oturum günlüğünü yerel tarayarak okuyacak şekilde sadeleştirmiş.

## Dezavantajlar
- **İki aydır durgun:** son commit ve son sürüm 12 Eylül 2026. Release notları yalnızca `0.1.5-rc.2` üzerinde doğrulama bildiriyor; DSH hattı ise `0.2.x-rc` ile hızla değişiyor.
- Peer aralığı `>=0.1.5-rc.1 <0.3.0-0`; DSH 0.3 çıkınca kurulum `ERESOLVE` ile duracak.
- Tek geliştirici, 94 commit, 0 inceleme: hata çıkarsa düzeltecek ikinci kişi yok.
- Projeksiyon tüm oturum metnini tarayıcıya taşıyor; README 500+ soruda ~1 MB ve yavaşlama uyarısı veriyor.
- Açık issue'ların hiçbiri hata raporu değil: #4 (sürüklenen top) v0.7.0'da uygulanmış ama kapatılmamış; #1 ve #3 dizin listeleme talebi. Arayüz yalnızca Çince/İngilizce.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **25** · Fork: **1** · Açık issue/PR: **2** · Son commit: **2026-09-12** · Son sürüm: **v0.7.2** (2026-09-12) · Son push: 2026-09-12 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — Son commit ve son sürüm 2026-09-12'de kaldı (2026-09-12), o tarihten beri push yok; 25 yıldız ve 2 açık issue/PR ile taban sabit.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/SnowCrescenter-tech/dsh-milestone/commits/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/) 2026-08-23 ile 2026-09-12 arasındaki 6 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-09-12 · 3bdd8d1](https://github.com/SnowCrescenter-tech/dsh-milestone/commit/3bdd8d1327f30b64a1119aeb62c752ef1e12c713) — 3 dosyada 68 satır eklenmiş, 11 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/projection/milestone-messages.ts` ve `pnpm-lock.yaml`.

- [2026-09-12 · 8882d16](https://github.com/SnowCrescenter-tech/dsh-milestone/commit/8882d16c52fffa2ba349566d20d20ec9ff1de203) — 1 dosyada 1 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-09-12 · 233a807](https://github.com/SnowCrescenter-tech/dsh-milestone/commit/233a8076ba178ef2e846b18c719bd10450fdd6d0) — 2 dosyada 9 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `README.md` ve `package.json`.

## Best practices
- **Kurulum:** `dsh plugin --profile web add dsh-milestone` → `dsh web`. Kaynaktan: `github:SnowCrescenter-tech/dsh-milestone#main`.
- **Uzun oturum:** Önce "tüm sorular" listesini açıp orada filtrele; nokta nokta gezmek yerine liste + `Enter` çok daha hızlı.
- **Yükseltme öncesi:** `DSH_HOME=/tmp/dsh-smoke dsh plugin --profile web add dsh-milestone` ile tek kullanımlık profilde dene, `dsh --profile web --dump-config` çıktısını kontrol et.
- **Yer darsa:** Ayarlardan "sabit / sürüklenebilir" seç, topu sol alt köşeye taşı; sağ paneli kullanan eklentilerle çakışma biter.

**Uygulama örneği.** Aynı soruyu uzun bir oturumun başında ve sonunda farklı bağlamlarda sorun. İki noktanın doğru yanıtlara götürdüğünü, ardından yer iminin sayfayı yenileyince aynı mesaja döndüğünü sınayın. Arama sonucunda metin doğru görünse bile bağlantı yanlış konuma gidiyorsa dışarıya paylaşacağınız referansı önce kendiniz açın.

İlgili kaynak — [ROADMAP.md](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/ROADMAP.md).

## Alternatifler
- DSH'nin yerleşik oturum içi araması — birkaç düzine mesajlık kısa oturumlarda eklentiye gerek yok.
- `dsh-better-sidebar` gibi gezinme eklentileri — ihtiyaç oturum düzeyinde gezinmekse daha uygun.
- Oturum günlüklerini `jq`/`grep` ile taramak — tek seferlik "hangi oturumda geçmişti" sorusu için en hafif yol.

## Karar özeti
- ✅ **Kullan:** Düzenli olarak 50+ turluk oturumlar açıyorsan ve TTFT/token verisini tur bazında görmek istiyorsan.
- ✅ **Kullan:** Oturum içi tam metin arama, kalıcı yer imi ve `#msg=` bağlantısı iş akışının parçasıysa.
- ❌ **Kullanma:** DSH `0.2.x`/`0.3` hattında kararlılık şart olan bir profilde; bu sürümlerde doğrulama kanıtı yok.
- ❌ **Kullanma:** Kısa oturumlarla çalışıyorsan; kazanç maliyeti karşılamaz.
