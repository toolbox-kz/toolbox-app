import AsyncStorage from "@react-native-async-storage/async-storage";

import { TOKEN_KEY } from "../constants";

export const getToken = async () => AsyncStorage.getItem(TOKEN_KEY);



export const saveToken = async (token: string) =>
  AsyncStorage.setItem(TOKEN_KEY, token);



export const removeToken = async () => AsyncStorage.removeItem(TOKEN_KEY);
