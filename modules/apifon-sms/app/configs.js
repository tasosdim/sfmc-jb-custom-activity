module.exports.minExpirationPeriodMs = 10 * 1000;
module.exports.unsubSnippet = '**unsub_link**';

// Apifon credentials
// TODO: change in production!!!!!!!!!!!!!!!!!!!!!!!

// module.exports.apifonAuthURL = 'https://ids-staging.apifon.com';
module.exports.apifonAuthURL = 'https://ids.apifon.com';
// module.exports.apifonRestAPI = 'https://ars-staging.apifon.com';
module.exports.apifonRestAPI = 'https://ars.apifon.com';

module.exports.TinyUrl_token = 'fqpkQ41mOWJ3IHOXr85z4wCg5zLRr1BaND3zqzxfQIP9XYODJG5oPFb0iae7';
module.exports.TinyUrl_API_url = 'https://api.tinyurl.com/create';

module.exports.dataExtensionExternalKey = '855BFC6D-FDE5-49A3-BCC6-76BCAEE7B360'; // DE ApifonAPIResponses

module.exports.getUnsubLink = function(subscriberKey) {
  return `http://cloud.comm.eurolife.gr/el-phone-optout?SubscriberKey=${subscriberKey}`;
};

module.exports.getKeys = function(apifonProfile) {
  let clientId;
  let clientSecret;

  if (apifonProfile == 'profile_1') {
    clientId = 'USWAFeG8aOQnYO4zLcklntWicZFquJ66q5A0tdznVvymTgtrnLmtKYWO1ENb6sEI';
    clientSecret = 'R_VU4rvfofKIzClovWHHf9GWiTYa'; 
  } else {
    clientId = 'WFmsdKXAlW7dLAdKSDEg7vQXu2i85LQ81LuFecGGLm1AoWV32yaYcoq80ScxsIwD';
    clientSecret = 'nPRR1EifxoMjDOc2pAyoQyE_mFca';
  }

  return {clientId, clientSecret};
};

