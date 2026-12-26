export function icon() { return ''; }
export function createRoleDemo() { return document.createElement('div'); }
export function createPicker() { return { update() {}, destroy() {} }; }
export function createCoach() { return { update() {}, destroy() {} }; }
export function startPractice({ onDone }) { onDone?.(); }
