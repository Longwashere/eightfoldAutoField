import JSONAPISerializer from '@ember-data/serializer/json-api';

export default JSONAPISerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id, requestType) {
    let data =  {
      type: 'search-result',
      id:id,
      attributes: {movies:payload.Search},
    };
    return {data};
  },
/*
  normalizeResponse () {
    let data = get(this._super(...arguments) || {}, 'data') || {};

    assign(data, {
      type: 'cart/commerce-item-collection',
      id: createId()
    });

    return { data };
  },*/
});
