import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  classNames:['pill'],
  tagName: 'inline-block',
  title: null,
  displayTitle: computed('title', function () {
    //cutting out title so it doesn't take up whole space
    return this.title.slice(0,10);
  })
});
