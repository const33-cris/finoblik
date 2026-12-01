importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCCZBwdJLgzytjC4HmpoSGMBTBFTJVpgK8",
  authDomain: "finoblik-34968.firebaseapp.com",
  databaseURL: "https://finoblik-34968-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "finoblik-34968",
  storageBucket: "finoblik-34968.firebasestorage.app",
  messagingSenderId: "264406389429",
  appId: "1:264406389429:web:43fd1e89af9913690f24fc"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || 'Фінанси iOS';
  const body = payload.notification?.body || payload.data?.body || 'Нове оновлення у гаманці';
  //self.registration.showNotification(title, {
  //  body,
   // icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180'%3E%3Crect width='180' height='180' rx='40' fill='%23007AFF'/%3E%3Crect x='34' y='52' width='112' height='76' rx='18' fill='%23ffffff'/%3E%3C/svg%3E",
   // tag: 'finoblik-bg-push'
  //});
});
