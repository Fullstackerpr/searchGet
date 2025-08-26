import { useQuery } from "@tanstack/react-query";
import { api } from "..";

export const student = "users";

export const useStudent = () => {
  return useQuery({
    queryKey: [student],
    queryFn: () => api.get("users").then((res) => res.data),
  });
};
