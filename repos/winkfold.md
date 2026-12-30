# winkfold — Sabit kullanıcı kimliğinden hareketli SVG avatar üreten kütüphane

**Repo:** https://github.com/AdityaKodez/winkfold · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Winkfold, kullanıcı adından veya kimliğinden her zaman aynı avatarı üreten bir JavaScript kütüphanesidir. On bir pakette 215 çizim sunar; bazıları imleci izler, tıklanınca tepki verir veya hafifçe hareket eder. Fotoğraf varsa onu, yoksa ya da yüklenmezse avatarı gösterir. React, sunucu bileşenleri, Vue, Svelte, Web Components ve düz HTML ile kullanılabilir.

Avatarın kararlı kalması için kullanıcı adının değil, değişmeyen hesap kimliğinin girilmesi daha doğrudur. Kullanıcı adı düzeltildiğinde eski yüz de değişebilir. Kitaplık bu kimlikten kolayca aynı çizimi bulur; fakat bunun kimlik doğrulama sonucu olduğunu düşünmemek gerekir.

Fotoğraf adresi verildiğinde önce fotoğraf gösterilir. Adres boşsa veya yüklenemezse çizime döner. Bu, "bozuk resim simgesi" yerine aynı kişinin tutarlı görünümünü sağlar. Bütün paketleri indirmek yerine ekranda yalnız Blocks kullanıyorsan onun küçük alt paketini içeri alabilirsin.

## Kullanım alanları
- Profil fotoğrafı olmayan kullanıcılara tutarlı görsel vermek.
- Yorum ve ekip listelerini canlandırmak.
- `boring-avatars` yerine daha çeşitli çizim kullanmak.
- Sunucuda tarayıcı kodu göndermeden avatar üretmek.
- Çevrimdışı kullanıcıda fotoğraf yerine sabit yüz göstermek.
- Takım kartında avatarları küçük bir grup hâlinde dizmek.
- Eski boring-avatars ekranını aynı kullanıcı kimliğiyle taşımak.

## Avantajlar
- **Kararlı sonuç:** aynı kimlik ve ayar aynı karakteri verir.
- **Çalışma bağımlılığı yok:** yalnız kullandığın paketi içeri alabilirsin.
- **Erişilebilirlik düşünülmüş:** klavye tepkisi ve azaltılmış hareket desteği var.
- **Kolay geçiş:** `boring-avatars` ile benzer ayar adları kullanılıyor; lisans MIT.
- **Sunucuda çizilebiliyor:** `/server` yolu tarayıcıya çizim kodu göndermeden avatar üretmeyi sağlıyor. Yavaş bağlantıda liste daha erken görünür.
- **Tarz seçimi geniş:** posta pulu, piksel, mürekkep, gezegen ve çiçek gibi farklı paketler var; tek bir çocukça karaktere mahkûm değilsin.
- **Tepkiler sınırlandırılabiliyor:** imleç, tıklama veya klavye etkileşimini kapatıp aynı çizimi durağan kullanabilirsin.
- **Bilgi taşımadan üretilebiliyor:** kalıcı ama anlamsız hesap kimliği kullanınca kullanıcının e-postasını avatar isteğine koymak gerekmiyor.
- **Birden çok altyapıya uygun:** React yanında Vue, Svelte, Web Components ve düz HTML yolları ayrı anlatılmış.
- **Fotoğrafa geçiş kademeli olabilir:** kullanıcı daha sonra resim yüklese bile aynı bileşen kalıyor. Fotoğraf silinirse eski, tanıdık çizim kendiliğinden geri gelir.

## Dezavantajlar
- **Benzersiz değildir:** 215 çizim ve renkler farklı kullanıcılarda tekrar edebilir; kimlik doğrulamada kullanılamaz.
- **Ad değişirse avatar değişir;** kalıcı hesap kimliği vermelisin.
- **Bazı paketler ağır:** Planets ve Petals içinde JPEG doku var, Fruits ayrı yüklenmeli.
- **CSP ayarı gerekebilir:** dokulu avatarlar `img-src data:` izni istiyor.
- **Çok hareket dikkat dağıtabilir:** uzun kullanıcı listesinde etkileşimi kapatmak gerekebilir.
- **Aynı ad aynı sonuç verir, farklı ad farklı yüz garantisi vermez:** iki müşterinin aynı çizimi alması olağan. Tek kişi seçme veya güvenlik listesinde yardımcı bir işaret değildir.
- **Paket değiştirmek eski görünümü bozar:** seçilen avatar kümesini sonradan genişletirsen mevcut kimlikler farklı çizime düşebilir. Güncelleme öncesi karşılaştırma gerekir.
- **Süs paketi küçük ekranda büyüyebilir:** gezegen dokusu ve hareket, düşük güçlü telefonda uzun liste kaydırırken gözle görülen gecikme yaratabilir.
- **Karakter herkese uymayabilir:** kurumsal veya sağlık uygulamasında oyunbaz yüz, ciddi içeriğin tonunu bozabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **664** · Fork: **29** · Açık issue/PR: **4** · Son commit: [2026-12-30](https://github.com/AdityaKodez/winkfold/commit/62a3d24391cfc60849fee6c245a2b915299f8d66) · Son sürüm: [avatars-v2.9.0](https://github.com/AdityaKodez/winkfold/releases/tag/avatars-v2.9.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/AdityaKodez/winkfold)
- Değerlendirme (2026-12-30): **çok aktif** — 6 Aralık 2026'da açıldı, avatar paketi 2.9.0'da. Yalnız birkaç PR açık. Belgeler incelendi, paket boyutu ölçülmedi.

## Best practices
- **Senaryo:** Hesap avatarı → **Nasıl kullanılır:** `name` alanına e-posta yerine değişmeyen, kişisel bilgi taşımayan bir kimlik ver.
- **Senaryo:** Hızlı liste → **Nasıl kullanılır:** Tek paketi `/server` yolundan kullan, hareketi yalnız profil sayfasında aç.
- **Senaryo:** Dayanıklılık → **Nasıl kullanılır:** Bozuk fotoğraf adresi, klavye ve azaltılmış hareket ayarını test et.
- **Senaryo:** Hesap kimliği → **Nasıl kullanılır:** Avatar girdisi olarak değişmeyen iç kimlik ver. Görünür kullanıcı adı veya e-postayı günlükteki resim adresine koyma.
- **Senaryo:** Pakete bağlama → **Nasıl kullanılır:** Beğenilen avatarın adı, paketi ve sürümünü tasarım kaydında sakla. Yeni sürüme geçmeden önce 20 mevcut kullanıcıyı yan yana karşılaştır.
- **Senaryo:** Uzun liste → **Nasıl kullanılır:** 500 kullanıcıyı mobil ekranda kaydır. İmleç izlemeyi kapalı, sunucuda çizimi açık ve doku paketini kapalı tutarak süreyi ölç.
- **Senaryo:** Bozuk fotoğraf → **Nasıl kullanılır:** Boş, yanlış ve yavaş resim adreslerini ayrı dene. Kullanıcı adının ekran okuyucuda yine anlaşıldığını kontrol et.
- **Senaryo:** Hareket ayarı → **Nasıl kullanılır:** Azaltılmış hareket kullanıcısında karakterin durduğunu gör. Aynı ayarın yalnız ilk sayfada değil, yeni eklenen profil kartında da çalıştığını dene.
- **Senaryo:** Seçim → **Nasıl kullanılır:** Kullanıcıya avatarı değiştirme veya kendi fotoğrafını yükleme yolu bırak. Rastgele çizimi zorunlu kimlik gibi sunma.
- **Senaryo:** Tasarım kararı → **Nasıl kullanılır:** Tek pakette kal ve renk paletini markaya göre sınırla. Aynı listede posta pulu, piksel ve çiçek görünce kullanıcı bunların farklı hesap türleri olduğunu sanabilir.
- **Senaryo:** Güvenlik kuralı → **Nasıl kullanılır:** Sıkı içerik politikası varsa önce dokusuz pakette dene. Yalnız bir gezegen avatarı için bütün sitede `data:` görsellerine izin verme.

## Alternatifler
- **DiceBear** — Çok farklı çizim tarzı ve dış servis seçeneği istiyorsan.
- **boring-avatars** — Daha küçük, soyut şekiller yetiyorsa.
- **visi** — Kullanıcı değil, yapay zekâ ajanının durumunu göstereceksen.
- **Multiavatar** — Kimlikten üretilen çok sayıda farklı karakter istiyorsan.
- **Avvvatars** — Daha yalın harf ve biçim avatarı yeterliyse.

## Karar özeti
- ✅ **Kullan:** Fotoğrafsız kullanıcılara tutarlı ve sevimli avatar vermek istiyorsan.
- ❌ **Kullanma:** Her kullanıcıda benzersiz görsel, resmî kurumsal ton veya güvenlik amaçlı kimlik gerekiyorsa.
