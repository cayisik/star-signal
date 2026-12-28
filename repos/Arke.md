# Arke — Rust ve GPUI ile yazılmış, donmayan GPU hızlandırmalı Windows dosya gezgini

**Repo:** https://github.com/Koimsurai/Arke · **Dil:** Rust · **Lisans:** AGPL-3.0

## Ne işe yarar?
Arke, Windows 10/11 için Windows Gezgini'nin (File Explorer) yerine geçmeyi hedefleyen açık kaynak bir dosya yöneticisi. Zed editörünün GPUI arayüz kütüphanesiyle çizilir; listeleme, sıralama, küçük resim, arama ve dosya işlemleri arayüz iş parçacığından bağımsız çalıştığı için 100.000 dosyalı klasörlerde ya da yavaş ağ paylaşımlarında bile pencere akıcı kalır. Yerel diskler için dosya adı indeksi tutar, sekmeli dikey kenar çubuğu, çalışma alanları, çift panelli görünüm ve Quick Look önizlemeleri sunar; tek bir küçük exe olarak kurulur (x64/ARM64).

## Kullanım alanları
- Windows'ta binlerce küçük dosyayla çalışırken (derleme çıktıları, log klasörleri, arşivler) donmayan bir gezgin arayanlar
- Tüm diski saniyeler içinde dosya adına göre aramak; tür/boyut/tarih filtresi ve dosya içi arama yapmak
- Aynı anda çok klasörle çalışmak: sekmeler, çalışma alanları, senkron/karşılaştırmalı çift panel
- Yavaş ağ paylaşımları, zip/7z/tar/RAR arşivleri ve deneysel SFTP/WebDAV/FTP bağlantıları
- Klavyeyle tam kullanım ve ekran okuyucu desteği isteyen (NVDA ile test edilmiş) kullanıcılar
- Windows Gezgini'nin yerine varsayılan klasör açıcı olarak denemek (isteğe bağlı, geri alınabilir)

## Avantajlar
- Akıcılık mimariye gömülü: GPU üstünde sanallaştırılmış liste; 1.000.000 dosyalı klasörü 2,5 saniyede açıyor (geliştiricinin karşılaştırma tablosu)
- Küçük dosya işlemlerinde belirgin fark: 20.011 dosyayı Geri Dönüşüm Kutusu'na 0,2 sn'de (Gezgin 22 sn); paralel kopyalama, tek seferde geri alma/yineleme
- Yerel dosya adı indeksi ("Everything" tarzı sözdizimi, docs/search.md) ile anında arama
- Mütevazı sistem etkisi iddiası: telemetri yok, hesap yok, reklam yok; sadece güncelleme kontrolü ve kendi açtığın ağ konumları
- Geri alınabilir derin Windows entegrasyonu: kayıt defteri değişiklikleri belgeli ve `arke --restore-explorer` / kaldırma ile geri dönüyor
- Olgunlaşma hızı yüksek: 8 Kasım 2026'da açıldı, 6 haftada 0.14.1'e ve ~22 bin yıldıza ulaştı; altı haftada 40+ basın/medya ilgisi ve 10+ dilde README var

## Dezavantajlar
- Tek kişilik proje (Koimsurai): inceleme/onay tek kişide; 1.0'a kadar dış pull request kabul edilmiyor — katkı vermek isteyen ekip için risk
- Çok genç ve hızlı kırılan sürüm: 0.x serisi, 18–21 Aralık arasında üç sürüm (0.14.0 → 0.14.1 → rc); her güncelleme yeni regresyon riski
- Açık issue yükü yıldız sayısına göre aşırı: 747 açık issue/PR; hata bildirimi ve düzeltme desteği gecikebilir
- Windows 11 SmartScreen uyarısı: exe'ler Windows tarafından kod imzalı değil (SignPath ile imzalanıyor); antivirüs yeni sürümü engelleyebilir. Ayrıca aynı adı kullanan sahte indirme siteleri kötü amaçlı yazılım dağıtıyor — yalnızca GitHub Releases veya Scoop kullanılmalı
- Daha çok Windows ürünü: Linux sadece önizleme/beta, macOS henüz yok; eklenti API'si yok, varsayılan olarak başka programların Aç/Kaydet iletişim kutularını değiştirmiyor
- Kendi kıyaslamaları geliştirici ölçümü: Gezgin araması, Windows'un indekslemediği klasörlerde karşılaştırılıyor; "her yerde hızlı" iddiası bağımsız ölçümle doğrulanmalı
- AGPL-3.0: evde/işte kullanmak serbest, ama Arke'yi değiştirip dağıtır veya ağ üzerinden servis edersen kaynak açma yükümlülüğü doğar

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **23.236** · Fork: **923** · Açık issue/PR: **791** · Son commit: **2026-12-21** · Son sürüm: **v0.14.1** (2026-12-20) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 21 Aralık 2026 (2026-12-21), son sürüm v0.14.1 20 Aralık 2026'da; günlük commit temposu sürerken 791 açık issue/PR birikimi büyüyor.

## Best practices
- **Pilot geçiş:** Önce kurulum yerine taşınabilir (portable) `arke.exe`'yi bir klasörden çalıştır; "Open folders in Arke" ayarını kapalı tutup birkaç gün 100K dosyalı klasörlerde dene, memnun kalırsan varsayılan yapıcıyı aç. Geri dönmek istersen `arke --restore-explorer`.
- **Güvenli indirme:** Yalnızca `github.com/Koimsurai/Arke/releases/latest` veya `scoop bucket add arke https://github.com/Koimsurai/scoop-bucket` kullan; indirdiğin exe'nin SHA-256'sını sürüm notlarındaki listeyle karşılaştır, istersen `gh attestation verify` ile doğrula. `arke-explorer.com` gibi sitelere güvenme.
- **Antivirüs istisnası:** Kurumsal makinede yeni sürüm engellenirse `arke.exe` ve kurulum klasörünü istisnaya ekle; Arke başlamazsa günlüğe `%LOCALAPPDATA%\Arke\arke.log` dosyasından bak.
- **İndeksli arama:** Tam disk aramasını sık kullanacaksan Ayarlar'dan arama servisini aç; NTFS/ReFS yerel disklerde MFT günlüğü hızlıdır, ağ paylaşımlarında günlük yeniden tarama sınırlarına (2 milyon öğe, anlık görüntü klasörlerini atlama) dikkat et.
- **Güncelleme disiplini:** Sürüm adaylarıyla (rc) günlük iş makinende deneme; kararlı sürümden kararlı sürüme geç ve sorun çıkarsa Arke'nin otomatik önceki sürüme dönme davranışını bekle (antivirüs engellediyse istisna ekleyip tekrar dene).

## Alternatifler
- **Windows Gezgini** — sıfır kurulum, sistem entegrasyonu ve kararlılık önemliyse; sorun yaşamaktan çekiniyorsan
- **Files** — daha olgun, topluluk destekli, eklenti ve bulut entegrasyonu geniş bir alternatif istiyorsan (Arke'nin eksik dediği etiket/derin entegrasyon tam orada)
- **Everything (voidtools)** — yalnızca ışık hızında dosya adı araması yeterliyse; Arke'nin arama sözdizimi zaten ondan esinlenmiş
- **Total Commander / Directory Opus / XYplorer** — çift panelli, klavye ağırlıklı, on yıllardır olgunlaşmış ticari klasikler istiyorsan
- **File Pilot** — aynı yeni nesil hız yarışında alternatif, kapalı kaynak ama Arke'nin ölçümlerinde kıyaslandığı araç
- **Nautilus/Dolphin/Thunar (Linux)** — Linux'a geçince yerel dosya yöneticisi yeterliyse; Arke Linux'ta yalnızca önizleme

## Karar özeti
- ✅ **Kullan:** Windows 10/11'de Gezgini'nin yavaşlığından ve donmasından sıkıldıysan; büyük/yavaş klasörlerde akıcılığı önemsiyorsan; yeni bir 0.x aracın riskini kabul edip güncellemeleri takip edebiliyorsan; telemetrisiz, AGPL'li, denetlenebilir açık kaynak istiyorsan.
- ❌ **Kullanma:** Tek geliştiriciye bağlı ve dış PR kabul etmeyen bir araca kritik üretim iş akışını emanet edemiyorsan; imzasız exe/SmartScreen ile uğraşamıyorsan; 747 açık issue'ya rağmen hızlı hata düzeltmesi bekliyorsan; Windows dışı ana işletim sistemi kullanıyorsan (Linux beta, macOS yok); eklenti ekosistemi veya bulut/etiket özellikleri şartsa.
