// src/types/user.ts
export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  phone_num: string;
  course: string;
  state: string;
  password?: string; // Optional as we might not want to expose it everywhere
}