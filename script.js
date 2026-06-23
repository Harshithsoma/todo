import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// STEP 1: Replace this firebaseConfig with your own config from Firebase.
const firebaseConfig = {
  // apiKey: "PASTE_YOUR_API_KEY_HERE",
  // authDomain: "PASTE_YOUR_AUTH_DOMAIN_HERE",
  // projectId: "PASTE_YOUR_PROJECT_ID_HERE",
  // storageBucket: "PASTE_YOUR_STORAGE_BUCKET_HERE",
  // messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID_HERE",
  // appId: "PASTE_YOUR_APP_ID_HERE"
  apiKey: "AIzaSyB3zm5AMwThZxSjD9KYkb9F_x161_rOcjo",
  authDomain: "todo-4923e.firebaseapp.com",
  projectId: "todo-4923e",
  storageBucket: "todo-4923e.firebasestorage.app",
  messagingSenderId: "417518193633",
  appId: "1:417518193633:web:2117320ec8102947e260a0",
  measurementId: "G-Y00RY3F885",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const todosRef = collection(db, "todos");

const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const message = document.getElementById("message");

const lists = {
  todo: document.getElementById("todoList"),
  progress: document.getElementById("progressList"),
  done: document.getElementById("doneList"),
};

function showMessage(text) {
  message.textContent = text;
}

function clearLists() {
  Object.values(lists).forEach((list) => {
    list.innerHTML = "";
  });
}

function showEmptyMessages() {
  Object.entries(lists).forEach(([status, list]) => {
    if (!list.children.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = status === "todo" ? "No tasks yet" : "Nothing here";
      list.appendChild(empty);
    }
  });
}

function createTaskCard(todo) {
  const card = document.createElement("article");
  card.className = "task";

  const title = document.createElement("p");
  title.className = "task-title";
  title.textContent = todo.title;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const select = document.createElement("select");
  select.innerHTML = `
    <option value="todo">To Do</option>
    <option value="progress">In Progress</option>
    <option value="done">Done</option>
  `;
  select.value = todo.status;
  select.addEventListener("change", async () => {
    try {
      await updateDoc(doc(db, "todos", todo.id), {
        status: select.value,
      });
    } catch (error) {
      showMessage("Could not update todo. Check Firebase setup.");
    }
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", async () => {
    try {
      await deleteDoc(doc(db, "todos", todo.id));
    } catch (error) {
      showMessage("Could not delete todo. Check Firebase setup.");
    }
  });

  actions.appendChild(select);
  actions.appendChild(deleteButton);
  card.appendChild(title);
  card.appendChild(actions);

  return card;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = input.value.trim();

  if (!title) return;

  try {
    await addDoc(todosRef, {
      title,
      status: "todo",
      createdAt: serverTimestamp(),
    });
    input.value = "";
    showMessage("");
  } catch (error) {
    showMessage(
      "Could not add todo. Make sure Firebase config and rules are correct.",
    );
  }
});

try {
  const todosQuery = query(todosRef, orderBy("createdAt", "desc"));

  onSnapshot(
    todosQuery,
    (snapshot) => {
      clearLists();

      snapshot.forEach((document) => {
        const todo = {
          id: document.id,
          ...document.data(),
        };

        const list = lists[todo.status] || lists.todo;
        list.appendChild(createTaskCard(todo));
      });

      showEmptyMessages();
      showMessage("");
    },
    () => {
      showMessage(
        "Firebase is not connected yet. Add your Firebase config and rules.",
      );
      showEmptyMessages();
    },
  );
} catch (error) {
  showMessage(
    "Firebase is not connected yet. Add your Firebase config and rules.",
  );
  showEmptyMessages();
}
