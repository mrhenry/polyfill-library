/* global _ErrorConstructor, CreateMethodProperty, CreateNonEnumerableDataPropertyOrThrow, IsArray, IterableToList */
(function () {
	var hasErrorCause = (function () {
		try {
			return new Error('m', { cause: 'c' }).cause === 'c';
		} catch (e) {
			return false;
		}
	})();

	function AggregateError (errors, message) {
		if (!(this instanceof AggregateError)) return new AggregateError(errors, message);

		var temp = typeof message === 'undefined' ? new Error() : new Error(message);

		CreateNonEnumerableDataPropertyOrThrow(this, 'message', temp.message);
		CreateNonEnumerableDataPropertyOrThrow(this, 'stack', temp.stack);

		var errorsList;
		if (IsArray(errors)) {
			errorsList = errors.slice();
		} else {
			try {
				errorsList = IterableToList(errors);
			} catch (_error) {
				throw new TypeError('Argument is not iterable');
			}
		}

		CreateNonEnumerableDataPropertyOrThrow(this, 'errors', errorsList);
	}

	AggregateError.prototype = Object.create(Error.prototype);
	CreateMethodProperty(AggregateError.prototype, 'constructor', AggregateError);
	CreateMethodProperty(AggregateError.prototype, 'name', 'AggregateError');
	CreateMethodProperty(AggregateError.prototype, 'message', '');

	CreateMethodProperty(self, 'AggregateError', AggregateError);

	// If `Error.cause` is available, add it to `AggregateError`
	if (hasErrorCause) {
		CreateMethodProperty(self, 'AggregateError', _ErrorConstructor('AggregateError'));
	}
})();
