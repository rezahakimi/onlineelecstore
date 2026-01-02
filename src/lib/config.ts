export const CONFIG = {
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET!,
    refreshSecret: process.env.JWT_REFRESH_SECRET!,
    accessExpiresIn: Number(process.env.ACCESS_TOKEN_EXPIRES_IN || 900),
    refreshExpiresIn: Number(process.env.REFRESH_TOKEN_EXPIRES_IN || 604800),
  },
  cookies: {
    access: { name: 'access_token', httpOnly: true },
    refresh: { name: 'refresh_token', httpOnly: true },
  },
};