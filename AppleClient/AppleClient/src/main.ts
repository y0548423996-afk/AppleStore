import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// import { provideHttpClient } from '@angular/common/http'; // ⬅️ ייבוא זה חשוב!
// import 'zone.js'; // חייב להיות בראש הקובץ


bootstrapApplication(App,appConfig)
  .catch((err) => console.error(err));
    providers: [
    provideHttpClient(withFetch()) // ✅ מאפשר שימוש ב-fetch במקום XHR
  ]
//


// bootstrapApplication(App, {
//   providers: [
//     provideHttpClient() // ⬅️ זו השורה שמוסיפה את ה-HttpClient לשימוש גלובלי
//   ]
// })
//   .catch((err) => console.error(err));




 








