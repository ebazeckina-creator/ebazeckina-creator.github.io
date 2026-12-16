importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: "AIzaSyDL2wdtGQGoGakVxJaLAi1IQR4z5bsIEXk",
  authDomain: "lalala-f25eb.firebaseapp.com",
  projectId: "lalala-f25eb",
  storageBucket: "lalala-f25eb.firebasestorage.app",
  messagingSenderId: "493227954465",
  appId: "1:493227954465:web:faef3849c140836f336e60"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Сообщение в фоне:', payload);
  const notificationTitle = payload.notification.title || "Новое уведомление";
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon.png' 
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
