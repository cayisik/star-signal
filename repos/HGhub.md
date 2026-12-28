# HGhub — JavaScript eklentileriyle farklı kaynakları tek oynatıcıda toplayan Tauri tabanlı video oynatıcı

**Repo:** https://github.com/Minireel/HGhub · **Dil:** Rust · **Lisans:** PolyForm Noncommercial 1.0.0 (GitHub API'de NOASSERTION)

## Ne işe yarar?
HGhub, içerik barındırmayan genel amaçlı bir video oynatıcıdır: uygulama boş gelir, izlenecek kaynakları kullanıcı JavaScript eklentisi (HPP protokolü) olarak kendisi içe aktarır. Tarama, arama, oynatma, favoriler, izleme geçmişi ve kaldığın yerden devam etme tek arayüzde toplanır; HLS ve normal video, hat/kalite/çözümleyici (parser) değiştirme desteklenir. Rust + Tauri 2 + React + TypeScript ile yazılmıştır; belgeler Çince. README açıkça "uygulama içerik kaynağı içermez, üçüncü taraf eklenti dağıtmaz, resmi kaynak listesi yoktur" der.

## Kullanım alanları
- Kendi içerik kaynaklarını (dizi/film/reels/Canlı yayın) tek masaüstü + mobil oynatıcıda birleştirmek isteyenler
- Kendi kaynağına eklenti yazmak: HPP protokolü ve "Agent ile eklenti geliştirme rehberi" belgelenmiş
- Windows ve Android'de aynı arayüzle izleme; Linux (.deb/.AppImage), macOS (.dmg) ve imzasız iOS (.ipa) derlemeleri de yayınlanıyor
- Yerel kütüphane yönetimi: favoriler, izleme geçmişi, takip (追更), eklentinin sunduğu bulut listelerini yerele aktarma
- Çevrimdışı/platform dışı akışları onaylı şekilde sistem oynatıcısına devretmek (HTTP(S), magnet, ed2k, rtsp, rtmp)

## Avantajlar
- İçerik dağıtmıyor; kod ile içeriği ayıran eklenti mimarisi (QuickJS sandbox, ağ politikası, kota) ciddi düşünülmüş
- Tauri 2 sayesinde Electron'a göre küçük kurulum dosyası ve düşük kaynak tüketimi; Rust çekirdek + modern React arayüz
- Açık ve ayrıntılı destek matrisi (`docs/developers/status.md`): neyin test edildiği, neyin "cihazda doğrulanmadı" olduğu dürüstçe yazılmış
- Hızlı sürüm ritmi: 1,5 ayda v0.0.7 → v0.0.11 (6–11 Aralık arası neredeyse 2 günde bir sürüm)
- README + çevrimiçi doküman sitesi + eklenti protokol dokümanları ve PR akışı mevcut (topluluk PR'ları merge ediliyor)
- Noncommercial lisans ama net bir "ticari kullanım/para kazanma yasak, ticari lisans verilmez" duruşu

## Dezavantajlar
- **Erken aşama:** sürümler hâlâ v0.0.x; HPP protokolü `1.0.0-dev`, kırıcı değişiklik riski yüksek. README "erken geliştirme aşaması" diyor
- **Tek geliştirici:** README "proje tek kişi tarafından bağımsız yönetiliyor, yanıt/onarım taahhüdü yok" diyor; bakım 15K yıldıza göre tek noktaya bağlı
- **Lisans kısıtı:** PolyForm Noncommercial 1.0.0 — ticari üründe, reklam gelirli bir sitede veya ücretli hizmette kullanılamaz (GitHub lisans etiketi NOASSERTION görünür)
- **Platform eksikleri:** öncelik Windows + Android; macOS'ta PiP/otomatik sonraki bölüm, iPad'de yönelim, Android'de eklenti klasörü izinleri açık issue (bkz. #182, #179, #178); DASH/ASS altyazı desteklenmiyor; TV/IPTV henüz yok (#176)
- **İçerik boşluğu:** kutu gibi kurunca hiçbir şey oynatmaz; eklentiyi kullanıcı bulmak ve güvenmek zorundadır. Eklentiler üçüncü taraf, denetlenmemiş kod çalıştırır — güvenlik sorumluluğu kullanıcıda
- **Dağıtım/güven sinyalleri:** yalnızca Çince doküman; iOS IPA imzasız; repo 2026-11-03'te oluşturulmuş — topluluk (NodeSeek) bunun daha önce silinen HGhub'un "yeniden doğuşu"/yeniden yazımı olduğunu söylüyor; eski API/şifre çözme kodu kaldırılmış, eski hesaplar/geçmiş taşınmıyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **15.199** · Fork: **10.011** · Açık issue/PR: **25** · Son commit: **2026-12-14** · Son sürüm: **v0.0.11** (2026-12-14) · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 14 Aralık 2026 (2026-12-14), son push 18 Aralık 2026; 3 Kasım 2026'da açılan repo ~7 haftada 15,2K yıldız ve 10K forka ulaştı.

## Best practices
- **Önce hassas olmayan bir cihazda deneme:** Windows 11 x64 veya Android 14 (API 35) APK kur; eklentisiz aç, eklenti merkezinde bir eklentiyi dosyadan içe aktar, oynatmayı ve geçmişin kaydedildiğini kontrol et. Ana platformlar dışında (macOS/iOS/Linux) davranışı doğrulanmış sayma.
- **Eklenti güvenliği:** yalnızca kaynağını bildiğin eklentileri yükle; HPP protokolünün ağ politikası/kota sınırlarını (`docs/plugin-protocol/`) okumadan rastgele topluluk listesi ekleme. Eklenti hesaba giriş istiyorsa WebView giriş penceresini kullan, parolayı eklenti dosyasına gömme.
- **Kendi eklentini yazacaksan:** önce `docs/developers/agent.md` ve "destek durumu" tablosunu oku; yalnızca "çekirdek uygulandı / doğrulandı" satırlarına güven, DASH/ASS'ı kapsam dışında tut.
- **Sürüm güncellemesi:** v0.0.x döneminde otomatik güncellemeyi beklemek yerine changelog'u oku; hata olursa önceki sürüm dosyasıyla geri dönüş planı tut (eklenti güncelleme hatasında da son çalışan sürüme dönüş var).
- **Ticari proje/şirket içi:** lisans nedeniyle kullanma; sadece kişisel/kişisel araştırma kullanımı için değerlendir, yasal içerik kaynaklarının kendi kullanım şartlarını ayrıca kontrol et.

## Alternatifler
- **Kodi / Jellyfin client** — kendi medya sunucun veya resmi/olgun eklenti ekosistemi (Plex, YouTube vb.) arıyorsan
- **Stremio** — içerik eklentileri (addon) ile benzer felsefe, daha olgun ve çok platformlu; lisansı ve dağıtımı farklı
- **mpv / VLC / IINA** — eklenti değil, doğrudan URL/dosya oynatan basit, stabil, açık lisanslı oynatıcı yeterliyse
- **yt-dlp + mpv** — belirli platformlardan içerik çekmek yeterliyse; arayüzsüz ama kanıtlanmış
- **Android TV Box / iptv player'lar** — TV/IPTV odaklıysa (HGhub'da TV desteği henüz istek aşamasında)

## Karar özeti
- ✅ **Kullan:** Kişisel kullanımda, kendi JS eklentilerinle (veya güvendiğin kaynaklarla) Windows/Android'de tek oynatıcıda film/dizi/canlı yayın izlemek istiyorsan; erken aşama ve kırıcı değişiklik riskini kabul ediyorsan; Tauri/Rust + eklenti mimarisiyle katkı vermeyi veya kendi eklentini yazmayı hedefliyorsan.
- ❌ **Kullanma:** Ticari üründe veya gelir getiren bir hizmette kullanacaksan (lisans yasaklıyor); stabilite/destek garantisi, çoklu platform (macOS/iOS/Linux tam desteği), TV/IPTV, altyazı (ASS/DASH) şartsa; kurulum sonrası hazır içerik bekliyorsan; tek geliştirici riskini ve üçüncü taraf eklenti kodunun güvenlik yükünü taşımak istemiyorsan.
