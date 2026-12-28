# dsh-purge — DeepSeek Harness için topluluk sürümü yerel eklenti: 73 host yaması, prompt/ön ayar yönetimi, tanılama ve yedekleme-geri alma

**Repo:** https://github.com/kingcharleslzy-ai/dsh-purge · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
dsh-purge Community, DeepSeek Harness (DSH) masaüstü/web uygulamasına kurulan yerel bir eklentidir (`dsh-purge-community`). Host dosyalarına 73 yama uygulayarak onay/uyarı turlarını azaltır, sistem promptlarını, kuralları, ön ayarları (preset) ve yetenekleri tek panelden yönetir; her işlem öncesi otomatik yedek alır ve geri almayı mümkün kılar. Ek olarak "unrestricted" ön ayarı ve red-team/deneme (drill) araçlarıyla model kısıtlarını test etmeye yönelik "jailbreak/破甲" senaryolarını destekler. Resmî DeepSeek eklentisi değildir; 小杨 / YuJunZhiXue'nin kapatılan orijinal dsh-purge'unun topluluk çatalıdır.

## Kullanım alanları
- DSH Desktop/Web'de sık tekrarlayan onay ve güvenlik uyarılarını azaltıp ajanın kesintisiz çalışmasını sağlamak
- Sistem promptu, kişisel kural, ön ayar ve yetenek (skill) dosyalarını sürüm/geri alma disipliniyle yönetmek
- Yalnızca seçilen ön ayarlara prompt enjeksiyonu uygulamak (ön ayar bazlı beyaz liste)
- DSH güncellemesi sonrası bozulan host yamalarını `diagnose`/`reanchor` ile onarmak, `selfcheck` ile katman katman doğrulamak
- Kendi cihazında/modelinde kısıtların nasıl davrandığını red-team denemeleriyle ölçmek
- Bakım öncesi anlık görüntü alıp (`backup`) sorunlu kurulumu `rollback` ile eski hâle döndürmek

## Avantajlar
- Kapsamlı yaşam döngüsü: yedek, geri alma, geçici "tamamen devre dışı bırakma", sürüm izleme ve işlem kaydı (`audit`) kutudan çıkar
- Güçlü tanılama: 25+ katmanlı `selfcheck`, yama çapası kayması için `diagnose`/`reanchor`, enjeksiyonun modele ulaştığını doğrulayan `probe`
- Yerel-first: tüm mantık makinede çalışır, prompt ve yapılandırmayı buluta göndermez; MIT lisansı
- 73 host yaması ve ön ayar bazlı enjeksiyonla, resmî arayüzde bulunmayan ince ayar kontrolü
- Çok aktif geliştirme: 2026-10-16'da açıldı, 2 ayda 20 binin üzerinde yıldız; sürümler ve test paketleri (unit, Electron, smoke) sık
- Üç kurulum yolu (DSH market, resmî CLI, topluluk betiği) ve SHA256 doğrulamalı paket indirme

## Dezavantajlar
- **Host dosyalarını yamalar:** `Resources/app`/asar gibi DSH kurulum dosyalarını değiştirir; DSH her güncellendiğinde yamalar kırılabilir (issue #441 "适配新版本问题", 35 yorum) ve kurulumu bozma riski gerçektir
- **Kısıt kaldırma / jailbreak odağı:** "unrestricted" ön ayarı, prompt-injection ve kısıtları aşma araçları içerir; kurumsal politika, güvenlik denetimi ve hizmet şartları açısından risklidir; toplulukta "木马" (truva) suçlamasıyla açılmış bir issue (#310) da bulunur
- **Platform istikrarı zayıf:** Windows'ta paket değiştirme/başlatma hataları birçok issue'da tekrarlıyor (#165, #366, #248, #286, #460); resmî olarak yalnızca DSH Desktop ve Web doğrulanmış, TUI/headless desteklenmiyor
- **Yüksek issue yükü:** 49 açık issue; "破不开" (#520) ve "kısıtlar mı sıkılaştı" (#488) gibi beklentiyi karşılamayan raporlar var
- **Güven zinciri sınırlı:** Kurulum betiği doğrudan `master` dalından indirilir; SHA256 yalnızca sürüm paketi içindir, indirilen betiğin bağımsız imzası yoktur. Geniş dosya/ajan erişimi isteyen bir eklenti olduğundan kaynak denetimi şart
- **Belge ve kapsam:** Dokümantasyon ağırlıklı Çince (İngilizce README mevcut); README'nin ortasında aynı yazarın başka bir ürününün (Deepfall) tanıtımı yer alıyor. Orijinal proje 2026-10-27'de kapatıldığı için bu çatal gelecekte bakımsız kalabilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **20.916** · Fork: **6.246** · Açık issue/PR: **48** · Son commit: **2026-12-22** · Son sürüm: **v1.8.20** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-22, son sürüm v1.8.20 (2026-12-21); günlük commit ve neredeyse günlük sürüm temposu sürüyor.

## Best practices
- **Senaryo:** DSH'yi günlük iş için kullanıyorsun, uyarı turları sinir bozuyor → **Nasıl kullanılır:** Önce `--dry-run` ile topluluk betiğini çalıştır, DSH sürümünü `docs/compatibility.md` ile karşılaştır; kurulumdan sonra `purge-community selfcheck --json` çıktısında her katmanın `ok` olduğunu doğrula, ardından DSH'yi elle (⌘Q / sistem tepsisi) yeniden başlat.
- **Senaryo:** DSH güncellemesi sonrası panel "yamalar uygulanmadı" diyor → **Nasıl kullanılır:** `purge-community diagnose` ile dosya/satır ve aday çapaları incele, onayladıktan sonra `reanchor` ile yerel geçersiz kılma kaydet; gerekirse panelde "还原" (geri yükle) veya "完全停用" (tamamen devre dışı) seçeneğini kullan, asla `Resources/app` üzerine elle yazma.
- **Senaryo:** Yeni ön ayar ekledin, her oturumda enjeksiyon istemiyorsun → **Nasıl kullanılır:** Purge → 预设 → 白名单'de yalnızca istediğin ön ayarları işaretle; boş liste hiçbir oturumu etkinleştirmez. Değişiklik dosya değiştirmediyse yeniden başlatma gerekmez.
- **Senaryo:** Hassas veri içeren bir makinede deneme yapıyorsun → **Nasıl kullanılır:** Red-team/deneme araçlarını ve `unrestricted` ön ayarını ayrı, yetkili ve izole bir ortamda tut; otomatik güncellemeyi "yalnızca kontrol et" modunda bırak ve her sürümde `purge-community audit --limit 20` ile son işlemleri gözden geçir.
- **Senaryo:** Kurulum veya yükseltme sonrası sorun çıktı → **Nasıl kullanılır:** Purge → 状态 → 本机备份'ten işlem öncesi `backup_id`'yi seçip geri dön; gerekirse `purge-community rollback <id>` çalıştır ve `usage`/`prune` ile yedek disk kullanımını temizle.

## Alternatifler
- **Orijinal dsh-purge (YuJunZhiXue)** — 1.1.71'den sonrası kapalı kaynak olduğu için yeni özellik isteyenler için uygun değil; eski sürümde kalmak yeterliyse ve topluluk çatalına güvenmiyorsan tercih edilebilir
- **dsh-purge-plus (JeffKeeping)** — farklı bir topluluk çatalı denemek istiyorsan
- **Resmî DSH ayarları / AGENTS.md benzeri düz dosyalar** — host dosyalarını yamalamadan, yalnızca prompt ve kural özelleştirmesi yeterliyse en düşük riskli yol
- **Resmî DSH eklenti mağazası ve CLI'si** — yalnızca resmî olarak imzalanmış/desteklenen eklentilerle kalmak istiyorsan (dsh-purge resmî değil)

## Karar özeti
- ✅ **Kullan:** DeepSeek Harness Desktop/Web'i yoğun kullanıyor, tekrarlayan onay turlarını azaltmak ve prompt/ön ayar yönetimini yedekli-geri alınabilir biçimde yapmak istiyorsan; DSH sürümünü bilinçli takip edip güncelleme sonrası `selfcheck`/`diagnose` bakımını yapmaya hazırsan; jailbreak/red-team denemelerini yetkili ve izole bir ortamda yürütüyorsan.
- ❌ **Kullanma:** Kurumsal güvenlik politikası veya hizmet şartları kısıtları kaldıran/jailbreak araçlarını yasaklıyorsa; Windows'ta kararlı, sıfır bakım isteyen bir kurulum arıyorsan; DSH'nin host dosyalarına yama yapılmasını kabul etmiyorsan; resmî olarak desteklenen ve imzalı bir eklenti güven zinciri zorunluysa.
