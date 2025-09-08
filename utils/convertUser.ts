export const convertUserDates = (user: any) => {
  if (!user) return null;
  return {
    ...user,
    emailVerified: user.emailVerified ? new Date(user.emailVerified) : null,
    createdAt: new Date(user.createdAt),
    updatedAt: new Date(user.updatedAt)
  };
};
