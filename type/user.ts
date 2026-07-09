export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  role:'admin'|'user';
  avatar?:string;
  isOnline?:boolean
}

export interface dataRegisterUser {
  name: string;
  email: string;
  password: string;
  role?: 'admin'|'user';
}
export type AuthToken = {
  accessToken: string;
  expiresAt?: number;
};
export interface userSignUpData {
  name: string;
  email: string;
  password: string;
  avatar?: FileList;
}

export interface userSigninData {

  email: string;
  password: string;

}

export interface verifyEmailData{
  email: string;
  code: number;
}

export interface ResetPasswordFormProps {
  email: string;
  code: string;
  password: string;
  confirmPassword?:string
}