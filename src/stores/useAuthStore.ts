import { StorageEnum, UserInfo } from '@/types';
import { getItem, removeItem, setItem } from '@/utils/storage';
import { create } from 'zustand';

type AuthStore = {
  userInfo: Partial<UserInfo>;
  userToken: string | null;
  actions: {
    setUserInfo: (userInfo: UserInfo) => void;
    setUserToken: (token: string | null) => void;
    clearUserInfoAndToken: () => void;
  };
};

const useAuthStore = create<AuthStore>((set) => ({
  userInfo: getItem<UserInfo>(StorageEnum.User) || {},
  userToken: getItem<string | null>(StorageEnum.Token) || null,
  actions: {
    setUserInfo: (userInfo) => {
      set({ userInfo });
      setItem(StorageEnum.User, userInfo);
    },
    setUserToken: (userToken) => {
      set({ userToken: userToken });
      setItem(StorageEnum.Token, userToken);
    },
    clearUserInfoAndToken() {
      set({ userInfo: {}, userToken: null });
      removeItem(StorageEnum.User);
      removeItem(StorageEnum.Token);
    }
  },
 
}));

export const useUserInfo = () => useAuthStore((state) => state.userInfo);
export const useUserToken = () => useAuthStore((state) => state.userToken);
export const useUserActions = () => useAuthStore((state) => state.actions);

export default useAuthStore;