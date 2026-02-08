import type { AxiosResponse } from "axios";
import { cookies } from "next/headers";
import type { Note } from "@/types/note";
import type { User } from "@/types/user";
import { NOTE_CATEGORIES } from "@/lib/constants";
import { api } from "./api";

type ApiUser = {
  email: string;
  userName?: string;
  photoUrl?: string;
  username?: string;
  avatar?: string;
};

const toUser = (data: ApiUser): User => ({
  email: data.email,
  username: data.userName ?? data.username ?? "",
  avatar: data.photoUrl ?? data.avatar ?? "",
});

type FetchNotesResponse = {
  notes: Note[];
  totalPages: number;
};

const withCookies = async () => {
  const cookieStore = await cookies();
  return {
    headers: {
      Cookie: cookieStore.toString(),
    },
  };
};

export const fetchNotes = async (
  search: string,
  page: number,
  tag?: string
): Promise<FetchNotesResponse> => {
  const options = await withCookies();
  const response = await api.get<FetchNotesResponse>("/notes", {
    ...options,
    params: {
      ...(search ? { search } : {}),
      page,
      perPage: 12,
      ...(tag ? { tag } : {}),
    },
  });

  return response.data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const options = await withCookies();
  const response = await api.get<Note>(`/notes/${id}`, options);
  return response.data;
};

export const getMe = async (): Promise<User> => {
  const options = await withCookies();
  const response = await api.get<ApiUser>("/users/me", options);
  return toUser(response.data);
};

export const checkSession = async (): Promise<
  AxiosResponse<{ success: boolean }>
> => {
  const options = await withCookies();
  return api.get<{ success: boolean }>("/auth/session", options);
};

export const getCategories = async () => NOTE_CATEGORIES;
