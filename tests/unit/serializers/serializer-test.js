import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Serializer | search result', function(hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function(assert) {
    let store = this.owner.lookup('service:store');
    let serializer = store.serializerFor('search-result');

    assert.ok(serializer);
  });

  test('it serializes records', function(assert) {
    let store = this.owner.lookup('service:store');
    let record = store.createRecord('search-result', {});

    let serializedRecord = record.serialize();

    assert.ok(serializedRecord);
  });
});
