import fs from "fs";
import path from "path";

export interface Subscriber {
  email: string;
  subscribedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");

// Ensure the directory and file exist
function ensureStorage() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(SUBSCRIBERS_FILE)) {
      fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify([], null, 2), "utf-8");
    }
  } catch (error) {
    console.error("Failed to initialize subscriber storage:", error);
  }
}

/**
 * Gets all subscribers from the JSON storage.
 */
export function getSubscribers(): Subscriber[] {
  ensureStorage();
  try {
    const data = fs.readFileSync(SUBSCRIBERS_FILE, "utf-8");
    return JSON.parse(data) as Subscriber[];
  } catch (error) {
    console.error("Failed to read subscribers:", error);
    return [];
  }
}

/**
 * Saves the subscribers list back to the JSON storage.
 */
function saveSubscribers(subscribers: Subscriber[]): boolean {
  ensureStorage();
  try {
    fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Failed to save subscribers:", error);
    return false;
  }
}

/**
 * Adds a new email address to the subscribers list.
 * Returns an object indicating success and a message.
 */
export function addSubscriber(email: string): { success: boolean; message: string } {
  const cleanEmail = email.trim().toLowerCase();
  
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { success: false, message: "Invalid email address." };
  }

  const subscribers = getSubscribers();
  const exists = subscribers.some((sub) => sub.email === cleanEmail);

  if (exists) {
    return { success: true, message: "You are already subscribed!" };
  }

  subscribers.push({
    email: cleanEmail,
    subscribedAt: new Date().toISOString(),
  });

  const saved = saveSubscribers(subscribers);
  if (saved) {
    return { success: true, message: "Thank you for subscribing!" };
  } else {
    return { success: false, message: "Failed to save subscription. Please try again." };
  }
}
