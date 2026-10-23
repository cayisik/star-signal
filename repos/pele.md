# Pele — Mermaid diyagramlarını SVG’ye çeviren hafif TypeScript kitaplığı

**Repo:** https://github.com/obsidianmd/pele · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Pele, Mermaid metin tanımlarını SVG diyagramlarına dönüştüren bir JavaScript/TypeScript kitaplığıdır. README’ye göre Mermaid 12.1.0’da yerleşik olan diyagram türlerini destekler; tarayıcıda çizim, temaya uyum ve görünür alan boyutuna göre yerleşim işlevleri sunar. Mermaid.js’in birebir aynısı değil; kendi düzen ve görsel stilini kullanır.

## Kullanım alanları
- Web uygulamasında Mermaid metninden diyagram üretmek
- Markdown benzeri içerikte akış şemaları ve diğer desteklenen diyagramları göstermek
- CSS değişkenleriyle uygulamanın renk ve yazı tipine uyan grafikler çizmek
- Tarayıcıda `mount()` ile kapsayıcı boyutuna göre diyagram yerleştirmek
- İhtiyaç duyulan diyagram türlerini ayrı kaydederek başlangıç paketini küçültmek

## Avantajlar
- README’ye göre çalışma anında ek bağımlılığı yok; küçük ve eşzamanlı render API’si var
- Mermaid’in birçok yerleşik diyagram türünü kapsama hedefi geniş
- Tema değişimlerine CSS değişkenleriyle yanıt verebiliyor
- Küçük paket için diyagram türlerini tek tek kaydetme veya gecikmeli yükleme seçenekleri bulunuyor
- Test, derleme ve kıyaslama komutları repo içinde belgelenmiş
- MIT lisansı belirtilmiş

## Dezavantajlar
- Yeni ve hızlı gelişen bir proje; geriye dönük uyumluluk ve uzun dönemli bakım geçmişi henüz sınırlı
- Mermaid ile aynı çıktı ve görsel düzeni beklenmemeli; uyumluluk Mermaid 12.1.0 sözdizimi ve ayrı bir renderer üzerinden sağlanıyor
- Mevcut Mermaid.js kullanan projelerde geçiş öncesi gerçek diyagram kümesiyle doğrulama gerekir
- Bazı geliştirme/kıyaslama adımları özel ortam ister; örneğin Mermaid benchmark’ı Node 22+ ve headless Chrome gerektiriyor

## Repo sağlığı
- Son commit: 22 Ekim 2026 · Yıldız: 3.169 · Açık issue: 11 · Son sürüm: 1.9.0 (22 Ekim 2026)
- Değerlendirme: **Aktif** — son commit ve sürüm yakın tarihte; repo arşivlenmemiş. Sayılar 23 Ekim 2026 tarihinde GitHub API’den alınmıştır.

## Best practices
- **Senaryo:** Ürün dokümantasyonunda Mermaid çizimleri gösterme → **Nasıl kullanılır:** Önce `render()` ile temsilî diyagramları SVG’ye çevir; farklı Mermaid sözdizimi örneklerini otomatik testte tut.
- **Senaryo:** Kullanıcıların girdiği diyagramları gösterme → **Nasıl kullanılır:** Pele’nin güvenlik yönergelerini izle; SVG’yi uygulamanın sanitizasyon (güvensiz içeriği temizleme) akışından geçir ve hata durumlarını ele al.
- **Senaryo:** Büyük istemci paketi → **Nasıl kullanılır:** Tüm diyagram türlerini içeren giriş yerine yalnızca gereken modülleri `register()` ile ekle veya `renderAsync()` kullan; paket boyutunu ölç.
- **Senaryo:** Tema destekli arayüz → **Nasıl kullanılır:** `--pele-*` CSS değişkenlerini uygulamanın tema değişkenlerine bağla ve açık/koyu temalarda çıktıyı doğrula.

## Alternatifler
- Mermaid.js — Mermaid’in kendi renderer’ı, geniş ekosistemi ve onunla birebir davranış daha önemliyse.
- D2 — farklı bir diyagram dili ve ayrı bir tasarım/derleme akışı tercih ediliyorsa.

## Karar özeti
- ✅ **Kullan:** Mermaid sözdizimiyle SVG üretmek, hafif istemci entegrasyonu ve CSS teması istiyorsan; önce kendi diyagramlarınla uyumluluğu test et.
- ❌ **Kullanma:** Mermaid.js’in çıktısının piksel düzeyinde aynısını, tam geriye dönük uyumluluğu veya olgun ve uzun süreli bakım geçmişini şart koşuyorsan.
