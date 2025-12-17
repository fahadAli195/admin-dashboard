import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDClhDDYjtEKRpgdHm-3c51lCoUc8a59QI',
  authDomain: 'fruit-carriage.firebaseapp.com',
  projectId: 'fruit-carriage',
  storageBucket: 'fruit-carriage.firebasestorage.app',
  messagingSenderId: '279633581548',
  appId: '1:279633581548:web:d5a1061ce0eeea386ddcc9',
  measurementId: 'G-T1SG8CTZ80',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const ADMIN_EMAIL = 'admin@fruit-carriage.com';
const ADMIN_PASSWORD = 'admin123';
const ADMIN_USERNAME = 'admin';

async function createAdminUser() {
  try {
    console.log('Creating admin user...');

    // Create user in Firebase Auth
    try {
      await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
      console.log('✓ Admin user created in Firebase Auth');
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log('✓ Admin user already exists in Firebase Auth');
      } else {
        throw error;
      }
    }

    // Create/Update admin document in Firestore (separate administration collection)
    const adminDocRef = doc(db, 'administration', 'admin');
    await setDoc(
      adminDocRef,
      {
        username: ADMIN_USERNAME,
        email: ADMIN_EMAIL,
        role: 'admin',
        createdAt: new Date().toISOString(),
      },
      { merge: true },
    );

    console.log(
      "✓ Admin document created/updated in Firestore at 'administration/admin'",
    );
    console.log('\n=== Admin User Details ===');
    console.log('Email:', ADMIN_EMAIL);
    console.log('Password:', ADMIN_PASSWORD);
    console.log('Username:', ADMIN_USERNAME);
    console.log('Role: admin');
    console.log('Collection: administration');
    console.log('========================\n');

    globalThis.process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    globalThis.process.exit(1);
  }
}

createAdminUser();
