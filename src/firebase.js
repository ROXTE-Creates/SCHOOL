import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,connectAuthEmulator} from 'firebase/auth';
import {getFirestore,connectFirestoreEmulator} from 'firebase/firestore';
import {getStorage,connectStorageEmulator} from 'firebase/storage';
import {getFunctions,connectFunctionsEmulator} from 'firebase/functions';
const cfg={apiKey:import.meta.env.VITE_FIREBASE_API_KEY,authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,storageBucket:import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,messagingSenderId:import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,appId:import.meta.env.VITE_FIREBASE_APP_ID,measurementId:import.meta.env.VITE_FIREBASE_MEASUREMENT_ID};
export const configured=!!(cfg.apiKey&&cfg.authDomain&&cfg.projectId&&cfg.appId);const app=initializeApp(configured?cfg:{apiKey:'missing',authDomain:'missing',projectId:'missing'});export const auth=getAuth(app),db=getFirestore(app),storage=getStorage(app),functions=getFunctions(app,'asia-south1'),googleProvider=new GoogleAuthProvider();
if(import.meta.env.VITE_USE_FIREBASE_EMULATORS==='true'&&!globalThis.__emu){globalThis.__emu=true;connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8080);connectStorageEmulator(storage,'127.0.0.1',9199);connectFunctionsEmulator(functions,'127.0.0.1',5001)}
