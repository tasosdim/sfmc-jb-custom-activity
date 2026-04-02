const FuelRest = require('fuel-rest');

const options = {
  auth: {
    clientId: 'k7nrbfy1vb1km8wuc2g4xeg5',
    clientSecret: '8LQrRh3Cs62v4kGy40mD5Bs1',
    authOptions: {
      authVersion: 2,
      accountId: 510003684,
    },
    authUrl: `https://mcfmlkrf2xfv1fdv7-q1q4z-wg4m.auth.marketingcloudapis.com/v2/token`,
  },
  origin: `https://mcfmlkrf2xfv1fdv7-q1q4z-wg4m.rest.marketingcloudapis.com/`,
  globalReqOptions: {
  },
};

const client = new FuelRest(options);

/**
 * Save data in DE
 * @param externalKey
 * @param data
 * @returns {?Promise}
 */
const saveData = async (externalKey, data) => client.post({
  uri: `/hub/v1/dataevents/key:${externalKey}/rowset`,
  headers: {
    'Content-Type': 'application/json',
  },
  json: true,
  body: data,
});

module.exports = {
  client,
  saveData,
};