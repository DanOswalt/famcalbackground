import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';

// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdAqKAsKgDeQXl5PAmnx9-69RdPev4igQ",
  authDomain: "famcalbackground.firebaseapp.com",
  projectId: "famcalbackground",
  storageBucket: "famcalbackground.firebasestorage.app",
  messagingSenderId: "220595123914",
  appId: "1:220595123914:web:38487a7da66f7c450fa633",
  measurementId: "G-5EGL01BRLL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideAnimations(), provideAnimationsAsync(),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
  ]
};
