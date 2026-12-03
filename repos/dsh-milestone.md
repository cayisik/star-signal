# dsh-milestone — uzun DSH sohbetlerinde her soruyu Git grafiği gibi işaretleyen zaman çizelgesi

**Repo:** https://github.com/SnowCrescenter-tech/dsh-milestone · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH web arayüzünün sağına, her kullanıcı mesajı için bir nokta çizen bir şerit ekliyor. Noktanın üzerine gelince mesaj önizlemesi, saat, tur numarası, süre, TTFT (ilk token'a kadar geçen süre), tok/s ve token sayısı görünüyor; tıklayınca o mesaja atlıyor. Tüm oturumu kapsayan liste, tam metin araması, yer imi ve `#msg=` bağlantıları da var; şerit istenirse sürüklenebilen yarı saydam bir topa dönüşüyor.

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
- **Canlı (2026-12-03):** Yıldız: **26** · Fork: **1** · Açık issue/PR: **2** · Son push: 2026-09-12 · Son sürüm: **v0.7.2** (2026-09-12)
- Son commit: **12 Eylül 2026** · Yıldız: **24** · Açık issue: **3** · Son sürüm: **v0.7.2 (12 Eylül 2026, toplam 9 sürüm)**
- Değerlendirme: **durgun** — 9 sürüm ve 459 testlik olgun bir taban var ama iki aydır commit yok ve güncel DSH hattında doğrulanmamış.

## Best practices
- **Kurulum:** `dsh plugin --profile web add dsh-milestone` → `dsh web`. Kaynaktan: `github:SnowCrescenter-tech/dsh-milestone#main`.
- **Uzun oturum:** Önce "tüm sorular" listesini açıp orada filtrele; nokta nokta gezmek yerine liste + `Enter` çok daha hızlı.
- **Yükseltme öncesi:** `DSH_HOME=/tmp/dsh-smoke dsh plugin --profile web add dsh-milestone` ile tek kullanımlık profilde dene, `dsh --profile web --dump-config` çıktısını kontrol et.
- **Yer darsa:** Ayarlardan "sabit / sürüklenebilir" seç, topu sol alt köşeye taşı; sağ paneli kullanan eklentilerle çakışma biter.

## Alternatifler
- DSH'nin yerleşik oturum içi araması — birkaç düzine mesajlık kısa oturumlarda eklentiye gerek yok.
- `dsh-better-sidebar` gibi gezinme eklentileri — ihtiyaç oturum düzeyinde gezinmekse daha uygun.
- Oturum günlüklerini `jq`/`grep` ile taramak — tek seferlik "hangi oturumda geçmişti" sorusu için en hafif yol.

## Karar özeti
- ✅ **Kullan:** Düzenli olarak 50+ turluk oturumlar açıyorsan ve TTFT/token verisini tur bazında görmek istiyorsan.
- ✅ **Kullan:** Oturum içi tam metin arama, kalıcı yer imi ve `#msg=` bağlantısı iş akışının parçasıysa.
- ❌ **Kullanma:** DSH `0.2.x`/`0.3` hattında kararlılık şart olan bir profilde; bu sürümlerde doğrulama kanıtı yok.
- ❌ **Kullanma:** Kısa oturumlarla çalışıyorsan; kazanç maliyeti karşılamaz.
