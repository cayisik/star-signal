# RemoveMacAI — macOS 27'de Apple Intelligence'ı kapatıp ~12 GB yer açan native uygulama + CLI

**Repo:** https://github.com/omlahore/RemoveMacAI · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
macOS 27, Apple Intelligence'ı kapatmak için tek bir ana anahtar sunmuyor ve indirilen yapay zekâ modelleri diskte ~12 GB yer kaplıyor. RemoveMacAI; Siri, Writing Tools, Genmoji, Image Playground, ChatGPT entegrasyonu gibi özellikleri kapatıp modellerini siliyor ve yeniden indirilmelerini engelliyor. Bunun üzerine analitik/reklam kapatma, Finder/Dock ince ayarları, arka plan güncelleyicilerini devre dışı bırakma ve disk temizliği gibi ek "debloat" işlemlerini de tek arayüzde topluyor — ve her değişiklik geri alınabiliyor.

## Kullanım alanları
- Küçük SSD'li (256 GB) Apple Silicon Mac'lerde AI modellerini silip ~12 GB geri kazanmak
- Gizlilik odaklı kullanıcılar: Mac Analytics, kişiselleştirilmiş reklamlar, Spotlight web sonuçlarını kapatmak
- Mac yöneticileri: `removemacai export` ile `.mobileconfig` üretip Jamf/Kandji/Intune üzerinden kurumsal dağıtım yapmak
- Geliştiriciler: Xcode derleme verisi, kullanılmayan simülatörler ve cihaz desteği temizliği
- Sıfır kurulumla denemek isteyenler: CLI'ı geçici klasörden çalıştırıp hiçbir şey kurmadan test etmek
- Sistem modifikasyonu sonrası geri dönüş: `removemacai revert` ile tüm değişiklikleri eski hâline döndürmek

## Avantajlar
- Her değişiklik uygulanmadan önce gösteriliyor ve `journal.json`'a eski değer kaydedildiği için bire bir geri alınabiliyor
- SIP (System Integrity Protection) açık kalıyor; `/System` altına dokunulmuyor, ağ isteği yok, veri toplanmıyor
- Native SwiftUI uygulaması + CLI aynı program: terminal sevenler ve GUI sevenler aynı undo geçmişini paylaşıyor
- `--dry-run`, `tweaks --json`, MDM export gibi otomasyon ve uyumluluk (compliance) dostu seçenekler var
- The Verge, Ars Technica, MacRumors, Daring Fireball gibi yayınlarca haberleştirilmiş; topluluk ilgisi yüksek (4.7k yıldız)
- Apple'ın asset servisi üzerinden model silme yöntemi, kanıtlanmış `pared` projesinin üzerine kurulu

## Dezavantajlar
- **Sadece macOS 27 + Apple Silicon:** macOS 26 ve öncesi desteklenmiyor (Sequoia desteği için açık issue ve PR var, henüz birleştirilmemiş)
- **İmzasız/notarize edilmemiş:** İlk açılışta System Settings > Privacy & Security'den manuel onay gerekiyor; kurumsal ortamlarda bayrak olabilir
- **Tek satır `curl | bash` kurulumu:** HN'de klasik güvenlik eleştirisi aldı; script'i önce incelemek isteyenler için dezavantaj
- **Genç proje:** Eylül 2026 sonunda oluşturuldu; 4evy'nin `pared` projesinin üzerine inşa edilmiş olduğu ve "sadece wrapper" olduğu yönünde HN eleştirileri var
- **Açık hatalar mevcut:** `--keep siri` çalışmıyor, Homebrew kurulumunda `removemacai app` pencere açmıyor, medya tuşu ayarı VLC/Spotify'ı da bozuyor, Spatial Photos modeli bazen "locks" nedeniyle silinemiyor
- Yapılandırma profili (MDM) yüklemeyi gerektiriyor; profilin cihazda kalıcı izi konusunda kullanıcı soruları var

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **6.442** · Fork: **181** · Açık issue/PR: **10** · Son push: 2026-12-03 · Son sürüm: **v1.3.0** (2026-11-30)
- Son commit: 15 Ekim 2026 (bugün) · Yıldız: 4.727 · Açık issue: 11 (+1 açık PR) · Son sürüm: v1.1.0 (11 Ekim 2026)
- Değerlendirme: **Aktif** — 2,5 haftada 68 commit, hızlı sürüm döngüsü, issue'lara hızlı yanıt. Ancak proje yaşını göz önünde bulundurarak uzun vadeli bakım riskini hesaba katın.

## Best practices
- **Tek seferlik büyük temizlik:** Yeni veya yeni güncellenmiş Mac'te önce CLI ile `removemacai clean` çalıştır → ne kadar yer açılabileceğini gör, sonra istediğin öğeleri isim vererek Trash'e taşı (dosyalar boşaltılana dek silinmiş sayılmaz).
- **Gizlilik kurulumu:** `removemacai apply --preset recommended` ile AI + analitik + reklamları kapat; daha agresif isteyenler `--preset maximum-privacy` ile Game Center ve Safari önerilerini de kapatabilir. CLI'da her komut önce değişikliği gösterip onay istiyor; script içinde `--yes`, ön izleme için `--dry-run` kullanın.
- **MDM/kurumsal dağıtım:** `removemacai export Policy.mobileconfig --preset recommended` ile profil üretip Jamf/Kandji/Intune'a yükleyin; uyumluluk raporlaması için periyodik olarak `removemacai tweaks --json` çıktısını toplayın.
- **Denemeden önce geri dönüş planı:** Kapatmak istediğiniz özellikleri (`--keep` listesi) önceden belirleyin; bir sorun çıkarsa `removemacai revert` veya uygulamada "Undo Everything" ile her şeyi geri alın.
- **Xcode/disk bakımı rutini:** Büyük Xcode güncellemelerinden sonra `removemacai clean` ile kullanılamayan simülatörleri ve cihaz destek dosyalarını temizleyin; bu işlemler Trash'e değil doğrudan silindiği için önce çıktıyı okuyun.

## Alternatifler
- **pared (4evy)** — RemoveMacAI'nin altında yatan orijinal araç. Nix/nix-darwin/Home Manager entegrasyonu istiyorsanız veya daha az katmanlı bir çözüm arıyorsanız bunu seçin (235 yıldız, aynı model silme yöntemi).
- **Elle System Settings + `defaults write`** — Sadece birkaç ayar kapatacak, üçüncü parti araç istemeyen ve terminale hâkim kullanıcılar için yeterli.
- **OnyX / DevCleaner / CleanMyMac** — AI modelleri özelinde değil genel disk temizliği için; RemoveMacAI'nin AI kaldırma yeteneğini sağlamazlar, birlikte kullanılabilirler.
- **AppCleaner / Pearl** — Apple'ın izin verdiği opsiyonel uygulamaları (GarageBand, iMovie vs.) silmek için daha odaklı araçlar; RemoveMacAI bunu zaten yapıyor ama tek başına app uninstaller arıyorsanız gereksiz.

## Karar özeti
- ✅ **Kullan:** Apple Silicon + macOS 27 kullanıyorsan, disk alanı kısıtlıysa veya Apple Intelligence'ı istemiyorsan; geri alınabilirlik ve SIP'in açık kalması senin için önemliyse; Mac yöneticisiysen ve MDM profili üretmek istiyorsan.
- ❌ **Kullanma:** macOS 26 veya öncesindeyse (destek yok, PR bekliyor) ya da Intel Mac'teysen; notarize edilmemiş uygulama ve `curl | bash` kurulumu kurumsal politikanıza uymuyorsa; Apple Intelligence özelliklerinden bazılarını (örn. Writing Tools, Photos Clean Up) düzenli kullanıyor ve tekrar indirmenin zahmetine girmek istemiyorsan.
