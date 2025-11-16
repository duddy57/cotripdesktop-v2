import { api } from "./client";

type RegisterUserRequest = {
  name: string;
  email: string;
  password: string
}

type RegisterUserResponse = {
  message: string
}

export async function RegisterUser({name, email, password}: RegisterUserRequest) {
  const response = await api.post('app/Users/register', {
    json: {
      name,
      email,
      password
    }
  }).json<RegisterUserResponse>()

  return response
}