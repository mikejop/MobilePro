/**
 * SERVICE: Authentication
 * 
 * This file contains the logic for verifying users.
 * currently it uses a client-side check, but it is structured 
 * to be easily replaced by an API call.
 */

// INTEGRATION POINT: CONSTANTS
const MASTER_CODE = "ALUNO-VIP"; // Updated for new course version

export const verifyUser = async (input: string): Promise<boolean> => {
  // Simulate network delay for a realistic "Loading" feel
  await new Promise(resolve => setTimeout(resolve, 800));

  const normalizedInput = input.trim().toUpperCase();

  // ---------------------------------------------------------------------------
  // INTEGRATION POINT: FUTURE API CALL (HOTMART / N8N / MAKE)
  // ---------------------------------------------------------------------------
  // TODO: Replace the logic below with a fetch call to your backend.
  // 
  // const checkAccess = async (email, code) => {
  //    try {
  //      const response = await fetch('https://seu-webhook-n8n.com/validar-aluno', {
  //        method: 'POST',
  //        body: JSON.stringify({ email, code })
  //      });
  //      return response.ok;
  //    } catch (e) { return false; }
  // }
  // ---------------------------------------------------------------------------

  // CURRENT LOGIC:
  // 1. Checks if it matches the Master Code
  // 2. OR checks if it is a valid looking email (contains '@')
  if (normalizedInput === MASTER_CODE) {
    return true;
  }
  
  if (input.includes('@') && input.length > 5) {
    return true;
  }

  return false;
};