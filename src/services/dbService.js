import { collection, addDoc, getDocs, query, where, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

export const saveSimulation = async (userId, simulationData) => {
  if (!db) throw new Error("Firestore not initialized.");
  try {
    const docRef = await addDoc(collection(db, 'simulations'), {
      userId,
      ...simulationData,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving simulation:", error);
    throw error;
  }
};

export const getUserSimulations = async (userId) => {
  if (!db) throw new Error("Firestore not initialized.");
  try {
    const q = query(
      collection(db, 'simulations'), 
      where('userId', '==', userId)
    );
    
    // Add a timeout to catch if Firestore is not initialized in the Firebase Console
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Firestore connection timed out. Have you enabled Firestore Database in your Firebase Console?")), 15000)
    );

    const querySnapshot = await Promise.race([
      getDocs(q),
      timeoutPromise
    ]);

    const results = [];
    querySnapshot.forEach((doc) => {
      results.push({ id: doc.id, ...doc.data() });
    });
    // Sort descending by date
    return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error("Error fetching simulations:", error);
    throw error;
  }
};

export const deleteSimulation = async (docId) => {
  if (!db) throw new Error("Firestore not initialized.");
  try {
    await deleteDoc(doc(db, 'simulations', docId));
  } catch (error) {
    console.error("Error deleting simulation:", error);
    throw error;
  }
};

export const updateSimulation = async (docId, updatedData) => {
  if (!db) throw new Error("Firestore not initialized.");
  try {
    await updateDoc(doc(db, 'simulations', docId), updatedData);
  } catch (error) {
    console.error("Error updating simulation:", error);
    throw error;
  }
};
