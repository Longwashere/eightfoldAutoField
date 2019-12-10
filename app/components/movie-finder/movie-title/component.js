import Component from '@ember/component';
import { reads } from '@ember/object/computed';

export default Component.extend({
  classNames: ['movie-title'],
  model: null,
  tagName: 'li',
  title: reads('model.Title')

});
