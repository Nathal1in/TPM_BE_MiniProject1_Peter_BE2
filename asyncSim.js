export const delay = (ms = 450) => new Promise(resolve => setTimeout(resolve, ms));
export const simulateRequest = async operation => { await delay(); return operation(); };
