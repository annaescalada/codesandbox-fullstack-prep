export type CreateUserDto = {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
};

export type LoginUserDto = {
  email: string;
  password: string;
};
