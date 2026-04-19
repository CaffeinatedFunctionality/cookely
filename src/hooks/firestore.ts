import { useEffect, useState, useRef } from 'react';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  onSnapshot, 
  QuerySnapshot, 
  DocumentData 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Custom hook for fetching a collection with real-time updates
export const useCollection = (
  collectionPath: string,
  constraints: any[] = [] // Each constraint is [field, operator, value]
) => {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!collectionPath) {
      setLoading(false);
      return;
    }

    let colRef = collection(db, collectionPath);
    let q = colRef;

    // Apply constraints
    if (constraints && constraints.length > 0) {
      constraints.forEach(([field, op, value]: any) => {
        if (value !== undefined && value !== null) {
          q = query(q, where(field, op, value));
        }
      });
    }

    // Order by createdAt descending by default if not specified
    const hasOrderBy = constraints.some(([field]: any) => field === 'createdAt' || field === 'updatedAt');
    if (!hasOrderBy) {
      q = query(q, orderBy('createdAt', 'desc'));
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const results: any[] = [];
        snapshot.forEach((doc) => {
          results.push({ id: doc.id, ...doc.data() });
        });
        setDocuments(results);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Error fetching collection:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    // Cleanup on unmount
    return () => unsubscribe();
  }, [collectionPath, JSON.stringify(constraints)]);

  return { documents, loading, error };
};

// Custom hook for fetching a single document with real-time updates
export const useDocument = (
  collectionPath: string,
  docId: string
) => {
  const [document, setDocument] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!collectionPath || !docId) {
      setLoading(false);
      return;
    }

    const docRef = collection(db, collectionPath);
    // We'll use doc(docRef, docId) but we need to import doc
    // Let's import it inside the effect to avoid issues if not needed
    import { doc } from 'firebase/firestore';
    const docRefObj = doc(docRef, docId);

    const unsubscribe = onSnapshot(
      docRefObj,
      (docSnap) => {
        if (docSnap.exists()) {
          setDocument({ id: docSnap.id, ...docSnap.data() });
          setError(null);
        } else {
          setDocument(null);
          setError('Document not found');
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching document:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [collectionPath, docId]);

  return { document, loading, error };
};