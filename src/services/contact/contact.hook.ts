import API from "@/config/api";
import usePostData from "@/hooks/usePost";

export const usePostContact = () => {
  return usePostData({
    url: API.contact.add,
  });
}