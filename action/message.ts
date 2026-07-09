import { apiRequest } from "@/lib/api";
import { ConversationResponse, sendMessageRequest } from "@/type/message";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useConversation({id}:{id?:string}) {
  return useQuery({
    queryKey: ["conversation",id],
    queryFn: () => apiRequest("/message/"+id),
    retry: true,
    enabled:!!id
  });
}

export function useConversationById() {
  return useQuery<ConversationResponse>({
    queryKey: ["conversation","user"],
    queryFn: () => apiRequest("/message/conversation"),
    retry: true,
  });
}


export function useSendMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: sendMessageRequest) => {

      return apiRequest("/message/", {
        method: "POST",
        body: data,
      });
    },
    onSuccess: (data) => {
     
      const id=data?.data?.conversation
      queryClient.invalidateQueries({
        queryKey: ["conversation",id],
      });
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}