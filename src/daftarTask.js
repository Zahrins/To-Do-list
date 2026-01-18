import { db } from './firebase'; 
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy 
} from "firebase/firestore";

const NAMES_COLLECTION = "ToDoList";

// CREATE
export async function addTask(newTask) {
  try {
    await addDoc(collection(db, NAMES_COLLECTION), {
      task: newTask.task,
      description: newTask.description,
      date: newTask.date,
      timestamp: Date.now()
    });
  } catch (e) {
    console.error("Error adding document: ", e);
  }
}

// READ 
export function getTasks(callback) {
  const q = query(collection(db, NAMES_COLLECTION), orderBy('timestamp', 'desc'));
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const tasksList = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(tasksList); 
  });

  return unsubscribe; 
}

// UPDATE
export async function updateTask(id, newTask) {
  const taskRef = doc(db, NAMES_COLLECTION, id);
  await updateDoc(taskRef, { task: newTask });
}

// DELETE
export async function deleteTask(id) {
  const taskRef = doc(db, NAMES_COLLECTION, id);
  await deleteDoc(taskRef);
}