const PREFIX = "omishgo.prototype.mobile.v1";

export const STORAGE_KEYS = {
  users: `${PREFIX}.users`,
  listings: `${PREFIX}.listings`,
  orders: `${PREFIX}.orders`,
  messages: `${PREFIX}.messages`,
  prices: `${PREFIX}.prices`,
  notifications: `${PREFIX}.notifications`,
  session: `${PREFIX}.session`,
  connectivity: `${PREFIX}.connectivity`
};

export const ALL_STORAGE_KEYS = Object.values(STORAGE_KEYS);
