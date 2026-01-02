export const env = {
JWT_SECRET: process.env.JWT_SECRET ?? 'dev-secret',
ACCESS_TOKEN_EXPIRES_IN: '15m',
REFRESH_TOKEN_EXPIRES_IN_DAYS: 7,
NODE_ENV: process.env.NODE_ENV ?? 'development',
};