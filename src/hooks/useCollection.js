import { useState, useEffect } from "react";
import { collection, onSnapshot, query } from "firebase/firestore";
import { db } from "../lib/firebase";

export function useCollection(collectionName, queryConstraints = []) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const ref = collection(db, collectionName);
        const q = query(ref, ...queryConstraints);

        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const results = [];
                snapshot.docs.forEach((doc) => {
                    results.push({ ...doc.data(), id: doc.id });
                });
                setData(results);
                setLoading(false);
            },
            (err) => {
                console.error(err);
                setError(err.message);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [collectionName, JSON.stringify(queryConstraints)]);

    return { data, loading, error };
}
