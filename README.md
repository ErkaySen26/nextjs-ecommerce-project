# BU PROJE NE YAPIYOR? (Mala Anlatır Gibi)

Bu proje, internetteki bir oyuncak dükkanı gibi çalışıyor. Yani insanlar bilgisayardan veya telefondan girip ürünlere bakabiliyor, beğendiklerini sepete atabiliyor, isterse satın alabiliyor. Her şeyin kolay ve güvenli olması için özel kurallar ve araçlar kullanıyoruz.

---

# PROJEDE NELER VAR?
- **Ürünler:** Dükkan rafındaki oyuncaklar gibi, hepsi listeleniyor.
- **Sepet:** Beğendiğin ürünleri bir araya topladığın alışveriş arabası.
- **Kullanıcı:** Dükkanın kapısından giren müşteri gibi, giriş yapabiliyor, kayıt olabiliyor.
- **Ödeme:** Kasaya gidip ödeme yapmak gibi.

---

# KULLANILAN ARAÇLAR (TEKNOLOJİLER)
- **Next.js:** Sitenin iskeleti. Bir evin duvarları gibi.
- **TypeScript:** Her şeyin ne olduğunu önceden söyleyen etiketler. Yanlış kutuya yanlış oyuncak koymamak için.
- **Prisma:** Veritabanı ile konuşan tercüman. "Bana tüm ürünleri ver" gibi istekleri anlar.
- **MongoDB:** Büyük bir depo. Tüm ürünler, kullanıcılar burada saklanıyor.
- **Tailwind CSS:** Sitenin boyası, süsü. Her şeyi güzel gösteriyor.

---

# KODLARIN AÇIKLAMASI (SATIR SATIR, BLOK BLOK)

## 1. Giriş (Login) Bileşeni

```tsx
"use client" // Bu dosya tarayıcıda çalışacak demek
import { useForm } from "react-hook-form" // Formları kolayca yönetmek için
import { signIn } from "next-auth/react" // Giriş işlemini yapan sihirli fonksiyon
import { useRouter } from "next/navigation" // Sayfa değiştirmek için
import toast from "react-hot-toast" // Ekrana mesaj çıkarmak için
import { useEffect } from "react" // Bir şey olunca tepki vermek için

const LoginClient = ({currentUser}) => {
  const router = useRouter(); // Yönlendirme aracı
  const { register, handleSubmit, formState: { errors } } = useForm(); // Formun içini ve hatalarını tutar

  const onSubmit = (data) => {
    signIn('credentials', { ...data, redirect: false }).then((callback) => {
      if(callback?.ok){
        router.push('/cart') // Giriş başarılıysa sepete gönder
        toast.success('Giriş başarılı!') // Başarı mesajı
      }
      if(callback?.error){
        toast.error(callback.error) // Hata mesajı
      }
    })
  }

  useEffect(() => {
    if(currentUser){
      router.push('/cart') // Zaten giriş yaptıysa sepete gönder
    }
  }, [])

  return (
    // ...formun ekrana çizilmesi...
  )
}
```

**Açıklama:**
- Formu doldurunca, bilgiler kontrol edilir. Doğruysa sepete yönlendirilir, yanlışsa hata gösterilir.
- Giriş yapan kullanıcıyı hatırlıyoruz.

---

## 2. Footer (Alt Bilgi) Bileşeni

```tsx
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  return (
    <footer>
      {/* Logo ve slogan */}
      {/* Hızlı linkler: Anasayfa, Ürünler, Sepetim, Giriş, Kayıt */}
      {/* İletişim: Adres, telefon, e-posta */}
      {/* Bilgilendirme: Güvenli ödeme, müşteri desteği, hızlı kargo, kolay iade */}
      {/* Telif hakkı */}
    </footer>
  );
};
```

**Açıklama:**
- Sitenin en altında, dükkanın tabelası gibi bilgiler var.
- Sosyal medya ikonları, iletişim ve hızlı linkler burada.

---

## 3. Sepet State Yönetimi

```tsx
const [cart, setCart] = useState([]); // Sepetteki ürünleri tutan kutu

function addToCart(product) {
  setCart([...cart, product]); // Sepete yeni ürün ekler
}
```

**Açıklama:**
- Sepet, bir alışveriş arabası gibi. İçine ürün ekleyip çıkarabiliyoruz.

---

## 4. API Route (Ürünler)

```ts
export default function handler(req, res) {
  if (req.method === "GET") {
    // Tüm ürünleri getir
  }
  if (req.method === "POST") {
    // Yeni ürün ekle
  }
}
```

**Açıklama:**
- Mutfaktaki aşçı gibi, arka planda veri işlerini yapar.
- GET: Rafları göster. POST: Yeni ürün ekle.

---

## 5. Prisma Modeli (Veritabanı Kutusu)

```prisma
model Product {
  id      String   @id @default(auto())
  name    String
  price   Float
}
```

**Açıklama:**
- Her ürünün bir kimliği, adı ve fiyatı var.
- Veritabanında ürünleri bu şekilde saklıyoruz.

---

## 6. Kullanıcı Tipi (TypeScript)

```ts
interface User {
  id: string;
  email: string;
  name: string;
}
```

**Açıklama:**
- Kullanıcıların hangi bilgileri olacağını söylüyoruz.

---

## 7. Stil Verme (Tailwind CSS)

```tsx
<div className="bg-orange-700 text-white p-4 rounded shadow">
  Merhaba!
</div>
```

**Açıklama:**
- Kutunun rengi, yazısı, kenarı ve gölgesi ayarlanıyor.

---

# SONUÇ

Bu projede, her şeyin ne işe yaradığını ve nasıl çalıştığını, sanki hiç kod bilmeyen birine anlatır gibi açıkladık. Kodlar, dükkanın rafları, alışveriş arabası, kasası gibi gerçek hayattaki şeylere benziyor. Böylece hem yazmak hem anlamak çok kolay!
