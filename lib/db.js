import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data.json');

function load() {
  if (!fs.existsSync(filePath)) {
    const initial = {
      users: {},
      profiles: {},
      likes: [],
      chats: []
    };
    // seed dummy profiles
    const seed = [
      { id: 'u1', name: 'Ava', age: 26, bio: 'Coffee and cat lover', interests: ['coffee','cats','hiking'], avatar: '/default-avatar.svg' },
      { id: 'u2', name: 'Mia', age: 29, bio: 'Tech enthusiast', interests: ['coding','gaming','travel'], avatar: '/default-avatar.svg' },
      { id: 'u3', name: 'Leo', age: 31, bio: 'Foodie explorer', interests: ['cooking','travel','art'], avatar: '/default-avatar.svg' }
    ];
    for (const p of seed) {
      initial.profiles[p.id] = { ...p, userId: p.id, createdAt: Date.now() };
    }
    fs.writeFileSync(filePath, JSON.stringify(initial, null, 2));
    return initial;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw || '{}');
  } catch {
    return { users: {}, profiles: {}, likes: [], chats: [] };
  }
}

function save(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function upsertUser(user) {
  const db = load();
  db.users[user.id] = { ...(db.users[user.id] || {}), ...user };
  save(db);
  return db.users[user.id];
}

function getProfileByUserId(userId) {
  const db = load();
  return db.profiles[userId] || null;
}

function upsertProfile(profile) {
  const db = load();
  db.profiles[profile.userId] = { ...profile, id: profile.userId };
  save(db);
}

function listOtherProfiles(userId) {
  const db = load();
  return Object.values(db.profiles).filter(p => p.userId !== userId);
}

function getUserActions(fromUser) {
  const db = load();
  return db.likes.filter(l => l.fromUser === fromUser);
}

function addLike(fromUser, toUser, type) {
  const db = load();
  db.likes.push({ fromUser, toUser, type, createdAt: Date.now() });
  save(db);
}

function hasMutualLike(a, b) {
  const db = load();
  const likedA = db.likes.find(l => l.fromUser === a && l.toUser === b && (l.type === 'like' || l.type === 'super-like'));
  const likedB = db.likes.find(l => l.fromUser === b && l.toUser === a && (l.type === 'like' || l.type === 'super-like'));
  return !!(likedA && likedB);
}

function ensureChat(userA, userB) {
  const db = load();
  let chat = db.chats.find(c => (c.userA === userA && c.userB === userB) || (c.userA === userB && c.userB === userA));
  if (!chat) {
    chat = { userA, userB, unlocked: 0 };
    db.chats.push(chat);
    save(db);
  }
  return chat;
}

function unlockChat(userA, userB) {
  const db = load();
  const chat = db.chats.find(c => (c.userA === userA && c.userB === userB) || (c.userA === userB && c.userB === userA));
  if (chat) {
    chat.unlocked = 1;
    save(db);
    return true;
  }
  return false;
}

function suggestProfileFor(userId) {
  const db = load();
  const me = db.profiles[userId] || null;
  const others = listOtherProfiles(userId);
  const acted = new Set(getUserActions(userId).map(l => l.toUser));
  const candidates = others.filter(p => !acted.has(p.userId));
  if (candidates.length === 0) return null;
  const myInterests = new Set((me?.interests || []));
  const scored = candidates.map(p => ({ p, s: (p.interests || []).filter(x => myInterests.has(x)).length }));
  scored.sort((a,b) => b.s - a.s || Math.random() - 0.5);
  return scored[0].p;
}

const api = {
  upsertUser,
  getProfileByUserId,
  upsertProfile,
  addLike,
  hasMutualLike,
  ensureChat,
  unlockChat,
  suggestProfileFor
};

export default api;
