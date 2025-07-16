export interface User {
  name: string,
  email: string,
  _id: string,
  isLoggedIn: boolean,
  token: string,
  year?: string,
}