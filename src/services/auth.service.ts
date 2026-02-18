interface LoginPayload {
  email: string;
  password: string;
}

export const authService = {
  login: async ({ email, password }: LoginPayload) => {
    await new Promise((res) => setTimeout(res, 1000));

    if (email === "admin@test.com" && password === "123456") {
      return {
        user: { email },
        token: "mock-jwt-token",
      };
    }

    throw new Error("Invalid credentials");
  },
};
