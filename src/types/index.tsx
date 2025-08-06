export interface IListParams {
  page: number;
  limit: number;
  search: string;
}
export interface Result<T = any> {
  errorMessage: Result<any> | undefined;
  map(
    arg0: (slot: any) => import('react/jsx-runtime').JSX.Element
  ): import('react').ReactNode | Iterable<import('react').ReactNode>;
  length: number;

  statusCode: number;
  message: string;
  data?: T;
  error: boolean;
}


export interface IResponse<T = any> {
  statusCode: number;
  message: string;
  data: T;
  error?: boolean;
}

export interface IError {
  statusCode: number;
  message: string;
  error: boolean;
}

export interface IErrorResponse {
  errorMessage: string;
  statusCode: number;
  message: string;
  error: boolean;
}

export enum StorageEnum {
  User = 'user',
  Token = 'token',
  Settings = 'settings',
  IsPassUpdate = 'false',
  I18N = 'i18nextLng'
}

export interface UserToken {
  accessToken?: string;
  refreshToken?: string;
}

export interface UserInfo {
  id: string;
  user_id: string;
  email: string;
  name?: string;
  password?: string;
  phone?: string;
  avatar?: string;
  roles?: string[];
  permissions?: string[];
  address ?: string;
  role?:string,
  isLoggedIn:boolean
}


