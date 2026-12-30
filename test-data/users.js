// Valid credentials come from the .env file, never hard-coded in the repo.
function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env first.`);
  }
  return value;
}

export const ADMIN = {
  username: requireEnv('ADMIN_USERNAME'),
  password: requireEnv('ADMIN_PASSWORD'),
};

// Deliberately wrong values used by negative login tests
export const INVALID_USER = {
  username: 'wronguser',
  password: 'wrongpass',
};

export const WRONG_PASSWORD = {
  username: ADMIN.username,
  password: 'wrongpass123',
};
