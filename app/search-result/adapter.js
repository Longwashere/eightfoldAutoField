import JSONAPIAdapter from '@ember-data/adapter/json-api';

export default JSONAPIAdapter.extend({
  host: 'https://www.omdbapi.com/',
  apiKey: 'da7f4c72',

  buildURL (modelName, id) {
    return `${this.host}?s=${id}&apikey=${this.apiKey}&page=1&type=movie&plot=short&r=json`;
  }
});
