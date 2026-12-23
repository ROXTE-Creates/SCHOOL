// Run locally with GOOGLE_APPLICATION_CREDENTIALS pointing to a Firebase service-account JSON.
// Never commit the service-account file or its path/value to GitHub.
import admin from 'firebase-admin';
import readline from 'node:readline/promises';
import {stdin as input,stdout as output} from 'node:process';
const rl=readline.createInterface({input,output});
const email=(await rl.question('Initial administrator email: ')).trim().toLowerCase();
const uid=(await rl.question('Firebase Auth UID for that account: ')).trim();
const username=(await rl.question('Admin username (optional): ')).trim().toLowerCase();
const schoolId=(await rl.question('Admin school ID (optional): ')).trim().toLowerCase();rl.close();
if(!email||!uid)throw new Error('Email and UID are required.');
admin.initializeApp({credential:admin.credential.applicationDefault()});
const auth=admin.auth(),db=admin.firestore();await auth.setCustomUserClaims(uid,{role:'admin'});
const u=await auth.getUser(uid);const batch=db.batch();batch.set(db.doc(`users/${uid}`),{uid,email,displayName:u.displayName||'School Administrator',role:'admin',active:true,createdAt:admin.firestore.FieldValue.serverTimestamp()},{merge:true});
for(const a of [username,schoolId].filter(Boolean))batch.set(db.doc(`loginAliases/${a.replace(/[^a-z0-9._-]/g,'')}`),{uid,email,role:'admin',active:true});await batch.commit();console.log('Administrator role provisioned. Sign out and sign in again to refresh the ID token.');
