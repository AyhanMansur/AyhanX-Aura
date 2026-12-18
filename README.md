<div align="center">
<img width="1919" height="1079" alt="Screenshot 2026-12-18 042729" src="https://github-production-user-asset-6210df.s3.amazonaws.com/190759746/747534520-af834eea-da9c-41b8-9a09-8544b53fbd0d.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAVCODYLSA53PQK4ZA%2F20261218%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261218T232511Z&X-Amz-Expires=300&X-Amz-Signature=52ea47574339b1c9074abc478e3cdd7a250763ce07fa81e8daf2740e1ae91fcb&X-Amz-SignedHeaders=host&response-content-type=image%2Fpng" />
<a href="https://github.com/AyhanMansur/AyhanX-Aura">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=24C6DC&center=true&vCenter=true&width=700&lines=%D8%AF%D9%81%D8%AA%D8%B1+%D8%AF%D8%B1%D8%A2%D9%85%D8%AF+%7C+Income+Ledger;Freelancer+finance+tracker;Jalali+calendar+%7C+Rial+%28IRR%29;Node.js+%7C+Zero+dependencies" alt="Typing animation"/>
</a>

<br/>

[![Frontend](https://img.shields.io/badge/Frontend-Vanilla%20JS-F7DF1E?logo=javascript&logoColor=black)](script.js)
[![Railway](https://img.shields.io/badge/Deploy-Railway-0B0D0E?logo=railway)](https://railway.app)
[![Star](https://img.shields.io/github/stars/AyhanMansur/AyhanX-Aura?style=social)](https://github.com/AyhanMansur/AyhanX-Aura/)
[![Fork](https://img.shields.io/github/forks/AyhanMansur/AyhanX-Aura?style=social)](https://github.com/AyhanMansur/AyhanX-Aura/)

</div>

---

## 🌟 درباره پروژه

**AyhanX-Aura** یک برنامه‌ی فارسی و راست‌چین به نام **«دفتر درآمد»** برای فریلنسرهاست. درآمد، هزینه، مشتری و پروژه را ثبت می‌کنید و برنامه جمع‌ها، تراکنش‌ها و نمودارهای ماهانه را با **تقویم شمسی** و **واحد ریال** نشان می‌دهد.

اطلاعات روی **سرور شما** (یک فایل `data.json`) نگهداری می‌شود و بین دستگاه‌ها همگام می‌ماند. یک نسخه‌ی محلی هم داخل مرورگر ذخیره می‌شود. ورود با یک **رمز دسترسی** انجام می‌شود.

> 🔒 **بدون وابستگی خارجی.** سرور فقط از ماژول‌های داخلی Node.js استفاده می‌کند و رابط کاربری با JavaScript ساده نوشته شده است.

---

## ✨ ویژگی‌ها

| | ویژگی | توضیح |
|:-:|---|---|
| 📊 | **نمای کلی** | جمع درآمد، دریافتی، در انتظار، هزینه و سود خالص؛ مقایسه‌ی این ماه با ماه قبل؛ آخرین تراکنش‌ها و پروژه‌ها |
| 💰 | **درآمدها** | وضعیت «دریافت‌شده»، «در انتظار پرداخت»، «پرداخت جزئی» (با مبلغ دریافتی تا اینجا) و «لغوشده» |
| 🧾 | **هزینه‌ها** | دسته‌بندی هاست، دامنه، نرم‌افزار، ابزار و سایر؛ امکان اتصال به پروژه |
| 👥 | **مشتریان** | نام، ایمیل، تلفن و یادداشت؛ درآمد هر مشتری |
| 📁 | **پروژه‌ها** | مبلغ توافقی، تاریخ شروع، مهلت تحویل و وضعیت پرداخت بر اساس درآمدهای ثبت‌شده |
| 🔁 | **تراکنش‌ها** | جستجو، فیلتر نوع/وضعیت/بازه‌ی تاریخ و مرتب‌سازی |
| 📈 | **گزارش‌ها** | درآمد ماهانه و سالانه، درآمد و هزینه، سود خالص ماهانه، مشتریان برتر و درآمد پروژه‌ها با نمودار SVG |
| 📅 | **تقویم شمسی** | تاریخ‌ها و گروه‌بندی ماهانه شمسی، ارقام فارسی و ریال بدون اعشار |
| 💾 | **پشتیبان‌گیری** | دریافت و بازگردانی همه‌ی اطلاعات به‌صورت JSON |
| 🧪 | **داده‌ی نمونه** | افزودن و حذف مشتری و پروژه‌ی نمونه برای امتحان برنامه |
| 🔐 | **قفل و ورود** | صفحه‌ی ورود با رمز و دکمه‌ی قفل در تنظیمات |
| ♿ | **دسترس‌پذیری** | منوی قابل استفاده با کیبورد، برچسب‌های aria و احترام به reduced-motion |

---

## ⚡ شروع سریع

### پیش‌نیازها

- [Node.js](https://nodejs.org) (نسخه‌ی LTS پیشنهاد می‌شود)
- Git

### اجرا روی سیستم خودتان

```bash
git clone https://github.com/AyhanMansur/AyhanX-Aura.git
cd AyhanX-Aura
git checkout server-sync   # شاخه‌ی پیش‌فرض مخزن

# لینوکس و مک
ACCESS_PASSWORD="رمز-قوی-شما" DATA_DIR=./data npm start
```

در **ویندوز (PowerShell):**

```powershell
$env:ACCESS_PASSWORD="رمز-قوی-شما"; $env:DATA_DIR="./data"; npm start
```

سپس **http://localhost:8080** را باز کنید و با رمز وارد شوید.

> ⚠️ **`ACCESS_PASSWORD` اجباری است.** اگر خالی باشد سرور هیچ درخواستی به `/api/data` را نمی‌پذیرد و صفحه‌ی ورود هیچ رمزی را قبول نمی‌کند.

```mermaid
flowchart LR
    A[🔑 login.html] -->|X-Access-Password| B[(/api/data)]
    B -->|200 / 204| C[📊 index.html]
    B -->|401| A
    C <-->|همگام‌سازی| B
    B <--> D[💾 data.json]
    C <--> E[🌐 localStorage]
```

---

## ⚙️ تنظیمات (متغیرهای محیطی)

| متغیر | پیش‌فرض | توضیح |
|---|:-:|---|
| `ACCESS_PASSWORD` | — | رمز ورود. **الزامی** |
| `DATA_DIR` | `/data` | پوشه‌ای که `data.json` در آن ذخیره می‌شود |
| `PORT` | `8080` | پورت سرور |

> 💡 مقدار پیش‌فرض `DATA_DIR` برای کانتینر و Volume مناسب است. روی سیستم شخصی معمولاً دسترسی ساخت پوشه‌ی `/data` را ندارید، پس `DATA_DIR=./data` بدهید.

---

## 🚀 انتشار روی سرور

<details>
<summary><b>🐳 Docker، Railway یا VPS</b></summary>

<br/>

1. مخزن را روی سرویس خود اجرا کنید (دستور شروع: `npm start`).
2. متغیرهای `ACCESS_PASSWORD` و (در صورت نیاز) `PORT` را تنظیم کنید.
3. یک **Volume** به مسیر `/data` وصل کنید تا اطلاعات بعد از هر Deploy نماند.
4. حتماً از **HTTPS** استفاده کنید؛ رمز در هدر هر درخواست فرستاده می‌شود.

</details>

---

## 🔌 API

همه‌ی درخواست‌ها هدر `X-Access-Password` می‌خواهند.

| روش | مسیر | پاسخ‌ها | کار |
|:-:|---|---|---|
| `GET` | `/api/data` | `200` داده · `204` هنوز داده‌ای نیست · `401` رمز نادرست | خواندن اطلاعات |
| `PUT` | `/api/data` | `204` ذخیره شد · `400` JSON نامعتبر · `401` رمز نادرست | ذخیره‌ی کل اطلاعات (حداکثر حدود ۲۰ مگابایت) |

فقط این فایل‌ها ارائه می‌شوند: `index.html`، `login.html`، `script.js`، `login.js` و `style.css`؛ بقیه‌ی مسیرها `404` می‌دهند.

<details>
<summary><b>🗂️ ساختار داده (data.json)</b></summary>

<br/>

```json
{
  "v": 1,
  "clients":  [{ "id": "…", "name": "…", "email": "", "phone": "", "notes": "" }],
  "projects": [{ "id": "…", "name": "…", "clientId": "…", "price": 0, "currency": "IRR",
                 "start": "YYYY-MM-DD", "deadline": "YYYY-MM-DD", "status": "In Progress" }],
  "income":   [{ "id": "…", "title": "…", "amount": 0, "currency": "IRR", "date": "YYYY-MM-DD",
                 "clientId": "…", "projectId": "…", "status": "Received", "paid": 0, "notes": "" }],
  "expenses": [{ "id": "…", "title": "…", "category": "Hosting", "amount": 0, "currency": "IRR",
                 "date": "YYYY-MM-DD", "projectId": "…", "notes": "" }]
}
```

تاریخ‌ها به‌صورت میلادی ذخیره می‌شوند و فقط هنگام نمایش و گروه‌بندی به شمسی تبدیل می‌شوند.

</details>

---

## 📁 ساختار پروژه

```text
AyhanX-Aura/
├── assets/          # تصاویر (آیکون برنامه)
├── index.html       # برنامه‌ی اصلی
├── login.html       # صفحه‌ی ورود
├── login.js         # منطق ورود
├── script.js        # منطق برنامه: داده، نمودارها، فرم‌ها و همگام‌سازی
├── style.css        # استایل (تیره، شیشه‌ای، راست‌چین)
├── server.js        # سرور Node.js و API
├── package.json
└── README.md
```

---

## 🛡 امنیت

- 🔐 مقایسه‌ی رمز در سرور با `timingSafeEqual` انجام می‌شود.
- 🌐 **از HTTPS استفاده کنید.** رمز در `localStorage` مرورگر نگه داشته می‌شود و با هر درخواست در هدر می‌رود.
- 🧱 فقط فهرست مشخصی از فایل‌ها ارائه می‌شود، پس دسترسی به فایل‌های دیگر سرور ممکن نیست.
- ✍️ متن‌های کاربر قبل از نمایش escape می‌شوند.
- 💾 مرتب **نسخه‌ی پشتیبان** بگیرید (تنظیمات › دریافت نسخه‌ی پشتیبان).

---

## ⚠️ محدودیت‌ها

- واحد پول فقط **ریال** است و تبدیلی به تومان یا ارز دیگر انجام نمی‌شود.
- همگام‌سازی به‌صورت «آخرین ذخیره برنده است» است. اگر همزمان از دو دستگاه تغییر بدهید، آخرین ذخیره‌ی روی سرور می‌ماند.
- ورود فقط یک رمز دارد و کاربر جداگانه وجود ندارد؛ برنامه برای **یک نفر** (یک فریلنسر) طراحی شده است.
- فونت Vazirmatn از Google Fonts بارگذاری می‌شود؛ اگر شبکه‌ی شما آن را مسدود کند، فونت پیش‌فرض سیستم دیده می‌شود.

---

## 🔗 **لینک‌های مفید**

| منبع | آدرس |
|---|---|
| مخزن این پروژه | [AyhanMansur/AyhanX-Aura](https://github.com/AyhanMansur/AyhanX-Aura) |
| نصب‌کننده‌ی کانفیگ پنل‌ها | [AyhanMansur/AyhanX-Direct](https://github.com/AyhanMansur/AyhanX-Direct) |
| کانال تلگرام | [@ayhandeveloper](https://t.me/ayhandeveloper) |

---

## 🤝 **مشارکت!**

* یک **Issue** باز کنید
* یک **Pull Request** بفرستید
* یا یک **Star** ⭐ بدهید تا دیگران هم پیدا کنند!

---

<p align="center">
  <b>ساخته‌شده با ❤️ توسط Ayhan Mansur</b>
</p>
