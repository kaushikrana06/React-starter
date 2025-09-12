export async function fetchGreeting(): Promise<string> {
   
  console.log("Fetching from", import.meta.env.VITE_API_URL);
  return "Hello";
}
