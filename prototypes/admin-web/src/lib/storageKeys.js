const PREFIX = "omishgo.prototype.admin.v1";

export const STORAGE_KEYS = {
  users: `${PREFIX}.users`,
  listings: `${PREFIX}.listings`,
  orders: `${PREFIX}.orders`,
  prices: `${PREFIX}.prices`,
  activities: `${PREFIX}.activities`,
  session: `${PREFIX}.session`
};

export const ALL_STORAGE_KEYS = Object.values(STORAGE_KEYS);
