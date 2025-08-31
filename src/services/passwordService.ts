import { charactersPassword } from "./utils/characters";

export default function generatePass() {
  let password: string = "";
  let characters = charactersPassword
  const passwordLength: number = 8;

  for( let i = 0; i <= passwordLength; i++) {
    password += characters.charAt(Math.floor(Math.random() * characters.length))
  }

  return password;
}
