import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  limit, 
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { GameScore } from "../types";

const COLLECTION_NAME = "scores";

export const scoreService = {
  async saveScore(score: Omit<GameScore, 'date'>) {
    try {
      // Check if project is mock
      if (db.app.options.projectId === "mock") {
        const localScores = JSON.parse(localStorage.getItem(COLLECTION_NAME) || "[]");
        localScores.push({ ...score, date: Date.now() });
        localStorage.setItem(COLLECTION_NAME, JSON.stringify(localScores));
        return;
      }

      await addDoc(collection(db, COLLECTION_NAME), {
        ...score,
        date: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error saving score:", error);
      // Fallback to local storage
      const localScores = JSON.parse(localStorage.getItem(COLLECTION_NAME) || "[]");
      localScores.push({ ...score, date: Date.now() });
      localStorage.setItem(COLLECTION_NAME, JSON.stringify(localScores));
    }
  },

  async getLeaderboard(): Promise<GameScore[]> {
    try {
      if (db.app.options.projectId === "mock") {
        return JSON.parse(localStorage.getItem(COLLECTION_NAME) || "[]");
      }

      const q = query(
        collection(db, COLLECTION_NAME), 
        orderBy("moves", "asc"),
        orderBy("time", "asc"),
        limit(50)
      );
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          name: data.name,
          moves: data.moves,
          time: data.time,
          date: data.date?.toMillis() || Date.now(),
        } as GameScore;
      });
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      return JSON.parse(localStorage.getItem(COLLECTION_NAME) || "[]");
    }
  }
};
