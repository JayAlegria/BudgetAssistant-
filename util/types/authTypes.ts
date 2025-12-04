export type TSignUp = {
    email: string
    password: string 
    confirmPassword: string
    name: string
}

export interface DefaultSession {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}