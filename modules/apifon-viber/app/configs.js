module.exports.minExpirationPeriodMs = 10 * 1000;

// Apifon credentials
// TODO: change in production!!!!!!!!!!!!!!!!!!!!!!!

// module.exports.apifonAuthURL = 'https://ids-staging.apifon.com';
module.exports.apifonAuthURL = 'https://ids.apifon.com';
// module.exports.apifonRestAPI = 'https://ars-staging.apifon.com';
module.exports.apifonRestAPI = 'https://ars.apifon.com';

module.exports.dataExtensionExternalKey = '855BFC6D-FDE5-49A3-BCC6-76BCAEE7B360'; // DE ApifonAPIResponses

module.exports.getKeys = function(apifonProfile) {
  let clientId;
  let clientSecret;

  if (apifonProfile == 'profile_1') {
    clientId = 'USWAFeG8aOQnYO4zLcklntWicZFquJ66q5A0tdznVvymTgtrnLmtKYWO1ENb6sEI';
    clientSecret = 'R_VU4rvfofKIzClovWHHf9GWiTYa';
  } else if(apifonProfile == 'profile_2') {
    clientId = 'WFmsdKXAlW7dLAdKSDEg7vQXu2i85LQ81LuFecGGLm1AoWV32yaYcoq80ScxsIwD';
    clientSecret = 'nPRR1EifxoMjDOc2pAyoQyE_mFca';
  } else if(apifonProfile == 'profile_3') {
	clientId = 'c043171b699f39b103437de46283670e4fc3107e57b7f13d4f6debd16104ad9a';
    clientSecret = 's2ZPli0TWN29**h^';
  } else{
	clientId = 'WFmsdKXAlW7dLAdKSDEg7vQXu2i85LQ81LuFecGGLm1AoWV32yaYcoq80ScxsIwD';
	clientSecret = 'nPRR1EifxoMjDOc2pAyoQyE_mFca';
  }
  

  return {clientId, clientSecret};
};

