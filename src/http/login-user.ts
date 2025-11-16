import { api } from "./client";

type LoginUserRequest = {
  email: string;
  password: string
}

type LoginUserResponse = {
  accessToken: string
  expireAt: Date
}

export async function LoginUser({email, password}: LoginUserRequest) {
  const response = await api.post('app/Users/login', {
    json: {
      email,
      password
    }
  }).json<LoginUserResponse>()

  return response
}