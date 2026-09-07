# 🍎 Apple Store - חנות אפל אונליין

פרויקט Full Stack לחנות אפל אונליין, הכולל קטלוג מוצרים, סל קניות ותהליך רכישה מלא.

---

## 🏗️ ארכיטקטורה

הפרויקט בנוי בשתי שכבות עיקריות:

```
Project/
├── AppleClient/     # צד לקוח - Angular 20
└── AppleServer/     # צד שרת - ASP.NET Core 8 Web API
```

### צד שרת - שכבות (N-Tier Architecture)

```
WebAPI  →  IBll / Bll  →  IDal / Dal  →  SQL Server
              ↕                ↕
             DTO            Models
```

| שכבה | תיאור |
|------|-------|
| `WebAPI` | Controllers - נקודות קצה של ה-API |
| `Bll` | Business Logic Layer - לוגיקה עסקית |
| `Dal` | Data Access Layer - גישה לבסיס הנתונים |
| `IBll / IDal` | ממשקים להפרדת תלויות (Dependency Injection) |
| `DTO` | Data Transfer Objects - אובייקטי העברת נתונים |

---

## 🚀 טכנולוגיות

**Frontend:**
- Angular 20 (Standalone Components)
- Angular SSR (Server Side Rendering)
- RxJS + BehaviorSubject
- Reactive Forms
- LocalStorage לשמירת סל קניות

**Backend:**
- ASP.NET Core 8 Web API
- Entity Framework Core
- SQL Server
- Swagger / OpenAPI

---

## 📄 דפי האפליקציה

| נתיב | קומפוננטה | תיאור |
|------|-----------|-------|
| `/` | `HomePage` | דף הבית |
| `/products` | `ProductsPage` | קטלוג מוצרים עם סינון |
| `/ProductDetails/:model` | `ProductsDetailsPage` | פרטי מוצר |
| `/BasketPage` | `BasketPage` | סל קניות |
| `/Payment` | `PaymentPage` | תשלום והרשמה/התחברות |
| `/OrderComplete` | `OrderComplete` | אישור הזמנה |

---

## 🔌 API Endpoints

### Products
| Method | URL | תיאור |
|--------|-----|-------|
| `GET` | `/api/Products` | כל המוצרים |
| `GET` | `/api/Products/{category}` | מוצרים לפי קטגוריה |
| `GET` | `/api/Products/ByPrice/{price}` | מוצרים לפי מחיר מקסימלי |

### Customer
| Method | URL | תיאור |
|--------|-----|-------|
| `POST` | `/api/Customer` | הוספת לקוח חדש |
| `POST` | `/api/Customer/{email}` | בדיקה אם לקוח קיים |

### Purchase
| Method | URL | תיאור |
|--------|-----|-------|
| `POST` | `/api/Purchase/add` | הוספת רכישה |

---

## ⚙️ הרצת הפרויקט

### דרישות מקדימות
- Node.js + Angular CLI
- .NET 8 SDK
- SQL Server

### הרצת השרת

```bash
cd AppleServer/WebAPI
dotnet run
```

השרת יעלה על: `https://localhost:7226`

Swagger זמין על: `https://localhost:7226/swagger`

### הרצת הלקוח

```bash
cd AppleClient/AppleClient
npm install
ng serve
```

האפליקציה תעלה על: `http://localhost:4200`

---

## 🗄️ בסיס הנתונים

בסיס הנתונים: **SQL Server** בשם `Apple`

טבלאות עיקריות:
- `Products` - מוצרים (מזהה, קטגוריה, דגם, מחיר, תיאור, תמונה)
- `Categories` - קטגוריות מוצרים
- `Colors` - צבעים זמינים
- `ProductColors` - צבעים לכל מוצר
- `Customers` - לקוחות (שם, טלפון, אימייל, תאריך לידה)
- `Purchases` - רכישות
- `PurchaseDetails` - פרטי רכישה

לאתחול בסיס הנתונים, הרץ את הקובץ: `database.sql`

---

## ✨ פיצ'רים עיקריים

- **סינון מוצרים** לפי קטגוריה ומחיר
- **סל קניות** עם שמירה ב-LocalStorage (נשמר גם לאחר רענון)
- **הגבלת סכום** - לא ניתן לרכוש מעל 10,000 ₪
- **הרשמה / התחברות** בעמוד התשלום
- **ולידציה** על טפסים (גיל מינימלי 18, פורמט טלפון, אימייל)
- **SSR** - Server Side Rendering לביצועים טובים יותר
