import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Check if user has admin role in Firestore (administration collection)
        try {
          const adminDocRef = doc(db, 'administration', 'admin');
          const adminDoc = await getDoc(adminDocRef);

          if (
            adminDoc.exists() &&
            adminDoc.data().email === currentUser.email &&
            adminDoc.data().role === 'admin'
          ) {
            // User is verified as admin
            setUser(currentUser);

            // Navigate to dashboard if on login page
            if (window.location.pathname === '/login') {
              window.location.href = '/';
            }
          } else {
            // User is authenticated but not an admin
            console.warn('Unauthorized access attempt:', {
              email: currentUser.email,
              uid: currentUser.uid,
            });

            toast.error(
              'Access denied. Only admin users can access this dashboard.',
              {
                duration: 5000,
                icon: '🚫',
              },
            );

            await signOut(auth);
            setUser(null);
          }
        } catch (error) {
          console.error('Error verifying admin role:', error);

          // Provide specific error messages
          if (error.code === 'permission-denied') {
            toast.error(
              'Access denied. Insufficient permissions to verify admin status.',
            );
          } else if (error.code === 'unavailable') {
            toast.error(
              'Unable to verify admin access. Please check your internet connection.',
            );
          } else {
            toast.error('Error verifying admin access. Please try again.');
          }

          await signOut(auth);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
