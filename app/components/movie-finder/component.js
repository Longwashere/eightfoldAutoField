import Component from '@ember/component';
import {inject} from '@ember/service';
import {computed} from '@ember/object';

export default Component.extend({
  classNames: ['movie-finder'],
  tagName: 'form',

  store: inject('store'),

  //List of currently selected Movies, will not exceed 5
  selectedMovies: null,
  //List of current search Results
  searchResults: null,
  text: '',

  //flag to disable input field when 5 movies is already selected
  showInput: computed('selectedMovies.[]', function () {
    return this.selectedMovies.length < 5;
  }),

  //flag to disable input field when 5 movies is already selected
  showResult: computed('searchResults.[]', function () {
    return this.searchResults.length > 0;
  }),

  init() {
    this.set('selectedMovies', []);
    this.set('searchResults', []);
    this._super(...arguments);
  },


  /*
  Closure functions to be pass down to child components for eventListeners
  */
  actions: {
    offClick(e) {
      this.set('searchResults', []);
    },

    //remove pill function to be pass down into child pill component to be invoked.
    removePill(title) {
      this.selectedMovies.removeObject(title);
    },

    //selectMovie function to be pass down into child movie-title component to be invoked.
    selectMovie(title) {
      if (this.selectedMovies.length < 5) {
        this.selectedMovies.pushObject(title);
        this.set('searchResults', []);
        this.set('text', '')
      }
    },

    //Function to call API and event is binded to input field's keyUp eventListener.
    type(e) {
      /*
      Pros of using ember data store is that a previously typed id "ex: inception" will be stored into a search-result model so future
      searches of that keyword will not invoke another api call saving us some resource
      */
      this.store.findRecord('search-result', this.text).then(results => {
        let searchResults = results.movies ? results.movies : [];
        this.set('searchResults', searchResults);
      });
    }
  }
});
