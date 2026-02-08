import type { Note } from "@/types/note";
import type { User } from "@/types/user";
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

export type RegisterRequest = {
  email: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type UpdateUserRequest = {
  username: string;
  avatar?: string;
};

export const fetchNotes = async (
  search: string,
  page: number,
  tag?: string
): Promise<FetchNotesResponse> => {
  const response = await api.get<FetchNotesResponse>("/notes", {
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
  const response = await api.get<Note>(`/notes/${id}`);
  return response.data;
};

export const createNote = async (payload: {
  title: string;
  content: string;
  tag: string;
}): Promise<Note> => {
  const response = await api.post<Note>("/notes", payload);
  return response.data;
};

export const deleteNote = async (noteId: string): Promise<Note> => {
  const response = await api.delete<Note>(`/notes/${noteId}`);
  return response.data;
};

export const register = async (data: RegisterRequest): Promise<User> => {
  const response = await api.post<ApiUser>("/auth/register", data);
  return toUser(response.data);
};

export const login = async (data: LoginRequest): Promise<User> => {
  const response = await api.post<ApiUser>("/auth/login", data);
  return toUser(response.data);
};

export const logout = async (): Promise<void> => {
  await api.post("/auth/logout");
};

export const checkSession = async (): Promise<{ success: boolean }> => {
  const response = await api.get<{ success: boolean }>("/auth/session");
  return response.data;
};

export const getMe = async (): Promise<User> => {
  const response = await api.get<ApiUser>("/users/me");
  return toUser(response.data);
};

export const updateMe = async (payload: UpdateUserRequest): Promise<User> => {
  const response = await api.patch<ApiUser>("/users/me", {
    userName: payload.username,
    ...(payload.avatar ? { photoUrl: payload.avatar } : {}),
  });
  return toUser(response.data);
};
