const todo = () => { throw new Error('net 尚未完成'); };
export const createRoom = todo, joinRoom = todo, restoreRoom = todo, createClipRecorder = todo, speak = todo;
export const inviteLink = (code) => `${location.origin}${location.pathname}#${code}`;
export const codeFromUrl = () => location.hash.slice(1) || null;
