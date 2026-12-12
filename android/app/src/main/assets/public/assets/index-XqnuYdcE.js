import "data:text/javascript,\"assets/index-XqnuYdcE.js\";if(!import.meta.resolve)throw Error(\"import.meta.resolve not supported\")";
export function __vite_legacy_guard() {
	import.meta.url;
	import("_").catch(() => 1);
	(async function* () {})().next();
}
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/polyfills.ts
(function applyLegacyPolyfills() {
	if (typeof globalThis === "undefined") {
		var globalObj = typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : {};
		globalObj.globalThis = globalObj;
	}
	if (typeof Promise !== "undefined" && typeof Promise.allSettled !== "function") Promise.allSettled = function(values) {
		return Promise.all(Array.from(values).map((p) => Promise.resolve(p).then((value) => ({
			status: "fulfilled",
			value
		}), (reason) => ({
			status: "rejected",
			reason
		}))));
	};
	if (typeof Object.fromEntries !== "function") Object.fromEntries = function(entries) {
		const obj = {};
		for (const [key, val] of entries) obj[key] = val;
		return obj;
	};
	if (typeof String.prototype.replaceAll !== "function") String.prototype.replaceAll = function(search, replacement) {
		if (search instanceof RegExp) {
			if (!search.global) throw new TypeError("replaceAll must be called with a global RegExp");
			return this.replace(search, replacement);
		}
		return this.split(search).join(typeof replacement === "function" ? replacement(search) : replacement);
	};
	if (typeof Array.prototype.at !== "function") Array.prototype.at = function(index) {
		const len = this.length;
		const n = Math.trunc(index) || 0;
		const k = n >= 0 ? n : len + n;
		if (k < 0 || k >= len) return void 0;
		return this[k];
	};
	if (typeof Math.hypot !== "function") Math.hypot = function(...args) {
		let y = 0;
		for (let i = 0; i < args.length; i++) {
			if (args[i] === 1e400 || args[i] === -1e400) return 1e400;
			y += args[i] * args[i];
		}
		return Math.sqrt(y);
	};
})();
// node_modules/scheduler/cjs/scheduler.production.js
/**
* @license React
* scheduler.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_scheduler_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	function push(heap, node) {
		var index = heap.length;
		heap.push(node);
		a: for (; 0 < index;) {
			var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
			if (0 < compare(parent, node)) heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
			else break a;
		}
	}
	function peek(heap) {
		return 0 === heap.length ? null : heap[0];
	}
	function pop(heap) {
		if (0 === heap.length) return null;
		var first = heap[0], last = heap.pop();
		if (last !== first) {
			heap[0] = last;
			a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength;) {
				var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
				if (0 > compare(left, last)) rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
				else if (rightIndex < length && 0 > compare(right, last)) heap[index] = right, heap[rightIndex] = last, index = rightIndex;
				else break a;
			}
		}
		return first;
	}
	function compare(a, b) {
		var diff = a.sortIndex - b.sortIndex;
		return 0 !== diff ? diff : a.id - b.id;
	}
	exports.unstable_now = void 0;
	if ("object" === typeof performance && "function" === typeof performance.now) {
		var localPerformance = performance;
		exports.unstable_now = function() {
			return localPerformance.now();
		};
	} else {
		var localDate = Date, initialTime = localDate.now();
		exports.unstable_now = function() {
			return localDate.now() - initialTime;
		};
	}
	var taskQueue = [];
	var timerQueue = [];
	var taskIdCounter = 1;
	var currentTask = null;
	var currentPriorityLevel = 3;
	var isPerformingWork = !1;
	var isHostCallbackScheduled = !1;
	var isHostTimeoutScheduled = !1;
	var needsPaint = !1;
	var localSetTimeout = "function" === typeof setTimeout ? setTimeout : null;
	var localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null;
	var localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
	function advanceTimers(currentTime) {
		for (var timer = peek(timerQueue); null !== timer;) {
			if (null === timer.callback) pop(timerQueue);
			else if (timer.startTime <= currentTime) pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
			else break;
			timer = peek(timerQueue);
		}
	}
	function handleTimeout(currentTime) {
		isHostTimeoutScheduled = !1;
		advanceTimers(currentTime);
		if (!isHostCallbackScheduled) if (null !== peek(taskQueue)) isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
		else {
			var firstTimer = peek(timerQueue);
			null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
		}
	}
	var isMessageLoopRunning = !1;
	var taskTimeoutID = -1;
	var frameInterval = 5;
	var startTime = -1;
	function shouldYieldToHost() {
		return needsPaint ? !0 : exports.unstable_now() - startTime < frameInterval ? !1 : !0;
	}
	function performWorkUntilDeadline() {
		needsPaint = !1;
		if (isMessageLoopRunning) {
			var currentTime = exports.unstable_now();
			startTime = currentTime;
			var hasMoreWork = !0;
			try {
				a: {
					isHostCallbackScheduled = !1;
					isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
					isPerformingWork = !0;
					var previousPriorityLevel = currentPriorityLevel;
					try {
						b: {
							advanceTimers(currentTime);
							for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost());) {
								var callback = currentTask.callback;
								if ("function" === typeof callback) {
									currentTask.callback = null;
									currentPriorityLevel = currentTask.priorityLevel;
									var continuationCallback = callback(currentTask.expirationTime <= currentTime);
									currentTime = exports.unstable_now();
									if ("function" === typeof continuationCallback) {
										currentTask.callback = continuationCallback;
										advanceTimers(currentTime);
										hasMoreWork = !0;
										break b;
									}
									currentTask === peek(taskQueue) && pop(taskQueue);
									advanceTimers(currentTime);
								} else pop(taskQueue);
								currentTask = peek(taskQueue);
							}
							if (null !== currentTask) hasMoreWork = !0;
							else {
								var firstTimer = peek(timerQueue);
								null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
								hasMoreWork = !1;
							}
						}
						break a;
					} finally {
						currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
					}
					hasMoreWork = void 0;
				}
			} finally {
				hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
			}
		}
	}
	var schedulePerformWorkUntilDeadline;
	if ("function" === typeof localSetImmediate) schedulePerformWorkUntilDeadline = function() {
		localSetImmediate(performWorkUntilDeadline);
	};
	else if ("undefined" !== typeof MessageChannel) {
		var channel = new MessageChannel(), port = channel.port2;
		channel.port1.onmessage = performWorkUntilDeadline;
		schedulePerformWorkUntilDeadline = function() {
			port.postMessage(null);
		};
	} else schedulePerformWorkUntilDeadline = function() {
		localSetTimeout(performWorkUntilDeadline, 0);
	};
	function requestHostTimeout(callback, ms) {
		taskTimeoutID = localSetTimeout(function() {
			callback(exports.unstable_now());
		}, ms);
	}
	exports.unstable_IdlePriority = 5;
	exports.unstable_ImmediatePriority = 1;
	exports.unstable_LowPriority = 4;
	exports.unstable_NormalPriority = 3;
	exports.unstable_Profiling = null;
	exports.unstable_UserBlockingPriority = 2;
	exports.unstable_cancelCallback = function(task) {
		task.callback = null;
	};
	exports.unstable_forceFrameRate = function(fps) {
		0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
	};
	exports.unstable_getCurrentPriorityLevel = function() {
		return currentPriorityLevel;
	};
	exports.unstable_next = function(eventHandler) {
		switch (currentPriorityLevel) {
			case 1:
			case 2:
			case 3:
				var priorityLevel = 3;
				break;
			default: priorityLevel = currentPriorityLevel;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_requestPaint = function() {
		needsPaint = !0;
	};
	exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
		switch (priorityLevel) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: priorityLevel = 3;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
		var currentTime = exports.unstable_now();
		"object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
		switch (priorityLevel) {
			case 1:
				var timeout = -1;
				break;
			case 2:
				timeout = 250;
				break;
			case 5:
				timeout = 0x3fffffff;
				break;
			case 4:
				timeout = 1e4;
				break;
			default: timeout = 5e3;
		}
		timeout = options + timeout;
		priorityLevel = {
			id: taskIdCounter++,
			callback,
			priorityLevel,
			startTime: options,
			expirationTime: timeout,
			sortIndex: -1
		};
		options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline())));
		return priorityLevel;
	};
	exports.unstable_shouldYield = shouldYieldToHost;
	exports.unstable_wrapCallback = function(callback) {
		var parentPriorityLevel = currentPriorityLevel;
		return function() {
			var previousPriorityLevel = currentPriorityLevel;
			currentPriorityLevel = parentPriorityLevel;
			try {
				return callback.apply(this, arguments);
			} finally {
				currentPriorityLevel = previousPriorityLevel;
			}
		};
	};
}));
// node_modules/scheduler/index.js
var require_scheduler = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_scheduler_production();
}));
// node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var thenable = (0, payload._result)();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
// node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
// node_modules/react-dom/cjs/react-dom.production.js
/**
* @license React
* react-dom.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function noop() {}
	var Internals = {
		d: {
			f: noop,
			r: function() {
				throw Error(formatProdErrorMessage(522));
			},
			D: noop,
			C: noop,
			L: noop,
			m: noop,
			X: noop,
			S: noop,
			M: noop
		},
		p: 0,
		findDOMNode: null
	};
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable");
	var REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	function createPortal$1(children, containerInfo, implementation) {
		var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		return {
			$$typeof: REACT_PORTAL_TYPE,
			key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
			children,
			containerInfo,
			implementation
		};
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function getCrossOriginStringAs(as, input) {
		if ("font" === as) return "";
		if ("string" === typeof input) return "use-credentials" === input ? input : "";
	}
	exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
	exports.browser = function(reason) {
		return {
			$$typeof: REACT_RECOVERABLE_TYPE,
			_reason: reason
		};
	};
	exports.createPortal = function(children, container) {
		var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType) throw Error(formatProdErrorMessage(299));
		return createPortal$1(children, container, null, key);
	};
	exports.flushSync = function(fn) {
		var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
		try {
			if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
		} finally {
			ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
		}
	};
	exports.preconnect = function(href, options) {
		"string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
	};
	exports.prefetchDNS = function(href) {
		"string" === typeof href && Internals.d.D(href);
	};
	exports.preinit = function(href, options) {
		if ("string" === typeof href && options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
			"style" === as ? Internals.d.S(href, "string" === typeof options.precedence ? options.precedence : void 0, {
				crossOrigin,
				integrity,
				fetchPriority
			}) : "script" === as && Internals.d.X(href, {
				crossOrigin,
				integrity,
				fetchPriority,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0
			});
		}
	};
	exports.preinitModule = function(href, options) {
		if ("string" === typeof href) if ("object" === typeof options && null !== options) {
			if (null == options.as || "script" === options.as) {
				var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
				Internals.d.M(href, {
					crossOrigin,
					integrity: "string" === typeof options.integrity ? options.integrity : void 0,
					nonce: "string" === typeof options.nonce ? options.nonce : void 0,
					fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
				});
			}
		} else options ?? Internals.d.M(href);
	};
	exports.preload = function(href, options) {
		if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
			Internals.d.L(href, as, {
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				type: "string" === typeof options.type ? options.type : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
				referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
				imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
				imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
				media: "string" === typeof options.media ? options.media : void 0
			});
		}
	};
	exports.preloadModule = function(href, options) {
		if ("string" === typeof href) if (options) {
			var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
			Internals.d.m(href, {
				as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
			});
		} else Internals.d.m(href);
	};
	exports.requestFormReset = function(form) {
		Internals.d.r(form);
	};
	exports.unstable_batchedUpdates = function(fn, a) {
		return fn(a);
	};
	exports.useFormState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useFormState(action, initialState, permalink);
	};
	exports.useFormStatus = function() {
		return ReactSharedInternals.H.useHostTransitionStatus();
	};
	exports.version = "19.3.1";
}));
// node_modules/react-dom/index.js
var require_react_dom = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_production();
}));
// node_modules/react-dom/cjs/react-dom-client.production.js
/**
* @license React
* react-dom-client.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_client_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Scheduler = require_scheduler();
	var React = require_react();
	var ReactDOM = require_react_dom();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function isValidContainer(node) {
		return !(!node || 1 !== node.nodeType && 9 !== node.nodeType && 11 !== node.nodeType);
	}
	function getNearestMountedFiber(fiber) {
		for (var node = fiber, nextNode = node; nextNode && !nextNode.alternate;) node = nextNode, 0 !== (node.flags & 4098) && (fiber = node.return), nextNode = node.return;
		for (; node.return;) node = node.return;
		return 3 === node.tag ? fiber : null;
	}
	function getSuspenseInstanceFromFiber(fiber) {
		if (13 === fiber.tag) {
			var suspenseState = fiber.memoizedState;
			null === suspenseState && (fiber = fiber.alternate, null !== fiber && (suspenseState = fiber.memoizedState));
			if (null !== suspenseState) return suspenseState.dehydrated;
		}
		return null;
	}
	function getActivityInstanceFromFiber(fiber) {
		if (31 === fiber.tag) {
			var activityState = fiber.memoizedState;
			null === activityState && (fiber = fiber.alternate, null !== fiber && (activityState = fiber.memoizedState));
			if (null !== activityState) return activityState.dehydrated;
		}
		return null;
	}
	function assertIsMounted(fiber) {
		if (getNearestMountedFiber(fiber) !== fiber) throw Error(formatProdErrorMessage(188));
	}
	function findCurrentFiberUsingSlowPath(fiber) {
		var alternate = fiber.alternate;
		if (!alternate) {
			alternate = getNearestMountedFiber(fiber);
			if (null === alternate) throw Error(formatProdErrorMessage(188));
			return alternate !== fiber ? null : fiber;
		}
		for (var a = fiber, b = alternate;;) {
			var parentA = a.return;
			if (null === parentA) break;
			var parentB = parentA.alternate;
			if (null === parentB) {
				b = parentA.return;
				if (null !== b) {
					a = b;
					continue;
				}
				break;
			}
			if (parentA.child === parentB.child) {
				for (parentB = parentA.child; parentB;) {
					if (parentB === a) return assertIsMounted(parentA), fiber;
					if (parentB === b) return assertIsMounted(parentA), alternate;
					parentB = parentB.sibling;
				}
				throw Error(formatProdErrorMessage(188));
			}
			if (a.return !== b.return) a = parentA, b = parentB;
			else {
				for (var didFindChild = !1, child$0 = parentA.child; child$0;) {
					if (child$0 === a) {
						didFindChild = !0;
						a = parentA;
						b = parentB;
						break;
					}
					if (child$0 === b) {
						didFindChild = !0;
						b = parentA;
						a = parentB;
						break;
					}
					child$0 = child$0.sibling;
				}
				if (!didFindChild) {
					for (child$0 = parentB.child; child$0;) {
						if (child$0 === a) {
							didFindChild = !0;
							a = parentB;
							b = parentA;
							break;
						}
						if (child$0 === b) {
							didFindChild = !0;
							b = parentB;
							a = parentA;
							break;
						}
						child$0 = child$0.sibling;
					}
					if (!didFindChild) throw Error(formatProdErrorMessage(189));
				}
			}
			if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
		}
		if (3 !== a.tag) throw Error(formatProdErrorMessage(188));
		return a.stateNode.current === a ? fiber : alternate;
	}
	function findCurrentHostFiberImpl(node) {
		var tag = node.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return node;
		for (node = node.child; null !== node;) {
			tag = findCurrentHostFiberImpl(node);
			if (null !== tag) return tag;
			node = node.sibling;
		}
		return null;
	}
	function traverseVisibleInstancesAndTextInstances(child, searchWithinHosts, fn, a, b, c) {
		for (; null !== child;) {
			if ((5 === child.tag || 27 === child.tag || 6 === child.tag) && fn(child, a, b, c) || (22 !== child.tag || null === child.memoizedState) && (searchWithinHosts || 5 !== child.tag && 27 !== child.tag) && traverseVisibleInstancesAndTextInstances(child.child, searchWithinHosts, fn, a, b, c)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getFragmentParentInstanceOrContainerFiber(fiber) {
		for (fiber = fiber.return; null !== fiber;) {
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) return fiber;
			fiber = fiber.return;
		}
		return null;
	}
	function fiberIsPortaledIntoHost(fiber) {
		var foundPortalParent = !1;
		for (fiber = fiber.return; null !== fiber;) {
			4 === fiber.tag && (foundPortalParent = !0);
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) break;
			fiber = fiber.return;
		}
		return foundPortalParent;
	}
	function getFragmentInstanceOrTextInstanceSiblings(fiber) {
		var result = [null, null], parentHostFiber = getFragmentParentInstanceOrContainerFiber(fiber);
		if (null === parentHostFiber) return result;
		findFragmentInstanceOrTextInstanceSiblings(result, fiber, parentHostFiber.child, { foundSelf: !1 });
		return result;
	}
	function findFragmentInstanceOrTextInstanceSiblings(result, self, child, state) {
		for (; null !== child;) {
			if (child === self) state.foundSelf = !0;
			else if (5 === child.tag || 27 === child.tag || 6 === child.tag) {
				if (state.foundSelf) return result[1] = child, !0;
				result[0] = child;
			} else if ((22 !== child.tag || null === child.memoizedState) && findFragmentInstanceOrTextInstanceSiblings(result, self, child.child, state)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getInstanceFromHostFiber(fiber) {
		switch (fiber.tag) {
			case 5:
			case 27:
			case 6: return fiber.stateNode;
			case 3: return fiber.stateNode.containerInfo;
			default: throw Error(formatProdErrorMessage(559));
		}
	}
	var searchTarget = null;
	var searchBoundary = null;
	function isFiberPrecedingCheck(child, target, boundary) {
		return child === boundary ? !0 : child === target ? (searchTarget = child, !0) : !1;
	}
	function isFiberFollowingCheck(child, target, boundary) {
		return child === boundary ? (searchBoundary = child, !1) : child === target ? (null !== searchBoundary && (searchTarget = child), !0) : !1;
	}
	function getParentForFragmentAncestors(inst) {
		if (null === inst) return null;
		do
			inst = null === inst ? null : inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag && 3 !== inst.tag);
		return inst ? inst : null;
	}
	function getLowestCommonAncestor(instA, instB, getParent) {
		for (var depthA = 0, tempA = instA; tempA; tempA = getParent(tempA)) depthA++;
		tempA = 0;
		for (var tempB = instB; tempB; tempB = getParent(tempB)) tempA++;
		for (; 0 < depthA - tempA;) instA = getParent(instA), depthA--;
		for (; 0 < tempA - depthA;) instB = getParent(instB), tempA--;
		for (; depthA--;) {
			if (instA === instB || null !== instB && instA === instB.alternate) return instA;
			instA = getParent(instA);
			instB = getParent(instB);
		}
		return null;
	}
	var assign = Object.assign;
	var REACT_LEGACY_ELEMENT_TYPE = Symbol.for("react.element");
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_LEGACY_HIDDEN_TYPE = Symbol.for("react.legacy_hidden");
	var REACT_MEMO_CACHE_SENTINEL = Symbol.for("react.memo_cache_sentinel");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
	function getComponentNameFromType(type) {
		if (null == type) return null;
		if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
		if ("string" === typeof type) return type;
		switch (type) {
			case REACT_FRAGMENT_TYPE: return "Fragment";
			case REACT_PROFILER_TYPE: return "Profiler";
			case REACT_STRICT_MODE_TYPE: return "StrictMode";
			case REACT_SUSPENSE_TYPE: return "Suspense";
			case REACT_SUSPENSE_LIST_TYPE: return "SuspenseList";
			case REACT_ACTIVITY_TYPE: return "Activity";
			case REACT_VIEW_TRANSITION_TYPE: return "ViewTransition";
		}
		if ("object" === typeof type) switch (type.$$typeof) {
			case REACT_PORTAL_TYPE: return "Portal";
			case REACT_CONTEXT_TYPE: return type.displayName || "Context";
			case REACT_CONSUMER_TYPE: return (type._context.displayName || "Context") + ".Consumer";
			case REACT_FORWARD_REF_TYPE:
				var innerType = type.render;
				type = type.displayName;
				type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
				return type;
			case REACT_MEMO_TYPE: return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
			case REACT_LAZY_TYPE:
				innerType = type._payload;
				type = type._init;
				try {
					return getComponentNameFromType(type(innerType));
				} catch (x) {}
		}
		return null;
	}
	var isArrayImpl = Array.isArray;
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	var ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	var sharedNotPendingObject = {
		pending: !1,
		data: null,
		method: null,
		action: null
	};
	var valueStack = [];
	var index = -1;
	function createCursor(defaultValue) {
		return { current: defaultValue };
	}
	function pop(cursor) {
		0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
	}
	function push(cursor, value) {
		index++;
		valueStack[index] = cursor.current;
		cursor.current = value;
	}
	var contextStackCursor = createCursor(null);
	var contextFiberStackCursor = createCursor(null);
	var rootInstanceStackCursor = createCursor(null);
	var hostTransitionProviderCursor = createCursor(null);
	function pushHostContainer(fiber, nextRootInstance) {
		push(rootInstanceStackCursor, nextRootInstance);
		push(contextFiberStackCursor, fiber);
		push(contextStackCursor, null);
		switch (nextRootInstance.nodeType) {
			case 9:
			case 11:
				fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
				break;
			default: if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI) nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
			else switch (fiber) {
				case "svg":
					fiber = 1;
					break;
				case "math":
					fiber = 2;
					break;
				default: fiber = 0;
			}
		}
		pop(contextStackCursor);
		push(contextStackCursor, fiber);
	}
	function popHostContainer() {
		pop(contextStackCursor);
		pop(contextFiberStackCursor);
		pop(rootInstanceStackCursor);
	}
	function pushHostContext(fiber) {
		var stateHook = fiber.memoizedState;
		null !== stateHook && (HostTransitionContext._currentValue = stateHook.memoizedState, push(hostTransitionProviderCursor, fiber));
		stateHook = contextStackCursor.current;
		var JSCompiler_inline_result = getChildHostContextProd(stateHook, fiber.type);
		stateHook !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
	}
	function popHostContext(fiber) {
		contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor));
		hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
	}
	var prefix;
	var suffix;
	function describeBuiltInComponentFrame(name) {
		if (void 0 === prefix) try {
			throw Error();
		} catch (x) {
			var match = x.stack.trim().match(/\n( *(at )?)/);
			prefix = match && match[1] || "";
			suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + prefix + name + suffix;
	}
	var reentry = !1;
	function describeNativeComponentFrame(fn, construct) {
		if (!fn || reentry) return "";
		reentry = !0;
		var previousPrepareStackTrace = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var RunInRootFrame = { DetermineComponentFrameRoot: function() {
				try {
					if (construct) {
						var Fake = function() {
							throw Error();
						};
						Object.defineProperty(Fake.prototype, "props", { set: function() {
							throw Error();
						} });
						if ("object" === typeof Reflect && Reflect.construct) {
							try {
								Reflect.construct(Fake, []);
							} catch (x) {
								var control = x;
							}
							Reflect.construct(fn, [], Fake);
						} else {
							try {
								Fake.call();
							} catch (x$1) {
								control = x$1;
							}
							Fake = !1;
							try {
								var prevProps = Object.getOwnPropertyDescriptor(fn.prototype, "props");
								Object.defineProperty(fn.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								});
								Fake = !0;
								new fn();
							} finally {
								Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
							}
						}
					} else {
						try {
							throw Error();
						} catch (x$2) {
							control = x$2;
						}
						(Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {});
					}
				} catch (sample) {
					if (sample && control && "string" === typeof sample.stack) return [sample.stack, control.stack];
				}
				return [null, null];
			} };
			RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var namePropDescriptor = Object.getOwnPropertyDescriptor(RunInRootFrame.DetermineComponentFrameRoot, "name");
			namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(RunInRootFrame.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
			if (sampleStack && controlStack) {
				var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
				for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot");) RunInRootFrame++;
				for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes("DetermineComponentFrameRoot");) namePropDescriptor++;
				if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length) for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor];) namePropDescriptor--;
				for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--) if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
					if (1 !== RunInRootFrame || 1 !== namePropDescriptor) do
						if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
							var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
							fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
							return frame;
						}
					while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
					break;
				}
			}
		} finally {
			reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
		}
		return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
	}
	function describeFiber(fiber, childFiber) {
		switch (fiber.tag) {
			case 26:
			case 27:
			case 5: return describeBuiltInComponentFrame(fiber.type);
			case 16: return describeBuiltInComponentFrame("Lazy");
			case 13: return fiber.child !== childFiber && null !== childFiber ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
			case 19: return describeBuiltInComponentFrame("SuspenseList");
			case 0:
			case 15: return describeNativeComponentFrame(fiber.type, !1);
			case 11: return describeNativeComponentFrame(fiber.type.render, !1);
			case 1: return describeNativeComponentFrame(fiber.type, !0);
			case 31: return describeBuiltInComponentFrame("Activity");
			case 30: return describeBuiltInComponentFrame("ViewTransition");
			default: return "";
		}
	}
	function getStackByFiberInDevAndProd(workInProgress) {
		try {
			var info = "", previous = null;
			do
				info += describeFiber(workInProgress, previous), previous = workInProgress, workInProgress = workInProgress.return;
			while (workInProgress);
			return info;
		} catch (x) {
			return "\nError generating stack: " + x.message + "\n" + x.stack;
		}
	}
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	var scheduleCallback$3 = Scheduler.unstable_scheduleCallback;
	var cancelCallback$1 = Scheduler.unstable_cancelCallback;
	var shouldYield = Scheduler.unstable_shouldYield;
	var requestPaint = Scheduler.unstable_requestPaint;
	var now = Scheduler.unstable_now;
	var getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel;
	var ImmediatePriority = Scheduler.unstable_ImmediatePriority;
	var UserBlockingPriority = Scheduler.unstable_UserBlockingPriority;
	var NormalPriority$1 = Scheduler.unstable_NormalPriority;
	var LowPriority = Scheduler.unstable_LowPriority;
	var IdlePriority = Scheduler.unstable_IdlePriority;
	var log$1 = Scheduler.log;
	var unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue;
	var rendererID = null;
	var injectedHook = null;
	function setIsStrictModeForDevtools(newIsStrictMode) {
		"function" === typeof log$1 && unstable_setDisableYieldValue(newIsStrictMode);
		if (injectedHook && "function" === typeof injectedHook.setStrictMode) try {
			injectedHook.setStrictMode(rendererID, newIsStrictMode);
		} catch (err) {}
	}
	var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback;
	var log = Math.log;
	var LN2 = Math.LN2;
	function clz32Fallback(x) {
		x >>>= 0;
		return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
	}
	var nextTransitionUpdateLane = 256;
	var nextTransitionDeferredLane = 262144;
	var nextRetryLane = 4194304;
	function getHighestPriorityLanes(lanes) {
		var pendingSyncLanes = lanes & 42;
		if (0 !== pendingSyncLanes) return pendingSyncLanes;
		switch (lanes & -lanes) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return lanes & -lanes;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return lanes & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return lanes & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return lanes;
		}
	}
	function getNextLanes(root, wipLanes, rootHasPendingCommit) {
		var pendingLanes = root.pendingLanes;
		if (0 === pendingLanes) return 0;
		var nextLanes = 0, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes;
		root = root.warmLanes;
		var nonIdlePendingLanes = pendingLanes & 0x7ffffff;
		0 !== nonIdlePendingLanes ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, 0 !== pendingLanes ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, 0 !== nonIdlePendingLanes ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
		return 0 === nextLanes ? 0 : 0 !== wipLanes && wipLanes !== nextLanes && 0 === (wipLanes & suspendedLanes) && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || 32 === suspendedLanes && 0 !== (rootHasPendingCommit & 4194048)) ? wipLanes : nextLanes;
	}
	function checkIfRootIsPrerendering(root, renderLanes) {
		return 0 === (root.pendingLanes & ~(root.suspendedLanes & ~root.pingedLanes) & renderLanes);
	}
	function getEntangledLanes(root, renderLanes) {
		0 !== (renderLanes & 8) && (renderLanes |= renderLanes & 32);
		var allEntangledLanes = root.entangledLanes;
		if (0 !== allEntangledLanes) for (root = root.entanglements, allEntangledLanes &= renderLanes; 0 < allEntangledLanes;) {
			var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
			renderLanes |= root[index$4];
			allEntangledLanes &= ~lane;
		}
		return renderLanes;
	}
	function computeExpirationTime(lane, currentTime) {
		switch (lane) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return currentTime + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return currentTime + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 0x8000000:
			case 268435456:
			case 536870912:
			case 0x40000000: return -1;
			default: return -1;
		}
	}
	function claimNextRetryLane() {
		var lane = nextRetryLane;
		nextRetryLane <<= 1;
		0 === (nextRetryLane & 62914560) && (nextRetryLane = 4194304);
		return lane;
	}
	function createLaneMap(initial) {
		for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
		return laneMap;
	}
	function markRootUpdated$1(root, updateLane) {
		root.pendingLanes |= updateLane;
		268435456 !== updateLane && (root.suspendedLanes = 0, root.pingedLanes = 0, root.warmLanes = 0);
	}
	function markRootFinished(root, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
		var previouslyPendingLanes = root.pendingLanes;
		root.pendingLanes = remainingLanes;
		root.suspendedLanes = 0;
		root.pingedLanes = 0;
		root.warmLanes = 0;
		root.expiredLanes &= remainingLanes;
		root.entangledLanes &= remainingLanes;
		root.errorRecoveryDisabledLanes &= remainingLanes;
		root.shellSuspendCounter = 0;
		var entanglements = root.entanglements, expirationTimes = root.expirationTimes, hiddenUpdates = root.hiddenUpdates;
		for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes;) {
			var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
			entanglements[index$7] = 0;
			expirationTimes[index$7] = -1;
			var hiddenUpdatesForLane = hiddenUpdates[index$7];
			if (null !== hiddenUpdatesForLane) for (hiddenUpdates[index$7] = null, index$7 = 0; index$7 < hiddenUpdatesForLane.length; index$7++) {
				var update = hiddenUpdatesForLane[index$7];
				null !== update && (update.lane &= -536870913);
			}
			remainingLanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, 0);
		0 !== suspendedRetryLanes && 0 === updatedLanes && 0 !== root.tag && (root.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
	}
	function markSpawnedDeferredLane(root, spawnedLane, entangledLanes) {
		root.pendingLanes |= spawnedLane;
		root.suspendedLanes &= ~spawnedLane;
		var spawnedLaneIndex = 31 - clz32(spawnedLane);
		root.entangledLanes |= spawnedLane;
		root.entanglements[spawnedLaneIndex] = root.entanglements[spawnedLaneIndex] | 0x40000000 | entangledLanes & 261930;
	}
	function markRootEntangled(root, entangledLanes) {
		var rootEntangledLanes = root.entangledLanes |= entangledLanes;
		for (root = root.entanglements; rootEntangledLanes;) {
			var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
			lane & entangledLanes | root[index$8] & entangledLanes && (root[index$8] |= entangledLanes);
			rootEntangledLanes &= ~lane;
		}
	}
	function getBumpedLaneForHydration(root, renderLanes) {
		var renderLane = renderLanes & -renderLanes;
		renderLane = 0 !== (renderLane & 42) ? 1 : getBumpedLaneForHydrationByLane(renderLane);
		return 0 !== (renderLane & (root.suspendedLanes | renderLanes)) ? 0 : renderLane;
	}
	function getBumpedLaneForHydrationByLane(lane) {
		switch (lane) {
			case 2:
				lane = 1;
				break;
			case 8:
				lane = 4;
				break;
			case 32:
				lane = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				lane = 128;
				break;
			case 268435456:
				lane = 0x8000000;
				break;
			default: lane = 0;
		}
		return lane;
	}
	function lanesToEventPriority(lanes) {
		lanes &= -lanes;
		return 2 < lanes ? 8 < lanes ? 0 !== (lanes & 0x7ffffff) ? 32 : 268435456 : 8 : 2;
	}
	function resolveUpdatePriority() {
		var updatePriority = ReactDOMSharedInternals.p;
		if (0 !== updatePriority) return updatePriority;
		updatePriority = window.event;
		return void 0 === updatePriority ? 32 : getEventPriority(updatePriority.type);
	}
	function runWithPriority(priority, fn) {
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			return ReactDOMSharedInternals.p = priority, fn();
		} finally {
			ReactDOMSharedInternals.p = previousPriority;
		}
	}
	var randomKey = Math.random().toString(36).slice(2);
	var internalInstanceKey = "__reactFiber$" + randomKey;
	var internalPropsKey = "__reactProps$" + randomKey;
	var internalContainerInstanceKey = "__reactContainer$" + randomKey;
	var internalEventHandlersKey = "__reactEvents$" + randomKey;
	var internalEventHandlerListenersKey = "__reactListeners$" + randomKey;
	var internalEventHandlesSetKey = "__reactHandles$" + randomKey;
	var internalRootNodeResourcesKey = "__reactResources$" + randomKey;
	var internalHoistableMarker = "__reactMarker$" + randomKey;
	var internalLoadPendingKey = "__reactLoad$" + randomKey;
	function detachDeletedInstance(node) {
		delete node[internalInstanceKey];
		delete node[internalPropsKey];
		delete node[internalEventHandlerListenersKey];
		delete node[internalEventHandlesSetKey];
	}
	function getClosestInstanceFromNode(targetNode) {
		var targetInst;
		if (targetInst = targetNode[internalInstanceKey]) return targetInst;
		for (var parentNode = targetNode.parentNode; parentNode;) {
			if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
				parentNode = targetInst.alternate;
				if (null !== targetInst.child || null !== parentNode && null !== parentNode.child) for (targetNode = getParentHydrationBoundary(targetNode); null !== targetNode;) {
					if (parentNode = targetNode[internalInstanceKey]) return parentNode;
					targetNode = getParentHydrationBoundary(targetNode);
				}
				return targetInst;
			}
			targetNode = parentNode;
			parentNode = targetNode.parentNode;
		}
		return null;
	}
	function getInstanceFromNode(node) {
		if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
			var tag = node.tag;
			if (5 === tag || 6 === tag || 13 === tag || 31 === tag || 26 === tag || 27 === tag || 3 === tag) return node;
		}
		return null;
	}
	function getNodeFromInstance(inst) {
		var tag = inst.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return inst.stateNode;
		throw Error(formatProdErrorMessage(33));
	}
	function getResourcesFromRoot(root) {
		var resources = root[internalRootNodeResourcesKey];
		resources || (resources = root[internalRootNodeResourcesKey] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		});
		return resources;
	}
	function markNodeAsHoistable(node) {
		node[internalHoistableMarker] = !0;
	}
	function clearPendingLoadOnNode(node) {
		node[internalLoadPendingKey] = void 0;
	}
	var allNativeEvents = /* @__PURE__ */ new Set();
	var registrationNameDependencies = {};
	function registerTwoPhaseEvent(registrationName, dependencies) {
		registerDirectEvent(registrationName, dependencies);
		registerDirectEvent(registrationName + "Capture", dependencies);
	}
	function registerDirectEvent(registrationName, dependencies) {
		registrationNameDependencies[registrationName] = dependencies;
		for (registrationName = 0; registrationName < dependencies.length; registrationName++) allNativeEvents.add(dependencies[registrationName]);
	}
	var VALID_ATTRIBUTE_NAME_REGEX = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
	var illegalAttributeNameCache = {};
	var validatedAttributeNameCache = {};
	function isAttributeNameSafe(attributeName) {
		if (hasOwnProperty.call(validatedAttributeNameCache, attributeName)) return !0;
		if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return !1;
		if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName)) return validatedAttributeNameCache[attributeName] = !0;
		illegalAttributeNameCache[attributeName] = !0;
		return !1;
	}
	var viewTransitionMutationContext = !1;
	function pushMutationContext() {
		var prev = viewTransitionMutationContext;
		viewTransitionMutationContext = !1;
		return prev;
	}
	function setValueForAttribute(node, name, value) {
		if (isAttributeNameSafe(name)) if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
					node.removeAttribute(name);
					return;
				case "boolean":
					var prefix$10 = name.toLowerCase().slice(0, 5);
					if ("data-" !== prefix$10 && "aria-" !== prefix$10) {
						node.removeAttribute(name);
						return;
					}
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForKnownAttribute(node, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForNamespacedAttribute(node, namespace, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttributeNS(namespace, name, value);
		}
	}
	function getToStringValue(value) {
		switch (typeof value) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return value;
			case "object": return value;
			default: return "";
		}
	}
	function isCheckable(elem) {
		var type = elem.type;
		return (elem = elem.nodeName) && "input" === elem.toLowerCase() && ("checkbox" === type || "radio" === type);
	}
	function trackValueOnNode(node, valueField, currentValue) {
		var descriptor = Object.getOwnPropertyDescriptor(node.constructor.prototype, valueField);
		if (!node.hasOwnProperty(valueField) && "undefined" !== typeof descriptor && "function" === typeof descriptor.get && "function" === typeof descriptor.set) {
			var get = descriptor.get, set = descriptor.set;
			Object.defineProperty(node, valueField, {
				configurable: !0,
				get: function() {
					return get.call(this);
				},
				set: function(value) {
					currentValue = "" + value;
					set.call(this, value);
				}
			});
			Object.defineProperty(node, valueField, { enumerable: descriptor.enumerable });
			return {
				getValue: function() {
					return currentValue;
				},
				setValue: function(value) {
					currentValue = "" + value;
				},
				stopTracking: function() {
					node._valueTracker = null;
					delete node[valueField];
				}
			};
		}
	}
	function track(node) {
		if (!node._valueTracker) {
			var valueField = isCheckable(node) ? "checked" : "value";
			node._valueTracker = trackValueOnNode(node, valueField, "" + node[valueField]);
		}
	}
	function updateValueIfChanged(node) {
		if (!node) return !1;
		var tracker = node._valueTracker;
		if (!tracker) return !0;
		var lastValue = tracker.getValue();
		var value = "";
		node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
		node = value;
		return node !== lastValue ? (tracker.setValue(node), !0) : !1;
	}
	var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
	function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
		return value.replace(escapeSelectorAttributeValueInsideDoubleQuotesRegex, function(ch) {
			return "\\" + ch.charCodeAt(0).toString(16) + " ";
		});
	}
	function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
		element.name = "";
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type ? element.type = type : element.removeAttribute("type");
		if (null != value) if ("number" === type) {
			if (0 === value && "" === element.value || element.value != value) element.value = "" + getToStringValue(value);
		} else element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
		else "submit" !== type && "reset" !== type || element.removeAttribute("value");
		null != value ? "number" === type && element.value == value ? setDefaultValue(element, getToStringValue(element.value)) : setDefaultValue(element, getToStringValue(value)) : null != defaultValue ? setDefaultValue(element, getToStringValue(defaultValue)) : null != lastDefaultValue && element.removeAttribute("value");
		null == checked && null != defaultChecked && (element.defaultChecked = !!defaultChecked);
		null != checked && (element.checked = checked && "function" !== typeof checked && "symbol" !== typeof checked);
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
	}
	function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating) {
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type && (element.type = type);
		if (null != value || null != defaultValue) {
			if (!("submit" !== type && "reset" !== type || void 0 !== value && null !== value)) {
				track(element);
				return;
			}
			defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
			value = null != value ? "" + getToStringValue(value) : defaultValue;
			isHydrating || value === element.value || (element.value = value);
			element.defaultValue = value;
		}
		checked = null != checked ? checked : defaultChecked;
		checked = "function" !== typeof checked && "symbol" !== typeof checked && !!checked;
		element.checked = isHydrating ? element.checked : !!checked;
		element.defaultChecked = !!checked;
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name && (element.name = name);
		track(element);
	}
	function setDefaultValue(node, value) {
		node.defaultValue !== "" + value && (node.defaultValue = "" + value);
	}
	function updateOptions(node, multiple, propValue, setDefaultSelected) {
		node = node.options;
		if (multiple) {
			multiple = {};
			for (var i = 0; i < propValue.length; i++) multiple["$" + propValue[i]] = !0;
			for (propValue = 0; propValue < node.length; propValue++) i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = !0);
		} else {
			propValue = "" + getToStringValue(propValue);
			multiple = null;
			for (i = 0; i < node.length; i++) {
				if (node[i].value === propValue) {
					node[i].selected = !0;
					setDefaultSelected && (node[i].defaultSelected = !0);
					return;
				}
				null !== multiple || node[i].disabled || (multiple = node[i]);
			}
			null !== multiple && (multiple.selected = !0);
		}
	}
	function updateTextarea(element, value, defaultValue) {
		if (null != value && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), null == defaultValue)) {
			element.defaultValue !== value && (element.defaultValue = value);
			return;
		}
		element.defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
	}
	function initTextarea(element, value, defaultValue, children) {
		if (null == value) {
			if (null != children) {
				if (null != defaultValue) throw Error(formatProdErrorMessage(92));
				if (isArrayImpl(children)) {
					if (1 < children.length) throw Error(formatProdErrorMessage(93));
					children = children[0];
				}
				defaultValue = children;
			}
			defaultValue ?? (defaultValue = "");
			value = defaultValue;
		}
		defaultValue = getToStringValue(value);
		element.defaultValue = defaultValue;
		children = element.textContent;
		children === defaultValue && "" !== children && null !== children && (element.value = children);
		track(element);
	}
	function setTextContent(node, text) {
		if (text) {
			var firstChild = node.firstChild;
			if (firstChild && firstChild === node.lastChild && 3 === firstChild.nodeType) {
				firstChild.nodeValue = text;
				return;
			}
		}
		node.textContent = text;
	}
	var unitlessNumbers = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function setValueForStyle(style, styleName, value) {
		var isCustomProperty = 0 === styleName.indexOf("--");
		null == value || "boolean" === typeof value || "" === value ? isCustomProperty ? style.setProperty(styleName, "") : "float" === styleName ? style.cssFloat = "" : style[styleName] = "" : isCustomProperty ? style.setProperty(styleName, value) : "number" !== typeof value || 0 === value || unitlessNumbers.has(styleName) ? "float" === styleName ? style.cssFloat = value : style[styleName] = ("" + value).trim() : style[styleName] = value + "px";
	}
	function setValueForStyles(node, styles, prevStyles) {
		if (null != styles && "object" !== typeof styles) throw Error(formatProdErrorMessage(62));
		node = node.style;
		if (null != prevStyles) {
			for (var styleName in prevStyles) !prevStyles.hasOwnProperty(styleName) || null != styles && styles.hasOwnProperty(styleName) || (0 === styleName.indexOf("--") ? node.setProperty(styleName, "") : "float" === styleName ? node.cssFloat = "" : node[styleName] = "", viewTransitionMutationContext = !0);
			for (var styleName$16 in styles) styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && (setValueForStyle(node, styleName$16, styleName), viewTransitionMutationContext = !0);
		} else for (var styleName$17 in styles) styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
	}
	function isCustomElement(tagName) {
		if (-1 === tagName.indexOf("-")) return !1;
		switch (tagName) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var aliases = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]);
	var isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sanitizeURL(url) {
		return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
	}
	function noop$1() {}
	var currentReplayingEvent = null;
	function getEventTarget(nativeEvent) {
		nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
		nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
		return 3 === nativeEvent.nodeType ? nativeEvent.parentNode : nativeEvent;
	}
	var restoreTarget = null;
	var restoreQueue = null;
	function restoreStateOfTarget(target) {
		var internalInstance = getInstanceFromNode(target);
		if (internalInstance && (target = internalInstance.stateNode)) {
			var props = target[internalPropsKey] || null;
			a: switch (target = internalInstance.stateNode, internalInstance.type) {
				case "input":
					updateInput(target, props.value, props.defaultValue, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name);
					internalInstance = props.name;
					if ("radio" === props.type && null != internalInstance) {
						for (props = target; props.parentNode;) props = props.parentNode;
						props = props.querySelectorAll("input[name=\"" + escapeSelectorAttributeValueInsideDoubleQuotes("" + internalInstance) + "\"][type=\"radio\"]");
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) {
							var otherNode = props[internalInstance];
							if (otherNode !== target && otherNode.form === target.form) {
								var otherProps = otherNode[internalPropsKey] || null;
								if (!otherProps) throw Error(formatProdErrorMessage(90));
								updateInput(otherNode, otherProps.value, otherProps.defaultValue, otherProps.defaultValue, otherProps.checked, otherProps.defaultChecked, otherProps.type, otherProps.name);
							}
						}
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
					}
					break a;
				case "textarea":
					updateTextarea(target, props.value, props.defaultValue);
					break a;
				case "select": internalInstance = props.value, null != internalInstance && updateOptions(target, !!props.multiple, internalInstance, !1);
			}
		}
	}
	var isInsideEventHandler = !1;
	function batchedUpdates$1(fn, a, b) {
		if (isInsideEventHandler) return fn(a, b);
		isInsideEventHandler = !0;
		try {
			return fn(a);
		} finally {
			if (isInsideEventHandler = !1, null !== restoreTarget || null !== restoreQueue) {
				if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn)) for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
			}
		}
	}
	function getListener(inst, registrationName) {
		var stateNode = inst.stateNode;
		if (null === stateNode) return null;
		var props = stateNode[internalPropsKey] || null;
		if (null === props) return null;
		stateNode = props[registrationName];
		a: switch (registrationName) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(props = !props.disabled) || (inst = inst.type, props = !("button" === inst || "input" === inst || "select" === inst || "textarea" === inst));
				inst = !props;
				break a;
			default: inst = !1;
		}
		if (inst) return null;
		if (stateNode && "function" !== typeof stateNode) throw Error(formatProdErrorMessage(231, registrationName, typeof stateNode));
		return stateNode;
	}
	var canUseDOM = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
	var passiveBrowserEventsSupported = !1;
	if (canUseDOM) try {
		var options = {};
		Object.defineProperty(options, "passive", { get: function() {
			passiveBrowserEventsSupported = !0;
		} });
		window.addEventListener("test", options, options);
		window.removeEventListener("test", options, options);
	} catch (e) {
		passiveBrowserEventsSupported = !1;
	}
	var root = null;
	var startText = null;
	var fallbackText = null;
	function getData() {
		if (fallbackText) return fallbackText;
		var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
		for (start = 0; start < startLength && startValue[start] === endValue[start]; start++);
		var minEnd = startLength - start;
		for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++);
		return fallbackText = endValue.slice(start, 1 < end ? 1 - end : void 0);
	}
	function getEventCharCode(nativeEvent) {
		var keyCode = nativeEvent.keyCode;
		"charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, 0 === nativeEvent && 13 === keyCode && (nativeEvent = 13)) : nativeEvent = keyCode;
		10 === nativeEvent && (nativeEvent = 13);
		return 32 <= nativeEvent || 13 === nativeEvent ? nativeEvent : 0;
	}
	function functionThatReturnsTrue() {
		return !0;
	}
	function functionThatReturnsFalse() {
		return !1;
	}
	function createSyntheticEvent(Interface) {
		function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
			this._reactName = reactName;
			this._targetInst = targetInst;
			this.type = reactEventType;
			this.nativeEvent = nativeEvent;
			this.target = nativeEventTarget;
			this.currentTarget = null;
			for (var propName in Interface) Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
			this.isDefaultPrevented = (null != nativeEvent.defaultPrevented ? nativeEvent.defaultPrevented : !1 === nativeEvent.returnValue) ? functionThatReturnsTrue : functionThatReturnsFalse;
			this.isPropagationStopped = functionThatReturnsFalse;
			return this;
		}
		assign(SyntheticBaseEvent.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var event = this.nativeEvent;
				event && (event.preventDefault ? event.preventDefault() : "unknown" !== typeof event.returnValue && (event.returnValue = !1), this.isDefaultPrevented = functionThatReturnsTrue);
			},
			stopPropagation: function() {
				var event = this.nativeEvent;
				event && (event.stopPropagation ? event.stopPropagation() : "unknown" !== typeof event.cancelBubble && (event.cancelBubble = !0), this.isPropagationStopped = functionThatReturnsTrue);
			},
			persist: function() {},
			isPersistent: functionThatReturnsTrue
		});
		return SyntheticBaseEvent;
	}
	var EventInterface = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(event) {
			return event.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	};
	var SyntheticEvent = createSyntheticEvent(EventInterface);
	var UIEventInterface = assign({}, EventInterface, {
		view: 0,
		detail: 0
	});
	var SyntheticUIEvent = createSyntheticEvent(UIEventInterface);
	var lastMovementX;
	var lastMovementY;
	var lastMouseEvent;
	var MouseEventInterface = assign({}, UIEventInterface, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: getEventModifierState,
		button: 0,
		buttons: 0,
		relatedTarget: function(event) {
			return void 0 === event.relatedTarget ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
		},
		movementX: function(event) {
			if ("movementX" in event) return event.movementX;
			event !== lastMouseEvent && (lastMouseEvent && "mousemove" === event.type ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
			return lastMovementX;
		},
		movementY: function(event) {
			return "movementY" in event ? event.movementY : lastMovementY;
		}
	});
	var SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface);
	var SyntheticDragEvent = createSyntheticEvent(assign({}, MouseEventInterface, { dataTransfer: 0 }));
	var SyntheticFocusEvent = createSyntheticEvent(assign({}, UIEventInterface, { relatedTarget: 0 }));
	var SyntheticAnimationEvent = createSyntheticEvent(assign({}, EventInterface, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	}));
	var SyntheticClipboardEvent = createSyntheticEvent(assign({}, EventInterface, { clipboardData: function(event) {
		return "clipboardData" in event ? event.clipboardData : window.clipboardData;
	} }));
	var SyntheticCompositionEvent = createSyntheticEvent(assign({}, EventInterface, { data: 0 }));
	var normalizeKey = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	};
	var translateToKey = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	};
	var modifierKeyToProp = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function modifierStateGetter(keyArg) {
		var nativeEvent = this.nativeEvent;
		return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : !1;
	}
	function getEventModifierState() {
		return modifierStateGetter;
	}
	var SyntheticKeyboardEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		key: function(nativeEvent) {
			if (nativeEvent.key) {
				var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
				if ("Unidentified" !== key) return key;
			}
			return "keypress" === nativeEvent.type ? (nativeEvent = getEventCharCode(nativeEvent), 13 === nativeEvent ? "Enter" : String.fromCharCode(nativeEvent)) : "keydown" === nativeEvent.type || "keyup" === nativeEvent.type ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: getEventModifierState,
		charCode: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : 0;
		},
		keyCode: function(event) {
			return "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		},
		which: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		}
	}));
	var SyntheticPointerEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	}));
	var SyntheticSubmitEvent = createSyntheticEvent(assign({}, EventInterface, { submitter: 0 }));
	var SyntheticTouchEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: getEventModifierState
	}));
	var SyntheticTransitionEvent = createSyntheticEvent(assign({}, EventInterface, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	}));
	var SyntheticWheelEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
		deltaX: function(event) {
			return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
		},
		deltaY: function(event) {
			return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	}));
	var SyntheticToggleEvent = createSyntheticEvent(assign({}, EventInterface, {
		newState: 0,
		oldState: 0,
		source: 0
	}));
	var END_KEYCODES = [
		9,
		13,
		27,
		32
	];
	var canUseCompositionEvent = canUseDOM && "CompositionEvent" in window;
	var documentMode = null;
	canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
	var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode;
	var useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode);
	var SPACEBAR_CHAR = String.fromCharCode(32);
	var hasSpaceKeypress = !1;
	function isFallbackCompositionEnd(domEventName, nativeEvent) {
		switch (domEventName) {
			case "keyup": return -1 !== END_KEYCODES.indexOf(nativeEvent.keyCode);
			case "keydown": return 229 !== nativeEvent.keyCode;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function getDataFromCustomEvent(nativeEvent) {
		nativeEvent = nativeEvent.detail;
		return "object" === typeof nativeEvent && "data" in nativeEvent ? nativeEvent.data : null;
	}
	var isComposing = !1;
	function getNativeBeforeInputChars(domEventName, nativeEvent) {
		switch (domEventName) {
			case "compositionend": return getDataFromCustomEvent(nativeEvent);
			case "keypress":
				if (32 !== nativeEvent.which) return null;
				hasSpaceKeypress = !0;
				return SPACEBAR_CHAR;
			case "textInput": return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
			default: return null;
		}
	}
	function getFallbackBeforeInputChars(domEventName, nativeEvent) {
		if (isComposing) return "compositionend" === domEventName || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = !1, domEventName) : null;
		switch (domEventName) {
			case "paste": return null;
			case "keypress":
				if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
					if (nativeEvent.char && 1 < nativeEvent.char.length) return nativeEvent.char;
					if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
				}
				return null;
			case "compositionend": return useFallbackCompositionData && "ko" !== nativeEvent.locale ? null : nativeEvent.data;
			default: return null;
		}
	}
	var supportedInputTypes = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function isTextInputElement(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return "input" === nodeName ? !!supportedInputTypes[elem.type] : "textarea" === nodeName ? !0 : !1;
	}
	function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
		restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
		inst = accumulateTwoPhaseListeners(inst, "onChange");
		0 < inst.length && (nativeEvent = new SyntheticEvent("onChange", "change", null, nativeEvent, target), dispatchQueue.push({
			event: nativeEvent,
			listeners: inst
		}));
	}
	var activeElement$1 = null;
	var activeElementInst$1 = null;
	function runEventInBatch(dispatchQueue) {
		processDispatchQueue(dispatchQueue, 0);
	}
	function getInstIfValueChanged(targetInst) {
		if (updateValueIfChanged(getNodeFromInstance(targetInst))) return targetInst;
	}
	function getTargetInstForChangeEvent(domEventName, targetInst) {
		if ("change" === domEventName) return targetInst;
	}
	var isInputEventSupported = !1;
	if (canUseDOM) {
		var JSCompiler_inline_result$jscomp$318;
		if (canUseDOM) {
			var isSupported$jscomp$inline_474 = "oninput" in document;
			if (!isSupported$jscomp$inline_474) {
				var element$jscomp$inline_475 = document.createElement("div");
				element$jscomp$inline_475.setAttribute("oninput", "return;");
				isSupported$jscomp$inline_474 = "function" === typeof element$jscomp$inline_475.oninput;
			}
			JSCompiler_inline_result$jscomp$318 = isSupported$jscomp$inline_474;
		} else JSCompiler_inline_result$jscomp$318 = !1;
		isInputEventSupported = JSCompiler_inline_result$jscomp$318 && (!document.documentMode || 9 < document.documentMode);
	}
	function stopWatchingForValueChange() {
		activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
	}
	function handlePropertyChange(nativeEvent) {
		if ("value" === nativeEvent.propertyName && getInstIfValueChanged(activeElementInst$1)) {
			var dispatchQueue = [];
			createAndAccumulateChangeEvent(dispatchQueue, activeElementInst$1, nativeEvent, getEventTarget(nativeEvent));
			batchedUpdates$1(runEventInBatch, dispatchQueue);
		}
	}
	function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
		"focusin" === domEventName ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : "focusout" === domEventName && stopWatchingForValueChange();
	}
	function getTargetInstForInputEventPolyfill(domEventName) {
		if ("selectionchange" === domEventName || "keyup" === domEventName || "keydown" === domEventName) return getInstIfValueChanged(activeElementInst$1);
	}
	function getTargetInstForClickEvent(domEventName, targetInst) {
		if ("click" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
		if ("input" === domEventName || "change" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	function shallowEqual(objA, objB) {
		if (objectIs(objA, objB)) return !0;
		if ("object" !== typeof objA || null === objA || "object" !== typeof objB || null === objB) return !1;
		var keysA = Object.keys(objA), keysB = Object.keys(objB);
		if (keysA.length !== keysB.length) return !1;
		for (keysB = 0; keysB < keysA.length; keysB++) {
			var currentKey = keysA[keysB];
			if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey])) return !1;
		}
		return !0;
	}
	function getActiveElement(doc) {
		doc = doc || ("undefined" !== typeof document ? document : void 0);
		if ("undefined" === typeof doc) return null;
		try {
			return doc.activeElement || doc.body;
		} catch (e$20) {
			return doc.body;
		}
	}
	function getLeafNode(node) {
		for (; node && node.firstChild;) node = node.firstChild;
		return node;
	}
	function getNodeForCharacterOffset(root, offset) {
		var node = getLeafNode(root);
		root = 0;
		for (var nodeEnd; node;) {
			if (3 === node.nodeType) {
				nodeEnd = root + node.textContent.length;
				if (root <= offset && nodeEnd >= offset) return {
					node,
					offset: offset - root
				};
				root = nodeEnd;
			}
			a: {
				for (; node;) {
					if (node.nextSibling) {
						node = node.nextSibling;
						break a;
					}
					node = node.parentNode;
				}
				node = void 0;
			}
			node = getLeafNode(node);
		}
	}
	function containsNode(outerNode, innerNode) {
		return outerNode && innerNode ? outerNode === innerNode ? !0 : outerNode && 3 === outerNode.nodeType ? !1 : innerNode && 3 === innerNode.nodeType ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : !1 : !1;
	}
	function getActiveElementDeep(containerInfo) {
		containerInfo = null != containerInfo && null != containerInfo.ownerDocument && null != containerInfo.ownerDocument.defaultView ? containerInfo.ownerDocument.defaultView : window;
		for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement;) {
			try {
				var JSCompiler_inline_result = "string" === typeof element.contentWindow.location.href;
			} catch (err) {
				JSCompiler_inline_result = !1;
			}
			if (JSCompiler_inline_result) containerInfo = element.contentWindow;
			else break;
			element = getActiveElement(containerInfo.document);
		}
		return element;
	}
	function hasSelectionCapabilities(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return nodeName && ("input" === nodeName && ("text" === elem.type || "search" === elem.type || "tel" === elem.type || "url" === elem.type || "password" === elem.type) || "textarea" === nodeName || "true" === elem.contentEditable);
	}
	var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode;
	var activeElement = null;
	var activeElementInst = null;
	var lastSelection = null;
	var mouseDown = !1;
	function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
		var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : 9 === nativeEventTarget.nodeType ? nativeEventTarget : nativeEventTarget.ownerDocument;
		mouseDown || null == activeElement || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = {
			start: doc.selectionStart,
			end: doc.selectionEnd
		} : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
			anchorNode: doc.anchorNode,
			anchorOffset: doc.anchorOffset,
			focusNode: doc.focusNode,
			focusOffset: doc.focusOffset
		}), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent("onSelect", "select", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
			event: nativeEvent,
			listeners: doc
		}), nativeEvent.target = activeElement)));
	}
	function makePrefixMap(styleProp, eventName) {
		var prefixes = {};
		prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
		prefixes["Webkit" + styleProp] = "webkit" + eventName;
		prefixes["Moz" + styleProp] = "moz" + eventName;
		return prefixes;
	}
	var vendorPrefixes = {
		animationend: makePrefixMap("Animation", "AnimationEnd"),
		animationiteration: makePrefixMap("Animation", "AnimationIteration"),
		animationstart: makePrefixMap("Animation", "AnimationStart"),
		transitionrun: makePrefixMap("Transition", "TransitionRun"),
		transitionstart: makePrefixMap("Transition", "TransitionStart"),
		transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
		transitionend: makePrefixMap("Transition", "TransitionEnd")
	};
	var prefixedEventNames = {};
	var style = {};
	canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
	function getVendorPrefixedEventName(eventName) {
		if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
		if (!vendorPrefixes[eventName]) return eventName;
		var prefixMap = vendorPrefixes[eventName], styleProp;
		for (styleProp in prefixMap) if (prefixMap.hasOwnProperty(styleProp) && styleProp in style) return prefixedEventNames[eventName] = prefixMap[styleProp];
		return eventName;
	}
	var ANIMATION_END = getVendorPrefixedEventName("animationend");
	var ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration");
	var ANIMATION_START = getVendorPrefixedEventName("animationstart");
	var TRANSITION_RUN = getVendorPrefixedEventName("transitionrun");
	var TRANSITION_START = getVendorPrefixedEventName("transitionstart");
	var TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel");
	var TRANSITION_END = getVendorPrefixedEventName("transitionend");
	var topLevelEventsToReactNames = /* @__PURE__ */ new Map();
	var simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	simpleEventPluginEvents.push("scrollEnd");
	function registerSimpleEvent(domEventName, reactName) {
		topLevelEventsToReactNames.set(domEventName, reactName);
		registerTwoPhaseEvent(reactName, [domEventName]);
	}
	var globalClientIdCounter$1 = 0;
	function getViewTransitionName(props, instance) {
		if (null != props.name && "auto" !== props.name) return props.name;
		if (null !== instance.autoName) return instance.autoName;
		props = pendingEffectsRoot.identifierPrefix;
		var globalClientId = globalClientIdCounter$1++;
		props = "_" + props + "t_" + globalClientId.toString(32) + "_";
		return instance.autoName = props;
	}
	function getClassNameByType(classByType) {
		if (null == classByType || "string" === typeof classByType) return classByType;
		var className = null, activeTypes = pendingTransitionTypes;
		if (null !== activeTypes) for (var i = 0; i < activeTypes.length; i++) {
			var match = classByType[activeTypes[i]];
			if (null != match) {
				if ("none" === match) return "none";
				className = null == className ? match : className + (" " + match);
			}
		}
		return null == className ? classByType.default : className;
	}
	function getViewTransitionClassName(defaultClass, eventClass) {
		defaultClass = getClassNameByType(defaultClass);
		eventClass = getClassNameByType(eventClass);
		return null == eventClass ? "auto" === defaultClass ? null : defaultClass : "auto" === eventClass ? null : eventClass;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	var concurrentQueues = [];
	var concurrentQueuesIndex = 0;
	var concurrentlyUpdatedLanes = 0;
	function finishQueueingConcurrentUpdates() {
		for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex;) {
			var fiber = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var queue = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var update = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var lane = concurrentQueues[i];
			concurrentQueues[i++] = null;
			if (null !== queue && null !== update) {
				var pending = queue.pending;
				null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
				queue.pending = update;
			}
			0 !== lane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
		}
	}
	function enqueueUpdate$1(fiber, queue, update, lane) {
		concurrentQueues[concurrentQueuesIndex++] = fiber;
		concurrentQueues[concurrentQueuesIndex++] = queue;
		concurrentQueues[concurrentQueuesIndex++] = update;
		concurrentQueues[concurrentQueuesIndex++] = lane;
		concurrentlyUpdatedLanes |= lane;
		fiber.lanes |= lane;
		fiber = fiber.alternate;
		null !== fiber && (fiber.lanes |= lane);
	}
	function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
		enqueueUpdate$1(fiber, queue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function enqueueConcurrentRenderForLane(fiber, lane) {
		enqueueUpdate$1(fiber, null, null, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
		sourceFiber.lanes |= lane;
		var alternate = sourceFiber.alternate;
		null !== alternate && (alternate.lanes |= lane);
		for (var isHidden = !1, parent = sourceFiber.return; null !== parent;) parent.childLanes |= lane, alternate = parent.alternate, null !== alternate && (alternate.childLanes |= lane), 22 === parent.tag && (sourceFiber = parent.stateNode, null === sourceFiber || sourceFiber._visibility & 1 || (isHidden = !0)), sourceFiber = parent, parent = parent.return;
		return 3 === sourceFiber.tag ? (parent = sourceFiber.stateNode, isHidden && null !== update && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], null === alternate ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
	}
	function getRootForUpdatedFiber(sourceFiber) {
		if (50 < nestedUpdateCount) throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
		for (var parent = sourceFiber.return; null !== parent;) sourceFiber = parent, parent = sourceFiber.return;
		return 3 === sourceFiber.tag ? sourceFiber.stateNode : null;
	}
	var emptyContextObject = {};
	function FiberNode(tag, pendingProps, key, mode) {
		this.tag = tag;
		this.key = key;
		this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
		this.index = 0;
		this.refCleanup = this.ref = null;
		this.pendingProps = pendingProps;
		this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
		this.mode = mode;
		this.subtreeFlags = this.flags = 0;
		this.deletions = null;
		this.childLanes = this.lanes = 0;
		this.alternate = null;
	}
	function createFiberImplClass(tag, pendingProps, key, mode) {
		return new FiberNode(tag, pendingProps, key, mode);
	}
	function shouldConstruct(Component) {
		Component = Component.prototype;
		return !(!Component || !Component.isReactComponent);
	}
	function createWorkInProgress(current, pendingProps) {
		var workInProgress = current.alternate;
		null === workInProgress ? (workInProgress = createFiberImplClass(current.tag, pendingProps, current.key, current.mode), workInProgress.elementType = current.elementType, workInProgress.type = current.type, workInProgress.stateNode = current.stateNode, workInProgress.alternate = current, current.alternate = workInProgress) : (workInProgress.pendingProps = pendingProps, workInProgress.type = current.type, workInProgress.flags = 0, workInProgress.subtreeFlags = 0, workInProgress.deletions = null);
		workInProgress.flags = current.flags & 0x47f00000;
		workInProgress.childLanes = current.childLanes;
		workInProgress.lanes = current.lanes;
		workInProgress.child = current.child;
		workInProgress.memoizedProps = current.memoizedProps;
		workInProgress.memoizedState = current.memoizedState;
		workInProgress.updateQueue = current.updateQueue;
		pendingProps = current.dependencies;
		workInProgress.dependencies = null === pendingProps ? null : {
			lanes: pendingProps.lanes,
			firstContext: pendingProps.firstContext
		};
		workInProgress.sibling = current.sibling;
		workInProgress.index = current.index;
		workInProgress.ref = current.ref;
		workInProgress.refCleanup = current.refCleanup;
		return workInProgress;
	}
	function resetWorkInProgress(workInProgress, renderLanes) {
		workInProgress.flags &= 0x47f00002;
		var current = workInProgress.alternate;
		null === current ? (workInProgress.childLanes = 0, workInProgress.lanes = renderLanes, workInProgress.child = null, workInProgress.subtreeFlags = 0, workInProgress.memoizedProps = null, workInProgress.memoizedState = null, workInProgress.updateQueue = null, workInProgress.dependencies = null, workInProgress.stateNode = null) : (workInProgress.childLanes = current.childLanes, workInProgress.lanes = current.lanes, workInProgress.child = current.child, workInProgress.subtreeFlags = 0, workInProgress.deletions = null, workInProgress.memoizedProps = current.memoizedProps, workInProgress.memoizedState = current.memoizedState, workInProgress.updateQueue = current.updateQueue, workInProgress.type = current.type, renderLanes = current.dependencies, workInProgress.dependencies = null === renderLanes ? null : {
			lanes: renderLanes.lanes,
			firstContext: renderLanes.firstContext
		});
		return workInProgress;
	}
	function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
		var fiberTag = 0;
		owner = type;
		if ("function" === typeof owner) shouldConstruct(owner) && (fiberTag = 1);
		else if ("string" === typeof owner) fiberTag = isHostHoistableType(type, pendingProps, contextStackCursor.current) ? 26 : "html" === type || "head" === type || "body" === type ? 27 : 5;
		else a: switch (owner) {
			case REACT_ACTIVITY_TYPE: return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
			case REACT_FRAGMENT_TYPE: return createFiberFromFragment(pendingProps.children, mode, lanes, key);
			case REACT_STRICT_MODE_TYPE:
				fiberTag = 8;
				mode |= 24;
				break;
			case REACT_PROFILER_TYPE: return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_TYPE: return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_LIST_TYPE: return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
			case REACT_LEGACY_HIDDEN_TYPE:
			case REACT_VIEW_TRANSITION_TYPE: return type = mode | 32, type = createFiberImplClass(30, pendingProps, key, type), type.elementType = REACT_VIEW_TRANSITION_TYPE, type.lanes = lanes, type.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, type;
			default:
				if ("object" === typeof owner && null !== owner) switch (owner.$$typeof) {
					case REACT_CONTEXT_TYPE:
						fiberTag = 10;
						break a;
					case REACT_CONSUMER_TYPE:
						fiberTag = 9;
						break a;
					case REACT_FORWARD_REF_TYPE:
						fiberTag = 11;
						break a;
					case REACT_MEMO_TYPE:
						fiberTag = 14;
						break a;
					case REACT_LAZY_TYPE:
						fiberTag = 16;
						owner = null;
						break a;
				}
				fiberTag = 29;
				pendingProps = Error(formatProdErrorMessage(130, null === type ? "null" : typeof type, ""));
				owner = null;
		}
		key = createFiberImplClass(fiberTag, pendingProps, key, mode);
		key.elementType = type;
		key.type = owner;
		key.lanes = lanes;
		return key;
	}
	function createFiberFromFragment(elements, mode, lanes, key) {
		elements = createFiberImplClass(7, elements, key, mode);
		elements.lanes = lanes;
		return elements;
	}
	function createFiberFromText(content, mode, lanes) {
		content = createFiberImplClass(6, content, null, mode);
		content.lanes = lanes;
		return content;
	}
	function createFiberFromDehydratedFragment(dehydratedNode) {
		var fiber = createFiberImplClass(18, null, null, 0);
		fiber.stateNode = dehydratedNode;
		return fiber;
	}
	function createFiberFromPortal(portal, mode, lanes) {
		mode = createFiberImplClass(4, null !== portal.children ? portal.children : [], portal.key, mode);
		mode.lanes = lanes;
		mode.stateNode = {
			containerInfo: portal.containerInfo,
			pendingChildren: null,
			implementation: portal.implementation
		};
		return mode;
	}
	var CapturedStacks = /* @__PURE__ */ new WeakMap();
	function createCapturedValueAtFiber(value, source) {
		if ("object" === typeof value && null !== value) {
			var existing = CapturedStacks.get(value);
			if (void 0 !== existing) return existing;
			source = {
				value,
				source,
				stack: getStackByFiberInDevAndProd(source)
			};
			CapturedStacks.set(value, source);
			return source;
		}
		return {
			value,
			source,
			stack: getStackByFiberInDevAndProd(source)
		};
	}
	var forkStack = [];
	var forkStackIndex = 0;
	var treeForkProvider = null;
	var treeForkCount = 0;
	var idStack = [];
	var idStackIndex = 0;
	var treeContextProvider = null;
	var treeContextId = 1;
	var treeContextOverflow = "";
	function pushTreeFork(workInProgress, totalChildren) {
		forkStack[forkStackIndex++] = treeForkCount;
		forkStack[forkStackIndex++] = treeForkProvider;
		treeForkProvider = workInProgress;
		treeForkCount = totalChildren;
	}
	function pushTreeId(workInProgress, totalChildren, index) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextProvider = workInProgress;
		var baseIdWithLeadingBit = treeContextId;
		workInProgress = treeContextOverflow;
		var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
		baseIdWithLeadingBit &= ~(1 << baseLength);
		index += 1;
		var length = 32 - clz32(totalChildren) + baseLength;
		if (30 < length) {
			var numberOfOverflowBits = baseLength - baseLength % 5;
			length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
			baseIdWithLeadingBit >>= numberOfOverflowBits;
			baseLength -= numberOfOverflowBits;
			treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index << baseLength | baseIdWithLeadingBit;
			treeContextOverflow = length + workInProgress;
		} else treeContextId = 1 << length | index << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress;
	}
	function pushMaterializedTreeId(workInProgress) {
		null !== workInProgress.return && (pushTreeFork(workInProgress, 1), pushTreeId(workInProgress, 1, 0));
	}
	function popTreeContext(workInProgress) {
		for (; workInProgress === treeForkProvider;) treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
		for (; workInProgress === treeContextProvider;) treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
	}
	function restoreSuspendedTreeContext(workInProgress, suspendedContext) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextId = suspendedContext.id;
		treeContextOverflow = suspendedContext.overflow;
		treeContextProvider = workInProgress;
	}
	var hydrationParentFiber = null;
	var nextHydratableInstance = null;
	var isHydrating = !1;
	var hydrationErrors = null;
	var rootOrSingletonContext = !1;
	var HydrationMismatchException = Error(formatProdErrorMessage(519));
	function throwOnHydrationMismatch(fiber) {
		queueHydrationError(createCapturedValueAtFiber(Error(formatProdErrorMessage(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", "")), fiber));
		throw HydrationMismatchException;
	}
	function prepareToHydrateHostInstance(fiber) {
		var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
		instance[internalInstanceKey] = fiber;
		instance[internalPropsKey] = props;
		switch (type) {
			case "dialog":
				listenToNonDelegatedEvent("cancel", instance);
				listenToNonDelegatedEvent("close", instance);
				break;
			case "iframe":
			case "object":
			case "embed":
				listenToNonDelegatedEvent("load", instance);
				break;
			case "video":
			case "audio":
				for (type = 0; type < mediaEventTypes.length; type++) listenToNonDelegatedEvent(mediaEventTypes[type], instance);
				break;
			case "source":
				listenToNonDelegatedEvent("error", instance);
				break;
			case "img":
			case "image":
			case "link":
				listenToNonDelegatedEvent("error", instance);
				listenToNonDelegatedEvent("load", instance);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", instance);
				break;
			case "input":
				listenToNonDelegatedEvent("invalid", instance);
				initInput(instance, props.value, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name, !0);
				break;
			case "select":
				listenToNonDelegatedEvent("invalid", instance);
				break;
			case "textarea": listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
		}
		type = props.children;
		"string" !== typeof type && "number" !== typeof type && "bigint" !== typeof type || instance.textContent === "" + type || !0 === props.suppressHydrationWarning || checkForUnmatchedText(instance.textContent, type) ? (null != props.popover && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), null != props.onScroll && listenToNonDelegatedEvent("scroll", instance), null != props.onScrollEnd && listenToNonDelegatedEvent("scrollend", instance), null != props.onClick && (instance.onclick = noop$1), instance = !0) : instance = !1;
		instance || throwOnHydrationMismatch(fiber, !0);
	}
	function popToNextHostParent(fiber) {
		for (hydrationParentFiber = fiber.return; hydrationParentFiber;) switch (hydrationParentFiber.tag) {
			case 5:
			case 31:
			case 13:
				rootOrSingletonContext = !1;
				return;
			case 27:
			case 3:
				rootOrSingletonContext = !0;
				return;
			default: hydrationParentFiber = hydrationParentFiber.return;
		}
	}
	function popHydrationState(fiber) {
		if (fiber !== hydrationParentFiber) return !1;
		if (!isHydrating) return popToNextHostParent(fiber), isHydrating = !0, !1;
		var tag = fiber.tag, JSCompiler_temp;
		if (JSCompiler_temp = 3 !== tag && 27 !== tag) {
			if (JSCompiler_temp = 5 === tag) JSCompiler_temp = fiber.type, JSCompiler_temp = !("form" !== JSCompiler_temp && "button" !== JSCompiler_temp) || shouldSetTextContent(fiber.type, fiber.memoizedProps);
			JSCompiler_temp = !JSCompiler_temp;
		}
		JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
		popToNextHostParent(fiber);
		if (13 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else if (31 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else 27 === tag ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
		return !0;
	}
	function resetHydrationState() {
		nextHydratableInstance = hydrationParentFiber = null;
		isHydrating = !1;
	}
	function upgradeHydrationErrorsToRecoverable() {
		var queuedErrors = hydrationErrors;
		null !== queuedErrors && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, queuedErrors), hydrationErrors = null);
		return queuedErrors;
	}
	function queueHydrationError(error) {
		null === hydrationErrors ? hydrationErrors = [error] : hydrationErrors.push(error);
	}
	var valueCursor = createCursor(null);
	var currentlyRenderingFiber$1 = null;
	var lastContextDependency = null;
	function pushProvider(providerFiber, context, nextValue) {
		push(valueCursor, context._currentValue);
		context._currentValue = nextValue;
	}
	function popProvider(context) {
		context._currentValue = valueCursor.current;
		pop(valueCursor);
	}
	function scheduleContextWorkOnParentPath(parent, renderLanes, propagationRoot) {
		for (; null !== parent;) {
			var alternate = parent.alternate;
			(parent.childLanes & renderLanes) !== renderLanes ? (parent.childLanes |= renderLanes, null !== alternate && (alternate.childLanes |= renderLanes)) : null !== alternate && (alternate.childLanes & renderLanes) !== renderLanes && (alternate.childLanes |= renderLanes);
			if (parent === propagationRoot) break;
			parent = parent.return;
		}
	}
	function propagateContextChanges(workInProgress, contexts, renderLanes, forcePropagateEntireTree) {
		var fiber = workInProgress.child;
		null !== fiber && (fiber.return = workInProgress);
		for (; null !== fiber;) {
			var list = fiber.dependencies;
			if (null !== list) {
				var nextFiber = fiber.child;
				list = list.firstContext;
				a: for (; null !== list;) {
					var dependency = list;
					list = fiber;
					for (var i = 0; i < contexts.length; i++) if (dependency.context === contexts[i]) {
						list.lanes |= renderLanes;
						dependency = list.alternate;
						null !== dependency && (dependency.lanes |= renderLanes);
						scheduleContextWorkOnParentPath(list.return, renderLanes, workInProgress);
						forcePropagateEntireTree || (nextFiber = null);
						break a;
					}
					list = dependency.next;
				}
			} else if (18 === fiber.tag) {
				nextFiber = fiber.return;
				if (null === nextFiber) throw Error(formatProdErrorMessage(341));
				nextFiber.lanes |= renderLanes;
				list = nextFiber.alternate;
				null !== list && (list.lanes |= renderLanes);
				scheduleContextWorkOnParentPath(nextFiber, renderLanes, workInProgress);
				nextFiber = null;
			} else 13 === fiber.tag && null !== fiber.memoizedState && null === fiber.memoizedState.dehydrated ? (fiber.lanes |= renderLanes, nextFiber = fiber.alternate, null !== nextFiber && (nextFiber.lanes |= renderLanes), scheduleContextWorkOnParentPath(fiber.return, renderLanes, workInProgress), nextFiber = fiber.child, nextFiber = null !== nextFiber ? nextFiber.sibling : null) : nextFiber = fiber.child;
			if (null !== nextFiber) nextFiber.return = fiber;
			else for (nextFiber = fiber; null !== nextFiber;) {
				if (nextFiber === workInProgress) {
					nextFiber = null;
					break;
				}
				fiber = nextFiber.sibling;
				if (null !== fiber) {
					fiber.return = nextFiber.return;
					nextFiber = fiber;
					break;
				}
				nextFiber = nextFiber.return;
			}
			fiber = nextFiber;
		}
	}
	function propagateParentContextChanges(current, workInProgress, renderLanes, forcePropagateEntireTree) {
		current = null;
		for (var parent = workInProgress, isInsidePropagationBailout = !1; null !== parent;) {
			if (!isInsidePropagationBailout) {
				if (0 !== (parent.flags & 524288)) isInsidePropagationBailout = !0;
				else if (0 !== (parent.flags & 262144)) break;
			}
			if (10 === parent.tag) {
				var currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent = currentParent.memoizedProps;
				if (null !== currentParent) {
					var context = parent.type;
					objectIs(parent.pendingProps.value, currentParent.value) || (null !== current ? current.push(context) : current = [context]);
				}
			} else if (parent === hostTransitionProviderCursor.current) {
				currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (null !== current ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
			}
			parent = parent.return;
		}
		null !== current && propagateContextChanges(workInProgress, current, renderLanes, forcePropagateEntireTree);
		workInProgress.flags |= 262144;
		return null !== current;
	}
	function checkIfContextChanged(currentDependencies) {
		for (currentDependencies = currentDependencies.firstContext; null !== currentDependencies;) {
			if (!objectIs(currentDependencies.context._currentValue, currentDependencies.memoizedValue)) return !0;
			currentDependencies = currentDependencies.next;
		}
		return !1;
	}
	function prepareToReadContext(workInProgress) {
		currentlyRenderingFiber$1 = workInProgress;
		lastContextDependency = null;
		workInProgress = workInProgress.dependencies;
		null !== workInProgress && (workInProgress.firstContext = null);
	}
	function readContext(context) {
		return readContextForConsumer(currentlyRenderingFiber$1, context);
	}
	function readContextDuringReconciliation(consumer, context) {
		null === currentlyRenderingFiber$1 && prepareToReadContext(consumer);
		return readContextForConsumer(consumer, context);
	}
	function readContextForConsumer(consumer, context) {
		var value = context._currentValue;
		context = {
			context,
			memoizedValue: value,
			next: null
		};
		if (null === lastContextDependency) {
			if (null === consumer) throw Error(formatProdErrorMessage(308));
			lastContextDependency = context;
			consumer.dependencies = {
				lanes: 0,
				firstContext: context
			};
			consumer.flags |= 524288;
		} else lastContextDependency = lastContextDependency.next = context;
		return value;
	}
	var AbortControllerLocal = "undefined" !== typeof AbortController ? AbortController : function() {
		var listeners = [], signal = this.signal = {
			aborted: !1,
			addEventListener: function(type, listener) {
				listeners.push(listener);
			}
		};
		this.abort = function() {
			signal.aborted = !0;
			listeners.forEach(function(listener) {
				return listener();
			});
		};
	};
	var scheduleCallback$2 = Scheduler.unstable_scheduleCallback;
	var NormalPriority = Scheduler.unstable_NormalPriority;
	var CacheContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function createCache() {
		return {
			controller: new AbortControllerLocal(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function releaseCache(cache) {
		cache.refCount--;
		0 === cache.refCount && scheduleCallback$2(NormalPriority, function() {
			cache.controller.abort();
		});
	}
	function queueTransitionTypes(root, transitionTypes) {
		if (0 !== (root.pendingLanes & 4194048)) {
			var queued = root.transitionTypes;
			null === queued && (queued = root.transitionTypes = []);
			for (root = 0; root < transitionTypes.length; root++) {
				var transitionType = transitionTypes[root];
				-1 === queued.indexOf(transitionType) && queued.push(transitionType);
			}
		}
	}
	var entangledTransitionTypes = null;
	function claimQueuedTransitionTypes(root) {
		var claimed = root.transitionTypes;
		root.transitionTypes = null;
		return claimed;
	}
	var currentEntangledListeners = null;
	var currentEntangledPendingCount = 0;
	var currentEntangledLane = 0;
	var currentEntangledActionThenable = null;
	function entangleAsyncAction(transition, thenable) {
		if (null === currentEntangledListeners) {
			var entangledListeners = currentEntangledListeners = [];
			currentEntangledPendingCount = 0;
			currentEntangledLane = requestTransitionLane();
			currentEntangledActionThenable = {
				status: "pending",
				value: void 0,
				then: function(resolve) {
					entangledListeners.push(resolve);
				}
			};
		}
		currentEntangledPendingCount++;
		thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
		return thenable;
	}
	function pingEngtangledActionScope() {
		if (0 === --currentEntangledPendingCount && (entangledTransitionTypes = null, null !== currentEntangledListeners)) {
			null !== currentEntangledActionThenable && (currentEntangledActionThenable.status = "fulfilled");
			var listeners = currentEntangledListeners;
			currentEntangledListeners = null;
			currentEntangledLane = 0;
			currentEntangledActionThenable = null;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])();
		}
	}
	function chainThenableValue(thenable, result) {
		var listeners = [], thenableWithOverride = {
			status: "pending",
			value: null,
			reason: null,
			then: function(resolve) {
				listeners.push(resolve);
			}
		};
		thenable.then(function() {
			thenableWithOverride.status = "fulfilled";
			thenableWithOverride.value = result;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])(result);
		}, function(error) {
			thenableWithOverride.status = "rejected";
			thenableWithOverride.reason = error;
			for (error = 0; error < listeners.length; error++) (0, listeners[error])(void 0);
		});
		return thenableWithOverride;
	}
	var prevOnStartTransitionFinish = ReactSharedInternals.S;
	ReactSharedInternals.S = function(transition, returnValue) {
		globalMostRecentTransitionTime = now();
		"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && entangleAsyncAction(transition, returnValue);
		if (null !== entangledTransitionTypes) for (var root$28 = firstScheduledRoot; null !== root$28;) queueTransitionTypes(root$28, entangledTransitionTypes), root$28 = root$28.next;
		root$28 = transition.types;
		if (null !== root$28) {
			for (var root$29 = firstScheduledRoot; null !== root$29;) queueTransitionTypes(root$29, root$28), root$29 = root$29.next;
			if (0 !== currentEntangledLane) {
				root$29 = entangledTransitionTypes;
				null === root$29 && (root$29 = entangledTransitionTypes = []);
				for (var i = 0; i < root$28.length; i++) {
					var transitionType = root$28[i];
					-1 === root$29.indexOf(transitionType) && root$29.push(transitionType);
				}
			}
		}
		null !== prevOnStartTransitionFinish && prevOnStartTransitionFinish(transition, returnValue);
	};
	var resumedCache = createCursor(null);
	function peekCacheFromPool() {
		var cacheResumedFromPreviousRender = resumedCache.current;
		return null !== cacheResumedFromPreviousRender ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
	}
	function pushTransition(offscreenWorkInProgress, prevCachePool) {
		null === prevCachePool ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
	}
	function getSuspendedCache() {
		var cacheFromPool = peekCacheFromPool();
		return null === cacheFromPool ? null : {
			parent: CacheContext._currentValue,
			pool: cacheFromPool
		};
	}
	var SuspenseException = Error(formatProdErrorMessage(460));
	var SuspenseyCommitException = Error(formatProdErrorMessage(474));
	var SuspenseActionException = Error(formatProdErrorMessage(542));
	var noopSuspenseyCommitThenable = { then: function() {} };
	function isThenableResolved(thenable) {
		thenable = thenable.status;
		return "fulfilled" === thenable || "rejected" === thenable;
	}
	function trackUsedThenable(thenableState, thenable, index) {
		index = thenableState[index];
		void 0 === index ? thenableState.push(thenable) : index !== thenable && (thenable.then(noop$1, noop$1), thenable = index);
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected":
				thenableState = thenable.reason;
				checkIfUseWrappedInAsyncCatch(thenableState);
				if (void 0 === thenableState && !("reason" in thenable)) throw Error(formatProdErrorMessage(600));
				throw thenableState;
			default:
				if ("string" === typeof thenable.status) thenable.then(noop$1, noop$1);
				else {
					thenableState = workInProgressRoot;
					if (null !== thenableState && 100 < thenableState.shellSuspendCounter) throw Error(formatProdErrorMessage(482));
					thenableState = thenable;
					thenableState.status = "pending";
					thenableState.then(function(fulfilledValue) {
						if ("pending" === thenable.status) {
							var fulfilledThenable = thenable;
							fulfilledThenable.status = "fulfilled";
							fulfilledThenable.value = fulfilledValue;
						}
					}, function(error) {
						if ("pending" === thenable.status) {
							var rejectedThenable = thenable;
							rejectedThenable.status = "rejected";
							rejectedThenable.reason = error;
						}
					});
				}
				switch (thenable.status) {
					case "fulfilled": return thenable.value;
					case "rejected": throw thenableState = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState), thenableState;
				}
				suspendedThenable = thenable;
				throw SuspenseException;
		}
	}
	function resolveLazy(lazyType) {
		try {
			return (0, lazyType._init)(lazyType._payload);
		} catch (x) {
			if (null !== x && "object" === typeof x && "function" === typeof x.then) throw suspendedThenable = x, SuspenseException;
			throw x;
		}
	}
	var suspendedThenable = null;
	function getSuspendedThenable() {
		if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
		var thenable = suspendedThenable;
		suspendedThenable = null;
		return thenable;
	}
	function checkIfUseWrappedInAsyncCatch(rejectedReason) {
		if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException) throw Error(formatProdErrorMessage(483));
	}
	var thenableState$1 = null;
	var thenableIndexCounter$1 = 0;
	function unwrapThenable(thenable) {
		var index = thenableIndexCounter$1;
		thenableIndexCounter$1 += 1;
		null === thenableState$1 && (thenableState$1 = []);
		return trackUsedThenable(thenableState$1, thenable, index);
	}
	function coerceRef(workInProgress, element) {
		element = element.props.ref;
		workInProgress.ref = void 0 !== element ? element : null;
	}
	function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
		if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE) throw Error(formatProdErrorMessage(525));
		returnFiber = Object.prototype.toString.call(newChild);
		throw Error(formatProdErrorMessage(31, "[object Object]" === returnFiber ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber));
	}
	function createChildReconciler(shouldTrackSideEffects) {
		function deleteChild(returnFiber, childToDelete) {
			if (shouldTrackSideEffects) {
				var deletions = returnFiber.deletions;
				null === deletions ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
			}
		}
		function deleteRemainingChildren(returnFiber, currentFirstChild) {
			if (!shouldTrackSideEffects) return null;
			for (; null !== currentFirstChild;) deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return null;
		}
		function mapRemainingChildren(currentFirstChild) {
			for (var existingChildren = /* @__PURE__ */ new Map(); null !== currentFirstChild;) null === currentFirstChild.key ? existingChildren.set(currentFirstChild.index, currentFirstChild) : existingChildren.set(currentFirstChild.key, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return existingChildren;
		}
		function useFiber(fiber, pendingProps) {
			fiber = createWorkInProgress(fiber, pendingProps);
			fiber.index = 0;
			fiber.sibling = null;
			return fiber;
		}
		function placeChild(newFiber, lastPlacedIndex, newIndex) {
			newFiber.index = newIndex;
			if (!shouldTrackSideEffects) return newFiber.flags |= 1048576, lastPlacedIndex;
			newIndex = newFiber.alternate;
			if (null !== newIndex) return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 2, lastPlacedIndex) : newIndex;
			newFiber.flags |= 0x8000002;
			return lastPlacedIndex;
		}
		function placeSingleChild(newFiber) {
			shouldTrackSideEffects && null === newFiber.alternate && (newFiber.flags |= 0x8000002);
			return newFiber;
		}
		function updateTextNode(returnFiber, current, textContent, lanes) {
			if (null === current || 6 !== current.tag) return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, textContent);
			current.return = returnFiber;
			return current;
		}
		function updateElement(returnFiber, current, element, lanes) {
			var elementType = element.type;
			if (elementType === REACT_FRAGMENT_TYPE) return returnFiber = updateFragment(returnFiber, current, element.props.children, lanes, element.key), coerceRef(returnFiber, element), returnFiber;
			if (null !== current && (current.elementType === elementType || "object" === typeof elementType && null !== elementType && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type)) return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
			current = createFiberFromTypeAndProps(element.type, element.key, element.props, null, returnFiber.mode, lanes);
			coerceRef(current, element);
			current.return = returnFiber;
			return current;
		}
		function updatePortal(returnFiber, current, portal, lanes) {
			if (null === current || 4 !== current.tag || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation) return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, portal.children || []);
			current.return = returnFiber;
			return current;
		}
		function updateFragment(returnFiber, current, fragment, lanes, key) {
			if (null === current || 7 !== current.tag) return current = createFiberFromFragment(fragment, returnFiber.mode, lanes, key), current.return = returnFiber, current;
			current = useFiber(current, fragment);
			current.return = returnFiber;
			return current;
		}
		function createChild(returnFiber, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return newChild = createFiberFromText("" + newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
					case REACT_PORTAL_TYPE: return newChild = createFiberFromPortal(newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return newChild = createFiberFromFragment(newChild, returnFiber.mode, lanes, null), newChild.return = returnFiber, newChild;
				if ("function" === typeof newChild.then) return createChild(returnFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return createChild(returnFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateSlot(returnFiber, oldFiber, newChild, lanes) {
			var key = null !== oldFiber ? oldFiber.key : null;
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return null !== key ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_PORTAL_TYPE: return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return null !== key ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateSlot(returnFiber, oldFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateSlot(returnFiber, oldFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
					case REACT_PORTAL_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateFromMap(existingChildren, returnFiber, newIdx, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateFromMap(existingChildren, returnFiber, newIdx, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; null !== oldFiber && newIdx < newChildren.length; newIdx++) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, newChildren[newIdx], lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (newIdx === newChildren.length) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; newIdx < newChildren.length; newIdx++) oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), null !== oldFiber && (currentFirstChild = placeChild(oldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++) nextOldFiber = updateFromMap(oldFiber, returnFiber, newIdx, newChildren[newIdx], lanes), null !== nextOldFiber && (shouldTrackSideEffects && (newFiber = nextOldFiber.alternate, null !== newFiber && oldFiber.delete(null === newFiber.key ? newIdx : newFiber.key)), currentFirstChild = placeChild(nextOldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
			if (null == newChildren) throw Error(formatProdErrorMessage(151));
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); null !== oldFiber && !step.done; newIdx++, step = newChildren.next()) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (step.done) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; !step.done; newIdx++, step = newChildren.next()) step = createChild(returnFiber, step.value, lanes), null !== step && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next()) step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), null !== step && (shouldTrackSideEffects && (nextOldFiber = step.alternate, null !== nextOldFiber && oldFiber.delete(null === nextOldFiber.key ? newIdx : nextOldFiber.key)), currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
			"object" === typeof newChild && null !== newChild && newChild.type === REACT_FRAGMENT_TYPE && null === newChild.key && void 0 === newChild.props.ref && (newChild = newChild.props.children);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE:
						a: {
							for (var key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) {
									key = newChild.type;
									if (key === REACT_FRAGMENT_TYPE) {
										if (7 === currentFirstChild.tag) {
											deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
											lanes = useFiber(currentFirstChild, newChild.props.children);
											coerceRef(lanes, newChild);
											lanes.return = returnFiber;
											returnFiber = lanes;
											break a;
										}
									} else if (currentFirstChild.elementType === key || "object" === typeof key && null !== key && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
										deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
										lanes = useFiber(currentFirstChild, newChild.props);
										coerceRef(lanes, newChild);
										lanes.return = returnFiber;
										returnFiber = lanes;
										break a;
									}
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								} else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(newChild.props.children, returnFiber.mode, lanes, newChild.key), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
						}
						return placeSingleChild(returnFiber);
					case REACT_PORTAL_TYPE:
						a: {
							for (key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) if (4 === currentFirstChild.tag && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
									deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
									lanes = useFiber(currentFirstChild, newChild.children || []);
									lanes.return = returnFiber;
									returnFiber = lanes;
									break a;
								} else {
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								}
								else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
							lanes.return = returnFiber;
							returnFiber = lanes;
						}
						return placeSingleChild(returnFiber);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				}
				if (isArrayImpl(newChild)) return reconcileChildrenArray(returnFiber, currentFirstChild, newChild, lanes);
				if (getIteratorFn(newChild)) {
					key = getIteratorFn(newChild);
					if ("function" !== typeof key) throw Error(formatProdErrorMessage(150));
					newChild = key.call(newChild);
					return reconcileChildrenIterator(returnFiber, currentFirstChild, newChild, lanes);
				}
				if ("function" === typeof newChild.then) return reconcileChildFibersImpl(returnFiber, currentFirstChild, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return reconcileChildFibersImpl(returnFiber, currentFirstChild, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return "string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild ? (newChild = "" + newChild, null !== currentFirstChild && 6 === currentFirstChild.tag ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
		}
		return function(returnFiber, currentFirstChild, newChild, lanes) {
			try {
				thenableIndexCounter$1 = 0;
				var firstChildFiber = reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				thenableState$1 = null;
				return firstChildFiber;
			} catch (x) {
				if (x === SuspenseException || x === SuspenseActionException) throw x;
				var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
				fiber.lanes = lanes;
				fiber.return = returnFiber;
				return fiber;
			}
		};
	}
	var reconcileChildFibers = createChildReconciler(!0);
	var mountChildFibers = createChildReconciler(!1);
	var hasForceUpdate = !1;
	function initializeUpdateQueue(fiber) {
		fiber.updateQueue = {
			baseState: fiber.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function cloneUpdateQueue(current, workInProgress) {
		current = current.updateQueue;
		workInProgress.updateQueue === current && (workInProgress.updateQueue = {
			baseState: current.baseState,
			firstBaseUpdate: current.firstBaseUpdate,
			lastBaseUpdate: current.lastBaseUpdate,
			shared: current.shared,
			callbacks: null
		});
	}
	function createUpdate(lane) {
		return {
			lane,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function enqueueUpdate(fiber, update, lane) {
		var updateQueue = fiber.updateQueue;
		if (null === updateQueue) return null;
		updateQueue = updateQueue.shared;
		if (0 !== (executionContext & 2)) {
			var pending = updateQueue.pending;
			null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
			updateQueue.pending = update;
			update = getRootForUpdatedFiber(fiber);
			markUpdateLaneFromFiberToRoot(fiber, null, lane);
			return update;
		}
		enqueueUpdate$1(fiber, updateQueue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function entangleTransitions(root, fiber, lane) {
		fiber = fiber.updateQueue;
		if (null !== fiber && (fiber = fiber.shared, 0 !== (lane & 4194048))) {
			var queueLanes = fiber.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			fiber.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	function enqueueCapturedUpdate(workInProgress, capturedUpdate) {
		var queue = workInProgress.updateQueue, current = workInProgress.alternate;
		if (null !== current && (current = current.updateQueue, queue === current)) {
			var newFirst = null, newLast = null;
			queue = queue.firstBaseUpdate;
			if (null !== queue) {
				do {
					var clone = {
						lane: queue.lane,
						tag: queue.tag,
						payload: queue.payload,
						callback: null,
						next: null
					};
					null === newLast ? newFirst = newLast = clone : newLast = newLast.next = clone;
					queue = queue.next;
				} while (null !== queue);
				null === newLast ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
			} else newFirst = newLast = capturedUpdate;
			queue = {
				baseState: current.baseState,
				firstBaseUpdate: newFirst,
				lastBaseUpdate: newLast,
				shared: current.shared,
				callbacks: current.callbacks
			};
			workInProgress.updateQueue = queue;
			return;
		}
		workInProgress = queue.lastBaseUpdate;
		null === workInProgress ? queue.firstBaseUpdate = capturedUpdate : workInProgress.next = capturedUpdate;
		queue.lastBaseUpdate = capturedUpdate;
	}
	var didReadFromEntangledAsyncAction = !1;
	function suspendIfUpdateReadFromEntangledAsyncAction() {
		if (didReadFromEntangledAsyncAction) {
			var entangledActionThenable = currentEntangledActionThenable;
			if (null !== entangledActionThenable) throw entangledActionThenable;
		}
	}
	function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes) {
		didReadFromEntangledAsyncAction = !1;
		var queue = workInProgress$jscomp$0.updateQueue;
		hasForceUpdate = !1;
		var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
		if (null !== pendingQueue) {
			queue.shared.pending = null;
			var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
			lastPendingUpdate.next = null;
			null === lastBaseUpdate ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
			lastBaseUpdate = lastPendingUpdate;
			var current = workInProgress$jscomp$0.alternate;
			null !== current && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (null === pendingQueue ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
		}
		if (null !== firstBaseUpdate) {
			var newState = queue.baseState;
			lastBaseUpdate = 0;
			current = firstPendingUpdate = lastPendingUpdate = null;
			pendingQueue = firstBaseUpdate;
			do {
				var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
				if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					0 !== updateLane && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = !0);
					null !== current && (current = current.next = {
						lane: 0,
						tag: pendingQueue.tag,
						payload: pendingQueue.payload,
						callback: null,
						next: null
					});
					a: {
						var workInProgress = workInProgress$jscomp$0, update = pendingQueue;
						updateLane = props;
						var instance = instance$jscomp$0;
						switch (update.tag) {
							case 1:
								workInProgress = update.payload;
								if ("function" === typeof workInProgress) {
									newState = workInProgress.call(instance, newState, updateLane);
									break a;
								}
								newState = workInProgress;
								break a;
							case 3: workInProgress.flags = workInProgress.flags & -65537 | 128;
							case 0:
								workInProgress = update.payload;
								updateLane = "function" === typeof workInProgress ? workInProgress.call(instance, newState, updateLane) : workInProgress;
								if (null === updateLane || void 0 === updateLane) break a;
								newState = assign({}, newState, updateLane);
								break a;
							case 2: hasForceUpdate = !0;
						}
					}
					updateLane = pendingQueue.callback;
					null !== updateLane && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, null === isHiddenUpdate ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
				} else isHiddenUpdate = {
					lane: updateLane,
					tag: pendingQueue.tag,
					payload: pendingQueue.payload,
					callback: pendingQueue.callback,
					next: null
				}, null === current ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
				pendingQueue = pendingQueue.next;
				if (null === pendingQueue) if (pendingQueue = queue.shared.pending, null === pendingQueue) break;
				else isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
			} while (1);
			null === current && (lastPendingUpdate = newState);
			queue.baseState = lastPendingUpdate;
			queue.firstBaseUpdate = firstPendingUpdate;
			queue.lastBaseUpdate = current;
			null === firstBaseUpdate && (queue.shared.lanes = 0);
			workInProgressRootSkippedLanes |= lastBaseUpdate;
			workInProgress$jscomp$0.lanes = lastBaseUpdate;
			workInProgress$jscomp$0.memoizedState = newState;
		}
	}
	function callCallback(callback, context) {
		if ("function" !== typeof callback) throw Error(formatProdErrorMessage(191, callback));
		callback.call(context);
	}
	function commitCallbacks(updateQueue, context) {
		var callbacks = updateQueue.callbacks;
		if (null !== callbacks) for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++) callCallback(callbacks[updateQueue], context);
	}
	var currentTreeHiddenStackCursor = createCursor(null);
	var prevEntangledRenderLanesCursor = createCursor(0);
	function pushHiddenContext(fiber, context) {
		fiber = entangledRenderLanes;
		push(prevEntangledRenderLanesCursor, fiber);
		push(currentTreeHiddenStackCursor, context);
		entangledRenderLanes = fiber | context.baseLanes;
	}
	function reuseHiddenContextOnStack() {
		push(prevEntangledRenderLanesCursor, entangledRenderLanes);
		push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
	}
	function popHiddenContext() {
		entangledRenderLanes = prevEntangledRenderLanesCursor.current;
		pop(currentTreeHiddenStackCursor);
		pop(prevEntangledRenderLanesCursor);
	}
	var suspenseHandlerStackCursor = createCursor(null);
	var shellBoundary = null;
	function pushPrimaryTreeSuspenseHandler(handler) {
		var current = handler.alternate;
		push(suspenseStackCursor, suspenseStackCursor.current & 1);
		push(suspenseHandlerStackCursor, handler);
		null === shellBoundary && (null === current || null !== currentTreeHiddenStackCursor.current ? shellBoundary = handler : null !== current.memoizedState && (shellBoundary = handler));
	}
	function pushDehydratedActivitySuspenseHandler(fiber) {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, fiber);
		null === shellBoundary && (shellBoundary = fiber);
	}
	function pushOffscreenSuspenseHandler(fiber) {
		22 === fiber.tag ? (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), null === shellBoundary && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack();
	}
	function reuseSuspenseHandlerOnStack() {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
	}
	function popSuspenseHandler(fiber) {
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
		pop(suspenseStackCursor);
	}
	var suspenseStackCursor = createCursor(0);
	function pushSuspenseListContext(fiber, newContext) {
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
		push(suspenseStackCursor, newContext);
	}
	function popSuspenseListContext(fiber) {
		pop(suspenseStackCursor);
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
	}
	function findFirstSuspended(row) {
		for (var node = row; null !== node;) {
			if (13 === node.tag) {
				var state = node.memoizedState;
				if (null !== state && (state = state.dehydrated, null === state || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state))) return node;
			} else if (19 === node.tag && "independent" !== node.memoizedProps.revealOrder) {
				if (0 !== (node.flags & 128)) return node;
			} else if (null !== node.child) {
				node.child.return = node;
				node = node.child;
				continue;
			}
			if (node === row) break;
			for (; null === node.sibling;) {
				if (null === node.return || node.return === row) return null;
				node = node.return;
			}
			node.sibling.return = node.return;
			node = node.sibling;
		}
		return null;
	}
	var renderLanes = 0;
	var currentlyRenderingFiber = null;
	var currentHook = null;
	var workInProgressHook = null;
	var didScheduleRenderPhaseUpdate = !1;
	var didScheduleRenderPhaseUpdateDuringThisPass = !1;
	var shouldDoubleInvokeUserFnsInHooksDEV = !1;
	var localIdCounter = 0;
	var thenableIndexCounter = 0;
	var thenableState = null;
	var globalClientIdCounter = 0;
	function throwInvalidHookError() {
		throw Error(formatProdErrorMessage(321));
	}
	function areHookInputsEqual(nextDeps, prevDeps) {
		if (null === prevDeps) return !1;
		for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++) if (!objectIs(nextDeps[i], prevDeps[i])) return !1;
		return !0;
	}
	function renderWithHooks(current, workInProgress, Component, props, secondArg, nextRenderLanes) {
		renderLanes = nextRenderLanes;
		currentlyRenderingFiber = workInProgress;
		workInProgress.memoizedState = null;
		workInProgress.updateQueue = null;
		workInProgress.lanes = 0;
		ReactSharedInternals.H = null === current || null === current.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		nextRenderLanes = Component(props, secondArg);
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(workInProgress, Component, props, secondArg));
		finishRenderingHooks(current);
		return nextRenderLanes;
	}
	function finishRenderingHooks(current) {
		ReactSharedInternals.H = ContextOnlyDispatcher;
		var didRenderTooFewHooks = null !== currentHook && null !== currentHook.next;
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdate = !1;
		thenableIndexCounter = 0;
		thenableState = null;
		if (didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
		null === current || didReceiveUpdate || (current = current.dependencies, null !== current && checkIfContextChanged(current) && (didReceiveUpdate = !0));
	}
	function renderWithHooksAgain(workInProgress, Component, props, secondArg) {
		currentlyRenderingFiber = workInProgress;
		var numberOfReRenders = 0;
		do {
			didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null);
			thenableIndexCounter = 0;
			didScheduleRenderPhaseUpdateDuringThisPass = !1;
			if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
			numberOfReRenders += 1;
			workInProgressHook = currentHook = null;
			if (null != workInProgress.updateQueue) {
				var children = workInProgress.updateQueue;
				children.lastEffect = null;
				children.events = null;
				children.stores = null;
				null != children.memoCache && (children.memoCache.index = 0);
			}
			ReactSharedInternals.H = HooksDispatcherOnRerender;
			children = Component(props, secondArg);
		} while (didScheduleRenderPhaseUpdateDuringThisPass);
		return children;
	}
	function TransitionAwareHostComponent() {
		var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
		maybeThenable = "function" === typeof maybeThenable.then ? useThenable(maybeThenable) : maybeThenable;
		dispatcher = dispatcher.useState()[0];
		(null !== currentHook ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
		return maybeThenable;
	}
	function checkDidRenderIdHook() {
		var didRenderIdHook = 0 !== localIdCounter;
		localIdCounter = 0;
		return didRenderIdHook;
	}
	function bailoutHooks(current, workInProgress, lanes) {
		workInProgress.updateQueue = current.updateQueue;
		workInProgress.flags &= -2053;
		current.lanes &= ~lanes;
	}
	function resetHooksOnUnwind(workInProgress) {
		if (didScheduleRenderPhaseUpdate) {
			for (workInProgress = workInProgress.memoizedState; null !== workInProgress;) {
				var queue = workInProgress.queue;
				null !== queue && (queue.pending = null);
				workInProgress = workInProgress.next;
			}
			didScheduleRenderPhaseUpdate = !1;
		}
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdateDuringThisPass = !1;
		thenableIndexCounter = localIdCounter = 0;
		thenableState = null;
	}
	function mountWorkInProgressHook() {
		var hook = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
		return workInProgressHook;
	}
	function updateWorkInProgressHook() {
		if (null === currentHook) {
			var nextCurrentHook = currentlyRenderingFiber.alternate;
			nextCurrentHook = null !== nextCurrentHook ? nextCurrentHook.memoizedState : null;
		} else nextCurrentHook = currentHook.next;
		var nextWorkInProgressHook = null === workInProgressHook ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
		if (null !== nextWorkInProgressHook) workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
		else {
			if (null === nextCurrentHook) {
				if (null === currentlyRenderingFiber.alternate) throw Error(formatProdErrorMessage(467));
				throw Error(formatProdErrorMessage(310));
			}
			currentHook = nextCurrentHook;
			nextCurrentHook = {
				memoizedState: currentHook.memoizedState,
				baseState: currentHook.baseState,
				baseQueue: currentHook.baseQueue,
				queue: currentHook.queue,
				next: null
			};
			null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
		}
		return workInProgressHook;
	}
	function createFunctionComponentUpdateQueue() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function useThenable(thenable) {
		var index = thenableIndexCounter;
		thenableIndexCounter += 1;
		null === thenableState && (thenableState = []);
		thenable = trackUsedThenable(thenableState, thenable, index);
		index = currentlyRenderingFiber;
		null === (null === workInProgressHook ? index.memoizedState : workInProgressHook.next) && (index = index.alternate, ReactSharedInternals.H = null === index || null === index.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
		return thenable;
	}
	function use(usable) {
		if (null !== usable && "object" === typeof usable) {
			if ("function" === typeof usable.then) return useThenable(usable);
			if (usable.$$typeof === REACT_RECOVERABLE_TYPE) return;
			if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
		}
		throw Error(formatProdErrorMessage(438, String(usable)));
	}
	function useMemoCache(size) {
		var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
		null !== updateQueue && (memoCache = updateQueue.memoCache);
		if (null == memoCache) {
			var current = currentlyRenderingFiber.alternate;
			null !== current && (current = current.updateQueue, null !== current && (current = current.memoCache, null != current && (memoCache = {
				data: current.data.map(function(array) {
					return array.slice();
				}),
				index: 0
			})));
		}
		memoCache ?? (memoCache = {
			data: [],
			index: 0
		});
		null === updateQueue && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
		updateQueue.memoCache = memoCache;
		updateQueue = memoCache.data[memoCache.index];
		if (void 0 === updateQueue) for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++) updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
		memoCache.index++;
		return updateQueue;
	}
	function basicStateReducer(state, action) {
		return "function" === typeof action ? action(state) : action;
	}
	function updateReducer(reducer) {
		return updateReducerImpl(updateWorkInProgressHook(), currentHook, reducer);
	}
	function updateReducerImpl(hook, current, reducer) {
		var queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
		if (null !== pendingQueue) {
			if (null !== baseQueue) {
				var baseFirst = baseQueue.next;
				baseQueue.next = pendingQueue.next;
				pendingQueue.next = baseFirst;
			}
			current.baseQueue = baseQueue = pendingQueue;
			queue.pending = null;
		}
		pendingQueue = hook.baseState;
		if (null === baseQueue) hook.memoizedState = pendingQueue;
		else {
			current = baseQueue.next;
			var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$64 = !1;
			do {
				var updateLane = update.lane & -536870913;
				if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					var revertLane = update.revertLane;
					if (0 === revertLane) null !== newBaseQueueLast && (newBaseQueueLast = newBaseQueueLast.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
					else if ((renderLanes & revertLane) === revertLane) {
						update = update.next;
						revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
						continue;
					} else updateLane = {
						lane: 0,
						revertLane: update.revertLane,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
					updateLane = update.action;
					shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane);
					pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
				} else revertLane = {
					lane: updateLane,
					revertLane: update.revertLane,
					gesture: update.gesture,
					action: update.action,
					hasEagerState: update.hasEagerState,
					eagerState: update.eagerState,
					next: null
				}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
				update = update.next;
			} while (null !== update && update !== current);
			null === newBaseQueueLast ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
			if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = !0, didReadFromEntangledAsyncAction$64 && (reducer = currentEntangledActionThenable, null !== reducer))) throw reducer;
			hook.memoizedState = pendingQueue;
			hook.baseState = baseFirst;
			hook.baseQueue = newBaseQueueLast;
			queue.lastRenderedState = pendingQueue;
		}
		null === baseQueue && (queue.lanes = 0);
		return [hook.memoizedState, queue.dispatch];
	}
	function rerenderReducer(reducer) {
		var hook = updateWorkInProgressHook(), queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
		if (null !== lastRenderPhaseUpdate) {
			queue.pending = null;
			var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
			do
				newState = reducer(newState, update.action), update = update.next;
			while (update !== lastRenderPhaseUpdate);
			objectIs(newState, hook.memoizedState) || (didReceiveUpdate = !0);
			hook.memoizedState = newState;
			null === hook.baseQueue && (hook.baseState = newState);
			queue.lastRenderedState = newState;
		}
		return [newState, dispatch];
	}
	function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
		var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
		if (isHydrating$jscomp$0) {
			if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
			getServerSnapshot = getServerSnapshot();
		} else getServerSnapshot = getSnapshot();
		var snapshotChanged = !objectIs((currentHook || hook).memoizedState, getServerSnapshot);
		snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = !0);
		hook = hook.queue;
		updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [subscribe]);
		subscribe = hook.getSnapshot !== getSnapshot || snapshotChanged || null !== workInProgressHook && 0 !== (workInProgressHook.memoizedState.tag & 1);
		pushSimpleEffect(subscribe ? 9 : 8, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, hook, getServerSnapshot, getSnapshot), null);
		if (subscribe) {
			fiber.flags |= 2048;
			if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
			isHydrating$jscomp$0 || 0 !== (renderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
		}
		return getServerSnapshot;
	}
	function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
		fiber.flags |= 16384;
		fiber = {
			getSnapshot,
			value: renderedSnapshot
		};
		getSnapshot = currentlyRenderingFiber.updateQueue;
		null === getSnapshot ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, null === renderedSnapshot ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
	}
	function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
		inst.value = nextSnapshot;
		inst.getSnapshot = getSnapshot;
		checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
	}
	function subscribeToStore(fiber, inst, subscribe) {
		return subscribe(function() {
			checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
		});
	}
	function checkIfSnapshotChanged(inst) {
		var latestGetSnapshot = inst.getSnapshot;
		inst = inst.value;
		try {
			var nextValue = latestGetSnapshot();
			return !objectIs(inst, nextValue);
		} catch (error) {
			return !0;
		}
	}
	function forceStoreRerender(fiber) {
		var root = enqueueConcurrentRenderForLane(fiber, 2);
		null !== root && scheduleUpdateOnFiber(root, fiber, 2);
	}
	function mountStateImpl(initialState) {
		var hook = mountWorkInProgressHook();
		if ("function" === typeof initialState) {
			var initialStateInitializer = initialState;
			initialState = initialStateInitializer();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					initialStateInitializer();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
		}
		hook.memoizedState = hook.baseState = initialState;
		hook.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: basicStateReducer,
			lastRenderedState: initialState
		};
		return hook;
	}
	function updateOptimisticImpl(hook, current, passthrough, reducer) {
		hook.baseState = passthrough;
		return updateReducerImpl(hook, currentHook, "function" === typeof reducer ? reducer : basicStateReducer);
	}
	function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
		if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
		fiber = actionQueue.action;
		if (null !== fiber) {
			var actionNode = {
				payload,
				action: fiber,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(listener) {
					actionNode.listeners.push(listener);
				}
			};
			null !== ReactSharedInternals.T ? setPendingState(!0) : actionNode.isTransition = !1;
			setState(actionNode);
			setPendingState = actionQueue.pending;
			null === setPendingState ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
		}
	}
	function runActionStateAction(actionQueue, node) {
		var action = node.action, payload = node.payload, prevState = actionQueue.state;
		if (node.isTransition) {
			var prevTransition = ReactSharedInternals.T, currentTransition = {};
			currentTransition.types = null !== prevTransition ? prevTransition.types : null;
			ReactSharedInternals.T = currentTransition;
			try {
				var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
				null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
				handleActionReturnValue(actionQueue, node, returnValue);
			} catch (error) {
				onActionError(actionQueue, node, error);
			} finally {
				null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
			}
		} else try {
			prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
		} catch (error$70) {
			onActionError(actionQueue, node, error$70);
		}
	}
	function handleActionReturnValue(actionQueue, node, returnValue) {
		null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then ? returnValue.then(function(nextState) {
			onActionSuccess(actionQueue, node, nextState);
		}, function(error) {
			return onActionError(actionQueue, node, error);
		}) : onActionSuccess(actionQueue, node, returnValue);
	}
	function onActionSuccess(actionQueue, actionNode, nextState) {
		actionNode.status = "fulfilled";
		actionNode.value = nextState;
		notifyActionListeners(actionNode);
		actionQueue.state = nextState;
		actionNode = actionQueue.pending;
		null !== actionNode && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
	}
	function onActionError(actionQueue, actionNode, error) {
		var last = actionQueue.pending;
		actionQueue.pending = null;
		if (null !== last) {
			last = last.next;
			do
				actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
			while (actionNode !== last);
		}
		actionQueue.action = null;
	}
	function notifyActionListeners(actionNode) {
		actionNode = actionNode.listeners;
		for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
	}
	function actionStateReducer(oldState, newState) {
		return newState;
	}
	function mountActionState(action, initialStateProp) {
		if (isHydrating) {
			var ssrFormState = workInProgressRoot.formState;
			if (null !== ssrFormState) {
				a: {
					var JSCompiler_inline_result = currentlyRenderingFiber;
					if (isHydrating) {
						if (nextHydratableInstance) {
							b: {
								var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
								for (var inRootOrSingleton = rootOrSingletonContext; 8 !== JSCompiler_inline_result$jscomp$0.nodeType;) {
									if (!inRootOrSingleton) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
									JSCompiler_inline_result$jscomp$0 = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
									if (null === JSCompiler_inline_result$jscomp$0) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
								}
								inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
								JSCompiler_inline_result$jscomp$0 = "F!" === inRootOrSingleton || "F" === inRootOrSingleton ? JSCompiler_inline_result$jscomp$0 : null;
							}
							if (JSCompiler_inline_result$jscomp$0) {
								nextHydratableInstance = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
								JSCompiler_inline_result = "F!" === JSCompiler_inline_result$jscomp$0.data;
								break a;
							}
						}
						throwOnHydrationMismatch(JSCompiler_inline_result);
					}
					JSCompiler_inline_result = !1;
				}
				JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
			}
		}
		ssrFormState = mountWorkInProgressHook();
		ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
		JSCompiler_inline_result = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: actionStateReducer,
			lastRenderedState: initialStateProp
		};
		ssrFormState.queue = JSCompiler_inline_result;
		ssrFormState = dispatchSetState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result);
		JSCompiler_inline_result.dispatch = ssrFormState;
		JSCompiler_inline_result = mountStateImpl(!1);
		inRootOrSingleton = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !1, JSCompiler_inline_result.queue);
		JSCompiler_inline_result = mountWorkInProgressHook();
		JSCompiler_inline_result$jscomp$0 = {
			state: initialStateProp,
			dispatch: null,
			action,
			pending: null
		};
		JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
		ssrFormState = dispatchActionState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result$jscomp$0, inRootOrSingleton, ssrFormState);
		JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
		JSCompiler_inline_result.memoizedState = action;
		return [
			initialStateProp,
			ssrFormState,
			!1
		];
	}
	function updateActionState(action) {
		return updateActionStateImpl(updateWorkInProgressHook(), currentHook, action);
	}
	function updateActionStateImpl(stateHook, currentStateHook, action) {
		currentStateHook = updateReducerImpl(stateHook, currentStateHook, actionStateReducer)[0];
		stateHook = updateReducer(basicStateReducer)[0];
		if ("object" === typeof currentStateHook && null !== currentStateHook && "function" === typeof currentStateHook.then) try {
			var state = useThenable(currentStateHook);
		} catch (x) {
			if (x === SuspenseException) throw SuspenseActionException;
			throw x;
		}
		else state = currentStateHook;
		currentStateHook = updateWorkInProgressHook();
		var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
		action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(9, { destroy: void 0 }, actionStateActionEffect.bind(null, actionQueue, action), null));
		return [
			state,
			dispatch,
			stateHook
		];
	}
	function actionStateActionEffect(actionQueue, action) {
		actionQueue.action = action;
	}
	function rerenderActionState(action) {
		var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
		if (null !== currentStateHook) return updateActionStateImpl(stateHook, currentStateHook, action);
		updateWorkInProgressHook();
		stateHook = stateHook.memoizedState;
		currentStateHook = updateWorkInProgressHook();
		var dispatch = currentStateHook.queue.dispatch;
		currentStateHook.memoizedState = action;
		return [
			stateHook,
			dispatch,
			!1
		];
	}
	function pushSimpleEffect(tag, inst, create, deps) {
		tag = {
			tag,
			create,
			deps,
			inst,
			next: null
		};
		inst = currentlyRenderingFiber.updateQueue;
		null === inst && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
		create = inst.lastEffect;
		null === create ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag);
		return tag;
	}
	function updateRef() {
		return updateWorkInProgressHook().memoizedState;
	}
	function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = mountWorkInProgressHook();
		currentlyRenderingFiber.flags |= fiberFlags;
		hook.memoizedState = pushSimpleEffect(1 | hookFlags, { destroy: void 0 }, create, void 0 === deps ? null : deps);
	}
	function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var inst = hook.memoizedState.inst;
		null !== currentHook && null !== deps && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(1 | hookFlags, inst, create, deps));
	}
	function mountEffect(create, deps) {
		mountEffectImpl(8390656, 8, create, deps);
	}
	function updateEffect(create, deps) {
		updateEffectImpl(2048, 8, create, deps);
	}
	function useEffectEventImpl(payload) {
		currentlyRenderingFiber.flags |= 4;
		var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
		if (null === componentUpdateQueue) componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
		else {
			var events = componentUpdateQueue.events;
			null === events ? componentUpdateQueue.events = [payload] : events.push(payload);
		}
	}
	function updateEvent(callback) {
		var ref = updateWorkInProgressHook().memoizedState;
		useEffectEventImpl({
			ref,
			nextImpl: callback
		});
		return function() {
			if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
			return ref.impl.apply(void 0, arguments);
		};
	}
	function updateInsertionEffect(create, deps) {
		return updateEffectImpl(4, 2, create, deps);
	}
	function updateLayoutEffect(create, deps) {
		return updateEffectImpl(4, 4, create, deps);
	}
	function imperativeHandleEffect(create, ref) {
		if ("function" === typeof ref) {
			create = create();
			var refCleanup = ref(create);
			return function() {
				"function" === typeof refCleanup ? refCleanup() : ref(null);
			};
		}
		if (null !== ref && void 0 !== ref) return create = create(), ref.current = create, function() {
			ref.current = null;
		};
	}
	function updateImperativeHandle(ref, create, deps) {
		deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
		updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
	}
	function mountDebugValue() {}
	function updateCallback(callback, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		hook.memoizedState = [callback, deps];
		return callback;
	}
	function updateMemo(nextCreate, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		prevState = nextCreate();
		if (shouldDoubleInvokeUserFnsInHooksDEV) {
			setIsStrictModeForDevtools(!0);
			try {
				nextCreate();
			} finally {
				setIsStrictModeForDevtools(!1);
			}
		}
		hook.memoizedState = [prevState, deps];
		return prevState;
	}
	function mountDeferredValueImpl(hook, value, initialValue) {
		if (void 0 === initialValue || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return hook.memoizedState = value;
		hook.memoizedState = initialValue;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return initialValue;
	}
	function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
		if (objectIs(value, prevValue)) return value;
		if (null !== currentTreeHiddenStackCursor.current) return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = !0), hook;
		if (0 === (renderLanes & 106) || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return didReceiveUpdate = !0, hook.memoizedState = value;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return prevValue;
	}
	function startTransition(fiber, queue, pendingState, finishedState, callback) {
		var previousPriority = ReactDOMSharedInternals.p;
		ReactDOMSharedInternals.p = 0 !== previousPriority && 8 > previousPriority ? previousPriority : 8;
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		dispatchOptimisticSetState(fiber, !1, queue, pendingState);
		try {
			var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			if (null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then) dispatchSetStateInternal(fiber, queue, chainThenableValue(returnValue, finishedState), requestUpdateLane(fiber));
			else dispatchSetStateInternal(fiber, queue, finishedState, requestUpdateLane(fiber));
		} catch (error) {
			dispatchSetStateInternal(fiber, queue, {
				then: function() {},
				status: "rejected",
				reason: error
			}, requestUpdateLane());
		} finally {
			ReactDOMSharedInternals.p = previousPriority, null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function noop() {}
	function startHostTransition(formFiber, pendingState, action, formData) {
		if (5 !== formFiber.tag) throw Error(formatProdErrorMessage(476));
		startTransition(formFiber, ensureFormComponentIsStateful(formFiber).queue, pendingState, sharedNotPendingObject, null === action ? noop : function() {
			requestFormReset$1(formFiber);
			return action(formData);
		});
	}
	function ensureFormComponentIsStateful(formFiber) {
		var existingStateHook = formFiber.memoizedState;
		if (null !== existingStateHook) return existingStateHook;
		existingStateHook = {
			memoizedState: sharedNotPendingObject,
			baseState: sharedNotPendingObject,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: sharedNotPendingObject
			},
			next: null
		};
		var initialResetState = {};
		existingStateHook.next = {
			memoizedState: initialResetState,
			baseState: initialResetState,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: initialResetState
			},
			next: null
		};
		formFiber.memoizedState = existingStateHook;
		formFiber = formFiber.alternate;
		null !== formFiber && (formFiber.memoizedState = existingStateHook);
		return existingStateHook;
	}
	function requestFormReset$1(formFiber) {
		var stateHook = ensureFormComponentIsStateful(formFiber);
		null === stateHook.next && (stateHook = formFiber.alternate.memoizedState);
		dispatchSetStateInternal(formFiber, stateHook.next.queue, {}, requestUpdateLane());
	}
	function useHostTransitionStatus() {
		return readContext(HostTransitionContext);
	}
	function updateId() {
		return updateWorkInProgressHook().memoizedState;
	}
	function updateRefresh() {
		return updateWorkInProgressHook().memoizedState;
	}
	function refreshCache(fiber) {
		for (var provider = fiber.return; null !== provider;) {
			switch (provider.tag) {
				case 24:
				case 3:
					var lane = requestUpdateLane();
					fiber = createUpdate(lane);
					var root$73 = enqueueUpdate(provider, fiber, lane);
					null !== root$73 && (scheduleUpdateOnFiber(root$73, provider, lane), entangleTransitions(root$73, provider, lane));
					provider = { cache: createCache() };
					fiber.payload = provider;
					return;
			}
			provider = provider.return;
		}
	}
	function dispatchReducerAction(fiber, queue, action) {
		var lane = requestUpdateLane();
		action = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), null !== action && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
	}
	function dispatchSetState(fiber, queue, action) {
		dispatchSetStateInternal(fiber, queue, action, requestUpdateLane());
	}
	function dispatchSetStateInternal(fiber, queue, action, lane) {
		var update = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
		else {
			var alternate = fiber.alternate;
			if (0 === fiber.lanes && (null === alternate || 0 === alternate.lanes) && (alternate = queue.lastRenderedReducer, null !== alternate)) try {
				var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
				update.hasEagerState = !0;
				update.eagerState = eagerState;
				if (objectIs(eagerState, currentState)) return enqueueUpdate$1(fiber, queue, update, 0), null === workInProgressRoot && finishQueueingConcurrentUpdates(), !1;
			} catch (error) {}
			action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
			if (null !== action) return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), !0;
		}
		return !1;
	}
	function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
		action = {
			lane: 2,
			revertLane: requestTransitionLane(),
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) {
			if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
		} else throwIfDuringRender = enqueueConcurrentHookUpdate(fiber, queue, action, 2), null !== throwIfDuringRender && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
	}
	function isRenderPhaseUpdate(fiber) {
		var alternate = fiber.alternate;
		return fiber === currentlyRenderingFiber || null !== alternate && alternate === currentlyRenderingFiber;
	}
	function enqueueRenderPhaseUpdate(queue, update) {
		didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = !0;
		var pending = queue.pending;
		null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
		queue.pending = update;
	}
	function entangleTransitionUpdate(root, queue, lane) {
		if (0 !== (lane & 4194048)) {
			var queueLanes = queue.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			queue.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	var ContextOnlyDispatcher = {
		readContext,
		use,
		useCallback: throwInvalidHookError,
		useContext: throwInvalidHookError,
		useEffect: throwInvalidHookError,
		useImperativeHandle: throwInvalidHookError,
		useLayoutEffect: throwInvalidHookError,
		useInsertionEffect: throwInvalidHookError,
		useMemo: throwInvalidHookError,
		useReducer: throwInvalidHookError,
		useRef: throwInvalidHookError,
		useState: throwInvalidHookError,
		useDebugValue: throwInvalidHookError,
		useDeferredValue: throwInvalidHookError,
		useTransition: throwInvalidHookError,
		useSyncExternalStore: throwInvalidHookError,
		useId: throwInvalidHookError,
		useHostTransitionStatus: throwInvalidHookError,
		useFormState: throwInvalidHookError,
		useActionState: throwInvalidHookError,
		useOptimistic: throwInvalidHookError,
		useMemoCache: throwInvalidHookError,
		useCacheRefresh: throwInvalidHookError,
		useEffectEvent: throwInvalidHookError
	};
	var HooksDispatcherOnMount = {
		readContext,
		use,
		useCallback: function(callback, deps) {
			mountWorkInProgressHook().memoizedState = [callback, void 0 === deps ? null : deps];
			return callback;
		},
		useContext: readContext,
		useEffect: mountEffect,
		useImperativeHandle: function(ref, create, deps) {
			deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
			mountEffectImpl(4194308, 4, imperativeHandleEffect.bind(null, create, ref), deps);
		},
		useLayoutEffect: function(create, deps) {
			return mountEffectImpl(4194308, 4, create, deps);
		},
		useInsertionEffect: function(create, deps) {
			mountEffectImpl(4, 2, create, deps);
		},
		useMemo: function(nextCreate, deps) {
			var hook = mountWorkInProgressHook();
			deps = void 0 === deps ? null : deps;
			var nextValue = nextCreate();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					nextCreate();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
			hook.memoizedState = [nextValue, deps];
			return nextValue;
		},
		useReducer: function(reducer, initialArg, init) {
			var hook = mountWorkInProgressHook();
			if (void 0 !== init) {
				var initialState = init(initialArg);
				if (shouldDoubleInvokeUserFnsInHooksDEV) {
					setIsStrictModeForDevtools(!0);
					try {
						init(initialArg);
					} finally {
						setIsStrictModeForDevtools(!1);
					}
				}
			} else initialState = initialArg;
			hook.memoizedState = hook.baseState = initialState;
			reducer = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: reducer,
				lastRenderedState: initialState
			};
			hook.queue = reducer;
			reducer = reducer.dispatch = dispatchReducerAction.bind(null, currentlyRenderingFiber, reducer);
			return [hook.memoizedState, reducer];
		},
		useRef: function(initialValue) {
			var hook = mountWorkInProgressHook();
			initialValue = { current: initialValue };
			return hook.memoizedState = initialValue;
		},
		useState: function(initialState) {
			initialState = mountStateImpl(initialState);
			var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
			queue.dispatch = dispatch;
			return [initialState.memoizedState, dispatch];
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return mountDeferredValueImpl(mountWorkInProgressHook(), value, initialValue);
		},
		useTransition: function() {
			var stateHook = mountStateImpl(!1);
			stateHook = startTransition.bind(null, currentlyRenderingFiber, stateHook.queue, !0, !1);
			mountWorkInProgressHook().memoizedState = stateHook;
			return [!1, stateHook];
		},
		useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
			var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
			if (isHydrating) {
				if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
				getServerSnapshot = getServerSnapshot();
			} else {
				getServerSnapshot = getSnapshot();
				if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
				0 !== (workInProgressRootRenderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
			}
			hook.memoizedState = getServerSnapshot;
			var inst = {
				value: getServerSnapshot,
				getSnapshot
			};
			hook.queue = inst;
			mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [subscribe]);
			fiber.flags |= 2048;
			pushSimpleEffect(9, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, inst, getServerSnapshot, getSnapshot), null);
			return getServerSnapshot;
		},
		useId: function() {
			var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
			if (isHydrating) {
				var JSCompiler_inline_result = treeContextOverflow;
				var idWithLeadingBit = treeContextId;
				JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
				identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result;
				JSCompiler_inline_result = localIdCounter++;
				0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
				identifierPrefix += "_";
			} else JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
			return hook.memoizedState = identifierPrefix;
		},
		useHostTransitionStatus,
		useFormState: mountActionState,
		useActionState: mountActionState,
		useOptimistic: function(passthrough) {
			var hook = mountWorkInProgressHook();
			hook.memoizedState = hook.baseState = passthrough;
			var queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			hook.queue = queue;
			hook = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !0, queue);
			queue.dispatch = hook;
			return [passthrough, hook];
		},
		useMemoCache,
		useCacheRefresh: function() {
			return mountWorkInProgressHook().memoizedState = refreshCache.bind(null, currentlyRenderingFiber);
		},
		useEffectEvent: function(callback) {
			var hook = mountWorkInProgressHook(), ref = { impl: callback };
			hook.memoizedState = ref;
			return function() {
				if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
				return ref.impl.apply(void 0, arguments);
			};
		}
	};
	var HooksDispatcherOnUpdate = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: updateReducer,
		useRef: updateRef,
		useState: function() {
			return updateReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return updateDeferredValueImpl(updateWorkInProgressHook(), currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: updateActionState,
		useActionState: updateActionState,
		useOptimistic: function(passthrough, reducer) {
			return updateOptimisticImpl(updateWorkInProgressHook(), currentHook, passthrough, reducer);
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	};
	var HooksDispatcherOnRerender = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: rerenderReducer,
		useRef: updateRef,
		useState: function() {
			return rerenderReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			var hook = updateWorkInProgressHook();
			return null === currentHook ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(hook, currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: rerenderActionState,
		useActionState: rerenderActionState,
		useOptimistic: function(passthrough, reducer) {
			var hook = updateWorkInProgressHook();
			if (null !== currentHook) return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
			hook.baseState = passthrough;
			return [passthrough, hook.queue.dispatch];
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	};
	function applyDerivedStateFromProps(workInProgress, ctor, getDerivedStateFromProps, nextProps) {
		ctor = workInProgress.memoizedState;
		getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
		getDerivedStateFromProps = null === getDerivedStateFromProps || void 0 === getDerivedStateFromProps ? ctor : assign({}, ctor, getDerivedStateFromProps);
		workInProgress.memoizedState = getDerivedStateFromProps;
		0 === workInProgress.lanes && (workInProgress.updateQueue.baseState = getDerivedStateFromProps);
	}
	var classComponentUpdater = {
		enqueueSetState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueReplaceState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 1;
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueForceUpdate: function(inst, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 2;
			void 0 !== callback && null !== callback && (update.callback = callback);
			callback = enqueueUpdate(inst, update, lane);
			null !== callback && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
		}
	};
	function checkShouldComponentUpdate(workInProgress, ctor, oldProps, newProps, oldState, newState, nextContext) {
		workInProgress = workInProgress.stateNode;
		return "function" === typeof workInProgress.shouldComponentUpdate ? workInProgress.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : !0;
	}
	function callComponentWillReceiveProps(workInProgress, instance, newProps, nextContext) {
		workInProgress = instance.state;
		"function" === typeof instance.componentWillReceiveProps && instance.componentWillReceiveProps(newProps, nextContext);
		"function" === typeof instance.UNSAFE_componentWillReceiveProps && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
		instance.state !== workInProgress && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
	}
	function resolveClassComponentProps(Component, baseProps) {
		var newProps = baseProps;
		if ("ref" in baseProps) {
			newProps = {};
			for (var propName in baseProps) "ref" !== propName && (newProps[propName] = baseProps[propName]);
		}
		if (Component = Component.defaultProps) {
			newProps === baseProps && (newProps = assign({}, newProps));
			for (var propName$77 in Component) void 0 === newProps[propName$77] && (newProps[propName$77] = Component[propName$77]);
		}
		return newProps;
	}
	function defaultOnUncaughtError(error) {
		reportGlobalError(error);
	}
	function defaultOnCaughtError(error) {
		console.error(error);
	}
	function defaultOnRecoverableError(error) {
		reportGlobalError(error);
	}
	function logUncaughtError(root, errorInfo) {
		try {
			(0, root.onUncaughtError)(errorInfo.value, { componentStack: errorInfo.stack });
		} catch (e$78) {
			setTimeout(function() {
				throw e$78;
			});
		}
	}
	function logCaughtError(root, boundary, errorInfo) {
		try {
			(0, root.onCaughtError)(errorInfo.value, {
				componentStack: errorInfo.stack,
				errorBoundary: 1 === boundary.tag ? boundary.stateNode : null
			});
		} catch (e$79) {
			setTimeout(function() {
				throw e$79;
			});
		}
	}
	function createRootErrorUpdate(root, errorInfo, lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		lane.payload = { element: null };
		lane.callback = function() {
			logUncaughtError(root, errorInfo);
		};
		return lane;
	}
	function createClassErrorUpdate(lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		return lane;
	}
	function initializeClassErrorUpdate(update, root, fiber, errorInfo) {
		var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
		if ("function" === typeof getDerivedStateFromError) {
			var error = errorInfo.value;
			update.payload = function() {
				return getDerivedStateFromError(error);
			};
			update.callback = function() {
				logCaughtError(root, fiber, errorInfo);
			};
		}
		var inst = fiber.stateNode;
		null !== inst && "function" === typeof inst.componentDidCatch && (update.callback = function() {
			logCaughtError(root, fiber, errorInfo);
			"function" !== typeof getDerivedStateFromError && (null === legacyErrorBoundariesThatAlreadyFailed ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
			var stack = errorInfo.stack;
			this.componentDidCatch(errorInfo.value, { componentStack: null !== stack ? stack : "" });
		});
	}
	function throwException(root, returnFiber, sourceFiber, value, rootRenderLanes) {
		sourceFiber.flags |= 32768;
		if (null !== value && "object" === typeof value && "function" === typeof value.then) {
			returnFiber = sourceFiber.alternate;
			null !== returnFiber && propagateParentContextChanges(returnFiber, sourceFiber, rootRenderLanes, !0);
			sourceFiber = suspenseHandlerStackCursor.current;
			if (null !== sourceFiber) {
				switch (sourceFiber.tag) {
					case 31:
					case 13:
					case 19: return null === shellBoundary ? renderDidSuspendDelayIfPossible() : null === sourceFiber.alternate && 0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root, value, rootRenderLanes)), !1;
					case 22: return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? (returnFiber = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([value])
					}, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, null === sourceFiber ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root, value, rootRenderLanes)), !1;
				}
				throw Error(formatProdErrorMessage(435, sourceFiber.tag));
			}
			attachPingListener(root, value, rootRenderLanes);
			renderDidSuspendDelayIfPossible();
			return !1;
		}
		if (isHydrating) return returnFiber = suspenseHandlerStackCursor.current, null !== returnFiber ? (0 === (returnFiber.flags & 65536) && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), { cause: value }), queueHydrationError(createCapturedValueAtFiber(returnFiber, sourceFiber))), root = root.current.alternate, root.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(root.stateNode, value, rootRenderLanes), enqueueCapturedUpdate(root, rootRenderLanes), 4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2)), !1;
		var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
		wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
		null === workInProgressRootConcurrentErrors ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
		4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2);
		if (null === returnFiber) return !0;
		value = createCapturedValueAtFiber(value, sourceFiber);
		sourceFiber = returnFiber;
		do {
			switch (sourceFiber.tag) {
				case 3: return sourceFiber.flags |= 65536, root = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root, root = createRootErrorUpdate(sourceFiber.stateNode, value, root), enqueueCapturedUpdate(sourceFiber, root), !1;
				case 1:
					returnFiber = sourceFiber.type;
					wrapperError = sourceFiber.stateNode;
					if (0 === (sourceFiber.flags & 128) && ("function" === typeof returnFiber.getDerivedStateFromError || null !== wrapperError && "function" === typeof wrapperError.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError)))) return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(rootRenderLanes, root, sourceFiber, value), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), !1;
					break;
				case 22: if (null !== sourceFiber.memoizedState) return sourceFiber.flags |= 65536, !1;
			}
			sourceFiber = sourceFiber.return;
		} while (null !== sourceFiber);
		return !1;
	}
	var SelectiveHydrationException = Error(formatProdErrorMessage(461));
	var didReceiveUpdate = !1;
	function reconcileChildren(current, workInProgress, nextChildren, renderLanes) {
		workInProgress.child = null === current ? mountChildFibers(workInProgress, null, nextChildren, renderLanes) : reconcileChildFibers(workInProgress, current.child, nextChildren, renderLanes);
	}
	function updateForwardRef(current, workInProgress, Component, nextProps, renderLanes) {
		Component = Component.render;
		var ref = workInProgress.ref;
		if ("ref" in nextProps) {
			var propsWithoutRef = {};
			for (var key in nextProps) "ref" !== key && (propsWithoutRef[key] = nextProps[key]);
		} else propsWithoutRef = nextProps;
		prepareToReadContext(workInProgress);
		nextProps = renderWithHooks(current, workInProgress, Component, propsWithoutRef, ref, renderLanes);
		key = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && key && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null === current) {
			var type = Component.type;
			if ("function" === typeof type && !shouldConstruct(type) && void 0 === type.defaultProps && null === Component.compare) return workInProgress.tag = 15, workInProgress.type = type, updateSimpleMemoComponent(current, workInProgress, type, nextProps, renderLanes);
			current = createFiberFromTypeAndProps(Component.type, null, nextProps, workInProgress, workInProgress.mode, renderLanes);
			current.ref = workInProgress.ref;
			current.return = workInProgress;
			return workInProgress.child = current;
		}
		type = current.child;
		if (!checkScheduledUpdateOrContext(current, renderLanes)) {
			var prevProps = type.memoizedProps;
			Component = Component.compare;
			Component = null !== Component ? Component : shallowEqual;
			if (Component(prevProps, nextProps) && current.ref === workInProgress.ref) return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		workInProgress.flags |= 1;
		current = createWorkInProgress(type, nextProps);
		current.ref = workInProgress.ref;
		current.return = workInProgress;
		return workInProgress.child = current;
	}
	function updateSimpleMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null !== current) {
			var prevProps = current.memoizedProps;
			if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress.ref) if (didReceiveUpdate = !1, workInProgress.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes)) 0 !== (current.flags & 131072) && (didReceiveUpdate = !0);
			else return workInProgress.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		return updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes);
	}
	function updateOffscreenComponent(current, workInProgress, renderLanes, nextProps) {
		var nextChildren = nextProps.children, prevState = null !== current ? current.memoizedState : null;
		null === current && null === workInProgress.stateNode && (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		if ("hidden" === nextProps.mode) {
			if (0 !== (workInProgress.flags & 128)) {
				prevState = null !== prevState ? prevState.baseLanes | renderLanes : renderLanes;
				if (null !== current) {
					nextProps = workInProgress.child = current.child;
					for (nextChildren = 0; null !== nextProps;) nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
					nextProps = nextChildren & ~prevState;
				} else nextProps = 0, workInProgress.child = null;
				return deferHiddenOffscreenComponent(current, workInProgress, prevState, renderLanes, nextProps);
			}
			if (0 !== (renderLanes & 536870912)) workInProgress.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, null !== current && pushTransition(workInProgress, null !== prevState ? prevState.cachePool : null), null !== prevState ? pushHiddenContext(workInProgress, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress);
			else return nextProps = workInProgress.lanes = 536870912, deferHiddenOffscreenComponent(current, workInProgress, null !== prevState ? prevState.baseLanes | renderLanes : renderLanes, renderLanes, nextProps);
		} else null !== prevState ? (pushTransition(workInProgress, prevState.cachePool), pushHiddenContext(workInProgress, prevState), reuseSuspenseHandlerOnStack(), workInProgress.memoizedState = null) : (null !== current && pushTransition(workInProgress, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack());
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	function bailoutOffscreenComponent(current, workInProgress) {
		null !== current && 22 === current.tag || null !== workInProgress.stateNode || (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		return workInProgress.sibling;
	}
	function deferHiddenOffscreenComponent(current, workInProgress, nextBaseLanes, renderLanes, remainingChildLanes) {
		var JSCompiler_inline_result = peekCacheFromPool();
		JSCompiler_inline_result = null === JSCompiler_inline_result ? null : {
			parent: CacheContext._currentValue,
			pool: JSCompiler_inline_result
		};
		workInProgress.memoizedState = {
			baseLanes: nextBaseLanes,
			cachePool: JSCompiler_inline_result
		};
		null !== current && pushTransition(workInProgress, null);
		reuseHiddenContextOnStack();
		pushOffscreenSuspenseHandler(workInProgress);
		null !== current && propagateParentContextChanges(current, workInProgress, renderLanes, !0);
		workInProgress.childLanes = remainingChildLanes;
		return null;
	}
	function mountActivityChildren(workInProgress, nextProps) {
		nextProps = mountWorkInProgressOffscreenFiber({
			mode: nextProps.mode,
			children: nextProps.children
		}, workInProgress.mode);
		nextProps.ref = workInProgress.ref;
		workInProgress.child = nextProps;
		nextProps.return = workInProgress;
		return nextProps;
	}
	function retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountActivityChildren(workInProgress, workInProgress.pendingProps);
		current.flags |= 2;
		popSuspenseHandler(workInProgress);
		workInProgress.memoizedState = null;
		return current;
	}
	function updateActivityComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, didSuspend = 0 !== (workInProgress.flags & 128);
		workInProgress.flags &= -129;
		if (null === current) {
			if (isHydrating) {
				if ("hidden" === nextProps.mode) return current = mountActivityChildren(workInProgress, nextProps), workInProgress.lanes = 536870912, current.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, bailoutOffscreenComponent(null, current);
				pushDehydratedActivitySuspenseHandler(workInProgress);
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" === current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				workInProgress.lanes = 536870912;
				return null;
			}
			return mountActivityChildren(workInProgress, nextProps);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated = prevState.dehydrated;
			pushDehydratedActivitySuspenseHandler(workInProgress);
			if (didSuspend) if (workInProgress.flags & 256) workInProgress.flags &= -257, workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			else if (null !== workInProgress.memoizedState) workInProgress.child = current.child, workInProgress.flags |= 128, workInProgress = null;
			else throw Error(formatProdErrorMessage(558));
			else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1), didSuspend = 0 !== (renderLanes & current.childLanes), didReceiveUpdate || didSuspend) {
				if (null === currentTreeHiddenStackCursor.current) {
					nextProps = workInProgressRoot;
					if (null !== nextProps && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes), 0 !== dehydrated && dehydrated !== prevState.retryLane)) throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
					renderDidSuspendDelayIfPossible();
				}
				workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			} else current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress, isHydrating = !0, hydrationErrors = null, rootOrSingletonContext = !1, null !== current && restoreSuspendedTreeContext(workInProgress, current), workInProgress = mountActivityChildren(workInProgress, nextProps), workInProgress.flags |= 0x8001000;
			return workInProgress;
		}
		current = createWorkInProgress(current.child, {
			mode: nextProps.mode,
			children: nextProps.children
		});
		current.ref = workInProgress.ref;
		workInProgress.child = current;
		current.return = workInProgress;
		return current;
	}
	function markRef(current, workInProgress) {
		var ref = workInProgress.ref;
		if (null === ref) null !== current && null !== current.ref && (workInProgress.flags |= 4194816);
		else {
			if ("function" !== typeof ref && "object" !== typeof ref) throw Error(formatProdErrorMessage(284));
			if (null === current || current.ref !== ref) workInProgress.flags |= 4194816;
		}
	}
	function updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		Component = renderWithHooks(current, workInProgress, Component, nextProps, void 0, renderLanes);
		nextProps = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && nextProps && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, Component, renderLanes);
		return workInProgress.child;
	}
	function replayFunctionComponent(current, workInProgress, nextProps, Component, secondArg, renderLanes) {
		prepareToReadContext(workInProgress);
		workInProgress.updateQueue = null;
		nextProps = renderWithHooksAgain(workInProgress, Component, nextProps, secondArg);
		finishRenderingHooks(current);
		Component = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && Component && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateClassComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		if (null === workInProgress.stateNode) {
			var context = emptyContextObject, contextType = Component.contextType;
			"object" === typeof contextType && null !== contextType && (context = readContext(contextType));
			context = new Component(nextProps, context);
			workInProgress.memoizedState = null !== context.state && void 0 !== context.state ? context.state : null;
			context.updater = classComponentUpdater;
			workInProgress.stateNode = context;
			context._reactInternals = workInProgress;
			context = workInProgress.stateNode;
			context.props = nextProps;
			context.state = workInProgress.memoizedState;
			context.refs = {};
			initializeUpdateQueue(workInProgress);
			contextType = Component.contextType;
			context.context = "object" === typeof contextType && null !== contextType ? readContext(contextType) : emptyContextObject;
			context.state = workInProgress.memoizedState;
			contextType = Component.getDerivedStateFromProps;
			"function" === typeof contextType && (applyDerivedStateFromProps(workInProgress, Component, contextType, nextProps), context.state = workInProgress.memoizedState);
			"function" === typeof Component.getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || (contextType = context.state, "function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress, nextProps, context, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress.memoizedState);
			"function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308);
			nextProps = !0;
		} else if (null === current) {
			context = workInProgress.stateNode;
			var unresolvedOldProps = workInProgress.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
			context.props = oldProps;
			var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
			contextType = emptyContextObject;
			"object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 && (contextType = readContext(contextType$jscomp$0));
			var getDerivedStateFromProps = Component.getDerivedStateFromProps;
			contextType$jscomp$0 = "function" === typeof getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate;
			unresolvedOldProps = workInProgress.pendingProps !== unresolvedOldProps;
			contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(workInProgress, context, nextProps, contextType);
			hasForceUpdate = !1;
			var oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			oldContext = workInProgress.memoizedState;
			unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? ("function" === typeof getDerivedStateFromProps && (applyDerivedStateFromProps(workInProgress, Component, getDerivedStateFromProps, nextProps), oldContext = workInProgress.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, oldProps, nextProps, oldState, oldContext, contextType)) ? (contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || ("function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount()), "function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308)) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), nextProps = !1);
		} else {
			context = workInProgress.stateNode;
			cloneUpdateQueue(current, workInProgress);
			contextType = workInProgress.memoizedProps;
			contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
			context.props = contextType$jscomp$0;
			getDerivedStateFromProps = workInProgress.pendingProps;
			oldState = context.context;
			oldContext = Component.contextType;
			oldProps = emptyContextObject;
			"object" === typeof oldContext && null !== oldContext && (oldProps = readContext(oldContext));
			unresolvedOldProps = Component.getDerivedStateFromProps;
			(oldContext = "function" === typeof unresolvedOldProps || "function" === typeof context.getSnapshotBeforeUpdate) || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(workInProgress, context, nextProps, oldProps);
			hasForceUpdate = !1;
			oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			var newState = workInProgress.memoizedState;
			contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies) ? ("function" === typeof unresolvedOldProps && (applyDerivedStateFromProps(workInProgress, Component, unresolvedOldProps, nextProps), newState = workInProgress.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, contextType$jscomp$0, nextProps, oldState, newState, oldProps) || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies)) ? (oldContext || "function" !== typeof context.UNSAFE_componentWillUpdate && "function" !== typeof context.componentWillUpdate || ("function" === typeof context.componentWillUpdate && context.componentWillUpdate(nextProps, newState, oldProps), "function" === typeof context.UNSAFE_componentWillUpdate && context.UNSAFE_componentWillUpdate(nextProps, newState, oldProps)), "function" === typeof context.componentDidUpdate && (workInProgress.flags |= 4), "function" === typeof context.getSnapshotBeforeUpdate && (workInProgress.flags |= 1024)) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), nextProps = !1);
		}
		context = nextProps;
		markRef(current, workInProgress);
		nextProps = 0 !== (workInProgress.flags & 128);
		context || nextProps ? (context = workInProgress.stateNode, Component = nextProps && "function" !== typeof Component.getDerivedStateFromError ? null : context.render(), workInProgress.flags |= 1, null !== current && nextProps ? (workInProgress.child = reconcileChildFibers(workInProgress, current.child, null, renderLanes), workInProgress.child = reconcileChildFibers(workInProgress, null, Component, renderLanes)) : reconcileChildren(current, workInProgress, Component, renderLanes), workInProgress.memoizedState = context.state, current = workInProgress.child) : current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		return current;
	}
	function mountHostRootWithoutHydrating(current, workInProgress, nextChildren, renderLanes) {
		resetHydrationState();
		workInProgress.flags |= 256;
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	var SUSPENDED_MARKER = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function mountSuspenseOffscreenState(renderLanes) {
		return {
			baseLanes: renderLanes,
			cachePool: getSuspendedCache()
		};
	}
	function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes) {
		current = null !== current ? current.childLanes & ~renderLanes : 0;
		primaryTreeDidDefer && (current |= workInProgressDeferredLane);
		return current;
	}
	function updateSuspenseComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, showFallback = !1, didSuspend = 0 !== (workInProgress.flags & 128), JSCompiler_temp;
		(JSCompiler_temp = didSuspend) || (JSCompiler_temp = null !== current && null === current.memoizedState ? !1 : 0 !== (suspenseStackCursor.current & 2));
		JSCompiler_temp && (showFallback = !0, workInProgress.flags &= -129);
		JSCompiler_temp = 0 !== (workInProgress.flags & 32);
		workInProgress.flags &= -33;
		if (null === current) {
			if (isHydrating) {
				showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress) : reuseSuspenseHandlerOnStack();
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" !== current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				isSuspenseInstanceFallback(current) ? workInProgress.lanes = 32 : workInProgress.lanes = 536870912;
				return null;
			}
			didSuspend = nextProps.children;
			nextProps = nextProps.fallback;
			if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = workInProgress.mode, didSuspend = mountWorkInProgressOffscreenFiber({
				mode: "hidden",
				children: didSuspend
			}, showFallback), nextProps = createFiberFromFragment(nextProps, showFallback, renderLanes, null), didSuspend.return = workInProgress, nextProps.return = workInProgress, didSuspend.sibling = nextProps, workInProgress.child = didSuspend, nextProps = workInProgress.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes), nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps);
			pushPrimaryTreeSuspenseHandler(workInProgress);
			return mountSuspensePrimaryChildren(workInProgress, didSuspend);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated$96 = prevState.dehydrated;
			if (null !== dehydrated$96) return updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, JSCompiler_temp, nextProps, dehydrated$96, prevState, renderLanes);
		}
		if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, didSuspend = workInProgress.mode, prevState = current.child, dehydrated$96 = prevState.sibling, nextProps = createWorkInProgress(prevState, {
			mode: "hidden",
			children: nextProps.children
		}), nextProps.subtreeFlags = prevState.subtreeFlags & 0x47f00000, null !== dehydrated$96 ? showFallback = createWorkInProgress(dehydrated$96, showFallback) : (showFallback = createFiberFromFragment(showFallback, didSuspend, renderLanes, null), showFallback.flags |= 2), showFallback.return = workInProgress, nextProps.return = workInProgress, nextProps.sibling = showFallback, workInProgress.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress.child, showFallback = current.child.memoizedState, null === showFallback ? showFallback = mountSuspenseOffscreenState(renderLanes) : (didSuspend = showFallback.cachePool, null !== didSuspend ? (prevState = CacheContext._currentValue, didSuspend = didSuspend.parent !== prevState ? {
			parent: prevState,
			pool: prevState
		} : didSuspend) : didSuspend = getSuspendedCache(), showFallback = {
			baseLanes: showFallback.baseLanes | renderLanes,
			cachePool: didSuspend
		}), nextProps.memoizedState = showFallback, nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps);
		pushPrimaryTreeSuspenseHandler(workInProgress);
		renderLanes = current.child;
		current = renderLanes.sibling;
		renderLanes = createWorkInProgress(renderLanes, {
			mode: "visible",
			children: nextProps.children
		});
		renderLanes.return = workInProgress;
		renderLanes.sibling = null;
		null !== current && (JSCompiler_temp = workInProgress.deletions, null === JSCompiler_temp ? (workInProgress.deletions = [current], workInProgress.flags |= 16) : JSCompiler_temp.push(current));
		workInProgress.child = renderLanes;
		workInProgress.memoizedState = null;
		return renderLanes;
	}
	function mountSuspensePrimaryChildren(workInProgress, primaryChildren) {
		primaryChildren = mountWorkInProgressOffscreenFiber({
			mode: "visible",
			children: primaryChildren
		}, workInProgress.mode);
		primaryChildren.return = workInProgress;
		return workInProgress.child = primaryChildren;
	}
	function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
		offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
		offscreenProps.lanes = 0;
		return offscreenProps;
	}
	function retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountSuspensePrimaryChildren(workInProgress, workInProgress.pendingProps.children);
		current.flags |= 2;
		workInProgress.memoizedState = null;
		return current;
	}
	function updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, didPrimaryChildrenDefer, nextProps, suspenseInstance, suspenseState, renderLanes) {
		if (didSuspend) {
			if (workInProgress.flags & 256) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags &= -257, retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			if (null !== workInProgress.memoizedState) return reuseSuspenseHandlerOnStack(), workInProgress.child = current.child, workInProgress.flags |= 128, null;
			reuseSuspenseHandlerOnStack();
			suspenseInstance = nextProps.fallback;
			suspenseState = workInProgress.mode;
			nextProps = mountWorkInProgressOffscreenFiber({
				mode: "visible",
				children: nextProps.children
			}, suspenseState);
			suspenseInstance = createFiberFromFragment(suspenseInstance, suspenseState, renderLanes, null);
			suspenseInstance.flags |= 2;
			nextProps.return = workInProgress;
			suspenseInstance.return = workInProgress;
			nextProps.sibling = suspenseInstance;
			workInProgress.child = nextProps;
			reconcileChildFibers(workInProgress, current.child, null, renderLanes);
			nextProps = workInProgress.child;
			nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes);
			nextProps.childLanes = getRemainingWorkInPrimaryTree(current, didPrimaryChildrenDefer, renderLanes);
			workInProgress.memoizedState = SUSPENDED_MARKER;
			return bailoutOffscreenComponent(null, nextProps);
		}
		pushPrimaryTreeSuspenseHandler(workInProgress);
		if (isSuspenseInstanceFallback(suspenseInstance)) {
			didPrimaryChildrenDefer = suspenseInstance.nextSibling && suspenseInstance.nextSibling.dataset;
			if (didPrimaryChildrenDefer) var digest = didPrimaryChildrenDefer.dgst;
			didPrimaryChildrenDefer = digest;
			"" !== didPrimaryChildrenDefer && (nextProps = Error(formatProdErrorMessage(419)), nextProps.stack = "", nextProps.digest = didPrimaryChildrenDefer, queueHydrationError({
				value: nextProps,
				source: null,
				stack: null
			}));
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1);
		didPrimaryChildrenDefer = 0 !== (renderLanes & current.childLanes);
		if (didReceiveUpdate || didPrimaryChildrenDefer) {
			if (null !== currentTreeHiddenStackCursor.current) return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			didPrimaryChildrenDefer = workInProgressRoot;
			if (null !== didPrimaryChildrenDefer && (nextProps = getBumpedLaneForHydration(didPrimaryChildrenDefer, renderLanes), 0 !== nextProps && nextProps !== suspenseState.retryLane)) throw suspenseState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(didPrimaryChildrenDefer, current, nextProps), SelectiveHydrationException;
			isSuspenseInstancePending(suspenseInstance) || renderDidSuspendDelayIfPossible();
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		if (isSuspenseInstancePending(suspenseInstance)) return workInProgress.flags |= 192, workInProgress.child = current.child, null;
		current = suspenseState.treeContext;
		nextHydratableInstance = getNextHydratable(suspenseInstance.nextSibling);
		hydrationParentFiber = workInProgress;
		isHydrating = !0;
		hydrationErrors = null;
		rootOrSingletonContext = !1;
		null !== current && restoreSuspendedTreeContext(workInProgress, current);
		workInProgress = mountSuspensePrimaryChildren(workInProgress, nextProps.children);
		workInProgress.flags |= 0x8001000;
		return workInProgress;
	}
	function scheduleSuspenseWorkOnFiber(fiber, renderLanes, propagationRoot) {
		fiber.lanes |= renderLanes;
		var alternate = fiber.alternate;
		null !== alternate && (alternate.lanes |= renderLanes);
		scheduleContextWorkOnParentPath(fiber.return, renderLanes, propagationRoot);
	}
	function findLastContentRow(firstChild) {
		for (var lastContentRow = null; null !== firstChild;) {
			var currentRow = firstChild.alternate;
			null !== currentRow && null === findFirstSuspended(currentRow) && (lastContentRow = firstChild);
			firstChild = firstChild.sibling;
		}
		return lastContentRow;
	}
	function initSuspenseListRenderState(workInProgress, isBackwards, tail, lastContentRow, tailMode, treeForkCount) {
		var renderState = workInProgress.memoizedState;
		null === renderState ? workInProgress.memoizedState = {
			isBackwards,
			rendering: null,
			renderingStartTime: 0,
			last: lastContentRow,
			tail,
			tailMode,
			treeForkCount
		} : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount);
	}
	function reverseChildren(fiber) {
		var row = fiber.child;
		for (fiber.child = null; null !== row;) {
			var nextRow = row.sibling;
			row.sibling = fiber.child;
			fiber.child = row;
			row = nextRow;
		}
	}
	function updateSuspenseListComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
		nextProps = nextProps.children;
		var suspenseContext = suspenseStackCursor.current;
		if (workInProgress.flags & 128) return pushSuspenseListContext(workInProgress, suspenseContext), null;
		var shouldForceFallback = 0 !== (suspenseContext & 2);
		shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress.flags |= 128) : suspenseContext &= 1;
		pushSuspenseListContext(workInProgress, suspenseContext);
		"backwards" === revealOrder && null !== current ? (reverseChildren(current), reconcileChildren(current, workInProgress, nextProps, renderLanes), reverseChildren(current)) : reconcileChildren(current, workInProgress, nextProps, renderLanes);
		nextProps = isHydrating ? treeForkCount : 0;
		if (!shouldForceFallback && null !== current && 0 !== (current.flags & 128)) a: for (current = workInProgress.child; null !== current;) {
			if (13 === current.tag) null !== current.memoizedState && scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (19 === current.tag) scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (null !== current.child) {
				current.child.return = current;
				current = current.child;
				continue;
			}
			if (current === workInProgress) break a;
			for (; null === current.sibling;) {
				if (null === current.return || current.return === workInProgress) break a;
				current = current.return;
			}
			current.sibling.return = current.return;
			current = current.sibling;
		}
		switch (revealOrder) {
			case "backwards":
				renderLanes = findLastContentRow(workInProgress.child);
				null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null, reverseChildren(workInProgress));
				initSuspenseListRenderState(workInProgress, !0, revealOrder, null, tailMode, nextProps);
				break;
			case "unstable_legacy-backwards":
				renderLanes = null;
				revealOrder = workInProgress.child;
				for (workInProgress.child = null; null !== revealOrder;) {
					current = revealOrder.alternate;
					if (null !== current && null === findFirstSuspended(current)) {
						workInProgress.child = revealOrder;
						break;
					}
					current = revealOrder.sibling;
					revealOrder.sibling = renderLanes;
					renderLanes = revealOrder;
					revealOrder = current;
				}
				initSuspenseListRenderState(workInProgress, !0, renderLanes, null, tailMode, nextProps);
				break;
			case "together":
				initSuspenseListRenderState(workInProgress, !1, null, null, void 0, nextProps);
				break;
			case "independent":
				workInProgress.memoizedState = null;
				break;
			default: renderLanes = findLastContentRow(workInProgress.child), null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null), initSuspenseListRenderState(workInProgress, !1, revealOrder, renderLanes, tailMode, nextProps);
		}
		return workInProgress.child;
	}
	function updateContextProvider(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		pushProvider(workInProgress, workInProgress.type, newProps.value);
		reconcileChildren(current, workInProgress, newProps.children, renderLanes);
		return workInProgress.child;
	}
	function bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes) {
		null !== current && (workInProgress.dependencies = current.dependencies);
		workInProgressRootSkippedLanes |= workInProgress.lanes;
		if (0 === (renderLanes & workInProgress.childLanes)) if (null !== current) {
			if (propagateParentContextChanges(current, workInProgress, renderLanes, !1), 0 === (renderLanes & workInProgress.childLanes)) return null;
		} else return null;
		if (null !== current && workInProgress.child !== current.child) throw Error(formatProdErrorMessage(153));
		if (null !== workInProgress.child) {
			current = workInProgress.child;
			renderLanes = createWorkInProgress(current, current.pendingProps);
			workInProgress.child = renderLanes;
			for (renderLanes.return = workInProgress; null !== current.sibling;) current = current.sibling, renderLanes = renderLanes.sibling = createWorkInProgress(current, current.pendingProps), renderLanes.return = workInProgress;
			renderLanes.sibling = null;
		}
		return workInProgress.child;
	}
	function checkScheduledUpdateOrContext(current, renderLanes) {
		if (0 !== (current.lanes & renderLanes)) return !0;
		current = current.dependencies;
		return null !== current && checkIfContextChanged(current) ? !0 : !1;
	}
	function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes) {
		switch (workInProgress.tag) {
			case 3:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
				resetHydrationState();
				break;
			case 27:
			case 5:
				pushHostContext(workInProgress);
				break;
			case 4:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				break;
			case 10:
				pushProvider(workInProgress, workInProgress.type, workInProgress.memoizedProps.value);
				break;
			case 31:
				if (null !== workInProgress.memoizedState) return workInProgress.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress), null;
				break;
			case 13:
				var state$108 = workInProgress.memoizedState;
				if (null !== state$108) {
					if (null !== state$108.dehydrated) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags |= 128, null;
					state$108 = propagateParentContextChanges(current, workInProgress, renderLanes, !1);
					var primaryChildLanes = workInProgress.child.childLanes;
					if (state$108 || 0 !== (renderLanes & primaryChildLanes)) return updateSuspenseComponent(current, workInProgress, renderLanes);
					pushPrimaryTreeSuspenseHandler(workInProgress);
					current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
					return null !== current ? current.sibling : null;
				}
				pushPrimaryTreeSuspenseHandler(workInProgress);
				break;
			case 19:
				if (workInProgress.flags & 128) return updateSuspenseListComponent(current, workInProgress, renderLanes);
				primaryChildLanes = 0 !== (current.flags & 128);
				state$108 = 0 !== (renderLanes & workInProgress.childLanes);
				state$108 || (propagateParentContextChanges(current, workInProgress, renderLanes, !1), state$108 = 0 !== (renderLanes & workInProgress.childLanes));
				if (primaryChildLanes) {
					if (state$108) return updateSuspenseListComponent(current, workInProgress, renderLanes);
					workInProgress.flags |= 128;
				}
				primaryChildLanes = workInProgress.memoizedState;
				null !== primaryChildLanes && (primaryChildLanes.rendering = null, primaryChildLanes.tail = null, primaryChildLanes.lastEffect = null);
				pushSuspenseListContext(workInProgress, suspenseStackCursor.current);
				if (state$108) break;
				else return null;
			case 22: return workInProgress.lanes = 0, updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
		}
		return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
	}
	function beginWork(current, workInProgress, renderLanes) {
		if (null !== current) if (current.memoizedProps !== workInProgress.pendingProps) didReceiveUpdate = !0;
		else {
			if (!checkScheduledUpdateOrContext(current, renderLanes) && 0 === (workInProgress.flags & 128)) return didReceiveUpdate = !1, attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes);
			didReceiveUpdate = 0 !== (current.flags & 131072) ? !0 : !1;
		}
		else didReceiveUpdate = !1, isHydrating && 0 !== (workInProgress.flags & 1048576) && pushTreeId(workInProgress, treeForkCount, workInProgress.index);
		workInProgress.lanes = 0;
		switch (workInProgress.tag) {
			case 16:
				a: {
					var props = workInProgress.pendingProps;
					current = resolveLazy(workInProgress.elementType);
					workInProgress.type = current;
					if ("function" === typeof current) shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress.tag = 1, workInProgress = updateClassComponent(null, workInProgress, current, props, renderLanes)) : (workInProgress.tag = 0, workInProgress = updateFunctionComponent(null, workInProgress, current, props, renderLanes));
					else {
						if (void 0 !== current && null !== current) {
							var $$typeof = current.$$typeof;
							if ($$typeof === REACT_FORWARD_REF_TYPE) {
								workInProgress.tag = 11;
								workInProgress = updateForwardRef(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_MEMO_TYPE) {
								workInProgress.tag = 14;
								workInProgress = updateMemoComponent(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_CONTEXT_TYPE) {
								workInProgress.tag = 10;
								workInProgress.type = current;
								workInProgress = updateContextProvider(null, workInProgress, renderLanes);
								break a;
							}
						}
						workInProgress = getComponentNameFromType(current) || current;
						throw Error(formatProdErrorMessage(306, workInProgress, ""));
					}
				}
				return workInProgress;
			case 0: return updateFunctionComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 1: return props = workInProgress.type, $$typeof = resolveClassComponentProps(props, workInProgress.pendingProps), updateClassComponent(current, workInProgress, props, $$typeof, renderLanes);
			case 3:
				a: {
					pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
					if (null === current) throw Error(formatProdErrorMessage(387));
					props = workInProgress.pendingProps;
					var prevState = workInProgress.memoizedState;
					$$typeof = prevState.element;
					cloneUpdateQueue(current, workInProgress);
					processUpdateQueue(workInProgress, props, null, renderLanes);
					var nextState = workInProgress.memoizedState;
					props = nextState.cache;
					pushProvider(workInProgress, CacheContext, props);
					props !== prevState.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0);
					suspendIfUpdateReadFromEntangledAsyncAction();
					props = nextState.element;
					if (prevState.isDehydrated) if (prevState = {
						element: props,
						isDehydrated: !1,
						cache: nextState.cache
					}, workInProgress.updateQueue.baseState = prevState, workInProgress.memoizedState = prevState, workInProgress.flags & 256) {
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else if (props !== $$typeof) {
						$$typeof = createCapturedValueAtFiber(Error(formatProdErrorMessage(424)), workInProgress);
						queueHydrationError($$typeof);
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else {
						current = workInProgress.stateNode.containerInfo;
						switch (current.nodeType) {
							case 9:
								current = current.body;
								break;
							default: current = "HTML" === current.nodeName ? current.ownerDocument.body : current;
						}
						nextHydratableInstance = getNextHydratable(current.firstChild);
						hydrationParentFiber = workInProgress;
						isHydrating = !0;
						hydrationErrors = null;
						rootOrSingletonContext = !0;
						renderLanes = mountChildFibers(workInProgress, null, props, renderLanes);
						for (workInProgress.child = renderLanes; renderLanes;) renderLanes.flags = renderLanes.flags & -3 | 0x8001000, renderLanes = renderLanes.sibling;
					}
					else {
						resetHydrationState();
						if (props === $$typeof) {
							workInProgress = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
							break a;
						}
						reconcileChildren(current, workInProgress, props, renderLanes);
					}
					workInProgress = workInProgress.child;
				}
				return workInProgress;
			case 26: return markRef(current, workInProgress), null === current ? (renderLanes = getResource(workInProgress.type, null, workInProgress.pendingProps, null)) ? workInProgress.memoizedState = renderLanes : isHydrating || (workInProgress.stateNode = createHoistableInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current, workInProgress)) : workInProgress.memoizedState = getResource(workInProgress.type, current.memoizedProps, workInProgress.pendingProps, current.memoizedState), null;
			case 27: return pushHostContext(workInProgress), null === current && isHydrating && (props = workInProgress.stateNode = resolveSingletonInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current), hydrationParentFiber = workInProgress, rootOrSingletonContext = !0, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), markRef(current, workInProgress), null === current && (workInProgress.flags |= 4194304), workInProgress.child;
			case 5:
				if (null === current && isHydrating) {
					if ($$typeof = props = nextHydratableInstance) props = canHydrateInstance(props, workInProgress.type, workInProgress.pendingProps, rootOrSingletonContext), null !== props ? (workInProgress.stateNode = props, hydrationParentFiber = workInProgress, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = !1, $$typeof = !0) : $$typeof = !1;
					$$typeof || throwOnHydrationMismatch(workInProgress);
				}
				pushHostContext(workInProgress);
				$$typeof = workInProgress.type;
				prevState = workInProgress.pendingProps;
				nextState = null !== current ? current.memoizedProps : null;
				props = prevState.children;
				shouldSetTextContent($$typeof, prevState) ? props = null : null !== nextState && shouldSetTextContent($$typeof, nextState) && (workInProgress.flags |= 32);
				null !== workInProgress.memoizedState && ($$typeof = renderWithHooks(current, workInProgress, TransitionAwareHostComponent, null, null, renderLanes), HostTransitionContext._currentValue = $$typeof);
				markRef(current, workInProgress);
				reconcileChildren(current, workInProgress, props, renderLanes);
				return workInProgress.child;
			case 6:
				if (null === current && isHydrating) {
					if (current = renderLanes = nextHydratableInstance) renderLanes = canHydrateTextInstance(renderLanes, workInProgress.pendingProps, rootOrSingletonContext), null !== renderLanes ? (workInProgress.stateNode = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null, current = !0) : current = !1;
					current || throwOnHydrationMismatch(workInProgress);
				}
				return null;
			case 13: return updateSuspenseComponent(current, workInProgress, renderLanes);
			case 4: return pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo), props = workInProgress.pendingProps, null === current ? workInProgress.child = reconcileChildFibers(workInProgress, null, props, renderLanes) : reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 11: return updateForwardRef(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 7: return props = workInProgress.pendingProps, markRef(current, workInProgress), reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 8: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 12: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 10: return updateContextProvider(current, workInProgress, renderLanes);
			case 9: return $$typeof = workInProgress.type._context, props = workInProgress.pendingProps.children, prepareToReadContext(workInProgress), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress.flags |= 1, reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 14: return updateMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 15: return updateSimpleMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 19: return updateSuspenseListComponent(current, workInProgress, renderLanes);
			case 31: return updateActivityComponent(current, workInProgress, renderLanes);
			case 22: return updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: return prepareToReadContext(workInProgress), props = readContext(CacheContext), null === current ? ($$typeof = peekCacheFromPool(), null === $$typeof && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, null !== prevState && ($$typeof.pooledCacheLanes |= renderLanes), $$typeof = prevState), workInProgress.memoizedState = {
				parent: props,
				cache: $$typeof
			}, initializeUpdateQueue(workInProgress), pushProvider(workInProgress, CacheContext, $$typeof)) : (0 !== (current.lanes & renderLanes) && (cloneUpdateQueue(current, workInProgress), processUpdateQueue(workInProgress, null, null, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress.memoizedState, $$typeof.parent !== props ? ($$typeof = {
				parent: props,
				cache: props
			}, workInProgress.memoizedState = $$typeof, 0 === workInProgress.lanes && (workInProgress.memoizedState = workInProgress.updateQueue.baseState = $$typeof), pushProvider(workInProgress, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0))), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 30: return null === workInProgress.stateNode && (workInProgress.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), props = workInProgress.pendingProps, null != props.name && "auto" !== props.name ? workInProgress.flags |= null === current ? 18882560 : 18874368 : isHydrating && pushMaterializedTreeId(workInProgress), null !== current && current.memoizedProps.name !== props.name ? workInProgress.flags |= 4194816 : markRef(current, workInProgress), reconcileChildren(current, workInProgress, props.children, renderLanes), workInProgress.child;
			case 29: throw workInProgress.pendingProps;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function markUpdate(workInProgress) {
		workInProgress.flags |= 4;
	}
	function preloadInstanceAndSuspendIfNeeded(workInProgress, type, oldProps, newProps, renderLanes) {
		var JSCompiler_temp;
		if (JSCompiler_temp = 0 !== (workInProgress.mode & 32)) JSCompiler_temp = null === oldProps ? maySuspendCommit(type, newProps) : maySuspendCommit(type, newProps) && (newProps.src !== oldProps.src || newProps.srcSet !== oldProps.srcSet);
		if (JSCompiler_temp) {
			if (workInProgress.flags |= 16777216, (renderLanes & 335544128) === renderLanes) if (workInProgress.stateNode.complete) workInProgress.flags |= 8192;
			else if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
			else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
		} else workInProgress.flags &= -16777217;
	}
	function preloadResourceAndSuspendIfNeeded(workInProgress, resource) {
		if ("stylesheet" !== resource.type || 0 !== (resource.state.loading & 4)) workInProgress.flags &= -16777217;
		else if (workInProgress.flags |= 16777216, !preloadResource(resource)) if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
		else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
	}
	function scheduleRetryEffect(workInProgress, retryQueue) {
		null !== retryQueue && (workInProgress.flags |= 4);
		workInProgress.flags & 16384 && (retryQueue = 22 !== workInProgress.tag ? claimNextRetryLane() : 536870912, workInProgress.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
	}
	function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
		if (!isHydrating) switch (renderState.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var tailNode = renderState.tail, lastTailNode = null; null !== tailNode;) null !== tailNode.alternate && (lastTailNode = tailNode), tailNode = tailNode.sibling;
				null === lastTailNode ? hasRenderedATailFallback || null === renderState.tail ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode.sibling = null;
				break;
			default:
				hasRenderedATailFallback = renderState.tail;
				for (tailNode = null; null !== hasRenderedATailFallback;) null !== hasRenderedATailFallback.alternate && (tailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
				null === tailNode ? renderState.tail = null : tailNode.sibling = null;
		}
	}
	function bubbleProperties(completedWork) {
		var didBailout = null !== completedWork.alternate && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
		if (didBailout) for (var child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags & 0x47f00000, subtreeFlags |= child$113.flags & 0x47f00000, child$113.return = completedWork, child$113 = child$113.sibling;
		else for (child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags, subtreeFlags |= child$113.flags, child$113.return = completedWork, child$113 = child$113.sibling;
		completedWork.subtreeFlags |= subtreeFlags;
		completedWork.childLanes = newChildLanes;
		return didBailout;
	}
	function completeWork(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return bubbleProperties(workInProgress), null;
			case 1: return bubbleProperties(workInProgress), null;
			case 3:
				renderLanes = workInProgress.stateNode;
				newProps = null;
				null !== current && (newProps = current.memoizedState.cache);
				workInProgress.memoizedState.cache !== newProps && (workInProgress.flags |= 2048);
				popProvider(CacheContext);
				popHostContainer();
				renderLanes.pendingContext && (renderLanes.context = renderLanes.pendingContext, renderLanes.pendingContext = null);
				if (null === current || null === current.child) popHydrationState(workInProgress) ? markUpdate(workInProgress) : null === current || current.memoizedState.isDehydrated && 0 === (workInProgress.flags & 256) || (workInProgress.flags |= 1024, upgradeHydrationErrorsToRecoverable());
				bubbleProperties(workInProgress);
				return null;
			case 26:
				var type = workInProgress.type, nextResource = workInProgress.memoizedState;
				null === current ? (markUpdate(workInProgress), null !== nextResource ? (bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, null, newProps, renderLanes))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress), bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), workInProgress.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress), bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, current, newProps, renderLanes));
				return null;
			case 27:
				popHostContext(workInProgress);
				renderLanes = rootInstanceStackCursor.current;
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					current = contextStackCursor.current;
					popHydrationState(workInProgress) ? prepareToHydrateHostInstance(workInProgress, current) : (current = resolveSingletonInstance(type, newProps, renderLanes), workInProgress.stateNode = current, markUpdate(workInProgress));
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				return null;
			case 5:
				popHostContext(workInProgress);
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					nextResource = contextStackCursor.current;
					if (popHydrationState(workInProgress)) prepareToHydrateHostInstance(workInProgress, nextResource);
					else {
						var ownerDocument = getOwnerDocumentFromRootContainer(rootInstanceStackCursor.current);
						switch (nextResource) {
							case 1:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
								break;
							case 2:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
								break;
							default: switch (type) {
								case "svg":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
									break;
								case "math":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
									break;
								case "script":
									nextResource = ownerDocument.createElement("div");
									nextResource.innerHTML = "<script><\/script>";
									nextResource = nextResource.removeChild(nextResource.firstChild);
									break;
								case "select":
									nextResource = "string" === typeof newProps.is ? ownerDocument.createElement("select", { is: newProps.is }) : ownerDocument.createElement("select");
									newProps.multiple ? nextResource.multiple = !0 : newProps.size && (nextResource.size = newProps.size);
									break;
								default: nextResource = "string" === typeof newProps.is ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
							}
						}
						nextResource[internalInstanceKey] = workInProgress;
						nextResource[internalPropsKey] = newProps;
						a: for (ownerDocument = workInProgress.child; null !== ownerDocument;) {
							if (5 === ownerDocument.tag || 6 === ownerDocument.tag) nextResource.appendChild(ownerDocument.stateNode);
							else if (4 !== ownerDocument.tag && 27 !== ownerDocument.tag && null !== ownerDocument.child) {
								ownerDocument.child.return = ownerDocument;
								ownerDocument = ownerDocument.child;
								continue;
							}
							if (ownerDocument === workInProgress) break a;
							for (; null === ownerDocument.sibling;) {
								if (null === ownerDocument.return || ownerDocument.return === workInProgress) break a;
								ownerDocument = ownerDocument.return;
							}
							ownerDocument.sibling.return = ownerDocument.return;
							ownerDocument = ownerDocument.sibling;
						}
						workInProgress.stateNode = nextResource;
						a: switch (setInitialProperties(nextResource, type, newProps), type) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								newProps = !!newProps.autoFocus;
								break a;
							case "img":
								newProps = !0;
								break a;
							default: newProps = !1;
						}
						newProps && markUpdate(workInProgress);
					}
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				preloadInstanceAndSuspendIfNeeded(workInProgress, workInProgress.type, null === current ? null : current.memoizedProps, workInProgress.pendingProps, renderLanes);
				return null;
			case 6:
				if (current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if ("string" !== typeof newProps && null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
					current = rootInstanceStackCursor.current;
					if (popHydrationState(workInProgress)) {
						current = workInProgress.stateNode;
						renderLanes = workInProgress.memoizedProps;
						newProps = null;
						type = hydrationParentFiber;
						if (null !== type) switch (type.tag) {
							case 27:
							case 5: newProps = type.memoizedProps;
						}
						current[internalInstanceKey] = workInProgress;
						current = current.nodeValue === renderLanes || null !== newProps && !0 === newProps.suppressHydrationWarning || checkForUnmatchedText(current.nodeValue, renderLanes) ? !0 : !1;
						current || throwOnHydrationMismatch(workInProgress, !0);
					} else current = getOwnerDocumentFromRootContainer(current).createTextNode(newProps), current[internalInstanceKey] = workInProgress, workInProgress.stateNode = current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 31:
				renderLanes = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState) {
					newProps = popHydrationState(workInProgress);
					if (null !== renderLanes) {
						if (null === current) {
							if (!newProps) throw Error(formatProdErrorMessage(318));
							current = workInProgress.memoizedState;
							current = null !== current ? current.dehydrated : null;
							if (!current) throw Error(formatProdErrorMessage(557));
							current[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						current = !1;
					} else renderLanes = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = renderLanes), current = !0;
					if (!current) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
					if (0 !== (workInProgress.flags & 128)) throw Error(formatProdErrorMessage(558));
				}
				bubbleProperties(workInProgress);
				return null;
			case 13:
				newProps = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState && null !== current.memoizedState.dehydrated) {
					type = popHydrationState(workInProgress);
					if (null !== newProps && null !== newProps.dehydrated) {
						if (null === current) {
							if (!type) throw Error(formatProdErrorMessage(318));
							type = workInProgress.memoizedState;
							type = null !== type ? type.dehydrated : null;
							if (!type) throw Error(formatProdErrorMessage(317));
							type[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						type = !1;
					} else type = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = type), type = !0;
					if (!type) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
				}
				popSuspenseHandler(workInProgress);
				if (0 !== (workInProgress.flags & 128)) return workInProgress.lanes = renderLanes, workInProgress;
				renderLanes = null !== newProps;
				current = null !== current && null !== current.memoizedState;
				renderLanes && (newProps = workInProgress.child, type = null, null !== newProps.alternate && null !== newProps.alternate.memoizedState && null !== newProps.alternate.memoizedState.cachePool && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, null !== newProps.memoizedState && null !== newProps.memoizedState.cachePool && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048));
				renderLanes !== current && renderLanes && (workInProgress.child.flags |= 8192);
				scheduleRetryEffect(workInProgress, workInProgress.updateQueue);
				bubbleProperties(workInProgress);
				return null;
			case 4: return popHostContainer(), null === current && listenToAllSupportedEvents(workInProgress.stateNode.containerInfo), workInProgress.flags |= 67108864, bubbleProperties(workInProgress), null;
			case 10: return popProvider(workInProgress.type), bubbleProperties(workInProgress), null;
			case 19:
				popSuspenseListContext(workInProgress);
				newProps = workInProgress.memoizedState;
				if (null === newProps) return bubbleProperties(workInProgress), null;
				type = 0 !== (workInProgress.flags & 128);
				nextResource = newProps.rendering;
				if (null === nextResource) if (type) cutOffTailIfNeeded(newProps, !1);
				else {
					if (0 !== workInProgressRootExitStatus || null !== current && 0 !== (current.flags & 128)) for (current = workInProgress.child; null !== current;) {
						nextResource = findFirstSuspended(current);
						if (null !== nextResource) {
							workInProgress.flags |= 128;
							cutOffTailIfNeeded(newProps, !1);
							current = nextResource.updateQueue;
							workInProgress.updateQueue = current;
							scheduleRetryEffect(workInProgress, current);
							workInProgress.subtreeFlags = 0;
							current = renderLanes;
							for (renderLanes = workInProgress.child; null !== renderLanes;) resetWorkInProgress(renderLanes, current), renderLanes = renderLanes.sibling;
							pushSuspenseListContext(workInProgress, suspenseStackCursor.current & 1 | 2);
							isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
							return workInProgress.child;
						}
						current = current.sibling;
					}
					null !== newProps.tail && now() > workInProgressRootRenderTargetTime && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
				}
				else {
					if (!type) if (current = findFirstSuspended(nextResource), null !== current) {
						if (workInProgress.flags |= 128, type = !0, current = current.updateQueue, workInProgress.updateQueue = current, scheduleRetryEffect(workInProgress, current), cutOffTailIfNeeded(newProps, !0), null === newProps.tail && "collapsed" !== newProps.tailMode && "visible" !== newProps.tailMode && !nextResource.alternate && !isHydrating) return bubbleProperties(workInProgress), null;
					} else 2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && 536870912 !== renderLanes && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
					newProps.isBackwards ? (nextResource.sibling = workInProgress.child, workInProgress.child = nextResource) : (current = newProps.last, null !== current ? current.sibling = nextResource : workInProgress.child = nextResource, newProps.last = nextResource);
				}
				if (null !== newProps.tail) {
					current = newProps.tail;
					a: {
						for (renderLanes = current; null !== renderLanes;) {
							if (null !== renderLanes.alternate) {
								renderLanes = !1;
								break a;
							}
							renderLanes = renderLanes.sibling;
						}
						renderLanes = !0;
					}
					newProps.rendering = current;
					newProps.tail = current.sibling;
					newProps.renderingStartTime = now();
					current.sibling = null;
					nextResource = suspenseStackCursor.current;
					nextResource = type ? nextResource & 1 | 2 : nextResource & 1;
					"visible" === newProps.tailMode || "collapsed" === newProps.tailMode || !renderLanes || isHydrating ? pushSuspenseListContext(workInProgress, nextResource) : (renderLanes = nextResource, push(suspenseHandlerStackCursor, workInProgress), push(suspenseStackCursor, renderLanes), null === shellBoundary && (shellBoundary = workInProgress));
					isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
					return current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), newProps = null !== workInProgress.memoizedState, null !== current ? null !== current.memoizedState !== newProps && (workInProgress.flags |= 8192) : newProps && (workInProgress.flags |= 8192), newProps ? 0 !== (renderLanes & 536870912) && 0 === (workInProgress.flags & 128) && (bubbleProperties(workInProgress), workInProgress.subtreeFlags & 6 && (workInProgress.flags |= 8192)) : bubbleProperties(workInProgress), renderLanes = workInProgress.updateQueue, null !== renderLanes && scheduleRetryEffect(workInProgress, renderLanes.retryQueue), renderLanes = null, null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (renderLanes = current.memoizedState.cachePool.pool), newProps = null, null !== workInProgress.memoizedState && null !== workInProgress.memoizedState.cachePool && (newProps = workInProgress.memoizedState.cachePool.pool), newProps !== renderLanes && (workInProgress.flags |= 2048), null !== current && pop(resumedCache), null;
			case 24: return renderLanes = null, null !== current && (renderLanes = current.memoizedState.cache), workInProgress.memoizedState.cache !== renderLanes && (workInProgress.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress), null;
			case 25: return null;
			case 30: return workInProgress.flags |= 33554432, bubbleProperties(workInProgress), null;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function unwindWork(current, workInProgress) {
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 1: return current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 3: return popProvider(CacheContext), popHostContainer(), current = workInProgress.flags, 0 !== (current & 65536) && 0 === (current & 128) ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 26:
			case 27:
			case 5: return popHostContext(workInProgress), null;
			case 31:
				if (null !== workInProgress.memoizedState) {
					popSuspenseHandler(workInProgress);
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 13:
				popSuspenseHandler(workInProgress);
				current = workInProgress.memoizedState;
				if (null !== current && null !== current.dehydrated) {
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 19: return popSuspenseListContext(workInProgress), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, current = workInProgress.memoizedState, null !== current && (current.rendering = null, current.tail = null), workInProgress.flags |= 4, workInProgress) : null;
			case 4: return popHostContainer(), null;
			case 10: return popProvider(workInProgress.type), null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), null !== current && pop(resumedCache), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 24: return popProvider(CacheContext), null;
			case 25: return null;
			default: return null;
		}
	}
	function unwindInterruptedWork(current, interruptedWork) {
		popTreeContext(interruptedWork);
		switch (interruptedWork.tag) {
			case 3:
				popProvider(CacheContext);
				popHostContainer();
				break;
			case 26:
			case 27:
			case 5:
				popHostContext(interruptedWork);
				break;
			case 4:
				popHostContainer();
				break;
			case 31:
				null !== interruptedWork.memoizedState && popSuspenseHandler(interruptedWork);
				break;
			case 13:
				popSuspenseHandler(interruptedWork);
				break;
			case 19:
				popSuspenseListContext(interruptedWork);
				break;
			case 10:
				popProvider(interruptedWork.type);
				break;
			case 22:
			case 23:
				popSuspenseHandler(interruptedWork);
				popHiddenContext();
				null !== current && pop(resumedCache);
				break;
			case 24: popProvider(CacheContext);
		}
	}
	function commitHookEffectListMount(flags, finishedWork) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						lastEffect = void 0;
						var create = updateQueue.create, inst = updateQueue.inst;
						lastEffect = create();
						inst.destroy = lastEffect;
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						var inst = updateQueue.inst, destroy = inst.destroy;
						if (void 0 !== destroy) {
							inst.destroy = void 0;
							lastEffect = finishedWork;
							var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
							try {
								destroy_();
							} catch (error) {
								captureCommitPhaseError(lastEffect, nearestMountedAncestor, error);
							}
						}
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitClassCallbacks(finishedWork) {
		var updateQueue = finishedWork.updateQueue;
		if (null !== updateQueue) {
			var instance = finishedWork.stateNode;
			try {
				commitCallbacks(updateQueue, instance);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
		instance.props = resolveClassComponentProps(current.type, current.memoizedProps);
		instance.state = current.memoizedState;
		try {
			instance.componentWillUnmount();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyAttachRef(current, nearestMountedAncestor) {
		try {
			var ref = current.ref;
			if (null !== ref) {
				switch (current.tag) {
					case 26:
					case 27:
					case 5:
						var instanceToUse = current.stateNode;
						break;
					case 30:
						var instance = current.stateNode, name = getViewTransitionName(current.memoizedProps, instance);
						if (null === instance.ref || instance.ref.name !== name) instance.ref = createViewTransitionInstance(name);
						instanceToUse = instance.ref;
						break;
					case 7:
						if (null === current.stateNode) {
							var fragmentInstance = new FragmentInstance(current);
							traverseVisibleInstancesAndTextInstances(current.child, !1, addFragmentHandleToFiber, fragmentInstance, void 0, void 0);
							current.stateNode = fragmentInstance;
						}
						instanceToUse = current.stateNode;
						break;
					default: instanceToUse = current.stateNode;
				}
				"function" === typeof ref ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
			}
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyDetachRef(current, nearestMountedAncestor) {
		var ref = current.ref, refCleanup = current.refCleanup;
		if (null !== ref) if ("function" === typeof refCleanup) try {
			refCleanup();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		} finally {
			current.refCleanup = null, current = current.alternate, null != current && (current.refCleanup = null);
		}
		else if ("function" === typeof ref) try {
			ref(null);
		} catch (error$148) {
			captureCommitPhaseError(current, nearestMountedAncestor, error$148);
		}
		else ref.current = null;
	}
	function commitNewChildToFragmentInstances(fiber, parentFragmentInstances) {
		if ((5 === fiber.tag || 27 === fiber.tag || 6 === fiber.tag) && null === fiber.alternate && null !== parentFragmentInstances) for (var i = 0; i < parentFragmentInstances.length; i++) commitNewChildToFragmentInstance(fiber.stateNode, parentFragmentInstances[i]);
	}
	function commitFragmentInstanceInsertionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && commitNewChildToFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function commitFragmentInstanceDeletionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && deleteChildFromFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function isFragmentInstanceHostBoundary(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 27 === fiber.tag;
	}
	function isFragmentInstanceParent(fiber) {
		return fiber && 7 === fiber.tag && null !== fiber.stateNode;
	}
	function commitHostMount(finishedWork) {
		var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
		try {
			a: switch (type) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					props.autoFocus && instance.focus();
					break a;
				case "img": props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHostUpdate(finishedWork, newProps, oldProps) {
		try {
			var domElement = finishedWork.stateNode;
			updateProperties(domElement, finishedWork.type, oldProps, newProps);
			domElement[internalPropsKey] = newProps;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function isHostParent(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 26 === fiber.tag || 27 === fiber.tag && isSingletonScope(fiber.type) || 4 === fiber.tag;
	}
	function getHostSibling(fiber) {
		a: for (;;) {
			for (; null === fiber.sibling;) {
				if (null === fiber.return || isHostParent(fiber.return)) return null;
				fiber = fiber.return;
			}
			fiber.sibling.return = fiber.return;
			for (fiber = fiber.sibling; 5 !== fiber.tag && 6 !== fiber.tag && 18 !== fiber.tag;) {
				if (27 === fiber.tag && isSingletonScope(fiber.type)) continue a;
				if (fiber.flags & 2) continue a;
				if (null === fiber.child || 4 === fiber.tag) continue a;
				else fiber.child.return = fiber, fiber = fiber.child;
			}
			if (!(fiber.flags & 2)) return fiber.stateNode;
		}
	}
	function insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? (9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent).insertBefore(tag, before) : (before = 9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent, before.appendChild(tag), parent = parent._reactRootContainer, null !== parent && void 0 !== parent || null !== before.onclick || (before.onclick = noop$1)), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode, before = null)), node = node.child, null !== node)) for (insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? parent.insertBefore(tag, before) : parent.appendChild(tag), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode)), node = node.child, null !== node)) for (insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function commitHostSingletonAcquisition(finishedWork) {
		var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
		try {
			for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length;) singleton.removeAttributeNode(attributes[0]);
			setInitialProperties(singleton, type, props);
			singleton[internalInstanceKey] = finishedWork;
			singleton[internalPropsKey] = props;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	var shouldStartViewTransition = !1;
	var appearingViewTransitions = null;
	function trackEnterViewTransitions(placement) {
		if (30 === placement.tag || 0 !== (placement.subtreeFlags & 33554432)) shouldStartViewTransition = !0;
	}
	var viewTransitionCancelableChildren = null;
	function pushViewTransitionCancelableScope() {
		var prevChildren = viewTransitionCancelableChildren;
		viewTransitionCancelableChildren = null;
		return prevChildren;
	}
	var viewTransitionHostInstanceIdx = 0;
	function applyViewTransitionToHostInstances(fiber, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		viewTransitionHostInstanceIdx = 0;
		return applyViewTransitionToHostInstancesRecursive(fiber.child, name, className, collectMeasurements, stopAtNestedViewTransitions);
	}
	function applyViewTransitionToHostInstancesRecursive(child, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== collectMeasurements) {
					var measurement = measureInstance(instance);
					collectMeasurements.push(measurement);
					measurement.view && (inViewport = !0);
				} else inViewport || measureInstance(instance).view && (inViewport = !0);
				shouldStartViewTransition = !0;
				applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? name : name + "_" + viewTransitionHostInstanceIdx, className);
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(child.child, name, className, collectMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function restoreViewTransitionOnHostInstances(child, stopAtNestedViewTransitions) {
		for (; null !== child;) {
			if (5 === child.tag) restoreViewTransitionName(child.stateNode, child.memoizedProps);
			else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || restoreViewTransitionOnHostInstances(child.child, stopAtNestedViewTransitions);
			child = child.sibling;
		}
	}
	function commitAppearingPairViewTransitions(placement) {
		if (0 !== (placement.subtreeFlags & 18874368)) for (placement = placement.child; null !== placement;) {
			if (22 !== placement.tag || null === placement.memoizedState) {
				if (commitAppearingPairViewTransitions(placement), 30 === placement.tag && 0 !== (placement.flags & 18874368) && placement.stateNode.paired) {
					var props = placement.memoizedProps;
					if (null == props.name || "auto" === props.name) throw Error(formatProdErrorMessage(544));
					var name = props.name;
					props = getViewTransitionClassName(props.default, props.share);
					"none" !== props && (applyViewTransitionToHostInstances(placement, name, props, null, !1) || restoreViewTransitionOnHostInstances(placement.child, !1));
				}
			}
			placement = placement.sibling;
		}
	}
	function commitEnterViewTransitions(placement, gesture) {
		if (30 === placement.tag) {
			var state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, state.paired ? props.share : props.enter);
			"none" !== className ? applyViewTransitionToHostInstances(placement, name, className, null, !1) ? (commitAppearingPairViewTransitions(placement), state.paired || gesture || scheduleViewTransitionEvent(placement, props.onEnter)) : restoreViewTransitionOnHostInstances(placement.child, !1) : commitAppearingPairViewTransitions(placement);
		} else if (0 !== (placement.subtreeFlags & 33554432)) for (placement = placement.child; null !== placement;) commitEnterViewTransitions(placement, gesture), placement = placement.sibling;
		else commitAppearingPairViewTransitions(placement);
	}
	function commitDeletedPairViewTransitions(deletion) {
		if (null !== appearingViewTransitions && 0 !== appearingViewTransitions.size) {
			var pairs = appearingViewTransitions;
			if (0 !== (deletion.subtreeFlags & 18874368)) for (deletion = deletion.child; null !== deletion;) {
				if (22 !== deletion.tag || null === deletion.memoizedState) {
					if (30 === deletion.tag && 0 !== (deletion.flags & 18874368)) {
						var props = deletion.memoizedProps, name = props.name;
						if (null != name && "auto" !== name) {
							var pair = pairs.get(name);
							if (void 0 !== pair) {
								var className = getViewTransitionClassName(props.default, props.share);
								"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, scheduleViewTransitionEvent(deletion, props.onShare)) : restoreViewTransitionOnHostInstances(deletion.child, !1));
								pairs.delete(name);
								if (0 === pairs.size) break;
							}
						}
					}
					commitDeletedPairViewTransitions(deletion);
				}
				deletion = deletion.sibling;
			}
		}
	}
	function commitExitViewTransitions(deletion) {
		if (30 === deletion.tag) {
			var props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = null !== appearingViewTransitions ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(props.default, void 0 !== pair ? props.share : props.exit);
			"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? void 0 !== pair ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, appearingViewTransitions.delete(name), scheduleViewTransitionEvent(deletion, props.onShare)) : scheduleViewTransitionEvent(deletion, props.onExit) : restoreViewTransitionOnHostInstances(deletion.child, !1));
			null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
		} else if (0 !== (deletion.subtreeFlags & 33554432)) for (deletion = deletion.child; null !== deletion;) commitExitViewTransitions(deletion), deletion = deletion.sibling;
		else null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
	}
	function commitNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, name = getViewTransitionName(props, changedParent.stateNode);
				props = getViewTransitionClassName(props.default, props.update);
				changedParent.flags &= -5;
				"none" !== props && applyViewTransitionToHostInstances(changedParent, name, props, changedParent.memoizedState = [], !1);
			} else 0 !== (changedParent.subtreeFlags & 33554432) && commitNestedViewTransitions(changedParent);
			changedParent = changedParent.sibling;
		}
	}
	function restorePairedViewTransitions(parent) {
		if (0 !== (parent.subtreeFlags & 18874368)) for (parent = parent.child; null !== parent;) {
			if (22 !== parent.tag || null === parent.memoizedState) {
				if (30 === parent.tag && 0 !== (parent.flags & 18874368)) {
					var instance = parent.stateNode;
					null !== instance.paired && (instance.paired = null, restoreViewTransitionOnHostInstances(parent.child, !1));
				}
				restorePairedViewTransitions(parent);
			}
			parent = parent.sibling;
		}
	}
	function restoreEnterOrExitViewTransitions(fiber) {
		if (30 === fiber.tag) fiber.stateNode.paired = null, restoreViewTransitionOnHostInstances(fiber.child, !1), restorePairedViewTransitions(fiber);
		else if (0 !== (fiber.subtreeFlags & 33554432)) for (fiber = fiber.child; null !== fiber;) restoreEnterOrExitViewTransitions(fiber), fiber = fiber.sibling;
		else restorePairedViewTransitions(fiber);
	}
	function restoreNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) 30 === changedParent.tag ? restoreViewTransitionOnHostInstances(changedParent.child, !1) : 0 !== (changedParent.subtreeFlags & 33554432) && restoreNestedViewTransitions(changedParent), changedParent = changedParent.sibling;
	}
	function measureViewTransitionHostInstancesRecursive(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== previousMeasurements && viewTransitionHostInstanceIdx < previousMeasurements.length) {
					var previousMeasurement = previousMeasurements[viewTransitionHostInstanceIdx], nextMeasurement = measureInstance(instance);
					if (previousMeasurement.view || nextMeasurement.view) inViewport = !0;
					var JSCompiler_temp;
					if (JSCompiler_temp = 0 === (parentViewTransition.flags & 4)) if (nextMeasurement.clip) JSCompiler_temp = !0;
					else {
						JSCompiler_temp = previousMeasurement.rect;
						var newRect = nextMeasurement.rect;
						JSCompiler_temp = JSCompiler_temp.y !== newRect.y || JSCompiler_temp.x !== newRect.x || JSCompiler_temp.height !== newRect.height || JSCompiler_temp.width !== newRect.width;
					}
					JSCompiler_temp && (parentViewTransition.flags |= 4);
					nextMeasurement.abs ? nextMeasurement = !previousMeasurement.abs : (previousMeasurement = previousMeasurement.rect, nextMeasurement = nextMeasurement.rect, nextMeasurement = previousMeasurement.height !== nextMeasurement.height || previousMeasurement.width !== nextMeasurement.width);
					nextMeasurement && (parentViewTransition.flags |= 32);
				} else parentViewTransition.flags |= 32;
				0 !== (parentViewTransition.flags & 4) && applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? newName : newName + "_" + viewTransitionHostInstanceIdx, className);
				inViewport && 0 !== (parentViewTransition.flags & 4) || (null === viewTransitionCancelableChildren && (viewTransitionCancelableChildren = []), viewTransitionCancelableChildren.push(instance, 0 === viewTransitionHostInstanceIdx ? oldName : oldName + "_" + viewTransitionHostInstanceIdx, child.memoizedProps));
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & 32 : measureViewTransitionHostInstancesRecursive(parentViewTransition, child.child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function measureNestedViewTransitions(changedParent, gesture) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, state = changedParent.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, props.update);
				if (gesture) {
					state = state.clones;
					var previousMeasurements = null === state ? null : state.map(measureClonedInstance);
				} else previousMeasurements = changedParent.memoizedState, changedParent.memoizedState = null;
				state = changedParent;
				var child = changedParent.child;
				viewTransitionHostInstanceIdx = 0;
				name = measureViewTransitionHostInstancesRecursive(state, child, name, name, className, previousMeasurements, !1);
				0 !== (changedParent.flags & 4) && name && (gesture || scheduleViewTransitionEvent(changedParent, props.onUpdate));
			} else 0 !== (changedParent.subtreeFlags & 33554432) && measureNestedViewTransitions(changedParent, gesture);
			changedParent = changedParent.sibling;
		}
	}
	var offscreenSubtreeIsHidden = !1;
	var offscreenSubtreeWasHidden = !1;
	var offscreenDirectParentIsHidden = !1;
	var needsFormReset = !1;
	var PossiblyWeakSet = "function" === typeof WeakSet ? WeakSet : Set;
	var nextEffect = null;
	var viewTransitionContextChanged = !1;
	var inUpdateViewTransition = !1;
	var rootViewTransitionAffected = !1;
	var rootViewTransitionNameCanceled = !1;
	function commitBeforeMutationEffects(root, firstChild, committedLanes) {
		root = root.containerInfo;
		eventsEnabled = _enabled;
		root = getActiveElementDeep(root);
		if (hasSelectionCapabilities(root)) {
			if ("selectionStart" in root) var JSCompiler_temp = {
				start: root.selectionStart,
				end: root.selectionEnd
			};
			else a: {
				JSCompiler_temp = (JSCompiler_temp = root.ownerDocument) && JSCompiler_temp.defaultView || window;
				var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
				if (selection && 0 !== selection.rangeCount) {
					JSCompiler_temp = selection.anchorNode;
					var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
					selection = selection.focusOffset;
					try {
						JSCompiler_temp.nodeType, focusNode.nodeType;
					} catch (e$21) {
						JSCompiler_temp = null;
						break a;
					}
					var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root, parentNode = null;
					b: for (;;) {
						for (var next;;) {
							node !== JSCompiler_temp || 0 !== anchorOffset && 3 !== node.nodeType || (start = length + anchorOffset);
							node !== focusNode || 0 !== selection && 3 !== node.nodeType || (end = length + selection);
							3 === node.nodeType && (length += node.nodeValue.length);
							if (null === (next = node.firstChild)) break;
							parentNode = node;
							node = next;
						}
						for (;;) {
							if (node === root) break b;
							parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
							parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
							if (null !== (next = node.nextSibling)) break;
							node = parentNode;
							parentNode = node.parentNode;
						}
						node = next;
					}
					JSCompiler_temp = -1 === start || -1 === end ? null : {
						start,
						end
					};
				} else JSCompiler_temp = null;
			}
			JSCompiler_temp = JSCompiler_temp || {
				start: 0,
				end: 0
			};
		} else JSCompiler_temp = null;
		selectionInformation = {
			focusedElem: root,
			selectionRange: JSCompiler_temp
		};
		_enabled = !1;
		committedLanes = (committedLanes & 335544064) === committedLanes;
		nextEffect = firstChild;
		for (firstChild = committedLanes ? 9270 : 1024; null !== nextEffect;) {
			root = nextEffect;
			if (committedLanes && (JSCompiler_temp = root.deletions, null !== JSCompiler_temp)) for (anchorOffset = 0; anchorOffset < JSCompiler_temp.length; anchorOffset++) committedLanes && commitExitViewTransitions(JSCompiler_temp[anchorOffset]);
			if (null === root.alternate && 0 !== (root.flags & 2)) committedLanes && trackEnterViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes);
			else {
				if (22 === root.tag) {
					if (JSCompiler_temp = root.alternate, null !== root.memoizedState) {
						null !== JSCompiler_temp && null === JSCompiler_temp.memoizedState && committedLanes && commitExitViewTransitions(JSCompiler_temp);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					} else if (null !== JSCompiler_temp && null !== JSCompiler_temp.memoizedState) {
						committedLanes && trackEnterViewTransitions(root);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					}
				}
				JSCompiler_temp = root.child;
				0 !== (root.subtreeFlags & firstChild) && null !== JSCompiler_temp ? (JSCompiler_temp.return = root, nextEffect = JSCompiler_temp) : (committedLanes && commitNestedViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes));
			}
		}
		appearingViewTransitions = null;
	}
	function commitBeforeMutationEffects_complete(isViewTransitionEligible$jscomp$0) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect, isViewTransitionEligible = isViewTransitionEligible$jscomp$0, current = fiber.alternate, flags = fiber.flags;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (0 !== (flags & 1024) && null !== current) {
						isViewTransitionEligible = void 0;
						flags = current.memoizedProps;
						current = current.memoizedState;
						var instance = fiber.stateNode;
						try {
							var resolvedPrevProps = resolveClassComponentProps(fiber.type, flags);
							isViewTransitionEligible = instance.getSnapshotBeforeUpdate(resolvedPrevProps, current);
							instance.__reactInternalSnapshotBeforeUpdate = isViewTransitionEligible;
						} catch (error) {
							captureCommitPhaseError(fiber, fiber.return, error);
						}
					}
					break;
				case 3:
					if (0 !== (flags & 1024)) {
						if (current = fiber.stateNode.containerInfo, isViewTransitionEligible = current.nodeType, 9 === isViewTransitionEligible) clearContainerSparingly(current);
						else if (1 === isViewTransitionEligible) switch (current.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								clearContainerSparingly(current);
								break;
							default: current.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					isViewTransitionEligible && null !== current && (isViewTransitionEligible = getViewTransitionName(current.memoizedProps, current.stateNode), flags = fiber.memoizedProps, flags = getViewTransitionClassName(flags.default, flags.update), "none" !== flags && applyViewTransitionToHostInstances(current, isViewTransitionEligible, flags, current.memoizedState = [], !0));
					break;
				default: if (0 !== (flags & 1024)) throw Error(formatProdErrorMessage(163));
			}
			current = fiber.sibling;
			if (null !== current) {
				current.return = fiber.return;
				nextEffect = current;
				break;
			}
			nextEffect = fiber.return;
		}
	}
	function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitHookEffectListMount(5, finishedWork);
				break;
			case 1:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 4) if (finishedRoot = finishedWork.stateNode, null === current) try {
					finishedRoot.componentDidMount();
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				else {
					var prevProps = resolveClassComponentProps(finishedWork.type, current.memoizedProps);
					current = current.memoizedState;
					try {
						finishedRoot.componentDidUpdate(prevProps, current, finishedRoot.__reactInternalSnapshotBeforeUpdate);
					} catch (error$146) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error$146);
					}
				}
				flags & 64 && commitClassCallbacks(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 64 && (finishedRoot = finishedWork.updateQueue, null !== finishedRoot)) {
					current = null;
					if (null !== finishedWork.child) switch (finishedWork.child.tag) {
						case 27:
						case 5:
							current = finishedWork.child.stateNode;
							break;
						case 1: current = finishedWork.child.stateNode;
					}
					try {
						commitCallbacks(finishedRoot, current);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 27: null === current && flags & 4 && commitHostSingletonAcquisition(finishedWork);
			case 26:
			case 5:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				null === current && flags & 4 && commitHostMount(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 12:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				break;
			case 31:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
				break;
			case 13:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
				flags & 64 && (finishedRoot = finishedWork.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot && (finishedWork = retryDehydratedSuspenseBoundary.bind(null, finishedWork), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
				break;
			case 22:
				flags = null !== finishedWork.memoizedState || offscreenSubtreeIsHidden;
				if (!flags) {
					var newOffscreenSubtreeWasHidden = null !== current && null !== current.memoizedState || offscreenSubtreeWasHidden;
					current = offscreenSubtreeIsHidden;
					prevProps = offscreenSubtreeWasHidden;
					offscreenSubtreeIsHidden = flags;
					(offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden) && !prevProps ? (flags = 2, 0 !== (finishedWork.subtreeFlags & 8772) && (flags |= 1), recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, flags)) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
					offscreenSubtreeIsHidden = current;
					offscreenSubtreeWasHidden = prevProps;
				}
				break;
			case 30:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 7: flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
			default: recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
		}
	}
	function hideOrUnhideAllChildren(parentFiber, isHidden) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) hideOrUnhideAllChildrenOnFiber(parentFiber, isHidden), parentFiber = parentFiber.sibling;
	}
	function hideOrUnhideAllChildrenOnFiber(fiber, isHidden) {
		switch (fiber.tag) {
			case 5:
			case 26:
				try {
					var instance = fiber.stateNode;
					if (isHidden) {
						var style = instance.style;
						"function" === typeof style.setProperty ? style.setProperty("display", "none", "important") : style.display = "none";
					} else {
						var instance$jscomp$0 = fiber.stateNode, styleProp = fiber.memoizedProps.style, display = void 0 !== styleProp && null !== styleProp && styleProp.hasOwnProperty("display") ? styleProp.display : null;
						instance$jscomp$0.style.display = null == display || "boolean" === typeof display ? "" : ("" + display).trim();
					}
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				hideOrUnhideNearestPortals(fiber, isHidden);
				break;
			case 6:
				try {
					fiber.stateNode.nodeValue = isHidden ? "" : fiber.memoizedProps, viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 18:
				try {
					var instance$jscomp$1 = fiber.stateNode;
					isHidden ? hideOrUnhideDehydratedBoundary(instance$jscomp$1, !0) : hideOrUnhideDehydratedBoundary(fiber.stateNode, !1);
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 22:
			case 23:
				null === fiber.memoizedState && hideOrUnhideAllChildren(fiber, isHidden);
				break;
			default: hideOrUnhideAllChildren(fiber, isHidden);
		}
	}
	function hideOrUnhideNearestPortals(parentFiber, isHidden$jscomp$0) {
		if (parentFiber.subtreeFlags & 67108864) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			a: {
				var fiber = parentFiber, isHidden = isHidden$jscomp$0;
				switch (fiber.tag) {
					case 4:
						hideOrUnhideAllChildrenOnFiber(fiber, isHidden);
						break a;
					case 22:
						null === fiber.memoizedState && hideOrUnhideNearestPortals(fiber, isHidden);
						break a;
					default: hideOrUnhideNearestPortals(fiber, isHidden);
				}
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function detachFiberAfterEffects(fiber) {
		var alternate = fiber.alternate;
		null !== alternate && (fiber.alternate = null, detachFiberAfterEffects(alternate));
		fiber.child = null;
		fiber.deletions = null;
		fiber.sibling = null;
		5 === fiber.tag && (alternate = fiber.stateNode, null !== alternate && detachDeletedInstance(alternate));
		fiber.stateNode = null;
		fiber.return = null;
		fiber.dependencies = null;
		fiber.memoizedProps = null;
		fiber.memoizedState = null;
		fiber.pendingProps = null;
		fiber.stateNode = null;
		fiber.updateQueue = null;
	}
	var hostParent = null;
	var hostParentIsContainer = !1;
	function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
		for (parent = parent.child; null !== parent;) commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
	}
	function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
		if (injectedHook && "function" === typeof injectedHook.onCommitFiberUnmount) try {
			injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
		} catch (err) {}
		switch (deletedFiber.tag) {
			case 26:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && !offscreenSubtreeWasHidden && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
				break;
			case 27:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				commitFragmentInstanceDeletionEffects(deletedFiber);
				var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
				isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = !1);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				releaseSingletonInstance(deletedFiber.stateNode, deletedFiber.type, deletedFiber.memoizedProps);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 5: offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
			case 6:
				6 === deletedFiber.tag && commitFragmentInstanceDeletionEffects(deletedFiber);
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = null;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				if (null !== hostParent) if (hostParentIsContainer) try {
					(9 === hostParent.nodeType ? hostParent.body : "HTML" === hostParent.nodeName ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				else try {
					hostParent.removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				break;
			case 18:
				null !== hostParent && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, deletedFiber.stateNode), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
				break;
			case 4:
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = deletedFiber.stateNode.containerInfo;
				hostParentIsContainer = !0;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
				offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 1:
				offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, "function" === typeof prevHostParent.componentWillUnmount && safelyCallComponentWillUnmount(deletedFiber, nearestMountedAncestor, prevHostParent));
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 21:
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 22:
				offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || null !== deletedFiber.memoizedState;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				offscreenSubtreeWasHidden = prevHostParent;
				break;
			case 30:
				safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 7:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			default: recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
		}
	}
	function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot))) {
			finishedRoot = finishedRoot.dehydrated;
			try {
				retryIfBlockedOn(finishedRoot);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot)))) try {
			retryIfBlockedOn(finishedRoot);
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function getRetryCache(finishedWork) {
		switch (finishedWork.tag) {
			case 31:
			case 13:
			case 19:
				var retryCache = finishedWork.stateNode;
				null === retryCache && (retryCache = finishedWork.stateNode = new PossiblyWeakSet());
				return retryCache;
			case 22: return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, null === retryCache && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
			default: throw Error(formatProdErrorMessage(435, finishedWork.tag));
		}
	}
	function attachSuspenseRetryListeners(finishedWork, wakeables) {
		var retryCache = getRetryCache(finishedWork);
		wakeables.forEach(function(wakeable) {
			if (!retryCache.has(wakeable)) {
				retryCache.add(wakeable);
				var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
				wakeable.then(retry, retry);
			}
		});
	}
	function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber, lanes) {
		var deletions = parentFiber.deletions;
		if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
			var childToDelete = deletions[i], root = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
			a: for (; null !== parent;) {
				switch (parent.tag) {
					case 27:
						if (isSingletonScope(parent.type)) {
							hostParent = parent.stateNode;
							hostParentIsContainer = !1;
							break a;
						}
						break;
					case 5:
						hostParent = parent.stateNode;
						hostParentIsContainer = !1;
						break a;
					case 3:
					case 4:
						hostParent = parent.stateNode.containerInfo;
						hostParentIsContainer = !0;
						break a;
				}
				parent = parent.return;
			}
			if (null === hostParent) throw Error(formatProdErrorMessage(160));
			commitDeletionEffectsOnFiber(root, returnFiber, childToDelete);
			hostParent = null;
			hostParentIsContainer = !1;
			root = childToDelete.alternate;
			null !== root && (root.return = null);
			childToDelete.return = null;
		}
		if (parentFiber.subtreeFlags & 13886) for (parentFiber = parentFiber.child; null !== parentFiber;) commitMutationEffectsOnFiber(parentFiber, root$jscomp$0, lanes), parentFiber = parentFiber.sibling;
	}
	var currentHoistableRoot = null;
	function commitMutationEffectsOnFiber(finishedWork, root, lanes) {
		var current = finishedWork.alternate, flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (flags & 4 && (current = finishedWork.updateQueue, current = null !== current ? current.events : null, null !== current)) for (var ii = 0; ii < current.length; ii++) {
					var _eventPayloads$ii2 = current[ii];
					_eventPayloads$ii2.ref.impl = _eventPayloads$ii2.nextImpl;
				}
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
				break;
			case 1:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, null !== finishedWork && (root = finishedWork.callbacks, null !== root && (lanes = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = null === lanes ? root : lanes.concat(root))));
				break;
			case 26:
				ii = currentHoistableRoot;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (flags & 4) if (flags = null !== current ? current.memoizedState : null, lanes = finishedWork.memoizedState, null === current) if (null === lanes) if (null === finishedWork.stateNode) if (offscreenSubtreeIsHidden) finishedWork.stateNode = createHoistableInstance(finishedWork.type, finishedWork.memoizedProps, root.containerInfo, finishedWork);
				else {
					a: {
						root = finishedWork.type;
						lanes = finishedWork.memoizedProps;
						flags = ii.ownerDocument || ii;
						b: switch (root) {
							case "title":
								current = flags.getElementsByTagName("title")[0];
								if (!current || current[internalHoistableMarker] || current[internalInstanceKey] || "http://www.w3.org/2000/svg" === current.namespaceURI || current.hasAttribute("itemprop")) current = flags.createElement(root), flags.head.insertBefore(current, flags.querySelector("head > title"));
								setInitialProperties(current, root, lanes);
								current[internalInstanceKey] = finishedWork;
								markNodeAsHoistable(current);
								root = current;
								break a;
							case "link":
								if (ii = getHydratableHoistableCache("link", "href", flags).get(root + (lanes.href || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("href") === (null == lanes.href || "" === lanes.href ? null : lanes.href) && current.getAttribute("rel") === (null == lanes.rel ? null : lanes.rel) && current.getAttribute("title") === (null == lanes.title ? null : lanes.title) && current.getAttribute("crossorigin") === (null == lanes.crossOrigin ? null : lanes.crossOrigin)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							case "meta":
								if (ii = getHydratableHoistableCache("meta", "content", flags).get(root + (lanes.content || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("content") === (null == lanes.content ? null : "" + lanes.content) && current.getAttribute("name") === (null == lanes.name ? null : lanes.name) && current.getAttribute("property") === (null == lanes.property ? null : lanes.property) && current.getAttribute("http-equiv") === (null == lanes.httpEquiv ? null : lanes.httpEquiv) && current.getAttribute("charset") === (null == lanes.charSet ? null : lanes.charSet)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							default: throw Error(formatProdErrorMessage(468, root));
						}
						current[internalInstanceKey] = finishedWork;
						markNodeAsHoistable(current);
						root = current;
					}
					finishedWork.stateNode = root;
				}
				else offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode);
				else finishedWork.stateNode = acquireResource(ii, lanes, finishedWork.memoizedProps);
				else flags !== lanes ? (null === flags ? (root = current.stateNode, null === root || offscreenSubtreeWasHidden || root.parentNode.removeChild(root)) : flags.count--, null === lanes ? offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode) : acquireResource(ii, lanes, finishedWork.memoizedProps)) : null === lanes && null !== finishedWork.stateNode && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 27:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				null !== current && flags & 4 && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 5:
				ii = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = !1;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenDirectParentIsHidden = ii;
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (finishedWork.flags & 32) {
					root = finishedWork.stateNode;
					try {
						setTextContent(root, ""), viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				flags & 4 && null != finishedWork.stateNode && (root = finishedWork.memoizedProps, commitHostUpdate(finishedWork, root, null !== current ? current.memoizedProps : root));
				flags & 1024 && (needsFormReset = !0);
				break;
			case 6:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				if (flags & 4) {
					if (null === finishedWork.stateNode) throw Error(formatProdErrorMessage(162));
					root = finishedWork.memoizedProps;
					lanes = finishedWork.stateNode;
					try {
						lanes.nodeValue = root, viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 3:
				viewTransitionMutationContext = !1;
				tagCaches = null;
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(root.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				currentHoistableRoot = ii;
				commitReconciliationEffects(finishedWork);
				if (flags & 4 && null !== current && current.memoizedState.isDehydrated) try {
					retryIfBlockedOn(root.containerInfo);
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				needsFormReset && (needsFormReset = !1, recursivelyResetForms(finishedWork));
				viewTransitionMutationContext = !1;
				break;
			case 4:
				flags = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = offscreenSubtreeIsHidden;
				current = pushMutationContext();
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(finishedWork.stateNode.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				currentHoistableRoot = ii;
				viewTransitionMutationContext && inUpdateViewTransition && (rootViewTransitionAffected = !0);
				viewTransitionMutationContext = current;
				offscreenDirectParentIsHidden = flags;
				break;
			case 12:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				break;
			case 31:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 13:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				finishedWork.child.flags & 8192 && null !== finishedWork.memoizedState !== (null !== current && null !== current.memoizedState) && (globalMostRecentFallbackTime = now());
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 22:
				ii = null !== finishedWork.memoizedState;
				_eventPayloads$ii2 = null !== current && null !== current.memoizedState;
				var prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden, prevOffscreenDirectParentIsHidden$166 = offscreenDirectParentIsHidden;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || ii;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166 || ii;
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || _eventPayloads$ii2;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
				commitReconciliationEffects(finishedWork);
				flags & 8192 && (root = finishedWork.stateNode, root._visibility = ii ? root._visibility & -2 : root._visibility | 1, !ii || null === current || _eventPayloads$ii2 || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || (root = _eventPayloads$ii2 || offscreenSubtreeWasHidden, lanes = offscreenSubtreeIsHidden, current = offscreenSubtreeWasHidden, offscreenSubtreeIsHidden = ii || offscreenSubtreeIsHidden, offscreenSubtreeWasHidden = root, recursivelyTraverseDisappearLayoutEffects(finishedWork, 2), offscreenSubtreeIsHidden = lanes, offscreenSubtreeWasHidden = current), !ii && offscreenDirectParentIsHidden || hideOrUnhideAllChildren(finishedWork, ii));
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (lanes = root.retryQueue, null !== lanes && (root.retryQueue = null, attachSuspenseRetryListeners(finishedWork, lanes))));
				break;
			case 19:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 30:
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags = pushMutationContext();
				ii = inUpdateViewTransition;
				_eventPayloads$ii2 = (lanes & 335544064) === lanes;
				prevOffscreenSubtreeIsHidden = finishedWork.memoizedProps;
				inUpdateViewTransition = _eventPayloads$ii2 && "none" !== getViewTransitionClassName(prevOffscreenSubtreeIsHidden.default, prevOffscreenSubtreeIsHidden.update);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				_eventPayloads$ii2 && null !== current && viewTransitionMutationContext && (finishedWork.flags |= 4);
				inUpdateViewTransition = ii;
				viewTransitionMutationContext = flags;
				break;
			case 21: break;
			case 7: flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return)), current && null !== current.stateNode && (current.stateNode._fragmentFiber = finishedWork);
			default: recursivelyTraverseMutationEffects(root, finishedWork, lanes), commitReconciliationEffects(finishedWork);
		}
	}
	function commitReconciliationEffects(finishedWork) {
		var flags = finishedWork.flags;
		if (flags & 2) {
			try {
				for (var hostParentFiber, parentFiber = finishedWork.return; null !== parentFiber;) {
					if (isHostParent(parentFiber)) {
						hostParentFiber = parentFiber;
						break;
					}
					parentFiber = parentFiber.return;
				}
				parentFiber = null;
				for (var parent = finishedWork.return; null !== parent;) {
					if (isFragmentInstanceParent(parent)) {
						var fragmentInstance = parent.stateNode;
						null === parentFiber ? parentFiber = [fragmentInstance] : parentFiber.push(fragmentInstance);
					}
					if (isFragmentInstanceHostBoundary(parent)) break;
					parent = parent.return;
				}
				var JSCompiler_inline_result = parentFiber;
				if (null == hostParentFiber) throw Error(formatProdErrorMessage(160));
				switch (hostParentFiber.tag) {
					case 27:
						var parent$jscomp$0 = hostParentFiber.stateNode;
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$jscomp$0, JSCompiler_inline_result);
						break;
					case 5:
						var parent$149 = hostParentFiber.stateNode;
						hostParentFiber.flags & 32 && (setTextContent(parent$149, ""), hostParentFiber.flags &= -33);
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$149, JSCompiler_inline_result);
						break;
					case 3:
					case 4:
						var parent$151 = hostParentFiber.stateNode.containerInfo;
						insertOrAppendPlacementNodeIntoContainer(finishedWork, getHostSibling(finishedWork), parent$151, JSCompiler_inline_result);
						break;
					default: throw Error(formatProdErrorMessage(161));
				}
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
			finishedWork.flags &= -3;
		}
		flags & 4096 && (finishedWork.flags &= -4097);
	}
	function recursivelyResetForms(parentFiber) {
		if (parentFiber.subtreeFlags & 1024) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var fiber = parentFiber;
			recursivelyResetForms(fiber);
			5 === fiber.tag && fiber.flags & 1024 && (fiber = fiber.stateNode, _enabled = !0, fiber.reset(), _enabled = !1);
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAfterMutationEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 9270) for (parentFiber = parentFiber.child; null !== parentFiber;) commitAfterMutationEffectsOnFiber(parentFiber, root), parentFiber = parentFiber.sibling;
		else measureNestedViewTransitions(parentFiber, !1);
	}
	function commitAfterMutationEffectsOnFiber(finishedWork, root) {
		var current = finishedWork.alternate;
		if (null === current) commitEnterViewTransitions(finishedWork, !1);
		else switch (finishedWork.tag) {
			case 3:
				rootViewTransitionNameCanceled = viewTransitionContextChanged = !1;
				pushViewTransitionCancelableScope();
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				if (!viewTransitionContextChanged && !rootViewTransitionAffected) {
					finishedWork = viewTransitionCancelableChildren;
					if (null !== finishedWork) for (var i = 0; i < finishedWork.length; i += 3) {
						current = finishedWork[i];
						var oldName = finishedWork[i + 1];
						restoreViewTransitionName(current, finishedWork[i + 2]);
						current = current.ownerDocument.documentElement;
						null !== current && current.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + oldName + ")"
						});
					}
					finishedWork = root.containerInfo;
					finishedWork = 9 === finishedWork.nodeType ? finishedWork.documentElement : finishedWork.ownerDocument.documentElement;
					null !== finishedWork && "" === finishedWork.style.viewTransitionName && (finishedWork.style.viewTransitionName = "none", finishedWork.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), finishedWork.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					}));
					rootViewTransitionNameCanceled = !0;
				}
				viewTransitionCancelableChildren = null;
				break;
			case 5:
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				break;
			case 4:
				i = viewTransitionContextChanged;
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (rootViewTransitionAffected = !0);
				viewTransitionContextChanged = i;
				break;
			case 22:
				null === finishedWork.memoizedState && (null !== current.memoizedState ? commitEnterViewTransitions(finishedWork, !1) : recursivelyTraverseAfterMutationEffects(root, finishedWork));
				break;
			case 30:
				i = viewTransitionContextChanged;
				oldName = pushViewTransitionCancelableScope();
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (finishedWork.flags |= 4);
				var props = finishedWork.memoizedProps, state = finishedWork.stateNode;
				root = getViewTransitionName(props, state);
				state = getViewTransitionName(current.memoizedProps, state);
				var className = getViewTransitionClassName(props.default, props.update);
				"none" === className ? root = !1 : (props = current.memoizedState, current.memoizedState = null, current = finishedWork.child, viewTransitionHostInstanceIdx = 0, root = measureViewTransitionHostInstancesRecursive(finishedWork, current, root, state, className, props, !0), viewTransitionHostInstanceIdx !== (null === props ? 0 : props.length) && (finishedWork.flags |= 32));
				0 !== (finishedWork.flags & 4) && root ? (scheduleViewTransitionEvent(finishedWork, finishedWork.memoizedProps.onUpdate), viewTransitionCancelableChildren = oldName) : null !== oldName && (oldName.push.apply(oldName, viewTransitionCancelableChildren), viewTransitionCancelableChildren = oldName);
				viewTransitionContextChanged = 0 !== (finishedWork.flags & 32) ? !0 : i;
				break;
			default: recursivelyTraverseAfterMutationEffects(root, finishedWork);
		}
	}
	function recursivelyTraverseLayoutEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 8772) for (parentFiber = parentFiber.child; null !== parentFiber;) commitLayoutEffectOnFiber(root, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
	}
	function recursivelyTraverseDisappearLayoutEffects(parentFiber, layoutEffectTraversalFlags$jscomp$0) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedWork = parentFiber, layoutEffectTraversalFlags = layoutEffectTraversalFlags$jscomp$0;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 1:
					safelyDetachRef(finishedWork, finishedWork.return);
					var instance = finishedWork.stateNode;
					"function" === typeof instance.componentWillUnmount && safelyCallComponentWillUnmount(finishedWork, finishedWork.return, instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && releaseSingletonInstance(finishedWork.stateNode, finishedWork.type, finishedWork.memoizedProps);
				case 5:
					safelyDetachRef(finishedWork, finishedWork.return);
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceDeletionEffects(finishedWork);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 6:
					commitFragmentInstanceDeletionEffects(finishedWork);
					break;
				case 26:
					safelyDetachRef(finishedWork, finishedWork.return);
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeWasHidden || instance.parentNode.removeChild(instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 30:
					safelyDetachRef(finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 7: safelyDetachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, layoutEffectTraversalFlags) {
		layoutEffectTraversalFlags = 0 !== (parentFiber.subtreeFlags & 8772) ? layoutEffectTraversalFlags : layoutEffectTraversalFlags & -2;
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags, includeWorkInProgressEffects = 0 !== (layoutEffectTraversalFlags & 1);
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					commitHookEffectListMount(4, finishedWork);
					break;
				case 1:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					current = finishedWork;
					finishedRoot = current.stateNode;
					if ("function" === typeof finishedRoot.componentDidMount) try {
						finishedRoot.componentDidMount();
					} catch (error) {
						captureCommitPhaseError(current, current.return, error);
					}
					current = finishedWork;
					finishedRoot = current.updateQueue;
					if (null !== finishedRoot) {
						var instance = current.stateNode;
						try {
							var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
							if (null !== hiddenCallbacks) for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++) callCallback(hiddenCallbacks[finishedRoot], instance);
						} catch (error) {
							captureCommitPhaseError(current, current.return, error);
						}
					}
					includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && commitHostSingletonAcquisition(finishedWork);
				case 5:
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceInsertionEffects(finishedWork);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 6:
					commitFragmentInstanceInsertionEffects(finishedWork);
					break;
				case 26:
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeIsHidden || mountHoistable(getHoistableRoot(instance.ownerDocument), finishedWork.type, instance);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 12:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					break;
				case 31:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 13:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 30:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 7: safelyAttachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitOffscreenPassiveMountEffects(current, finishedWork) {
		var previousCache = null;
		null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (previousCache = current.memoizedState.cachePool.pool);
		current = null;
		null !== finishedWork.memoizedState && null !== finishedWork.memoizedState.cachePool && (current = finishedWork.memoizedState.cachePool.pool);
		current !== previousCache && (null != current && current.refCount++, null != previousCache && releaseCache(previousCache));
	}
	function commitCachePassiveMountEffect(current, finishedWork) {
		current = null;
		null !== finishedWork.alternate && (current = finishedWork.alternate.memoizedState.cache);
		finishedWork = finishedWork.memoizedState.cache;
		finishedWork !== current && (finishedWork.refCount++, null != current && releaseCache(current));
	}
	function recursivelyTraversePassiveMountEffects(root, parentFiber, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		if (parentFiber.subtreeFlags & (isViewTransitionEligible ? 10262 : 10256)) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveMountOnFiber(root, parentFiber, committedLanes, committedTransitions), parentFiber = parentFiber.sibling;
		else isViewTransitionEligible && restoreNestedViewTransitions(parentFiber);
	}
	function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		isViewTransitionEligible && null === finishedWork.alternate && null !== finishedWork.return && null !== finishedWork.return.alternate && restoreEnterOrExitViewTransitions(finishedWork);
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitHookEffectListMount(9, finishedWork);
				break;
			case 1:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 3:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				isViewTransitionEligible && rootViewTransitionNameCanceled && (finishedRoot = finishedRoot.containerInfo, finishedRoot = 9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, "root" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""), finishedRoot = finishedRoot.ownerDocument.documentElement, null !== finishedRoot && "none" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""));
				flags & 2048 && (flags = null, null !== finishedWork.alternate && (flags = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== flags && (finishedWork.refCount++, null != flags && releaseCache(flags)));
				break;
			case 12:
				if (flags & 2048) {
					recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
					flags = finishedWork.stateNode;
					try {
						var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
						"function" === typeof onPostCommit && onPostCommit(id, null === finishedWork.alternate ? "mount" : "update", flags.passiveEffectDuration, -0);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				} else recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 31:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 13:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 23: break;
			case 22:
				_finishedWork$memoize2 = finishedWork.stateNode;
				id = finishedWork.alternate;
				null !== finishedWork.memoizedState ? (isViewTransitionEligible && null !== id && null === id.memoizedState && restoreEnterOrExitViewTransitions(id), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork)) : (isViewTransitionEligible && null !== id && null !== id.memoizedState && restoreEnterOrExitViewTransitions(finishedWork), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, 0 !== (finishedWork.subtreeFlags & 10256) || !1)));
				flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
				break;
			case 24:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
				break;
			case 30:
				isViewTransitionEligible && (flags = finishedWork.alternate, null !== flags && (restoreViewTransitionOnHostInstances(flags.child, !0), restoreViewTransitionOnHostInstances(finishedWork.child, !0)));
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			default: recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
		}
	}
	function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
		includeWorkInProgressEffects = includeWorkInProgressEffects && (0 !== (parentFiber.subtreeFlags & 10256) || !1);
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					commitHookEffectListMount(8, finishedWork);
					break;
				case 23: break;
				case 22:
					var instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects));
					includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 22:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	var suspenseyCommitFlag = 8192;
	function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
		if (parentFiber.subtreeFlags & suspenseyCommitFlag) for (parentFiber = parentFiber.child; null !== parentFiber;) accumulateSuspenseyCommitOnFiber(parentFiber, committedLanes, suspendedState), parentFiber = parentFiber.sibling;
	}
	function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
		switch (fiber.tag) {
			case 26:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (null !== fiber.memoizedState ? suspendResource(suspendedState, currentHoistableRoot, fiber.memoizedState, fiber.memoizedProps) : (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber)));
				break;
			case 5:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber));
				break;
			case 3:
			case 4:
				var previousHoistableRoot = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				currentHoistableRoot = previousHoistableRoot;
				break;
			case 22:
				null === fiber.memoizedState && (previousHoistableRoot = fiber.alternate, null !== previousHoistableRoot && null !== previousHoistableRoot.memoizedState ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState));
				break;
			case 30:
				if (0 !== (fiber.flags & suspenseyCommitFlag) && (previousHoistableRoot = fiber.memoizedProps.name, null != previousHoistableRoot && "auto" !== previousHoistableRoot)) {
					var state = fiber.stateNode;
					state.paired = null;
					null === appearingViewTransitions && (appearingViewTransitions = /* @__PURE__ */ new Map());
					appearingViewTransitions.set(previousHoistableRoot, state);
				}
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				break;
			default: recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
		}
	}
	function detachAlternateSiblings(parentFiber) {
		var previousFiber = parentFiber.alternate;
		if (null !== previousFiber && (parentFiber = previousFiber.child, null !== parentFiber)) {
			previousFiber.child = null;
			do
				previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
			while (null !== parentFiber);
		}
	}
	function recursivelyTraversePassiveUnmountEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
	}
	function commitPassiveUnmountOnFiber(finishedWork) {
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 12:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 22:
				var instance = finishedWork.stateNode;
				null !== finishedWork.memoizedState && instance._visibility & 2 && (null === finishedWork.return || 13 !== finishedWork.return.tag) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			default: recursivelyTraversePassiveUnmountEffects(finishedWork);
		}
	}
	function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			deletions = parentFiber;
			switch (deletions.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, deletions, deletions.return);
					recursivelyTraverseDisconnectPassiveEffects(deletions);
					break;
				case 22:
					i = deletions.stateNode;
					i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
					break;
				default: recursivelyTraverseDisconnectPassiveEffects(deletions);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
					break;
				case 23:
				case 22:
					if (null !== fiber.memoizedState && null !== fiber.memoizedState.cachePool) {
						var cache = fiber.memoizedState.cachePool.pool;
						null != cache && cache.refCount++;
					}
					break;
				case 24: releaseCache(fiber.memoizedState.cache);
			}
			cache = fiber.child;
			if (null !== cache) cache.return = fiber, nextEffect = cache;
			else a: for (fiber = deletedSubtreeRoot; null !== nextEffect;) {
				cache = nextEffect;
				var sibling = cache.sibling, returnFiber = cache.return;
				detachFiberAfterEffects(cache);
				if (cache === fiber) {
					nextEffect = null;
					break a;
				}
				if (null !== sibling) {
					sibling.return = returnFiber;
					nextEffect = sibling;
					break a;
				}
				nextEffect = returnFiber;
			}
		}
	}
	var DefaultAsyncDispatcher = {
		getCacheForType: function(resourceType) {
			var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
			void 0 === cacheForType && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
			return cacheForType;
		},
		cacheSignal: function() {
			return readContext(CacheContext).controller.signal;
		}
	};
	var PossiblyWeakMap = "function" === typeof WeakMap ? WeakMap : Map;
	var executionContext = 0;
	var workInProgressRoot = null;
	var workInProgress = null;
	var workInProgressRootRenderLanes = 0;
	var workInProgressSuspendedReason = 0;
	var workInProgressThrownValue = null;
	var workInProgressRootDidSkipSuspendedSiblings = !1;
	var workInProgressRootIsPrerendering = !1;
	var workInProgressRootDidAttachPingListener = !1;
	var entangledRenderLanes = 0;
	var workInProgressRootExitStatus = 0;
	var workInProgressRootSkippedLanes = 0;
	var workInProgressRootInterleavedUpdatedLanes = 0;
	var workInProgressRootPingedLanes = 0;
	var workInProgressDeferredLane = 0;
	var workInProgressSuspendedRetryLanes = 0;
	var workInProgressRootConcurrentErrors = null;
	var workInProgressRootRecoverableErrors = null;
	var workInProgressRootDidIncludeRecursiveRenderUpdate = !1;
	var globalMostRecentFallbackTime = 0;
	var globalMostRecentTransitionTime = 0;
	var workInProgressRootRenderTargetTime = 1e400;
	var workInProgressTransitions = null;
	var legacyErrorBoundariesThatAlreadyFailed = null;
	var pendingEffectsStatus = 0;
	var pendingEffectsRoot = null;
	var pendingFinishedWork = null;
	var pendingEffectsLanes = 0;
	var pendingEffectsRemainingLanes = 0;
	var pendingPassiveTransitions = null;
	var pendingRecoverableErrors = null;
	var pendingViewTransition = null;
	var pendingViewTransitionEvents = null;
	var pendingTransitionTypes = null;
	var nestedUpdateCount = 0;
	var rootWithNestedUpdates = null;
	function requestUpdateLane() {
		return 0 !== (executionContext & 2) && 0 !== workInProgressRootRenderLanes ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : null !== ReactSharedInternals.T ? requestTransitionLane() : resolveUpdatePriority();
	}
	function requestDeferredLane() {
		if (0 === workInProgressDeferredLane) if (0 === (workInProgressRootRenderLanes & 536870912) || isHydrating) {
			var lane = nextTransitionDeferredLane;
			nextTransitionDeferredLane <<= 1;
			0 === (nextTransitionDeferredLane & 3932160) && (nextTransitionDeferredLane = 262144);
			workInProgressDeferredLane = lane;
		} else workInProgressDeferredLane = 536870912;
		lane = suspenseHandlerStackCursor.current;
		null !== lane && (lane.flags |= 32);
		return workInProgressDeferredLane;
	}
	function scheduleViewTransitionEvent(fiber, callback) {
		if (null != callback) {
			var state = fiber.stateNode, instance = state.ref;
			null === instance && (instance = state.ref = createViewTransitionInstance(getViewTransitionName(fiber.memoizedProps, state)));
			null === pendingViewTransitionEvents && (pendingViewTransitionEvents = []);
			pendingViewTransitionEvents.push(callback.bind(null, instance));
		}
	}
	function scheduleUpdateOnFiber(root, fiber, lane) {
		if (root === workInProgressRoot && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) prepareFreshStack(root, 0), markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
		markRootUpdated$1(root, lane);
		if (0 === (executionContext & 2) || root !== workInProgressRoot) root === workInProgressRoot && (0 === (executionContext & 2) && (workInProgressRootInterleavedUpdatedLanes |= lane), 4 === workInProgressRootExitStatus && markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1)), ensureRootIsScheduled(root);
	}
	function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		var shouldTimeSlice = !forceSync && 0 === (lanes & 127) && 0 === (lanes & root$jscomp$0.expiredLanes) || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, !0), renderWasConcurrent = shouldTimeSlice;
		do {
			if (0 === exitStatus) {
				workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, !1);
				break;
			} else {
				forceSync = root$jscomp$0.current.alternate;
				if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
					exitStatus = renderRootSync(root$jscomp$0, lanes, !1);
					renderWasConcurrent = !1;
					continue;
				}
				if (2 === exitStatus) {
					renderWasConcurrent = lanes;
					if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent) var JSCompiler_inline_result = 0;
					else JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = 0 !== JSCompiler_inline_result ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
					if (0 !== JSCompiler_inline_result) {
						lanes = JSCompiler_inline_result;
						a: {
							var root = root$jscomp$0;
							exitStatus = workInProgressRootConcurrentErrors;
							var wasRootDehydrated = root.current.memoizedState.isDehydrated;
							wasRootDehydrated && (prepareFreshStack(root, JSCompiler_inline_result).flags |= 256);
							JSCompiler_inline_result = renderRootSync(root, JSCompiler_inline_result, !1);
							if (2 !== JSCompiler_inline_result && 6 !== JSCompiler_inline_result) {
								if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
									root.errorRecoveryDisabledLanes |= renderWasConcurrent;
									workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
									exitStatus = 4;
									break a;
								}
								renderWasConcurrent = workInProgressRootRecoverableErrors;
								workInProgressRootRecoverableErrors = exitStatus;
								null !== renderWasConcurrent && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, renderWasConcurrent));
							}
							exitStatus = JSCompiler_inline_result;
						}
						renderWasConcurrent = !1;
						if (2 !== exitStatus) continue;
					}
				}
				if (1 === exitStatus) {
					prepareFreshStack(root$jscomp$0, 0);
					markRootSuspended(root$jscomp$0, lanes, 0, !0);
					break;
				}
				a: {
					shouldTimeSlice = root$jscomp$0;
					renderWasConcurrent = exitStatus;
					switch (renderWasConcurrent) {
						case 0:
						case 1: throw Error(formatProdErrorMessage(345));
						case 4: if ((lanes & 4194048) !== lanes && (lanes & 62914560) !== lanes) break;
						case 6:
							markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
							break a;
						case 2:
							workInProgressRootRecoverableErrors = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(formatProdErrorMessage(329));
					}
					if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
						markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
						if (0 !== getNextLanes(shouldTimeSlice, 0, !0)) break a;
						pendingEffectsLanes = lanes;
						shouldTimeSlice.timeoutHandle = scheduleTimeout(completeRootWhenReady.bind(null, shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, "Throttled", -0, 0), exitStatus);
						break a;
					}
					completeRootWhenReady(shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, null, -0, 0);
				}
			}
			break;
		} while (1);
		ensureRootIsScheduled(root$jscomp$0);
	}
	function completeRootWhenReady(root, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
		root.timeoutHandle = -1;
		var subtreeFlags = finishedWork.subtreeFlags, isViewTransitionEligible = (lanes & 335544064) === lanes;
		suspendedCommitReason = null;
		if (isViewTransitionEligible || subtreeFlags & 8192 || 16785408 === (subtreeFlags & 16785408)) {
			if (suspendedCommitReason = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: noop$1
			}, appearingViewTransitions = null, accumulateSuspenseyCommitOnFiber(finishedWork, lanes, suspendedCommitReason), isViewTransitionEligible && (subtreeFlags = suspendedCommitReason, isViewTransitionEligible = root.containerInfo, isViewTransitionEligible = (9 === isViewTransitionEligible.nodeType ? isViewTransitionEligible : isViewTransitionEligible.ownerDocument).__reactViewTransition, null != isViewTransitionEligible && (subtreeFlags.count++, subtreeFlags.waitingForViewTransition = !0, subtreeFlags = onUnsuspend.bind(subtreeFlags), isViewTransitionEligible.finished.then(subtreeFlags, subtreeFlags))), subtreeFlags = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0, subtreeFlags = waitForCommitToBeReady(suspendedCommitReason, subtreeFlags), null !== subtreeFlags) {
				pendingEffectsLanes = lanes;
				root.cancelPendingCommit = subtreeFlags(completeRoot.bind(null, root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, null, completedRenderStartTime, completedRenderEndTime));
				markRootSuspended(root, lanes, spawnedLane, !didSkipSuspendedSiblings);
				return;
			}
		}
		completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason);
	}
	function isRenderConsistentWithExternalStores(finishedWork) {
		for (var node = finishedWork;;) {
			var tag = node.tag;
			if ((0 === tag || 11 === tag || 15 === tag) && node.flags & 16384 && (tag = node.updateQueue, null !== tag && (tag = tag.stores, null !== tag))) for (var i = 0; i < tag.length; i++) {
				var check = tag[i], getSnapshot = check.getSnapshot;
				check = check.value;
				try {
					if (!objectIs(getSnapshot(), check)) return !1;
				} catch (error) {
					return !1;
				}
			}
			tag = node.child;
			if (node.subtreeFlags & 16384 && null !== tag) tag.return = node, node = tag;
			else {
				if (node === finishedWork) break;
				for (; null === node.sibling;) {
					if (null === node.return || node.return === finishedWork) return !0;
					node = node.return;
				}
				node.sibling.return = node.return;
				node = node.sibling;
			}
		}
		return !0;
	}
	function markRootSuspended(root, suspendedLanes, spawnedLane, didAttemptEntireTree) {
		suspendedLanes = getEntangledLanes(root, suspendedLanes);
		suspendedLanes &= ~workInProgressRootPingedLanes;
		suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
		root.suspendedLanes |= suspendedLanes;
		root.pingedLanes &= ~suspendedLanes;
		didAttemptEntireTree && (root.warmLanes |= suspendedLanes);
		didAttemptEntireTree = root.expirationTimes;
		for (var lanes = suspendedLanes; 0 < lanes;) {
			var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
			didAttemptEntireTree[index$6] = -1;
			lanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, suspendedLanes);
	}
	function flushSyncWork$1() {
		return 0 === (executionContext & 6) ? (flushSyncWorkAcrossRoots_impl(0, !1), !1) : !0;
	}
	function resetWorkInProgressStack() {
		if (null !== workInProgress) {
			if (0 === workInProgressSuspendedReason) var interruptedWork = workInProgress.return;
			else interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
			for (; null !== interruptedWork;) unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
			workInProgress = null;
		}
	}
	function prepareFreshStack(root, lanes) {
		var timeoutHandle = root.timeoutHandle;
		-1 !== timeoutHandle && (root.timeoutHandle = -1, cancelTimeout(timeoutHandle));
		timeoutHandle = root.cancelPendingCommit;
		null !== timeoutHandle && (root.cancelPendingCommit = null, timeoutHandle());
		pendingEffectsLanes = 0;
		resetWorkInProgressStack();
		workInProgressRoot = root;
		workInProgress = timeoutHandle = createWorkInProgress(root.current, null);
		workInProgressRootRenderLanes = lanes;
		workInProgressSuspendedReason = 0;
		workInProgressThrownValue = null;
		workInProgressRootDidSkipSuspendedSiblings = !1;
		workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		workInProgressRootDidAttachPingListener = !1;
		workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
		workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
		workInProgressRootDidIncludeRecursiveRenderUpdate = !1;
		entangledRenderLanes = getEntangledLanes(root, lanes);
		finishQueueingConcurrentUpdates();
		return timeoutHandle;
	}
	function handleThrow(root, thrownValue) {
		currentlyRenderingFiber = null;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : null !== thrownValue && "object" === typeof thrownValue && "function" === typeof thrownValue.then ? 6 : 1;
		workInProgressThrownValue = thrownValue;
		null === workInProgress && (workInProgressRootExitStatus = 1, logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current)));
	}
	function shouldRemainOnPreviousScreen() {
		var handler = suspenseHandlerStackCursor.current;
		return null === handler ? !0 : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? null === shellBoundary ? !0 : !1 : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || 0 !== (workInProgressRootRenderLanes & 536870912) ? handler === shellBoundary : !1;
	}
	function pushDispatcher() {
		var prevDispatcher = ReactSharedInternals.H;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		return null === prevDispatcher ? ContextOnlyDispatcher : prevDispatcher;
	}
	function pushAsyncDispatcher() {
		var prevAsyncDispatcher = ReactSharedInternals.A;
		ReactSharedInternals.A = DefaultAsyncDispatcher;
		return prevAsyncDispatcher;
	}
	function renderDidSuspendDelayIfPossible() {
		workInProgressRootExitStatus = 4;
		workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && null !== suspenseHandlerStackCursor.current || (workInProgressRootIsPrerendering = !0);
		0 === (workInProgressRootSkippedLanes & 0x7ffffff) && 0 === (workInProgressRootInterleavedUpdatedLanes & 0x7ffffff) || null === workInProgressRoot || markRootSuspended(workInProgressRoot, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
	}
	function renderRootSync(root, lanes, shouldYieldForPrerendering) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		if (workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes) workInProgressTransitions = null, prepareFreshStack(root, lanes);
		lanes = !1;
		var exitStatus = workInProgressRootExitStatus;
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
					switch (workInProgressSuspendedReason) {
						case 8:
							resetWorkInProgressStack();
							exitStatus = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							null === suspenseHandlerStackCursor.current && (lanes = !0);
							var reason = workInProgressSuspendedReason;
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
							if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
								exitStatus = 0;
								break a;
							}
							break;
						default: reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
					}
				}
				workLoopSync();
				exitStatus = workInProgressRootExitStatus;
				break;
			} catch (thrownValue$184) {
				handleThrow(root, thrownValue$184);
			}
		while (1);
		lanes && root.shellSuspendCounter++;
		lastContextDependency = currentlyRenderingFiber$1 = null;
		executionContext = prevExecutionContext;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		null === workInProgress && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
		return exitStatus;
	}
	function workLoopSync() {
		for (; null !== workInProgress;) performUnitOfWork(workInProgress);
	}
	function renderRootConcurrent(root, lanes) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					lanes = workInProgress;
					var thrownValue = workInProgressThrownValue;
					b: switch (workInProgressSuspendedReason) {
						case 1:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 1);
							break;
						case 2:
						case 9:
							if (isThenableResolved(thrownValue)) {
								workInProgressSuspendedReason = 0;
								workInProgressThrownValue = null;
								replaySuspendedUnitOfWork(lanes);
								break;
							}
							lanes = function() {
								2 !== workInProgressSuspendedReason && 9 !== workInProgressSuspendedReason || workInProgressRoot !== root || (workInProgressSuspendedReason = 7);
								ensureRootIsScheduled(root);
							};
							thrownValue.then(lanes, lanes);
							break a;
						case 3:
							workInProgressSuspendedReason = 7;
							break a;
						case 4:
							workInProgressSuspendedReason = 5;
							break a;
						case 7:
							isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, lanes, thrownValue, 7));
							break;
						case 5:
							var resource = null;
							switch (workInProgress.tag) {
								case 26: resource = workInProgress.memoizedState;
								case 5:
								case 27:
									var hostFiber = workInProgress;
									if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
										workInProgressSuspendedReason = 0;
										workInProgressThrownValue = null;
										var sibling = hostFiber.sibling;
										if (null !== sibling) workInProgress = sibling;
										else {
											var returnFiber = hostFiber.return;
											null !== returnFiber ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
										}
										break b;
									}
							}
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 5);
							break;
						case 6:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 6);
							break;
						case 8:
							resetWorkInProgressStack();
							workInProgressRootExitStatus = 6;
							break a;
						default: throw Error(formatProdErrorMessage(462));
					}
				}
				workLoopConcurrentByScheduler();
				break;
			} catch (thrownValue$186) {
				handleThrow(root, thrownValue$186);
			}
		while (1);
		lastContextDependency = currentlyRenderingFiber$1 = null;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		executionContext = prevExecutionContext;
		if (null !== workInProgress) return 0;
		workInProgressRoot = null;
		workInProgressRootRenderLanes = 0;
		finishQueueingConcurrentUpdates();
		return workInProgressRootExitStatus;
	}
	function workLoopConcurrentByScheduler() {
		for (; null !== workInProgress && !shouldYield();) performUnitOfWork(workInProgress);
	}
	function performUnitOfWork(unitOfWork) {
		var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function replaySuspendedUnitOfWork(unitOfWork) {
		var next = unitOfWork;
		var current = next.alternate;
		switch (next.tag) {
			case 15:
			case 0:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type, void 0, workInProgressRootRenderLanes);
				break;
			case 11:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type.render, next.ref, workInProgressRootRenderLanes);
				break;
			case 5:
				resetHooksOnUnwind(next);
				var fiber = next;
				fiber === hydrationParentFiber && (isHydrating ? (popToNextHostParent(fiber), 5 === fiber.tag && null != fiber.stateNode && (nextHydratableInstance = fiber.stateNode)) : (popToNextHostParent(fiber), isHydrating = !0));
			default: unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
		}
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, suspendedReason) {
		lastContextDependency = currentlyRenderingFiber$1 = null;
		resetHooksOnUnwind(unitOfWork);
		thenableState$1 = null;
		thenableIndexCounter$1 = 0;
		var returnFiber = unitOfWork.return;
		try {
			if (throwException(root, returnFiber, unitOfWork, thrownValue, workInProgressRootRenderLanes)) {
				workInProgressRootExitStatus = 1;
				logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
				workInProgress = null;
				return;
			}
		} catch (error) {
			if (null !== returnFiber) throw workInProgress = returnFiber, error;
			workInProgressRootExitStatus = 1;
			logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
			workInProgress = null;
			return;
		}
		if (unitOfWork.flags & 32768) {
			if (isHydrating || 1 === suspendedReason) root = !0;
			else if (workInProgressRootIsPrerendering || 0 !== (workInProgressRootRenderLanes & 536870912)) root = !1;
			else if (workInProgressRootDidSkipSuspendedSiblings = root = !0, 2 === suspendedReason || 9 === suspendedReason || 3 === suspendedReason || 6 === suspendedReason) suspendedReason = suspenseHandlerStackCursor.current, null !== suspendedReason && 13 === suspendedReason.tag && (suspendedReason.flags |= 16384);
			unwindUnitOfWork(unitOfWork, root);
		} else completeUnitOfWork(unitOfWork);
	}
	function completeUnitOfWork(unitOfWork) {
		var completedWork = unitOfWork;
		do {
			if (0 !== (completedWork.flags & 32768)) {
				unwindUnitOfWork(completedWork, workInProgressRootDidSkipSuspendedSiblings);
				return;
			}
			unitOfWork = completedWork.return;
			var next = completeWork(completedWork.alternate, completedWork, entangledRenderLanes);
			if (null !== next) {
				workInProgress = next;
				return;
			}
			completedWork = completedWork.sibling;
			if (null !== completedWork) {
				workInProgress = completedWork;
				return;
			}
			workInProgress = completedWork = unitOfWork;
		} while (null !== completedWork);
		0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 5);
	}
	function unwindUnitOfWork(unitOfWork, skipSiblings) {
		do {
			var next = unwindWork(unitOfWork.alternate, unitOfWork);
			if (null !== next) {
				next.flags &= 32767;
				workInProgress = next;
				return;
			}
			next = unitOfWork.return;
			null !== next && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
			if (!skipSiblings && (unitOfWork = unitOfWork.sibling, null !== unitOfWork)) {
				workInProgress = unitOfWork;
				return;
			}
			workInProgress = unitOfWork = next;
		} while (null !== unitOfWork);
		workInProgressRootExitStatus = 6;
		workInProgress = null;
	}
	function completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedState) {
		root.cancelPendingCommit = null;
		do
			flushPendingEffects();
		while (0 !== pendingEffectsStatus);
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		if (null !== finishedWork) {
			if (finishedWork === root.current) throw Error(formatProdErrorMessage(177));
			root === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
			pendingFinishedWork = finishedWork;
			pendingEffectsRoot = root;
			pendingEffectsLanes = lanes;
			pendingPassiveTransitions = transitions;
			pendingRecoverableErrors = recoverableErrors;
			commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState);
		}
	}
	function commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState) {
		var remainingLanes = finishedWork.lanes | finishedWork.childLanes;
		pendingEffectsRemainingLanes = remainingLanes;
		remainingLanes |= concurrentlyUpdatedLanes;
		markRootFinished(root, lanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes);
		pendingViewTransitionEvents = null;
		(lanes & 335544064) === lanes ? (pendingTransitionTypes = claimQueuedTransitionTypes(root), spawnedLane = 10262) : (pendingTransitionTypes = null, spawnedLane = 10256);
		0 !== (finishedWork.subtreeFlags & spawnedLane) || 0 !== (finishedWork.flags & spawnedLane) ? (root.callbackNode = null, root.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
			flushPassiveEffects();
			return null;
		})) : (root.callbackNode = null, root.callbackPriority = 0);
		shouldStartViewTransition = !1;
		spawnedLane = 0 !== (finishedWork.flags & 13878);
		if (0 !== (finishedWork.subtreeFlags & 13878) || spawnedLane) {
			spawnedLane = ReactSharedInternals.T;
			ReactSharedInternals.T = null;
			updatedLanes = ReactDOMSharedInternals.p;
			ReactDOMSharedInternals.p = 2;
			suspendedRetryLanes = executionContext;
			executionContext |= 4;
			try {
				commitBeforeMutationEffects(root, finishedWork, lanes);
			} finally {
				executionContext = suspendedRetryLanes, ReactDOMSharedInternals.p = updatedLanes, ReactSharedInternals.T = spawnedLane;
			}
		}
		pendingEffectsStatus = 1;
		shouldStartViewTransition ? pendingViewTransition = startViewTransition(suspendedState, root.containerInfo, pendingTransitionTypes, flushMutationEffects, flushLayoutEffects, flushAfterMutationEffects, flushSpawnedWork, flushPassiveEffects, reportViewTransitionError, null, null) : (flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork());
	}
	function reportViewTransitionError(error) {
		if (0 !== pendingEffectsStatus) (0, pendingEffectsRoot.onRecoverableError)(error, { componentStack: null });
	}
	function flushAfterMutationEffects() {
		3 === pendingEffectsStatus && (pendingEffectsStatus = 0, commitAfterMutationEffectsOnFiber(pendingFinishedWork, pendingEffectsRoot), pendingEffectsStatus = 4);
	}
	function flushMutationEffects() {
		if (1 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, rootMutationHasEffect = 0 !== (finishedWork.flags & 13878);
			if (0 !== (finishedWork.subtreeFlags & 13878) || rootMutationHasEffect) {
				rootMutationHasEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					inUpdateViewTransition = rootViewTransitionAffected = !1;
					commitMutationEffectsOnFiber(finishedWork, root, lanes);
					lanes = selectionInformation;
					var curFocusedElem = getActiveElementDeep(root.containerInfo), priorFocusedElem = lanes.focusedElem, priorSelectionRange = lanes.selectionRange;
					if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(priorFocusedElem.ownerDocument.documentElement, priorFocusedElem)) {
						if (null !== priorSelectionRange && hasSelectionCapabilities(priorFocusedElem)) {
							var start = priorSelectionRange.start, end = priorSelectionRange.end;
							void 0 === end && (end = start);
							if ("selectionStart" in priorFocusedElem) priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(end, priorFocusedElem.value.length);
							else {
								var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
								if (win.getSelection) {
									var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = void 0 === priorSelectionRange.end ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
									!selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
									var startMarker = getNodeForCharacterOffset(priorFocusedElem, start$jscomp$0), endMarker = getNodeForCharacterOffset(priorFocusedElem, end$jscomp$0);
									if (startMarker && endMarker && (1 !== selection.rangeCount || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
										var range = doc.createRange();
										range.setStart(startMarker.node, startMarker.offset);
										selection.removeAllRanges();
										start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
									}
								}
							}
						}
						doc = [];
						for (selection = priorFocusedElem; selection = selection.parentNode;) 1 === selection.nodeType && doc.push({
							element: selection,
							left: selection.scrollLeft,
							top: selection.scrollTop
						});
						"function" === typeof priorFocusedElem.focus && priorFocusedElem.focus();
						for (priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
							var info = doc[priorFocusedElem];
							info.element.scrollLeft = info.left;
							info.element.scrollTop = info.top;
						}
					}
					_enabled = !!eventsEnabled;
					selectionInformation = eventsEnabled = null;
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
				}
			}
			root.current = finishedWork;
			pendingEffectsStatus = 2;
		}
	}
	function flushLayoutEffects() {
		if (2 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = 0 !== (finishedWork.flags & 8772);
			if (0 !== (finishedWork.subtreeFlags & 8772) || rootHasLayoutEffect) {
				rootHasLayoutEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					commitLayoutEffectOnFiber(root, finishedWork.alternate, finishedWork);
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
				}
			}
			pendingEffectsStatus = 3;
		}
	}
	function flushSpawnedWork() {
		if (4 === pendingEffectsStatus || 3 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var committedViewTransition = pendingViewTransition;
			pendingViewTransition = null;
			requestPaint();
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors, passiveSubtreeMask = (lanes & 335544064) === lanes ? 10262 : 10256;
			0 !== (finishedWork.subtreeFlags & passiveSubtreeMask) || 0 !== (finishedWork.flags & passiveSubtreeMask) ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root, root.pendingLanes));
			passiveSubtreeMask = root.pendingLanes;
			0 === passiveSubtreeMask && (legacyErrorBoundariesThatAlreadyFailed = null);
			lanesToEventPriority(lanes);
			finishedWork = finishedWork.stateNode;
			if (injectedHook && "function" === typeof injectedHook.onCommitFiberRoot) try {
				injectedHook.onCommitFiberRoot(rendererID, finishedWork, void 0, 128 === (finishedWork.current.flags & 128));
			} catch (err) {}
			if (null !== recoverableErrors) {
				finishedWork = ReactSharedInternals.T;
				passiveSubtreeMask = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				ReactSharedInternals.T = null;
				try {
					for (var onRecoverableError = root.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
						var recoverableError = recoverableErrors[i];
						onRecoverableError(recoverableError.value, { componentStack: recoverableError.stack });
					}
				} finally {
					ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = passiveSubtreeMask;
				}
			}
			recoverableErrors = pendingViewTransitionEvents;
			onRecoverableError = pendingTransitionTypes;
			pendingTransitionTypes = null;
			if (null !== recoverableErrors && (pendingViewTransitionEvents = null, null === onRecoverableError && (onRecoverableError = []), null !== committedViewTransition)) for (recoverableError = 0; recoverableError < recoverableErrors.length; recoverableError++) finishedWork = (0, recoverableErrors[recoverableError])(onRecoverableError), void 0 !== finishedWork && committedViewTransition.finished.finally(finishedWork);
			0 !== (pendingEffectsLanes & 3) && flushPendingEffects();
			ensureRootIsScheduled(root);
			passiveSubtreeMask = root.pendingLanes;
			0 !== (lanes & 261930) && 0 !== (passiveSubtreeMask & 42) ? root === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root) : (nestedUpdateCount = 0, rootWithNestedUpdates = null);
			flushSyncWorkAcrossRoots_impl(0, !1);
		}
	}
	function releaseRootPooledCache(root, remainingLanes) {
		0 === (root.pooledCacheLanes &= remainingLanes) && (remainingLanes = root.pooledCache, null != remainingLanes && (root.pooledCache = null, releaseCache(remainingLanes)));
	}
	function flushPendingEffects() {
		null !== pendingViewTransition && (pendingViewTransition.skipTransition(), pendingViewTransition = null);
		flushMutationEffects();
		flushLayoutEffects();
		flushSpawnedWork();
		return flushPassiveEffects();
	}
	function flushPassiveEffects() {
		if (5 !== pendingEffectsStatus) return !1;
		var root = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
		pendingEffectsRemainingLanes = 0;
		var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
			ReactSharedInternals.T = null;
			renderPriority = pendingPassiveTransitions;
			pendingPassiveTransitions = null;
			var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
			pendingEffectsStatus = 0;
			pendingFinishedWork = pendingEffectsRoot = null;
			pendingEffectsLanes = 0;
			if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(331));
			var prevExecutionContext = executionContext;
			executionContext |= 4;
			commitPassiveUnmountOnFiber(root$jscomp$0.current);
			commitPassiveMountOnFiber(root$jscomp$0, root$jscomp$0.current, lanes, renderPriority);
			executionContext = prevExecutionContext;
			flushSyncWorkAcrossRoots_impl(0, !1);
			if (injectedHook && "function" === typeof injectedHook.onPostCommitFiberRoot) try {
				injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
			} catch (err) {}
			return !0;
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root, remainingLanes);
		}
	}
	function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
		sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
		sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
		rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
		null !== rootFiber && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
	}
	function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
		if (3 === sourceFiber.tag) captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
		else for (; null !== nearestMountedAncestor;) {
			if (3 === nearestMountedAncestor.tag) {
				captureCommitPhaseErrorOnRoot(nearestMountedAncestor, sourceFiber, error);
				break;
			} else if (1 === nearestMountedAncestor.tag) {
				var instance = nearestMountedAncestor.stateNode;
				if ("function" === typeof nearestMountedAncestor.type.getDerivedStateFromError || "function" === typeof instance.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
					sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
					error = createClassErrorUpdate(2);
					instance = enqueueUpdate(nearestMountedAncestor, error, 2);
					null !== instance && (initializeClassErrorUpdate(error, instance, nearestMountedAncestor, sourceFiber), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
					break;
				}
			}
			nearestMountedAncestor = nearestMountedAncestor.return;
		}
	}
	function attachPingListener(root, wakeable, lanes) {
		var pingCache = root.pingCache;
		if (null === pingCache) {
			pingCache = root.pingCache = new PossiblyWeakMap();
			var threadIDs = /* @__PURE__ */ new Set();
			pingCache.set(wakeable, threadIDs);
		} else threadIDs = pingCache.get(wakeable), void 0 === threadIDs && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
		threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = !0, threadIDs.add(lanes), root = pingSuspendedRoot.bind(null, root, wakeable, lanes), wakeable.then(root, root));
	}
	function pingSuspendedRoot(root, wakeable, pingedLanes) {
		var pingCache = root.pingCache;
		null !== pingCache && pingCache.delete(wakeable);
		root.pingedLanes |= root.suspendedLanes & pingedLanes;
		root.warmLanes &= ~pingedLanes;
		workInProgressRoot === root && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (4 === workInProgressRootExitStatus || 3 === workInProgressRootExitStatus && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? 0 === (executionContext & 2) ? prepareFreshStack(root, 0) : workInProgressRootPingedLanes |= pingedLanes : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
		ensureRootIsScheduled(root);
	}
	function retryTimedOutBoundary(boundaryFiber, retryLane) {
		0 === retryLane && (retryLane = claimNextRetryLane());
		boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
		null !== boundaryFiber && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
	}
	function retryDehydratedSuspenseBoundary(boundaryFiber) {
		var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
		null !== suspenseState && (retryLane = suspenseState.retryLane);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function resolveRetryWakeable(boundaryFiber, wakeable) {
		var retryLane = 0;
		switch (boundaryFiber.tag) {
			case 31:
			case 13:
				var retryCache = boundaryFiber.stateNode;
				var suspenseState = boundaryFiber.memoizedState;
				null !== suspenseState && (retryLane = suspenseState.retryLane);
				break;
			case 19:
				retryCache = boundaryFiber.stateNode;
				break;
			case 22:
				retryCache = boundaryFiber.stateNode._retryCache;
				break;
			default: throw Error(formatProdErrorMessage(314));
		}
		null !== retryCache && retryCache.delete(wakeable);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function scheduleCallback$1(priorityLevel, callback) {
		return scheduleCallback$3(priorityLevel, callback);
	}
	var firstScheduledRoot = null;
	var lastScheduledRoot = null;
	var didScheduleMicrotask = !1;
	var mightHavePendingSyncWork = !1;
	var isFlushingWork = !1;
	var currentEventTransitionLane = 0;
	function ensureRootIsScheduled(root) {
		root !== lastScheduledRoot && null === root.next && (null === lastScheduledRoot ? firstScheduledRoot = lastScheduledRoot = root : lastScheduledRoot = lastScheduledRoot.next = root);
		mightHavePendingSyncWork = !0;
		didScheduleMicrotask || (didScheduleMicrotask = !0, scheduleImmediateRootScheduleTask());
	}
	function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
		if (!isFlushingWork && mightHavePendingSyncWork) {
			isFlushingWork = !0;
			do {
				var didPerformSomeWork = !1;
				for (var root$190 = firstScheduledRoot; null !== root$190;) {
					if (!onlyLegacy) if (0 !== syncTransitionLanes) {
						var pendingLanes = root$190.pendingLanes;
						if (0 === pendingLanes) var JSCompiler_inline_result = 0;
						else {
							var suspendedLanes = root$190.suspendedLanes, pingedLanes = root$190.pingedLanes;
							JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
							JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
							JSCompiler_inline_result = JSCompiler_inline_result & 0xc000095 ? JSCompiler_inline_result & 0xc000095 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
						}
						0 !== JSCompiler_inline_result && (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					} else JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(root$190, root$190 === workInProgressRoot ? JSCompiler_inline_result : 0, null !== root$190.cancelPendingCommit || -1 !== root$190.timeoutHandle), 0 === (JSCompiler_inline_result & 3) || checkIfRootIsPrerendering(root$190, JSCompiler_inline_result) || (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					root$190 = root$190.next;
				}
			} while (didPerformSomeWork);
			isFlushingWork = !1;
		}
	}
	function processRootScheduleInImmediateTask() {
		processRootScheduleInMicrotask();
	}
	function processRootScheduleInMicrotask() {
		mightHavePendingSyncWork = didScheduleMicrotask = !1;
		var syncTransitionLanes = 0;
		0 !== currentEventTransitionLane && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
		for (var currentTime = now(), prev = null, root = firstScheduledRoot; null !== root;) {
			var next = root.next, nextLanes = scheduleTaskForRootDuringMicrotask(root, currentTime);
			if (0 === nextLanes) root.next = null, null === prev ? firstScheduledRoot = next : prev.next = next, null === next && (lastScheduledRoot = prev);
			else if (prev = root, 0 !== syncTransitionLanes || 0 !== (nextLanes & 3)) mightHavePendingSyncWork = !0;
			root = next;
		}
		0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, !1);
		0 !== currentEventTransitionLane && (currentEventTransitionLane = 0);
	}
	function scheduleTaskForRootDuringMicrotask(root, currentTime) {
		for (var suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes, expirationTimes = root.expirationTimes, lanes = root.pendingLanes & -62914561; 0 < lanes;) {
			var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
			if (-1 === expirationTime) {
				if (0 === (lane & suspendedLanes) || 0 !== (lane & pingedLanes)) expirationTimes[index$5] = computeExpirationTime(lane, currentTime);
			} else expirationTime <= currentTime && (root.expiredLanes |= lane);
			lanes &= ~lane;
		}
		currentTime = workInProgressRoot;
		suspendedLanes = workInProgressRootRenderLanes;
		suspendedLanes = getNextLanes(root, root === currentTime ? suspendedLanes : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		pingedLanes = root.callbackNode;
		if (0 === suspendedLanes || root === currentTime && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) return null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes), root.callbackNode = null, root.callbackPriority = 0;
		if (0 === (suspendedLanes & 3) || checkIfRootIsPrerendering(root, suspendedLanes)) {
			currentTime = suspendedLanes & -suspendedLanes;
			if (currentTime === root.callbackPriority) return currentTime;
			null !== pingedLanes && cancelCallback$1(pingedLanes);
			switch (lanesToEventPriority(suspendedLanes)) {
				case 2:
				case 8:
					suspendedLanes = UserBlockingPriority;
					break;
				case 32:
					suspendedLanes = NormalPriority$1;
					break;
				case 268435456:
					suspendedLanes = IdlePriority;
					break;
				default: suspendedLanes = NormalPriority$1;
			}
			pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root);
			suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
			root.callbackPriority = currentTime;
			root.callbackNode = suspendedLanes;
			return currentTime;
		}
		null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes);
		root.callbackPriority = 2;
		root.callbackNode = null;
		return 2;
	}
	function performWorkOnRootViaSchedulerTask(root, didTimeout) {
		if (0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus) return root.callbackNode = null, root.callbackPriority = 0, null;
		var originalCallbackNode = root.callbackNode;
		if (flushPendingEffects() && root.callbackNode !== originalCallbackNode) return null;
		var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
		workInProgressRootRenderLanes$jscomp$0 = getNextLanes(root, root === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		if (0 === workInProgressRootRenderLanes$jscomp$0) return null;
		performWorkOnRoot(root, workInProgressRootRenderLanes$jscomp$0, didTimeout);
		scheduleTaskForRootDuringMicrotask(root, now());
		return null != root.callbackNode && root.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root) : null;
	}
	function performSyncWorkOnRoot(root, lanes) {
		if (flushPendingEffects()) return null;
		performWorkOnRoot(root, lanes, !0);
	}
	function scheduleImmediateRootScheduleTask() {
		scheduleMicrotask(function() {
			0 !== (executionContext & 6) ? scheduleCallback$3(ImmediatePriority, processRootScheduleInImmediateTask) : processRootScheduleInMicrotask();
		});
	}
	function requestTransitionLane() {
		if (0 === currentEventTransitionLane) {
			var actionScopeLane = currentEntangledLane;
			0 === actionScopeLane && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, 0 === (nextTransitionUpdateLane & 261888) && (nextTransitionUpdateLane = 256));
			currentEventTransitionLane = actionScopeLane;
		}
		return currentEventTransitionLane;
	}
	function coerceFormActionProp(actionProp) {
		return null == actionProp || "symbol" === typeof actionProp || "boolean" === typeof actionProp ? null : "function" === typeof actionProp ? actionProp : sanitizeURL(actionProp);
	}
	function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
		if ("submit" === domEventName && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
			var action = coerceFormActionProp((nativeEventTarget[internalPropsKey] || null).action), submitter = nativeEvent.submitter;
			submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), null !== domEventName && (action = domEventName, submitter = null));
			var event = new SyntheticEvent("action", "action", null, nativeEvent, nativeEventTarget);
			dispatchQueue.push({
				event,
				listeners: [{
					instance: null,
					listener: function() {
						if (nativeEvent.defaultPrevented) {
							if (0 !== currentEventTransitionLane) {
								var formData = new FormData(nativeEventTarget, submitter);
								startHostTransition(maybeTargetInst, {
									pending: !0,
									data: formData,
									method: nativeEventTarget.method,
									action
								}, null, formData);
							}
						} else "function" === typeof action && (event.preventDefault(), formData = new FormData(nativeEventTarget, submitter), startHostTransition(maybeTargetInst, {
							pending: !0,
							data: formData,
							method: nativeEventTarget.method,
							action
						}, action, formData));
					},
					currentTarget: nativeEventTarget
				}]
			});
		}
	}
	for (var i$jscomp$inline_1667 = 0; i$jscomp$inline_1667 < simpleEventPluginEvents.length; i$jscomp$inline_1667++) {
		var eventName$jscomp$inline_1668 = simpleEventPluginEvents[i$jscomp$inline_1667];
		registerSimpleEvent(eventName$jscomp$inline_1668.toLowerCase(), "on" + (eventName$jscomp$inline_1668[0].toUpperCase() + eventName$jscomp$inline_1668.slice(1)));
	}
	registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
	registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
	registerSimpleEvent(ANIMATION_START, "onAnimationStart");
	registerSimpleEvent("dblclick", "onDoubleClick");
	registerSimpleEvent("focusin", "onFocus");
	registerSimpleEvent("focusout", "onBlur");
	registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
	registerSimpleEvent(TRANSITION_START, "onTransitionStart");
	registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
	registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
	registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
	registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
	registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
	registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
	registerTwoPhaseEvent("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
	registerTwoPhaseEvent("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
	registerTwoPhaseEvent("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]);
	registerTwoPhaseEvent("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
	var nonDelegatedEvents = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes));
	function processDispatchQueue(dispatchQueue, eventSystemFlags) {
		eventSystemFlags = 0 !== (eventSystemFlags & 4);
		for (var i = 0; i < dispatchQueue.length; i++) {
			var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
			_dispatchQueue$i = _dispatchQueue$i.listeners;
			a: {
				var previousInstance = void 0;
				if (eventSystemFlags) for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
					var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
				else for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
					_dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
					instance = _dispatchListeners$i.instance;
					currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
			}
		}
	}
	function listenToNonDelegatedEvent(domEventName, targetElement) {
		var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
		void 0 === JSCompiler_inline_result && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
		var listenerSetKey = domEventName + "__bubble";
		JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, !1), JSCompiler_inline_result.add(listenerSetKey));
	}
	function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
		var eventSystemFlags = 0;
		isCapturePhaseListener && (eventSystemFlags |= 4);
		addTrappedEventListener(target, domEventName, eventSystemFlags, isCapturePhaseListener);
	}
	var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
	function listenToAllSupportedEvents(rootContainerElement) {
		if (!rootContainerElement[listeningMarker]) {
			rootContainerElement[listeningMarker] = !0;
			allNativeEvents.forEach(function(domEventName) {
				"selectionchange" !== domEventName && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, !1, rootContainerElement), listenToNativeEvent(domEventName, !0, rootContainerElement));
			});
			var ownerDocument = 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
			null === ownerDocument || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = !0, listenToNativeEvent("selectionchange", !1, ownerDocument));
		}
	}
	function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
		switch (getEventPriority(domEventName)) {
			case 2:
				var listenerWrapper = dispatchDiscreteEvent;
				break;
			case 8:
				listenerWrapper = dispatchContinuousEvent;
				break;
			default: listenerWrapper = dispatchEvent;
		}
		eventSystemFlags = listenerWrapper.bind(null, domEventName, eventSystemFlags, targetContainer);
		listenerWrapper = void 0;
		!passiveBrowserEventsSupported || "touchstart" !== domEventName && "touchmove" !== domEventName && "wheel" !== domEventName || (listenerWrapper = !0);
		isCapturePhaseListener ? void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
			capture: !0,
			passive: listenerWrapper
		}) : targetContainer.addEventListener(domEventName, eventSystemFlags, !0) : void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, { passive: listenerWrapper }) : targetContainer.addEventListener(domEventName, eventSystemFlags, !1);
	}
	function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
		var ancestorInst = targetInst$jscomp$0;
		if (0 === (eventSystemFlags & 1) && 0 === (eventSystemFlags & 2) && null !== targetInst$jscomp$0) a: for (;;) {
			if (null === targetInst$jscomp$0) return;
			var nodeTag = targetInst$jscomp$0.tag;
			if (3 === nodeTag || 4 === nodeTag) {
				var container = targetInst$jscomp$0.stateNode.containerInfo;
				if (container === targetContainer) break;
				if (4 === nodeTag) for (nodeTag = targetInst$jscomp$0.return; null !== nodeTag;) {
					var grandTag = nodeTag.tag;
					if ((3 === grandTag || 4 === grandTag) && nodeTag.stateNode.containerInfo === targetContainer) return;
					nodeTag = nodeTag.return;
				}
				for (; null !== container;) {
					nodeTag = getClosestInstanceFromNode(container);
					if (null === nodeTag) return;
					grandTag = nodeTag.tag;
					if (5 === grandTag || 6 === grandTag || 26 === grandTag || 27 === grandTag) {
						targetInst$jscomp$0 = ancestorInst = nodeTag;
						continue a;
					}
					container = container.parentNode;
				}
			}
			targetInst$jscomp$0 = targetInst$jscomp$0.return;
		}
		batchedUpdates$1(function() {
			var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
			a: {
				var reactName = topLevelEventsToReactNames.get(domEventName);
				if (void 0 !== reactName) {
					var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
					switch (domEventName) {
						case "keypress": if (0 === getEventCharCode(nativeEvent)) break a;
						case "keydown":
						case "keyup":
							SyntheticEventCtor = SyntheticKeyboardEvent;
							break;
						case "focusin":
							reactEventType = "focus";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "focusout":
							reactEventType = "blur";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "beforeblur":
						case "afterblur":
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "click": if (2 === nativeEvent.button) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							SyntheticEventCtor = SyntheticMouseEvent;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							SyntheticEventCtor = SyntheticDragEvent;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							SyntheticEventCtor = SyntheticTouchEvent;
							break;
						case ANIMATION_END:
						case ANIMATION_ITERATION:
						case ANIMATION_START:
							SyntheticEventCtor = SyntheticAnimationEvent;
							break;
						case TRANSITION_END:
							SyntheticEventCtor = SyntheticTransitionEvent;
							break;
						case "scroll":
						case "scrollend":
							SyntheticEventCtor = SyntheticUIEvent;
							break;
						case "wheel":
							SyntheticEventCtor = SyntheticWheelEvent;
							break;
						case "copy":
						case "cut":
						case "paste":
							SyntheticEventCtor = SyntheticClipboardEvent;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							SyntheticEventCtor = SyntheticPointerEvent;
							break;
						case "submit":
							SyntheticEventCtor = SyntheticSubmitEvent;
							break;
						case "toggle":
						case "beforetoggle": SyntheticEventCtor = SyntheticToggleEvent;
					}
					var inCapturePhase = 0 !== (eventSystemFlags & 4), accumulateTargetOnly = !inCapturePhase && ("scroll" === domEventName || "scrollend" === domEventName), reactEventName = inCapturePhase ? null !== reactName ? reactName + "Capture" : null : reactName;
					inCapturePhase = [];
					for (var instance = targetInst, lastHostComponent; null !== instance;) {
						var _instance = instance;
						lastHostComponent = _instance.stateNode;
						_instance = _instance.tag;
						5 !== _instance && 26 !== _instance && 27 !== _instance || null === lastHostComponent || null === reactEventName || (_instance = getListener(instance, reactEventName), null != _instance && inCapturePhase.push(createDispatchListener(instance, _instance, lastHostComponent)));
						if (accumulateTargetOnly) break;
						instance = instance.return;
					}
					0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(reactName, reactEventType, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
						event: reactName,
						listeners: inCapturePhase
					}));
				}
			}
			if (0 === (eventSystemFlags & 7)) {
				a: {
					SyntheticEventCtor = "mouseover" === domEventName || "pointerover" === domEventName;
					reactName = "mouseout" === domEventName || "pointerout" === domEventName;
					if (SyntheticEventCtor && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey])) break a;
					if (reactName || SyntheticEventCtor) {
						reactEventType = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (SyntheticEventCtor = nativeEventTarget.ownerDocument) ? SyntheticEventCtor.defaultView || SyntheticEventCtor.parentWindow : window;
						if (reactName) {
							if (SyntheticEventCtor = nativeEvent.relatedTarget || nativeEvent.toElement, reactName = targetInst, SyntheticEventCtor = SyntheticEventCtor ? getClosestInstanceFromNode(SyntheticEventCtor) : null, null !== SyntheticEventCtor && (accumulateTargetOnly = getNearestMountedFiber(SyntheticEventCtor), inCapturePhase = SyntheticEventCtor.tag, SyntheticEventCtor !== accumulateTargetOnly || 5 !== inCapturePhase && 27 !== inCapturePhase && 6 !== inCapturePhase)) SyntheticEventCtor = null;
						} else reactName = null, SyntheticEventCtor = targetInst;
						if (reactName !== SyntheticEventCtor) {
							inCapturePhase = SyntheticMouseEvent;
							_instance = "onMouseLeave";
							reactEventName = "onMouseEnter";
							instance = "mouse";
							if ("pointerout" === domEventName || "pointerover" === domEventName) inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
							accumulateTargetOnly = null == reactName ? reactEventType : getNodeFromInstance(reactName);
							lastHostComponent = null == SyntheticEventCtor ? reactEventType : getNodeFromInstance(SyntheticEventCtor);
							reactEventType = new inCapturePhase(_instance, instance + "leave", reactName, nativeEvent, nativeEventTarget);
							reactEventType.target = accumulateTargetOnly;
							reactEventType.relatedTarget = lastHostComponent;
							_instance = null;
							getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(reactEventName, instance + "enter", SyntheticEventCtor, nativeEvent, nativeEventTarget), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
							accumulateTargetOnly = _instance;
							inCapturePhase = reactName && SyntheticEventCtor ? getLowestCommonAncestor(reactName, SyntheticEventCtor, getParent) : null;
							null !== reactName && accumulateEnterLeaveListenersForEvent(dispatchQueue, reactEventType, reactName, inCapturePhase, !1);
							null !== SyntheticEventCtor && null !== accumulateTargetOnly && accumulateEnterLeaveListenersForEvent(dispatchQueue, accumulateTargetOnly, SyntheticEventCtor, inCapturePhase, !0);
						}
					}
				}
				a: {
					reactName = targetInst ? getNodeFromInstance(targetInst) : window;
					SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
					if ("select" === SyntheticEventCtor || "input" === SyntheticEventCtor && "file" === reactName.type) var getTargetInstFunc = getTargetInstForChangeEvent;
					else if (isTextInputElement(reactName)) if (isInputEventSupported) getTargetInstFunc = getTargetInstForInputOrChangeEvent;
					else {
						getTargetInstFunc = getTargetInstForInputEventPolyfill;
						var handleEventFunc = handleEventsForInputEventPolyfill;
					}
					else SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || "input" !== SyntheticEventCtor.toLowerCase() || "checkbox" !== reactName.type && "radio" !== reactName.type ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
					if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
						createAndAccumulateChangeEvent(dispatchQueue, getTargetInstFunc, nativeEvent, nativeEventTarget);
						break a;
					}
					handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
				}
				handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
				switch (domEventName) {
					case "focusin":
						if (isTextInputElement(handleEventFunc) || "true" === handleEventFunc.contentEditable) activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
						break;
					case "focusout":
						lastSelection = activeElementInst = activeElement = null;
						break;
					case "mousedown":
						mouseDown = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						mouseDown = !1;
						constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
						break;
					case "selectionchange": if (skipSelectionChangeEvent) break;
					case "keydown":
					case "keyup": constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
				}
				var fallbackData;
				if (canUseCompositionEvent) b: {
					switch (domEventName) {
						case "compositionstart":
							var eventType = "onCompositionStart";
							break b;
						case "compositionend":
							eventType = "onCompositionEnd";
							break b;
						case "compositionupdate":
							eventType = "onCompositionUpdate";
							break b;
					}
					eventType = void 0;
				}
				else isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : "keydown" === domEventName && 229 === nativeEvent.keyCode && (eventType = "onCompositionStart");
				eventType && (useFallbackCompositionData && "ko" !== nativeEvent.locale && (isComposing || "onCompositionStart" !== eventType ? "onCompositionEnd" === eventType && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = !0)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(eventType, domEventName, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: eventType,
					listeners: handleEventFunc
				}), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), null !== fallbackData && (eventType.data = fallbackData))));
				if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent)) eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent("onBeforeInput", "beforeinput", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: handleEventFunc,
					listeners: eventType
				}), handleEventFunc.data = fallbackData);
				extractEvents$1(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget);
			}
			processDispatchQueue(dispatchQueue, eventSystemFlags);
		});
	}
	function createDispatchListener(instance, listener, currentTarget) {
		return {
			instance,
			listener,
			currentTarget
		};
	}
	function accumulateTwoPhaseListeners(targetFiber, reactName) {
		for (var captureName = reactName + "Capture", listeners = []; null !== targetFiber;) {
			var _instance2 = targetFiber, stateNode = _instance2.stateNode;
			_instance2 = _instance2.tag;
			5 !== _instance2 && 26 !== _instance2 && 27 !== _instance2 || null === stateNode || (_instance2 = getListener(targetFiber, captureName), null != _instance2 && listeners.unshift(createDispatchListener(targetFiber, _instance2, stateNode)), _instance2 = getListener(targetFiber, reactName), null != _instance2 && listeners.push(createDispatchListener(targetFiber, _instance2, stateNode)));
			if (3 === targetFiber.tag) return listeners;
			targetFiber = targetFiber.return;
		}
		return [];
	}
	function getParent(inst) {
		if (null === inst) return null;
		do
			inst = inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag);
		return inst ? inst : null;
	}
	function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
		for (var registrationName = event._reactName, listeners = []; null !== target && target !== common;) {
			var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
			_instance3 = _instance3.tag;
			if (null !== alternate && alternate === common) break;
			5 !== _instance3 && 26 !== _instance3 && 27 !== _instance3 || null === stateNode || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), null != stateNode && listeners.unshift(createDispatchListener(target, stateNode, alternate))) : inCapturePhase || (stateNode = getListener(target, registrationName), null != stateNode && listeners.push(createDispatchListener(target, stateNode, alternate))));
			target = target.return;
		}
		0 !== listeners.length && dispatchQueue.push({
			event,
			listeners
		});
	}
	var NORMALIZE_NEWLINES_REGEX = /\r\n?/g;
	var NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
	function normalizeMarkupForTextOrAttribute(markup) {
		return ("string" === typeof markup ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, "\n").replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
	}
	function checkForUnmatchedText(serverText, clientText) {
		clientText = normalizeMarkupForTextOrAttribute(clientText);
		return normalizeMarkupForTextOrAttribute(serverText) === clientText ? !0 : !1;
	}
	function setProp(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "children":
				if ("string" === typeof value) "body" === tag || "textarea" === tag && "" === value || setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) "body" !== tag && setTextContent(domElement, "" + value);
				else return;
				break;
			case "className":
				setValueForKnownAttribute(domElement, "class", value);
				break;
			case "tabIndex":
				setValueForKnownAttribute(domElement, "tabindex", value);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				setValueForKnownAttribute(domElement, key, value);
				break;
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "data": if ("object" !== tag) {
				setValueForKnownAttribute(domElement, "data", value);
				break;
			}
			case "src":
			case "href":
				if ("" === value && ("a" !== tag || "href" !== key)) {
					domElement.removeAttribute(key);
					break;
				}
				if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "action":
			case "formAction":
				if ("function" === typeof value) {
					domElement.setAttribute(key, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else "function" === typeof prevValue && ("formAction" === key ? ("input" !== tag && setProp(domElement, tag, "name", props.name, props, null), setProp(domElement, tag, "formEncType", props.formEncType, props, null), setProp(domElement, tag, "formMethod", props.formMethod, props, null), setProp(domElement, tag, "formTarget", props.formTarget, props, null)) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
				if (null == value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "multiple":
				domElement.multiple = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "muted":
				domElement.muted = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (null == value || "function" === typeof value || "boolean" === typeof value || "symbol" === typeof value) {
					domElement.removeAttribute("xlink:href");
					break;
				}
				key = sanitizeURL(value);
				domElement.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", key);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
				break;
			case "capture":
			case "download":
				!0 === value ? domElement.setAttribute(key, "") : !1 !== value && null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				null != value && "function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "rowSpan":
			case "start":
				null == value || "function" === typeof value || "symbol" === typeof value || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
				break;
			case "popover":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				setValueForAttribute(domElement, "popover", value);
				break;
			case "xlinkActuate":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:actuate", value);
				break;
			case "xlinkArcrole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:arcrole", value);
				break;
			case "xlinkRole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:role", value);
				break;
			case "xlinkShow":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:show", value);
				break;
			case "xlinkTitle":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:title", value);
				break;
			case "xlinkType":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:type", value);
				break;
			case "xmlBase":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:base", value);
				break;
			case "xmlLang":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:lang", value);
				break;
			case "xmlSpace":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:space", value);
				break;
			case "is":
				setValueForAttribute(domElement, "is", value);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < key.length) || "o" !== key[0] && "O" !== key[0] || "n" !== key[1] && "N" !== key[1]) key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
			else return;
		}
		viewTransitionMutationContext = !0;
	}
	function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "children":
				if ("string" === typeof value) setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) setTextContent(domElement, "" + value);
				else return;
				break;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!registrationNameDependencies.hasOwnProperty(key)) a: {
					if ("o" === key[0] && "n" === key[1] && (props = key.endsWith("Capture"), prevValue = key.slice(2, props ? key.length - 7 : void 0), tag = domElement[internalPropsKey] || null, tag = null != tag ? tag[key] : null, "function" === typeof tag && domElement.removeEventListener(prevValue, tag, props), "function" === typeof value)) {
						"function" !== typeof tag && null !== tag && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
						domElement.addEventListener(prevValue, value, props);
						break a;
					}
					viewTransitionMutationContext = !0;
					key in domElement ? domElement[key] = value : !0 === value ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
				}
				return;
		}
		viewTransitionMutationContext = !0;
	}
	function setInitialProperties(domElement, tag, props) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				var hasSrc = !1, hasSrcSet = !1, propKey;
				for (propKey in props) if (props.hasOwnProperty(propKey)) {
					var propValue = props[propKey];
					if (null != propValue) switch (propKey) {
						case "src":
							hasSrc = !0;
							break;
						case "srcSet":
							hasSrcSet = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
						default: setProp(domElement, tag, propKey, propValue, props, null);
					}
				}
				hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
				hasSrc && setProp(domElement, tag, "src", props.src, props, null);
				return;
			case "input":
				listenToNonDelegatedEvent("invalid", domElement);
				var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
				for (hasSrc in props) if (props.hasOwnProperty(hasSrc)) {
					var propValue$204 = props[hasSrc];
					if (null != propValue$204) switch (hasSrc) {
						case "name":
							hasSrcSet = propValue$204;
							break;
						case "type":
							propValue = propValue$204;
							break;
						case "checked":
							checked = propValue$204;
							break;
						case "defaultChecked":
							defaultChecked = propValue$204;
							break;
						case "value":
							propKey = propValue$204;
							break;
						case "defaultValue":
							defaultValue = propValue$204;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propValue$204) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: setProp(domElement, tag, hasSrc, propValue$204, props, null);
					}
				}
				initInput(domElement, propKey, defaultValue, checked, defaultChecked, propValue, hasSrcSet, !1);
				return;
			case "select":
				listenToNonDelegatedEvent("invalid", domElement);
				hasSrc = propValue = propKey = null;
				for (hasSrcSet in props) if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], null != defaultValue)) switch (hasSrcSet) {
					case "value":
						propKey = defaultValue;
						break;
					case "defaultValue":
						propValue = defaultValue;
						break;
					case "multiple": hasSrc = defaultValue;
					default: setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
				}
				tag = propKey;
				props = propValue;
				domElement.multiple = !!hasSrc;
				null != tag ? updateOptions(domElement, !!hasSrc, tag, !1) : null != props && updateOptions(domElement, !!hasSrc, props, !0);
				return;
			case "textarea":
				listenToNonDelegatedEvent("invalid", domElement);
				propKey = hasSrcSet = hasSrc = null;
				for (propValue in props) if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], null != defaultValue)) switch (propValue) {
					case "value":
						hasSrc = defaultValue;
						break;
					case "defaultValue":
						hasSrcSet = defaultValue;
						break;
					case "children":
						propKey = defaultValue;
						break;
					case "dangerouslySetInnerHTML":
						if (null != defaultValue) throw Error(formatProdErrorMessage(91));
						break;
					default: setProp(domElement, tag, propValue, defaultValue, props, null);
				}
				initTextarea(domElement, hasSrc, hasSrcSet, propKey);
				return;
			case "option":
				for (checked in props) if (props.hasOwnProperty(checked) && (hasSrc = props[checked], null != hasSrc)) switch (checked) {
					case "selected":
						domElement.selected = hasSrc && "function" !== typeof hasSrc && "symbol" !== typeof hasSrc;
						break;
					default: setProp(domElement, tag, checked, hasSrc, props, null);
				}
				return;
			case "dialog":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				listenToNonDelegatedEvent("cancel", domElement);
				listenToNonDelegatedEvent("close", domElement);
				break;
			case "iframe":
			case "object":
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "video":
			case "audio":
				for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++) listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
				break;
			case "image":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", domElement);
				break;
			case "embed":
			case "source":
			case "link": listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (defaultChecked in props) if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], null != hasSrc)) switch (defaultChecked) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
					default: setProp(domElement, tag, defaultChecked, hasSrc, props, null);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (propValue$204 in props) props.hasOwnProperty(propValue$204) && (hasSrc = props[propValue$204], void 0 !== hasSrc && setPropOnCustomElement(domElement, tag, propValue$204, hasSrc, props, void 0));
				return;
			}
		}
		for (defaultValue in props) props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], null != hasSrc && setProp(domElement, tag, defaultValue, hasSrc, props, null));
	}
	var emptyProps = {};
	function updateProperties(domElement, tag, lastProps, nextProps) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
				for (propKey in lastProps) {
					var lastProp = lastProps[propKey];
					if (lastProps.hasOwnProperty(propKey) && null != lastProp) switch (propKey) {
						case "checked": break;
						case "value": break;
						case "defaultValue": lastDefaultValue = lastProp;
						default: nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
					}
				}
				for (var propKey$221 in nextProps) {
					var propKey = nextProps[propKey$221];
					lastProp = lastProps[propKey$221];
					if (nextProps.hasOwnProperty(propKey$221) && (null != propKey || null != lastProp)) switch (propKey$221) {
						case "type":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							type = propKey;
							break;
						case "name":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							name = propKey;
							break;
						case "checked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							checked = propKey;
							break;
						case "defaultChecked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultChecked = propKey;
							break;
						case "value":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							value = propKey;
							break;
						case "defaultValue":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultValue = propKey;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propKey) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: propKey !== lastProp && setProp(domElement, tag, propKey$221, propKey, nextProps, lastProp);
					}
				}
				updateInput(domElement, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name);
				return;
			case "select":
				propKey = value = defaultValue = propKey$221 = null;
				for (type in lastProps) if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && null != lastDefaultValue) switch (type) {
					case "value": break;
					case "multiple": propKey = lastDefaultValue;
					default: nextProps.hasOwnProperty(type) || setProp(domElement, tag, type, null, nextProps, lastDefaultValue);
				}
				for (name in nextProps) if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (null != type || null != lastDefaultValue)) switch (name) {
					case "value":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						propKey$221 = type;
						break;
					case "defaultValue":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						defaultValue = type;
						break;
					case "multiple": type !== lastDefaultValue && (viewTransitionMutationContext = !0), value = type;
					default: type !== lastDefaultValue && setProp(domElement, tag, name, type, nextProps, lastDefaultValue);
				}
				tag = defaultValue;
				lastProps = value;
				nextProps = propKey;
				null != propKey$221 ? updateOptions(domElement, !!lastProps, propKey$221, !1) : !!nextProps !== !!lastProps && (null != tag ? updateOptions(domElement, !!lastProps, tag, !0) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", !1));
				return;
			case "textarea":
				propKey = propKey$221 = null;
				for (defaultValue in lastProps) if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && null != name && !nextProps.hasOwnProperty(defaultValue)) switch (defaultValue) {
					case "value": break;
					case "children": break;
					default: setProp(domElement, tag, defaultValue, null, nextProps, name);
				}
				for (value in nextProps) if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (null != name || null != type)) switch (value) {
					case "value":
						name !== type && (viewTransitionMutationContext = !0);
						propKey$221 = name;
						break;
					case "defaultValue":
						name !== type && (viewTransitionMutationContext = !0);
						propKey = name;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (null != name) throw Error(formatProdErrorMessage(91));
						break;
					default: name !== type && setProp(domElement, tag, value, name, nextProps, type);
				}
				updateTextarea(domElement, propKey$221, propKey);
				return;
			case "option":
				for (var propKey$237 in lastProps) if (propKey$221 = lastProps[propKey$237], lastProps.hasOwnProperty(propKey$237) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$237)) switch (propKey$237) {
					case "selected":
						domElement.selected = !1;
						break;
					default: setProp(domElement, tag, propKey$237, null, nextProps, propKey$221);
				}
				for (lastDefaultValue in nextProps) if (propKey$221 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (lastDefaultValue) {
					case "selected":
						propKey$221 !== propKey && (viewTransitionMutationContext = !0);
						domElement.selected = propKey$221 && "function" !== typeof propKey$221 && "symbol" !== typeof propKey$221;
						break;
					default: setProp(domElement, tag, lastDefaultValue, propKey$221, nextProps, propKey);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var propKey$242 in lastProps) propKey$221 = lastProps[propKey$242], lastProps.hasOwnProperty(propKey$242) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$242) && setProp(domElement, tag, propKey$242, null, nextProps, propKey$221);
				for (checked in nextProps) if (propKey$221 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (checked) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (null != propKey$221) throw Error(formatProdErrorMessage(137, tag));
						break;
					default: setProp(domElement, tag, checked, propKey$221, nextProps, propKey);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (var propKey$247 in lastProps) propKey$221 = lastProps[propKey$247], lastProps.hasOwnProperty(propKey$247) && void 0 !== propKey$221 && !nextProps.hasOwnProperty(propKey$247) && setPropOnCustomElement(domElement, tag, propKey$247, void 0, nextProps, propKey$221);
				for (defaultChecked in nextProps) propKey$221 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$221 === propKey || void 0 === propKey$221 && void 0 === propKey || setPropOnCustomElement(domElement, tag, defaultChecked, propKey$221, nextProps, propKey);
				return;
			}
		}
		for (var propKey$252 in lastProps) propKey$221 = lastProps[propKey$252], lastProps.hasOwnProperty(propKey$252) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$252) && setProp(domElement, tag, propKey$252, null, nextProps, propKey$221);
		for (lastProp in nextProps) propKey$221 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$221 === propKey || null == propKey$221 && null == propKey || setProp(domElement, tag, lastProp, propKey$221, nextProps, propKey);
	}
	function isLikelyStaticResource(initiatorType) {
		switch (initiatorType) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function estimateBandwidth() {
		if ("function" === typeof performance.getEntriesByType) {
			for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0; i < resourceEntries.length; i++) {
				var entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
				if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
					initiatorType = 0;
					duration = entry.responseEnd;
					for (i += 1; i < resourceEntries.length; i++) {
						var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
						if (overlapStartTime > duration) break;
						var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
						overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
					}
					--i;
					bits += 8 * (transferSize + initiatorType) / (entry.duration / 1e3);
					count++;
					if (10 < count) break;
				}
			}
			if (0 < count) return bits / count / 1e6;
		}
		return navigator.connection && (count = navigator.connection.downlink, "number" === typeof count) ? count : 5;
	}
	var eventsEnabled = null;
	var selectionInformation = null;
	function getOwnerDocumentFromRootContainer(rootContainerElement) {
		return 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
	}
	function getOwnHostContext(namespaceURI) {
		switch (namespaceURI) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function getChildHostContextProd(parentNamespace, type) {
		if (0 === parentNamespace) switch (type) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return 1 === parentNamespace && "foreignObject" === type ? 0 : parentNamespace;
	}
	function createHoistableInstance(type, props, rootContainerInstance, internalInstanceHandle) {
		rootContainerInstance = getOwnerDocumentFromRootContainer(rootContainerInstance).createElement(type);
		rootContainerInstance[internalInstanceKey] = internalInstanceHandle;
		rootContainerInstance[internalPropsKey] = props;
		setInitialProperties(rootContainerInstance, type, props);
		markNodeAsHoistable(rootContainerInstance);
		return rootContainerInstance;
	}
	function shouldSetTextContent(type, props) {
		return "textarea" === type || "noscript" === type || "string" === typeof props.children || "number" === typeof props.children || "bigint" === typeof props.children || "object" === typeof props.dangerouslySetInnerHTML && null !== props.dangerouslySetInnerHTML && null != props.dangerouslySetInnerHTML.__html;
	}
	var currentPopstateTransitionEvent = null;
	function shouldAttemptEagerTransition() {
		var event = window.event;
		if (event && "popstate" === event.type) {
			if (event === currentPopstateTransitionEvent) return !1;
			currentPopstateTransitionEvent = event;
			return !0;
		}
		currentPopstateTransitionEvent = null;
		return !1;
	}
	var scheduleTimeout = "function" === typeof setTimeout ? setTimeout : void 0;
	var cancelTimeout = "function" === typeof clearTimeout ? clearTimeout : void 0;
	var localPromise = "function" === typeof Promise ? Promise : void 0;
	var localRequestAnimationFrame = "function" === typeof requestAnimationFrame ? requestAnimationFrame : scheduleTimeout;
	var scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof localPromise ? function(callback) {
		return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
	} : scheduleTimeout;
	function handleErrorInNextTick(error) {
		setTimeout(function() {
			throw error;
		});
	}
	function isSingletonScope(type) {
		return "head" === type;
	}
	function clearHydrationBoundary(parentInstance, hydrationInstance) {
		var node = hydrationInstance, depth = 0;
		do {
			var nextNode = node.nextSibling;
			parentInstance.removeChild(node);
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node || "/&" === node) {
				if (0 === depth) {
					parentInstance.removeChild(nextNode);
					retryIfBlockedOn(hydrationInstance);
					return;
				}
				depth--;
			} else if ("$" === node || "$?" === node || "$~" === node || "$!" === node || "&" === node) depth++;
			else if ("html" === node) clearSingletonPreambleContribution(parentInstance.ownerDocument.documentElement);
			else if ("head" === node) {
				node = parentInstance.ownerDocument.head;
				clearSingletonPreambleContribution(node);
				for (var node$jscomp$0 = node.firstChild; node$jscomp$0;) {
					var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
					node$jscomp$0[internalHoistableMarker] || "SCRIPT" === nodeName || "STYLE" === nodeName || "LINK" === nodeName && "stylesheet" === node$jscomp$0.rel.toLowerCase() || node.removeChild(node$jscomp$0);
					node$jscomp$0 = nextNode$jscomp$0;
				}
			} else "body" === node && clearSingletonPreambleContribution(parentInstance.ownerDocument.body);
			node = nextNode;
		} while (node);
		retryIfBlockedOn(hydrationInstance);
	}
	function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
		var node = suspenseInstance;
		suspenseInstance = 0;
		do {
			var nextNode = node.nextSibling;
			1 === node.nodeType ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", "" === node.getAttribute("style") && node.removeAttribute("style")) : 3 === node.nodeType && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || "");
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node) if (0 === suspenseInstance) break;
			else suspenseInstance--;
			else "$" !== node && "$?" !== node && "$~" !== node && "$!" !== node || suspenseInstance++;
			node = nextNode;
		} while (node);
	}
	function applyViewTransitionName(instance, name, className) {
		name = CSS.escape(name) !== name ? "r-" + btoa(name).replace(/=/g, "") : name;
		instance.style.viewTransitionName = name;
		null != className && (instance.style.viewTransitionClass = className);
		className = getComputedStyle(instance);
		if ("inline" === className.display) {
			name = instance.getClientRects();
			if (1 === name.length) var JSCompiler_inline_result = 1;
			else for (var i = JSCompiler_inline_result = 0; i < name.length; i++) {
				var rect = name[i];
				0 < rect.width && 0 < rect.height && JSCompiler_inline_result++;
			}
			1 === JSCompiler_inline_result && (instance = instance.style, instance.display = 1 === name.length ? "inline-block" : "block", instance.marginTop = "-" + className.paddingTop, instance.marginBottom = "-" + className.paddingBottom);
		}
	}
	function restoreViewTransitionName(instance, props) {
		instance = instance.style;
		props = props.style;
		var viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionName") ? props.viewTransitionName : props.hasOwnProperty("view-transition-name") ? props["view-transition-name"] : null : null;
		instance.viewTransitionName = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionClass") ? props.viewTransitionClass : props.hasOwnProperty("view-transition-class") ? props["view-transition-class"] : null : null;
		instance.viewTransitionClass = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		"inline-block" === instance.display && (null == props ? instance.display = instance.margin = "" : (viewTransitionName = props.display, instance.display = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, viewTransitionName = props.margin, null != viewTransitionName ? instance.margin = viewTransitionName : (viewTransitionName = props.hasOwnProperty("marginTop") ? props.marginTop : props["margin-top"], instance.marginTop = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, props = props.hasOwnProperty("marginBottom") ? props.marginBottom : props["margin-bottom"], instance.marginBottom = null == props || "boolean" === typeof props ? "" : props)));
	}
	function createMeasurement(rect, computedStyle, element) {
		element = element.ownerDocument.defaultView;
		return {
			rect,
			abs: "absolute" === computedStyle.position || "fixed" === computedStyle.position,
			clip: "none" !== computedStyle.clipPath || "visible" !== computedStyle.overflow || "none" !== computedStyle.filter || "none" !== computedStyle.mask || "none" !== computedStyle.mask || "0px" !== computedStyle.borderRadius,
			view: 0 <= rect.bottom && 0 <= rect.right && rect.top <= element.innerHeight && rect.left <= element.innerWidth
		};
	}
	function measureInstance(instance) {
		return createMeasurement(instance.getBoundingClientRect(), getComputedStyle(instance), instance);
	}
	function measureClonedInstance(instance) {
		var measuredRect = instance.getBoundingClientRect();
		measuredRect = new DOMRect(measuredRect.x + 2e4, measuredRect.y + 2e4, measuredRect.width, measuredRect.height);
		var computedStyle = getComputedStyle(instance);
		return createMeasurement(measuredRect, computedStyle, instance);
	}
	function forceLayout(ownerDocument) {
		return ownerDocument.documentElement.clientHeight;
	}
	function waitForImageToLoad(resolve) {
		this.addEventListener("load", resolve);
		this.addEventListener("error", resolve);
	}
	function startViewTransition(suspendedState, rootContainer, transitionTypes, mutationCallback, layoutCallback, afterMutationCallback, spawnedWorkCallback, passiveCallback, errorCallback) {
		var ownerDocument = 9 === rootContainer.nodeType ? rootContainer : rootContainer.ownerDocument;
		try {
			var transition = ownerDocument.startViewTransition({
				update: function() {
					var ownerWindow = ownerDocument.defaultView, pendingNavigation = ownerWindow.navigation && ownerWindow.navigation.transition, previousFontLoadingStatus = ownerDocument.fonts.status;
					mutationCallback();
					var blockingPromises = [];
					"loaded" === previousFontLoadingStatus && (forceLayout(ownerDocument), "loading" === ownerDocument.fonts.status && blockingPromises.push(ownerDocument.fonts.ready));
					previousFontLoadingStatus = blockingPromises.length;
					if (null !== suspendedState) for (var suspenseyImages = suspendedState.suspenseyImages, imgBytes = 0, i = 0; i < suspenseyImages.length; i++) {
						var suspenseyImage = suspenseyImages[i];
						if (!suspenseyImage.complete) {
							var rect = suspenseyImage.getBoundingClientRect();
							if (0 < rect.bottom && 0 < rect.right && rect.top < ownerWindow.innerHeight && rect.left < ownerWindow.innerWidth) {
								imgBytes += estimateImageBytes(suspenseyImage);
								if (imgBytes > estimatedBytesWithinLimit) {
									blockingPromises.length = previousFontLoadingStatus;
									break;
								}
								suspenseyImage = new Promise(waitForImageToLoad.bind(suspenseyImage));
								blockingPromises.push(suspenseyImage);
							}
						}
					}
					if (0 < blockingPromises.length) return ownerWindow = Promise.race([Promise.all(blockingPromises), new Promise(function(resolve) {
						return setTimeout(resolve, 500);
					})]).then(layoutCallback, layoutCallback), (pendingNavigation ? Promise.allSettled([pendingNavigation.finished, ownerWindow]) : ownerWindow).then(afterMutationCallback, afterMutationCallback);
					layoutCallback();
					if (pendingNavigation) return pendingNavigation.finished.then(afterMutationCallback, afterMutationCallback);
					afterMutationCallback();
				},
				types: transitionTypes
			});
			ownerDocument.__reactViewTransition = transition;
			var viewTransitionAnimations = [];
			transition.ready.then(function() {
				for (var animations = ownerDocument.documentElement.getAnimations({ subtree: !0 }), i = 0; i < animations.length; i++) {
					var animation = animations[i], effect = animation.effect, pseudoElement = effect.pseudoElement;
					if (null != pseudoElement && pseudoElement.startsWith("::view-transition")) {
						viewTransitionAnimations.push(animation);
						animation = effect.getKeyframes();
						for (var height = pseudoElement = void 0, unchangedDimensions = !0, j = 0; j < animation.length; j++) {
							var keyframe = animation[j], w = keyframe.width;
							if (void 0 === pseudoElement) pseudoElement = w;
							else if (pseudoElement !== w) {
								unchangedDimensions = !1;
								break;
							}
							w = keyframe.height;
							if (void 0 === height) height = w;
							else if (height !== w) {
								unchangedDimensions = !1;
								break;
							}
							delete keyframe.width;
							delete keyframe.height;
							"none" === keyframe.transform && delete keyframe.transform;
						}
						unchangedDimensions && void 0 !== pseudoElement && void 0 !== height && (effect.setKeyframes(animation), unchangedDimensions = getComputedStyle(effect.target, effect.pseudoElement), unchangedDimensions.width !== pseudoElement || unchangedDimensions.height !== height) && (unchangedDimensions = animation[0], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, unchangedDimensions = animation[animation.length - 1], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, effect.setKeyframes(animation));
					}
				}
				spawnedWorkCallback();
			}, function(error) {
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				try {
					if ("object" === typeof error && null !== error) switch (error.name) {
						case "InvalidStateError": if ("View transition was skipped because document visibility state is hidden." === error.message || "Skipping view transition because document visibility state has become hidden." === error.message || "Skipping view transition because viewport size changed." === error.message || "Transition was aborted because of invalid state" === error.message) error = null;
					}
					null !== error && errorCallback(error);
				} finally {
					mutationCallback(), layoutCallback(), spawnedWorkCallback();
				}
			});
			transition.finished.finally(function() {
				for (var i = 0; i < viewTransitionAnimations.length; i++) viewTransitionAnimations[i].cancel();
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				passiveCallback();
			});
			return transition;
		} catch (x) {
			return mutationCallback(), layoutCallback(), spawnedWorkCallback(), null;
		}
	}
	function ViewTransitionPseudoElement(pseudo, name) {
		this._scope = document.documentElement;
		this._selector = "::view-transition-" + pseudo + "(" + name + ")";
	}
	ViewTransitionPseudoElement.prototype.animate = function(keyframes, options) {
		options = "number" === typeof options ? { duration: options } : assign({}, options);
		options.pseudoElement = this._selector;
		return this._scope.animate(keyframes, options);
	};
	ViewTransitionPseudoElement.prototype.getAnimations = function() {
		for (var scope = this._scope, selector = this._selector, animations = scope.getAnimations({ subtree: !0 }), result = [], i = 0; i < animations.length; i++) {
			var effect = animations[i].effect;
			null !== effect && effect.target === scope && effect.pseudoElement === selector && result.push(animations[i]);
		}
		return result;
	};
	ViewTransitionPseudoElement.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function createViewTransitionInstance(name) {
		return {
			name,
			group: new ViewTransitionPseudoElement("group", name),
			imagePair: new ViewTransitionPseudoElement("image-pair", name),
			old: new ViewTransitionPseudoElement("old", name),
			new: new ViewTransitionPseudoElement("new", name)
		};
	}
	function FragmentInstance(fragmentFiber) {
		this._fragmentFiber = fragmentFiber;
		this._observers = this._eventListeners = null;
	}
	FragmentInstance.prototype.addEventListener = function(type, listener, optionsOrUseCapture) {
		var signal = null, cleanup = null;
		if (null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && (signal = optionsOrUseCapture.signal || null, null !== signal && signal.aborted)) return;
		null === this._eventListeners && (this._eventListeners = []);
		var listeners = this._eventListeners;
		if (-1 === indexOfEventListener(listeners, type, listener, optionsOrUseCapture)) {
			var fragmentInstance = this, attachedListener = listener;
			null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && !0 === optionsOrUseCapture.once && (attachedListener = function(event) {
				fragmentInstance.removeEventListener(type, listener, optionsOrUseCapture);
				"function" === typeof listener ? listener.call(this, event) : listener.handleEvent(event);
			});
			null !== signal && (cleanup = fragmentInstance.removeEventListener.bind(fragmentInstance, type, listener, optionsOrUseCapture), signal.addEventListener("abort", cleanup, { once: !0 }), cleanup = signal.removeEventListener.bind(signal, "abort", cleanup));
			signal = getAttachOptions(optionsOrUseCapture);
			listeners.push({
				type,
				listener,
				optionsOrUseCapture,
				attachedListener,
				cleanup
			});
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, addEventListenerToChild, type, attachedListener, signal);
		}
		this._eventListeners = listeners;
	};
	function addEventListenerToChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).addEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	FragmentInstance.prototype.removeEventListener = function(type, listener, optionsOrUseCapture) {
		var listeners = this._eventListeners;
		if (null !== listeners && (listener = indexOfEventListener(listeners, type, listener, optionsOrUseCapture), -1 !== listener)) {
			var _listeners$index = listeners[listener];
			optionsOrUseCapture = _listeners$index.attachedListener;
			var cleanup = _listeners$index.cleanup;
			_listeners$index = getAttachOptions(_listeners$index.optionsOrUseCapture);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, removeEventListenerFromChild, type, optionsOrUseCapture, _listeners$index);
			listeners.splice(listener, 1);
			null !== cleanup && cleanup();
		}
	};
	function removeEventListenerFromChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).removeEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	function getAttachOptions(opts) {
		return null != opts && "boolean" !== typeof opts && (!0 === opts.once || opts.signal instanceof AbortSignal) ? {
			capture: opts.capture,
			passive: opts.passive
		} : opts;
	}
	function normalizeListenerOptions(opts) {
		return null == opts ? "c=0" : "boolean" === typeof opts ? "c=" + (opts ? "1" : "0") : "c=" + (opts.capture ? "1" : "0");
	}
	function indexOfEventListener(eventListeners, type, listener, optionsOrUseCapture) {
		if (0 === eventListeners.length) return -1;
		optionsOrUseCapture = normalizeListenerOptions(optionsOrUseCapture);
		for (var i = 0; i < eventListeners.length; i++) {
			var item = eventListeners[i];
			if (item.type === type && item.listener === listener && normalizeListenerOptions(item.optionsOrUseCapture) === optionsOrUseCapture) return i;
		}
		return -1;
	}
	FragmentInstance.prototype.dispatchEvent = function(event) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return !0;
		parentHostFiber = getInstanceFromHostFiber(parentHostFiber);
		var eventListeners = this._eventListeners;
		if (null !== eventListeners && 0 < eventListeners.length || !event.bubbles) {
			var temp = 9 === parentHostFiber.nodeType ? parentHostFiber.createComment("") : document.createTextNode("");
			if (eventListeners) for (var i = 0; i < eventListeners.length; i++) {
				var _eventListeners$i = eventListeners[i];
				temp.addEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			}
			parentHostFiber.appendChild(temp);
			event = temp.dispatchEvent(event);
			if (eventListeners) for (i = 0; i < eventListeners.length; i++) _eventListeners$i = eventListeners[i], temp.removeEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			parentHostFiber.removeChild(temp);
			return event;
		}
		return parentHostFiber.dispatchEvent(event);
	};
	FragmentInstance.prototype.focus = function(focusOptions) {
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, setFocusOnFiberIfFocusable, focusOptions, void 0, void 0);
	};
	function setFocusOnFiberIfFocusable(fiber, focusOptions) {
		if (6 === fiber.tag) return !1;
		fiber = getInstanceFromHostFiber(fiber);
		return setFocusIfFocusable(fiber, focusOptions);
	}
	FragmentInstance.prototype.focusLast = function(focusOptions) {
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, collectChildren, children, void 0, void 0);
		for (var i = children.length - 1; 0 <= i && !setFocusOnFiberIfFocusable(children[i], focusOptions); i--);
	};
	function collectChildren(child, collection) {
		collection.push(child);
		return !1;
	}
	FragmentInstance.prototype.blur = function() {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		null !== parentHostFiber && (parentHostFiber = getInstanceFromHostFiber(parentHostFiber), parentHostFiber = getOwnerDocumentFromRootContainer(parentHostFiber).activeElement, null !== parentHostFiber && traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, blurActiveElementWithinFragment, parentHostFiber, void 0, void 0));
	};
	function blurActiveElementWithinFragment(child, activeElement) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		return child === activeElement || child.contains(activeElement) ? (activeElement.blur(), !0) : !1;
	}
	FragmentInstance.prototype.observeUsing = function(observer) {
		null === this._observers && (this._observers = /* @__PURE__ */ new Set());
		this._observers.add(observer);
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, observeChild, observer, void 0, void 0);
	};
	function observeChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.observe(child);
		return !1;
	}
	FragmentInstance.prototype.unobserveUsing = function(observer) {
		var observers = this._observers;
		if (null !== observers && observers.has(observer)) {
			observers.delete(observer);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, unobserveChild, observer, void 0, void 0);
			for (var i = observers = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				pending.fragmentInstance === this && pending.observer === observer ? observer.unobserve(pending.instance) : pendingIntersectionUnobserves[observers++] = pending;
			}
			pendingIntersectionUnobserves.length = observers;
		}
	};
	function unobserveChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.unobserve(child);
		return !1;
	}
	var pendingIntersectionUnobserves = [];
	var intersectionUnobserveScheduled = !1;
	function schedulePendingIntersectionUnobserve(fragmentInstance, observer, instance) {
		pendingIntersectionUnobserves.push({
			fragmentInstance,
			observer,
			instance
		});
		intersectionUnobserveScheduled || (intersectionUnobserveScheduled = !0, requestPostPaintCallback(function() {
			intersectionUnobserveScheduled = !1;
			var pending = pendingIntersectionUnobserves;
			pendingIntersectionUnobserves = [];
			for (var i = 0; i < pending.length; i++) {
				var item = pending[i];
				item.observer.unobserve(item.instance);
			}
		}));
	}
	FragmentInstance.prototype.getClientRects = function() {
		var rects = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectClientRects, rects, void 0, void 0);
		return rects;
	};
	function collectClientRects(child, rects) {
		if (6 === child.tag) {
			child = child.stateNode;
			var range = child.ownerDocument.createRange();
			range.selectNodeContents(child);
			rects.push.apply(rects, range.getClientRects());
		} else child = getInstanceFromHostFiber(child), rects.push.apply(rects, child.getClientRects());
		return !1;
	}
	FragmentInstance.prototype.getRootNode = function(getRootNodeOptions) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		return null === parentHostFiber ? this : getInstanceFromHostFiber(parentHostFiber).getRootNode(getRootNodeOptions);
	};
	FragmentInstance.prototype.compareDocumentPosition = function(otherNode) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var parentHostInstance = getInstanceFromHostFiber(parentHostFiber);
		if (0 === children.length) {
			children = parentHostInstance;
			if (fiberIsPortaledIntoHost(this._fragmentFiber)) {
				a: {
					for (parentHostFiber = this._fragmentFiber.return; null !== parentHostFiber;) {
						if (4 === parentHostFiber.tag) {
							parentHostFiber = parentHostFiber.stateNode.containerInfo;
							break a;
						}
						if (3 === parentHostFiber.tag || 5 === parentHostFiber.tag || 27 === parentHostFiber.tag) break;
						parentHostFiber = parentHostFiber.return;
					}
					parentHostFiber = null;
				}
				null != parentHostFiber && (children = parentHostFiber);
			}
			parentHostFiber = this._fragmentFiber;
			var result = parentHostInstance = children.compareDocumentPosition(otherNode);
			children === otherNode ? result = Node.DOCUMENT_POSITION_CONTAINS : parentHostInstance & Node.DOCUMENT_POSITION_CONTAINED_BY && (children = getFragmentInstanceOrTextInstanceSiblings(parentHostFiber)[1], null === children ? result = Node.DOCUMENT_POSITION_PRECEDING : (otherNode = getInstanceFromHostFiber(children).compareDocumentPosition(otherNode), result = 0 === otherNode || otherNode & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING));
			return result |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		parentHostFiber = getInstanceFromHostFiber(children[0]);
		result = getInstanceFromHostFiber(children[children.length - 1]);
		var parentHostInstanceFromDOM = fiberIsPortaledIntoHost(this._fragmentFiber) ? parentHostFiber.parentElement : parentHostInstance;
		if (null == parentHostInstanceFromDOM) return Node.DOCUMENT_POSITION_DISCONNECTED;
		parentHostInstance = parentHostInstanceFromDOM.compareDocumentPosition(parentHostFiber) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		parentHostInstanceFromDOM = parentHostInstanceFromDOM.compareDocumentPosition(result) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var firstResult = parentHostFiber.compareDocumentPosition(otherNode), lastResult = result.compareDocumentPosition(otherNode), otherNodeIsWithinFirstOrLastChild = firstResult & Node.DOCUMENT_POSITION_CONTAINED_BY || lastResult & Node.DOCUMENT_POSITION_CONTAINED_BY;
		lastResult = parentHostInstance && parentHostInstanceFromDOM && firstResult & Node.DOCUMENT_POSITION_FOLLOWING && lastResult & Node.DOCUMENT_POSITION_PRECEDING;
		parentHostFiber = parentHostInstance && parentHostFiber === otherNode || parentHostInstanceFromDOM && result === otherNode || otherNodeIsWithinFirstOrLastChild || lastResult ? Node.DOCUMENT_POSITION_CONTAINED_BY : !parentHostInstance && parentHostFiber === otherNode || !parentHostInstanceFromDOM && result === otherNode ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : firstResult;
		return parentHostFiber & Node.DOCUMENT_POSITION_DISCONNECTED || parentHostFiber & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || validateDocumentPositionWithFiberTree(parentHostFiber, this._fragmentFiber, children[0], children[children.length - 1], otherNode) ? parentHostFiber : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function validateDocumentPositionWithFiberTree(documentPosition, fragmentFiber, precedingBoundaryFiber, followingBoundaryFiber, otherNode) {
		var otherFiber = getClosestInstanceFromNode(otherNode);
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (precedingBoundaryFiber = !!otherFiber) a: {
				for (; null !== otherFiber;) {
					if (7 === otherFiber.tag && (otherFiber === fragmentFiber || otherFiber.alternate === fragmentFiber)) {
						precedingBoundaryFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				precedingBoundaryFiber = !1;
			}
			return precedingBoundaryFiber;
		}
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINS) {
			if (null === otherFiber) return otherFiber = otherNode.ownerDocument, otherNode === otherFiber || otherNode === otherFiber.documentElement || otherNode === otherFiber.body;
			a: {
				otherFiber = fragmentFiber;
				for (fragmentFiber = getFragmentParentInstanceOrContainerFiber(fragmentFiber); null !== otherFiber;) {
					if (!(5 !== otherFiber.tag && 3 !== otherFiber.tag && 27 !== otherFiber.tag || otherFiber !== fragmentFiber && otherFiber.alternate !== fragmentFiber)) {
						otherFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				otherFiber = !1;
			}
			return otherFiber;
		}
		return documentPosition & Node.DOCUMENT_POSITION_PRECEDING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === precedingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(precedingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberPrecedingCheck, otherFiber, precedingBoundaryFiber), otherFiber = searchTarget, searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === followingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(followingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberFollowingCheck, otherFiber, followingBoundaryFiber), otherFiber = searchTarget, searchBoundary = searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : !1;
	}
	function scrollTextNodeIntoView(textNode, resolvedAlignToTop) {
		var range = textNode.ownerDocument.createRange();
		range.selectNodeContents(textNode);
		textNode = range.getBoundingClientRect();
		window.scrollTo(window.scrollX + textNode.left, resolvedAlignToTop ? window.scrollY + textNode.top : window.scrollY + textNode.bottom - window.innerHeight);
	}
	FragmentInstance.prototype.scrollIntoView = function(alignToTop) {
		if ("object" === typeof alignToTop) throw Error(formatProdErrorMessage(566));
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var resolvedAlignToTop = !1 !== alignToTop;
		if (0 === children.length) {
			var hostSiblings = getFragmentInstanceOrTextInstanceSiblings(this._fragmentFiber);
			hostSiblings = resolvedAlignToTop ? hostSiblings[1] || hostSiblings[0] || getFragmentParentInstanceOrContainerFiber(this._fragmentFiber) : hostSiblings[0] || hostSiblings[1];
			if (null === hostSiblings) return;
			if (6 === hostSiblings.tag) {
				alignToTop = getInstanceFromHostFiber(hostSiblings);
				scrollTextNodeIntoView(alignToTop, resolvedAlignToTop);
				return;
			}
			hostSiblings = getInstanceFromHostFiber(hostSiblings);
			if (9 !== hostSiblings.nodeType) {
				if (11 === hostSiblings.nodeType) {
					resolvedAlignToTop = "host" in hostSiblings ? hostSiblings.host : null;
					null !== resolvedAlignToTop && resolvedAlignToTop.scrollIntoView(alignToTop);
					return;
				}
				hostSiblings.scrollIntoView(alignToTop);
			}
		}
		for (hostSiblings = resolvedAlignToTop ? children.length - 1 : 0; hostSiblings !== (resolvedAlignToTop ? -1 : children.length);) {
			var child = children[hostSiblings];
			6 === child.tag ? (child = getInstanceFromHostFiber(child), scrollTextNodeIntoView(child, resolvedAlignToTop)) : getInstanceFromHostFiber(child).scrollIntoView(alignToTop);
			hostSiblings += resolvedAlignToTop ? -1 : 1;
		}
	};
	function addFragmentHandleToFiber(child, fragmentInstance) {
		child = getInstanceFromHostFiber(child);
		addFragmentHandleToInstance(child, fragmentInstance);
		return !1;
	}
	function addFragmentHandleToInstance(instance, fragmentInstance) {
		instance.reactFragments ?? (instance.reactFragments = /* @__PURE__ */ new Set());
		instance.reactFragments.add(fragmentInstance);
	}
	function commitNewChildToFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i$jscomp$0 = 0; i$jscomp$0 < eventListeners.length; i$jscomp$0++) {
			var _eventListeners$i3 = eventListeners[i$jscomp$0];
			childInstance.addEventListener(_eventListeners$i3.type, _eventListeners$i3.attachedListener, getAttachOptions(_eventListeners$i3.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			for (var writeIdx = 0, i = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				if (pending.fragmentInstance !== fragmentInstance || pending.observer !== observer || pending.instance !== childInstance) pendingIntersectionUnobserves[writeIdx++] = pending;
			}
			pendingIntersectionUnobserves.length = writeIdx;
			observer.observe(childInstance);
		}), addFragmentHandleToInstance(childInstance, fragmentInstance));
	}
	function deleteChildFromFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i = 0; i < eventListeners.length; i++) {
			var _eventListeners$i4 = eventListeners[i];
			childInstance.removeEventListener(_eventListeners$i4.type, _eventListeners$i4.attachedListener, getAttachOptions(_eventListeners$i4.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			"string" === typeof observer.rootMargin ? schedulePendingIntersectionUnobserve(fragmentInstance, observer, childInstance) : observer.unobserve(childInstance);
		}), null != childInstance.reactFragments && childInstance.reactFragments.delete(fragmentInstance));
	}
	function clearContainerSparingly(container) {
		var nextNode = container.firstChild;
		nextNode && 10 === nextNode.nodeType && (nextNode = nextNode.nextSibling);
		for (; nextNode;) {
			var node = nextNode;
			nextNode = nextNode.nextSibling;
			switch (node.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					clearContainerSparingly(node);
					detachDeletedInstance(node);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if ("stylesheet" === node.rel.toLowerCase()) continue;
			}
			container.removeChild(node);
		}
	}
	function canHydrateInstance(instance, type, props, inRootOrSingleton) {
		for (; 1 === instance.nodeType;) {
			var anyProps = props;
			if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
				if (!inRootOrSingleton && ("INPUT" !== instance.nodeName || "hidden" !== instance.type)) break;
			} else if (!inRootOrSingleton) if ("input" === type && "hidden" === instance.type) {
				var name = null == anyProps.name ? null : "" + anyProps.name;
				if ("hidden" === anyProps.type && instance.getAttribute("name") === name) return instance;
			} else return instance;
			else if (!instance[internalHoistableMarker]) switch (type) {
				case "meta":
					if (!instance.hasAttribute("itemprop")) break;
					return instance;
				case "link":
					name = instance.getAttribute("rel");
					if ("stylesheet" === name && instance.hasAttribute("data-precedence")) break;
					else if (name !== anyProps.rel || instance.getAttribute("href") !== (null == anyProps.href || "" === anyProps.href ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (null == anyProps.title ? null : anyProps.title)) break;
					return instance;
				case "style":
					if (instance.hasAttribute("data-precedence")) break;
					return instance;
				case "script":
					name = instance.getAttribute("src");
					if ((name !== (null == anyProps.src ? null : anyProps.src) || instance.getAttribute("type") !== (null == anyProps.type ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop")) break;
					return instance;
				default: return instance;
			}
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) break;
		}
		return null;
	}
	function canHydrateTextInstance(instance, text, inRootOrSingleton) {
		if ("" === text) return null;
		for (; 3 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
		for (; 8 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function isSuspenseInstancePending(instance) {
		return "$?" === instance.data || "$~" === instance.data;
	}
	function isSuspenseInstanceFallback(instance) {
		return "$!" === instance.data || "$?" === instance.data && "loading" !== instance.ownerDocument.readyState;
	}
	function registerSuspenseInstanceRetry(instance, callback) {
		var ownerDocument = instance.ownerDocument;
		if ("$~" === instance.data) instance._reactRetry = callback;
		else if ("$?" !== instance.data || "loading" !== ownerDocument.readyState) callback();
		else {
			var listener = function() {
				callback();
				ownerDocument.removeEventListener("DOMContentLoaded", listener);
			};
			ownerDocument.addEventListener("DOMContentLoaded", listener);
			instance._reactRetry = listener;
		}
	}
	function getNextHydratable(node) {
		for (; null != node; node = node.nextSibling) {
			var nodeType = node.nodeType;
			if (1 === nodeType || 3 === nodeType) break;
			if (8 === nodeType) {
				nodeType = node.data;
				if ("$" === nodeType || "$!" === nodeType || "$?" === nodeType || "$~" === nodeType || "&" === nodeType || "F!" === nodeType || "F" === nodeType) break;
				if ("/$" === nodeType || "/&" === nodeType) return null;
			}
		}
		return node;
	}
	var previousHydratableOnEnteringScopedSingleton = null;
	function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
		hydrationInstance = hydrationInstance.nextSibling;
		for (var depth = 0; hydrationInstance;) {
			if (8 === hydrationInstance.nodeType) {
				var data = hydrationInstance.data;
				if ("/$" === data || "/&" === data) {
					if (0 === depth) return getNextHydratable(hydrationInstance.nextSibling);
					depth--;
				} else "$" !== data && "$!" !== data && "$?" !== data && "$~" !== data && "&" !== data || depth++;
			}
			hydrationInstance = hydrationInstance.nextSibling;
		}
		return null;
	}
	function getParentHydrationBoundary(targetInstance) {
		targetInstance = targetInstance.previousSibling;
		for (var depth = 0; targetInstance;) {
			if (8 === targetInstance.nodeType) {
				var data = targetInstance.data;
				if ("$" === data || "$!" === data || "$?" === data || "$~" === data || "&" === data) {
					if (0 === depth) return targetInstance;
					depth--;
				} else "/$" !== data && "/&" !== data || depth++;
			}
			targetInstance = targetInstance.previousSibling;
		}
		return null;
	}
	function setFocusIfFocusable(node, focusOptions) {
		function handleFocus() {
			didFocus = !0;
		}
		if (node.ownerDocument.activeElement === node) return !0;
		var didFocus = !1;
		try {
			node.ownerDocument.addEventListener("focus", handleFocus, !0), (node.focus || HTMLElement.prototype.focus).call(node, focusOptions);
		} finally {
			node.ownerDocument.removeEventListener("focus", handleFocus, !0);
		}
		return didFocus;
	}
	function requestPostPaintCallback(callback) {
		localRequestAnimationFrame(function() {
			localRequestAnimationFrame(function(time) {
				return callback(time);
			});
		});
	}
	function resolveSingletonInstance(type, props, rootContainerInstance) {
		props = getOwnerDocumentFromRootContainer(rootContainerInstance);
		switch (type) {
			case "html":
				type = props.documentElement;
				if (!type) throw Error(formatProdErrorMessage(452));
				return type;
			case "head":
				type = props.head;
				if (!type) throw Error(formatProdErrorMessage(453));
				return type;
			case "body":
				type = props.body;
				if (!type) throw Error(formatProdErrorMessage(454));
				return type;
			default: throw Error(formatProdErrorMessage(451));
		}
	}
	function releaseSingletonInstance(instance, type, props) {
		for (var propKey in props) {
			var propValue = props[propKey];
			props.hasOwnProperty(propKey) && null != propValue && setProp(instance, type, propKey, null, emptyProps, propValue);
		}
		null != props.dangerouslySetInnerHTML && (instance.textContent = "");
		instance.onclick === noop$1 && (instance.onclick = null);
		detachDeletedInstance(instance);
	}
	function clearSingletonPreambleContribution(instance) {
		for (var attributes = instance.attributes; attributes.length;) instance.removeAttributeNode(attributes[0]);
		detachDeletedInstance(instance);
	}
	var preloadPropsMap = /* @__PURE__ */ new Map();
	var preconnectsSet = /* @__PURE__ */ new Set();
	function getHoistableRoot(container) {
		if ("function" === typeof container.getRootNode) {
			var rootNode = container.getRootNode();
			if (9 === rootNode.nodeType || 11 === rootNode.nodeType) return rootNode;
		}
		return 9 === container.nodeType ? container : container.ownerDocument;
	}
	var previousDispatcher = ReactDOMSharedInternals.d;
	ReactDOMSharedInternals.d = {
		f: flushSyncWork,
		r: requestFormReset,
		D: prefetchDNS,
		C: preconnect,
		L: preload,
		m: preloadModule,
		X: preinitScript,
		S: preinitStyle,
		M: preinitModuleScript
	};
	function flushSyncWork() {
		var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
		return previousWasRendering || wasRendering;
	}
	function requestFormReset(form) {
		var formInst = getInstanceFromNode(form);
		null !== formInst && 5 === formInst.tag && "form" === formInst.type ? requestFormReset$1(formInst) : previousDispatcher.r(form);
	}
	var globalDocument = "undefined" === typeof document ? null : document;
	function preconnectAs(rel, href, crossOrigin) {
		var ownerDocument = globalDocument;
		if (ownerDocument && "string" === typeof href && href) {
			var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
			limitedEscapedHref = "link[rel=\"" + rel + "\"][href=\"" + limitedEscapedHref + "\"]";
			"string" === typeof crossOrigin && (limitedEscapedHref += "[crossorigin=\"" + crossOrigin + "\"]");
			preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = {
				rel,
				crossOrigin,
				href
			}, null === ownerDocument.querySelector(limitedEscapedHref) && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
		}
	}
	function prefetchDNS(href) {
		previousDispatcher.D(href);
		preconnectAs("dns-prefetch", href, null);
	}
	function preconnect(href, crossOrigin) {
		previousDispatcher.C(href, crossOrigin);
		preconnectAs("preconnect", href, crossOrigin);
	}
	function preload(href, as, options) {
		previousDispatcher.L(href, as, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href && as) {
			var preloadSelector = "link[rel=\"preload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"]";
			"image" === as ? options && options.imageSrcSet ? (preloadSelector += "[imagesrcset=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSrcSet) + "\"]", "string" === typeof options.imageSizes && (preloadSelector += "[imagesizes=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSizes) + "\"]")) : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]" : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]";
			var key = preloadSelector;
			switch (as) {
				case "style":
					key = getStyleKey(href);
					break;
				case "script": key = getScriptKey(href);
			}
			if (!(preloadPropsMap.has(key) || (href = assign({
				rel: "preload",
				href: "image" === as && options && options.imageSrcSet ? void 0 : href,
				as
			}, options), preloadPropsMap.set(key, href), null !== ownerDocument.querySelector(preloadSelector) || "style" === as && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || "script" === as && ownerDocument.querySelector(getScriptSelectorFromKey(key))))) {
				var instance = ownerDocument.createElement("link");
				setInitialProperties(instance, "link", href);
				"style" === as && (instance[internalLoadPendingKey] = !0, instance.onload = instance.onerror = function() {
					clearPendingLoadOnNode(instance);
				});
				markNodeAsHoistable(instance);
				ownerDocument.head.appendChild(instance);
			}
		}
	}
	function preloadModule(href, options) {
		previousDispatcher.m(href, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var as = options && "string" === typeof options.as ? options.as : "script", preloadSelector = "link[rel=\"modulepreload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"][href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]", key = preloadSelector;
			switch (as) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": key = getScriptKey(href);
			}
			if (!preloadPropsMap.has(key) && (href = assign({
				rel: "modulepreload",
				href
			}, options), preloadPropsMap.set(key, href), null === ownerDocument.querySelector(preloadSelector))) {
				switch (as) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (ownerDocument.querySelector(getScriptSelectorFromKey(key))) return;
				}
				as = ownerDocument.createElement("link");
				setInitialProperties(as, "link", href);
				markNodeAsHoistable(as);
				ownerDocument.head.appendChild(as);
			}
		}
	}
	function preinitStyle(href, precedence, options) {
		previousDispatcher.S(href, precedence, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
			precedence = precedence || "default";
			var resource = styles.get(key);
			if (!resource) {
				var state = {
					loading: 0,
					preload: null
				};
				if (resource = ownerDocument.querySelector(getStylesheetSelectorFromKey(key))) state.loading = 5;
				else {
					href = assign({
						rel: "stylesheet",
						href,
						"data-precedence": precedence
					}, options);
					(options = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options);
					var link = resource = ownerDocument.createElement("link");
					markNodeAsHoistable(link);
					setInitialProperties(link, "link", href);
					link._p = new Promise(function(resolve, reject) {
						link.onload = resolve;
						link.onerror = reject;
					});
					link.addEventListener("load", function() {
						state.loading |= 1;
					});
					link.addEventListener("error", function() {
						state.loading |= 2;
					});
					state.loading |= 4;
					insertStylesheet(resource, precedence, ownerDocument);
				}
				resource = {
					type: "stylesheet",
					instance: resource,
					count: 1,
					state
				};
				styles.set(key, resource);
			}
		}
	}
	function preinitScript(src, options) {
		previousDispatcher.X(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function preinitModuleScript(src, options) {
		previousDispatcher.M(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0,
				type: "module"
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function getResource(type, currentProps, pendingProps, currentResource) {
		var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
		if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
		switch (type) {
			case "meta":
			case "title": return null;
			case "style": return "string" === typeof pendingProps.precedence && "string" === typeof pendingProps.href ? (pendingProps = getStyleKey(pendingProps.href), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if ("stylesheet" === pendingProps.rel && "string" === typeof pendingProps.href && "string" === typeof pendingProps.precedence) {
					type = getStyleKey(pendingProps.href);
					var styles$268 = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, resource$269 = styles$268.get(type);
					resource$269 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$269 = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, styles$268.set(type, resource$269), (styles$268 = JSCompiler_inline_result.querySelector(getStylesheetSelectorFromKey(type))) ? styles$268._p || (resource$269.instance = styles$268, resource$269.state.loading = 5) : (styles$268 = preloadPropsMap.get(type), styles$268 || (styles$268 = {
						rel: "preload",
						as: "style",
						href: pendingProps.href,
						crossOrigin: pendingProps.crossOrigin,
						integrity: pendingProps.integrity,
						media: pendingProps.media,
						hrefLang: pendingProps.hrefLang,
						referrerPolicy: pendingProps.referrerPolicy
					}, preloadPropsMap.set(type, styles$268)), preloadStylesheet(JSCompiler_inline_result, type, styles$268, resource$269.state)));
					if (currentProps && null === currentResource) throw Error(formatProdErrorMessage(528, ""));
					return resource$269;
				}
				if (currentProps && null !== currentResource) throw Error(formatProdErrorMessage(529, ""));
				return null;
			case "script": return currentProps = pendingProps.async, pendingProps = pendingProps.src, "string" === typeof pendingProps && currentProps && "function" !== typeof currentProps && "symbol" !== typeof currentProps ? (pendingProps = getScriptKey(pendingProps), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableScripts, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(formatProdErrorMessage(444, type));
		}
	}
	function getStyleKey(href) {
		return "href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"";
	}
	function getStylesheetSelectorFromKey(key) {
		return "link[rel=\"stylesheet\"][" + key + "]";
	}
	function stylesheetPropsFromRawProps(rawProps) {
		return assign({}, rawProps, {
			"data-precedence": rawProps.precedence,
			precedence: null
		});
	}
	function preloadStylesheet(ownerDocument, key, preloadProps, state) {
		if (key = ownerDocument.querySelector("link[rel=\"preload\"][as=\"style\"][" + key + "]")) {
			if (!0 !== key[internalLoadPendingKey]) {
				state.loading = 1;
				return;
			}
		} else key = ownerDocument.createElement("link"), key[internalLoadPendingKey] = !0, key.onload = key.onerror = clearPendingLoadOnNode.bind(null, key), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key);
		state.preload = key;
		key.addEventListener("load", function() {
			return state.loading |= 1;
		});
		key.addEventListener("error", function() {
			return state.loading |= 2;
		});
	}
	function getScriptKey(src) {
		return "[src=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(src) + "\"]";
	}
	function getScriptSelectorFromKey(key) {
		return "script[async]" + key;
	}
	function acquireResource(hoistableRoot, resource, props) {
		resource.count++;
		if (null === resource.instance) switch (resource.type) {
			case "style":
				var instance = hoistableRoot.querySelector("style[data-href~=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + "\"]");
				if (instance) return resource.instance = instance, markNodeAsHoistable(instance), instance;
				var styleProps = assign({}, props, {
					"data-href": props.href,
					"data-precedence": props.precedence,
					href: null,
					precedence: null
				});
				instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement("style");
				markNodeAsHoistable(instance);
				setInitialProperties(instance, "style", styleProps);
				insertStylesheet(instance, props.precedence, hoistableRoot);
				return resource.instance = instance;
			case "stylesheet":
				styleProps = getStyleKey(props.href);
				var instance$274 = hoistableRoot.querySelector(getStylesheetSelectorFromKey(styleProps));
				if (instance$274) return resource.state.loading |= 4, resource.instance = instance$274, markNodeAsHoistable(instance$274), instance$274;
				instance = stylesheetPropsFromRawProps(props);
				(styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
				instance$274 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
				markNodeAsHoistable(instance$274);
				var linkInstance = instance$274;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance$274, "link", instance);
				resource.state.loading |= 4;
				insertStylesheet(instance$274, props.precedence, hoistableRoot);
				return resource.instance = instance$274;
			case "script":
				instance$274 = getScriptKey(props.src);
				if (styleProps = hoistableRoot.querySelector(getScriptSelectorFromKey(instance$274))) return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
				instance = props;
				if (styleProps = preloadPropsMap.get(instance$274)) instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
				hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
				styleProps = hoistableRoot.createElement("script");
				markNodeAsHoistable(styleProps);
				setInitialProperties(styleProps, "link", instance);
				hoistableRoot.head.appendChild(styleProps);
				return resource.instance = styleProps;
			case "void": return null;
			default: throw Error(formatProdErrorMessage(443, resource.type));
		}
		else "stylesheet" === resource.type && 0 === (resource.state.loading & 4) && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
		return resource.instance;
	}
	function insertStylesheet(instance, precedence, root) {
		for (var nodes = root.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (node.dataset.precedence === precedence) prior = node;
			else if (prior !== last) break;
		}
		prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = 9 === root.nodeType ? root.head : root, precedence.insertBefore(instance, precedence.firstChild));
	}
	function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
		stylesheetProps.crossOrigin ?? (stylesheetProps.crossOrigin = preloadProps.crossOrigin);
		stylesheetProps.referrerPolicy ?? (stylesheetProps.referrerPolicy = preloadProps.referrerPolicy);
		stylesheetProps.title ?? (stylesheetProps.title = preloadProps.title);
	}
	function adoptPreloadPropsForScript(scriptProps, preloadProps) {
		scriptProps.crossOrigin ?? (scriptProps.crossOrigin = preloadProps.crossOrigin);
		scriptProps.referrerPolicy ?? (scriptProps.referrerPolicy = preloadProps.referrerPolicy);
		scriptProps.integrity ?? (scriptProps.integrity = preloadProps.integrity);
	}
	var tagCaches = null;
	function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
		if (null === tagCaches) {
			var cache = /* @__PURE__ */ new Map();
			var caches = tagCaches = /* @__PURE__ */ new Map();
			caches.set(ownerDocument, cache);
		} else caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
		if (cache.has(type)) return cache;
		cache.set(type, null);
		ownerDocument = ownerDocument.getElementsByTagName(type);
		for (caches = 0; caches < ownerDocument.length; caches++) {
			var node = ownerDocument[caches];
			if (!(node[internalHoistableMarker] || node[internalInstanceKey] || "link" === type && "stylesheet" === node.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== node.namespaceURI) {
				var nodeKey = node.getAttribute(keyAttribute) || "";
				nodeKey = type + nodeKey;
				var existing = cache.get(nodeKey);
				existing ? existing.push(node) : cache.set(nodeKey, [node]);
			}
		}
		return cache;
	}
	function mountHoistable(hoistableRoot, type, instance) {
		hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
		hoistableRoot.head.insertBefore(instance, "title" === type ? hoistableRoot.querySelector("head > title") : null);
	}
	function isHostHoistableType(type, props, hostContext) {
		if (1 === hostContext || null != props.itemProp) return !1;
		switch (type) {
			case "meta":
			case "title": return !0;
			case "style":
				if ("string" !== typeof props.precedence || "string" !== typeof props.href || "" === props.href) break;
				return !0;
			case "link":
				if ("string" !== typeof props.rel || "string" !== typeof props.href || "" === props.href || props.onLoad || props.onError) break;
				switch (props.rel) {
					case "stylesheet": return type = props.disabled, "string" === typeof props.precedence && null == type;
					default: return !0;
				}
			case "script": if (props.async && "function" !== typeof props.async && "symbol" !== typeof props.async && !props.onLoad && !props.onError && props.src && "string" === typeof props.src) return !0;
		}
		return !1;
	}
	function maySuspendCommit(type, props) {
		return "img" === type && null != props.src && "" !== props.src && null == props.onLoad && "lazy" !== props.loading;
	}
	function preloadResource(resource) {
		return "stylesheet" === resource.type && 0 === (resource.state.loading & 3) ? !1 : !0;
	}
	function estimateImageBytes(instance) {
		return (instance.width || 100) * (instance.height || 100) * ("number" === typeof devicePixelRatio ? devicePixelRatio : 1) * .25;
	}
	function suspendInstance(state, instance) {
		"function" === typeof instance.decode && (state.imgCount++, instance.complete || (state.imgBytes += estimateImageBytes(instance), state.suspenseyImages.push(instance)), state = onUnsuspendImg.bind(state), instance.decode().then(state, state));
	}
	function suspendResource(state, hoistableRoot, resource, props) {
		if ("stylesheet" === resource.type && ("string" !== typeof props.media || !1 !== matchMedia(props.media).matches) && 0 === (resource.state.loading & 4)) {
			if (null === resource.instance) {
				var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(getStylesheetSelectorFromKey(key));
				if (instance) {
					hoistableRoot = instance._p;
					null !== hoistableRoot && "object" === typeof hoistableRoot && "function" === typeof hoistableRoot.then && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state));
					resource.state.loading |= 4;
					resource.instance = instance;
					markNodeAsHoistable(instance);
					return;
				}
				instance = hoistableRoot.ownerDocument || hoistableRoot;
				props = stylesheetPropsFromRawProps(props);
				(key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
				instance = instance.createElement("link");
				markNodeAsHoistable(instance);
				var linkInstance = instance;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance, "link", props);
				resource.instance = instance;
			}
			null === state.stylesheets && (state.stylesheets = /* @__PURE__ */ new Map());
			state.stylesheets.set(resource, hoistableRoot);
			(hoistableRoot = resource.state.preload) && 0 === (resource.state.loading & 3) && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
		}
	}
	var estimatedBytesWithinLimit = 0;
	function waitForCommitToBeReady(state, timeoutOffset) {
		state.stylesheets && 0 === state.count && insertSuspendedStylesheets(state, state.stylesheets);
		return 0 < state.count || 0 < state.imgCount ? function(commit) {
			var stylesheetTimer = setTimeout(function() {
				state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets);
				if (state.unsuspend) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, 6e4 + timeoutOffset);
			0 < state.imgBytes && 0 === estimatedBytesWithinLimit && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
			var imgTimer = setTimeout(function() {
				state.waitingForImages = !1;
				if (0 === state.count && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset);
			state.unsuspend = commit;
			return function() {
				state.unsuspend = null;
				clearTimeout(stylesheetTimer);
				clearTimeout(imgTimer);
			};
		} : null;
	}
	function checkIfFullyUnsuspended(state) {
		if (0 === state.count && (0 === state.imgCount || !state.waitingForImages)) {
			if (state.stylesheets) insertSuspendedStylesheets(state, state.stylesheets);
			else if (state.unsuspend) {
				var unsuspend = state.unsuspend;
				state.unsuspend = null;
				unsuspend();
			}
		}
	}
	function onUnsuspend() {
		this.count--;
		checkIfFullyUnsuspended(this);
	}
	function onUnsuspendImg() {
		this.imgCount--;
		checkIfFullyUnsuspended(this);
	}
	var precedencesByRoot = null;
	function insertSuspendedStylesheets(state, resources) {
		state.stylesheets = null;
		null !== state.unsuspend && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
	}
	function insertStylesheetIntoRoot(root, resource) {
		if (!(resource.state.loading & 4)) {
			var precedences = precedencesByRoot.get(root);
			if (precedences) var last = precedences.get(null);
			else {
				precedences = /* @__PURE__ */ new Map();
				precedencesByRoot.set(root, precedences);
				for (var nodes = root.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < nodes.length; i++) {
					var node = nodes[i];
					if ("LINK" === node.nodeName || "not all" !== node.getAttribute("media")) precedences.set(node.dataset.precedence, node), last = node;
				}
				last && precedences.set(null, last);
			}
			nodes = resource.instance;
			node = nodes.getAttribute("data-precedence");
			i = precedences.get(node) || last;
			i === last && precedences.set(null, nodes);
			precedences.set(node, nodes);
			this.count++;
			last = onUnsuspend.bind(this);
			nodes.addEventListener("load", last);
			nodes.addEventListener("error", last);
			i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root = 9 === root.nodeType ? root.head : root, root.insertBefore(nodes, root.firstChild));
			resource.state.loading |= 4;
		}
	}
	var HostTransitionContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Provider: null,
		Consumer: null,
		_currentValue: sharedNotPendingObject,
		_currentValue2: sharedNotPendingObject,
		_threadCount: 0
	};
	function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
		this.tag = 1;
		this.containerInfo = containerInfo;
		this.pingCache = this.current = this.pendingChildren = null;
		this.timeoutHandle = -1;
		this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
		this.callbackPriority = 0;
		this.expirationTimes = createLaneMap(-1);
		this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
		this.entanglements = createLaneMap(0);
		this.hiddenUpdates = createLaneMap(null);
		this.identifierPrefix = identifierPrefix;
		this.onUncaughtError = onUncaughtError;
		this.onCaughtError = onCaughtError;
		this.onRecoverableError = onRecoverableError;
		this.pooledCache = null;
		this.pooledCacheLanes = 0;
		this.formState = formState;
		this.transitionTypes = null;
		this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
		containerInfo = new FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState);
		tag = 1;
		!0 === isStrictMode && (tag |= 24);
		isStrictMode = createFiberImplClass(3, null, null, tag);
		containerInfo.current = isStrictMode;
		isStrictMode.stateNode = containerInfo;
		tag = createCache();
		tag.refCount++;
		containerInfo.pooledCache = tag;
		tag.refCount++;
		isStrictMode.memoizedState = {
			element: initialChildren,
			isDehydrated: hydrate,
			cache: tag
		};
		initializeUpdateQueue(isStrictMode);
		return containerInfo;
	}
	function getContextForSubtree(parentComponent) {
		if (!parentComponent) return emptyContextObject;
		parentComponent = emptyContextObject;
		return parentComponent;
	}
	function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
		parentComponent = getContextForSubtree(parentComponent);
		null === container.context ? container.context = parentComponent : container.pendingContext = parentComponent;
		container = createUpdate(lane);
		container.payload = { element };
		callback = void 0 === callback ? null : callback;
		null !== callback && (container.callback = callback);
		element = enqueueUpdate(rootFiber, container, lane);
		null !== element && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
	}
	function markRetryLaneImpl(fiber, retryLane) {
		fiber = fiber.memoizedState;
		if (null !== fiber && null !== fiber.dehydrated) {
			var a = fiber.retryLane;
			fiber.retryLane = 0 !== a && a < retryLane ? a : retryLane;
		}
	}
	function markRetryLaneIfNotHydrated(fiber, retryLane) {
		markRetryLaneImpl(fiber, retryLane);
		(fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
	}
	function attemptContinuousHydration(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var root = enqueueConcurrentRenderForLane(fiber, 67108864);
			null !== root && scheduleUpdateOnFiber(root, fiber, 67108864);
			markRetryLaneIfNotHydrated(fiber, 67108864);
		}
	}
	function attemptHydrationAtCurrentPriority(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var lane = requestUpdateLane();
			lane = getBumpedLaneForHydrationByLane(lane);
			var root = enqueueConcurrentRenderForLane(fiber, lane);
			null !== root && scheduleUpdateOnFiber(root, fiber, lane);
			markRetryLaneIfNotHydrated(fiber, lane);
		}
	}
	var _enabled = !0;
	function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (_enabled) {
			var blockedOn = findInstanceBlockingEvent(nativeEvent);
			if (null === blockedOn) dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer), clearIfContinuousEvent(domEventName, nativeEvent);
			else if (queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)) nativeEvent.stopPropagation();
			else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
				for (; null !== blockedOn;) {
					var fiber = getInstanceFromNode(blockedOn);
					if (null !== fiber) switch (fiber.tag) {
						case 3:
							fiber = fiber.stateNode;
							if (fiber.current.memoizedState.isDehydrated) {
								var lanes = getHighestPriorityLanes(fiber.pendingLanes);
								if (0 !== lanes) {
									var root = fiber;
									root.pendingLanes |= 2;
									for (root.entangledLanes |= 2; lanes;) {
										var lane = 1 << 31 - clz32(lanes);
										root.entanglements[1] |= lane;
										lanes &= ~lane;
									}
									ensureRootIsScheduled(fiber);
									0 === (executionContext & 6) && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0, !1));
								}
							}
							break;
						case 31:
						case 13: root = enqueueConcurrentRenderForLane(fiber, 2), null !== root && scheduleUpdateOnFiber(root, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
					}
					fiber = findInstanceBlockingEvent(nativeEvent);
					null === fiber && dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer);
					if (fiber === blockedOn) break;
					blockedOn = fiber;
				}
				null !== blockedOn && nativeEvent.stopPropagation();
			} else dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, null, targetContainer);
		}
	}
	function findInstanceBlockingEvent(nativeEvent) {
		nativeEvent = getEventTarget(nativeEvent);
		return findInstanceBlockingTarget(nativeEvent);
	}
	var return_targetInst = null;
	function findInstanceBlockingTarget(targetNode) {
		return_targetInst = null;
		targetNode = getClosestInstanceFromNode(targetNode);
		if (null !== targetNode) {
			var nearestMounted = getNearestMountedFiber(targetNode);
			if (null === nearestMounted) targetNode = null;
			else {
				var tag = nearestMounted.tag;
				if (13 === tag) {
					targetNode = getSuspenseInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (31 === tag) {
					targetNode = getActivityInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (3 === tag) {
					if (nearestMounted.stateNode.current.memoizedState.isDehydrated) return 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					targetNode = null;
				} else nearestMounted !== targetNode && (targetNode = null);
			}
		}
		return_targetInst = targetNode;
		return null;
	}
	function getEventPriority(domEventName) {
		switch (domEventName) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (getCurrentPriorityLevel()) {
				case ImmediatePriority: return 2;
				case UserBlockingPriority: return 8;
				case NormalPriority$1:
				case LowPriority: return 32;
				case IdlePriority: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hasScheduledReplayAttempt = !1;
	var queuedFocus = null;
	var queuedDrag = null;
	var queuedMouse = null;
	var queuedPointers = /* @__PURE__ */ new Map();
	var queuedPointerCaptures = /* @__PURE__ */ new Map();
	var queuedExplicitHydrationTargets = [];
	var discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function clearIfContinuousEvent(domEventName, nativeEvent) {
		switch (domEventName) {
			case "focusin":
			case "focusout":
				queuedFocus = null;
				break;
			case "dragenter":
			case "dragleave":
				queuedDrag = null;
				break;
			case "mouseover":
			case "mouseout":
				queuedMouse = null;
				break;
			case "pointerover":
			case "pointerout":
				queuedPointers.delete(nativeEvent.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": queuedPointerCaptures.delete(nativeEvent.pointerId);
		}
	}
	function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (null === existingQueuedEvent || existingQueuedEvent.nativeEvent !== nativeEvent) return existingQueuedEvent = {
			blockedOn,
			domEventName,
			eventSystemFlags,
			nativeEvent,
			targetContainers: [targetContainer]
		}, null !== blockedOn && (blockedOn = getInstanceFromNode(blockedOn), null !== blockedOn && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
		existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
		blockedOn = existingQueuedEvent.targetContainers;
		null !== targetContainer && -1 === blockedOn.indexOf(targetContainer) && blockedOn.push(targetContainer);
		return existingQueuedEvent;
	}
	function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		switch (domEventName) {
			case "focusin": return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(queuedFocus, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "dragenter": return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(queuedDrag, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "mouseover": return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(queuedMouse, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "pointerover":
				var pointerId = nativeEvent.pointerId;
				queuedPointers.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointers.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent));
				return !0;
			case "gotpointercapture": return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointerCaptures.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)), !0;
		}
		return !1;
	}
	function attemptExplicitHydrationTarget(queuedTarget) {
		var targetInst = getClosestInstanceFromNode(queuedTarget.target);
		if (null !== targetInst) {
			var nearestMounted = getNearestMountedFiber(targetInst);
			if (null !== nearestMounted) {
				if (targetInst = nearestMounted.tag, 13 === targetInst) {
					if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (31 === targetInst) {
					if (targetInst = getActivityInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (3 === targetInst && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
					queuedTarget.blockedOn = 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					return;
				}
			}
		}
		queuedTarget.blockedOn = null;
	}
	function attemptReplayContinuousQueuedEvent(queuedEvent) {
		if (null !== queuedEvent.blockedOn) return !1;
		for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length;) {
			var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
			if (null === nextBlockedOn) {
				nextBlockedOn = queuedEvent.nativeEvent;
				var nativeEventClone = new nextBlockedOn.constructor(nextBlockedOn.type, nextBlockedOn);
				currentReplayingEvent = nativeEventClone;
				nextBlockedOn.target.dispatchEvent(nativeEventClone);
				currentReplayingEvent = null;
			} else return targetContainers = getInstanceFromNode(nextBlockedOn), null !== targetContainers && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, !1;
			targetContainers.shift();
		}
		return !0;
	}
	function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
		attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
	}
	function replayUnblockedEvents() {
		hasScheduledReplayAttempt = !1;
		null !== queuedFocus && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
		null !== queuedDrag && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
		null !== queuedMouse && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
		queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
		queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
	}
	function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
		queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = !0, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, replayUnblockedEvents)));
	}
	var lastScheduledReplayQueue = null;
	function scheduleReplayQueueIfNeeded(formReplayingQueue) {
		lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, function() {
			lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
			for (var i = 0; i < formReplayingQueue.length; i += 3) {
				var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
				if ("function" !== typeof submitterOrAction) if (null === findInstanceBlockingTarget(submitterOrAction || form)) continue;
				else break;
				var formInst = getInstanceFromNode(form);
				null !== formInst && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(formInst, {
					pending: !0,
					data: formData,
					method: form.method,
					action: submitterOrAction
				}, submitterOrAction, formData));
			}
		}));
	}
	function retryIfBlockedOn(unblocked) {
		function unblock(queuedEvent) {
			return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
		}
		null !== queuedFocus && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
		null !== queuedDrag && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
		null !== queuedMouse && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
		queuedPointers.forEach(unblock);
		queuedPointerCaptures.forEach(unblock);
		for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
			var queuedTarget = queuedExplicitHydrationTargets[i];
			queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
		}
		for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], null === i.blockedOn);) attemptExplicitHydrationTarget(i), null === i.blockedOn && queuedExplicitHydrationTargets.shift();
		i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
		if (null != i) for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
			var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
			if ("function" === typeof submitterOrAction) formProps || scheduleReplayQueueIfNeeded(i);
			else if (formProps) {
				var action = null;
				if (submitterOrAction && submitterOrAction.hasAttribute("formAction")) {
					if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null) action = formProps.formAction;
					else if (null !== findInstanceBlockingTarget(form)) continue;
				} else action = formProps.action;
				"function" === typeof action ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
				scheduleReplayQueueIfNeeded(i);
			}
		}
	}
	function defaultOnDefaultTransitionIndicator() {
		function handleNavigate(event) {
			event.canIntercept && "react-transition" === event.info && event.intercept({
				handler: function() {
					return new Promise(function(resolve) {
						return pendingResolve = resolve;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function handleNavigateComplete() {
			null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			isCancelled || setTimeout(startFakeNavigation, 20);
		}
		function startFakeNavigation() {
			if (!isCancelled && !navigation.transition) {
				var currentEntry = navigation.currentEntry;
				currentEntry && null != currentEntry.url && navigation.navigate(currentEntry.url, {
					state: currentEntry.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if ("object" === typeof navigation) {
			var isCancelled = !1, pendingResolve = null;
			navigation.addEventListener("navigate", handleNavigate);
			navigation.addEventListener("navigatesuccess", handleNavigateComplete);
			navigation.addEventListener("navigateerror", handleNavigateComplete);
			setTimeout(startFakeNavigation, 100);
			return function() {
				isCancelled = !0;
				navigation.removeEventListener("navigate", handleNavigate);
				navigation.removeEventListener("navigatesuccess", handleNavigateComplete);
				navigation.removeEventListener("navigateerror", handleNavigateComplete);
				null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			};
		}
	}
	function ReactDOMRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
		var root = this._internalRoot;
		if (null === root) throw Error(formatProdErrorMessage(409));
		updateContainerImpl(root.current, requestUpdateLane(), children, root, null, null);
	};
	ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
		var root = this._internalRoot;
		if (null !== root) {
			this._internalRoot = null;
			var container = root.containerInfo;
			updateContainerImpl(root.current, 2, null, root, null, null);
			flushSyncWork$1();
			container[internalContainerInstanceKey] = null;
		}
	};
	function ReactDOMHydrationRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
		if (target) {
			var updatePriority = resolveUpdatePriority();
			target = {
				blockedOn: null,
				target,
				priority: updatePriority
			};
			for (var i = 0; i < queuedExplicitHydrationTargets.length && 0 !== updatePriority && updatePriority < queuedExplicitHydrationTargets[i].priority; i++);
			queuedExplicitHydrationTargets.splice(i, 0, target);
			0 === i && attemptExplicitHydrationTarget(target);
		}
	};
	var isomorphicReactPackageVersion$jscomp$inline_2043 = React.version;
	if ("19.3.1" !== isomorphicReactPackageVersion$jscomp$inline_2043) throw Error(formatProdErrorMessage(527, isomorphicReactPackageVersion$jscomp$inline_2043, "19.3.1"));
	ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
		var fiber = componentOrElement._reactInternals;
		if (void 0 === fiber) {
			if ("function" === typeof componentOrElement.render) throw Error(formatProdErrorMessage(188));
			componentOrElement = Object.keys(componentOrElement).join(",");
			throw Error(formatProdErrorMessage(268, componentOrElement));
		}
		componentOrElement = findCurrentFiberUsingSlowPath(fiber);
		componentOrElement = null !== componentOrElement ? findCurrentHostFiberImpl(componentOrElement) : null;
		componentOrElement = null === componentOrElement ? null : componentOrElement.stateNode;
		return componentOrElement;
	};
	var internals$jscomp$inline_2586 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: ReactSharedInternals,
		reconcilerVersion: "19.3.1"
	};
	if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
		var hook$jscomp$inline_2587 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!hook$jscomp$inline_2587.isDisabled && hook$jscomp$inline_2587.supportsFiber) try {
			rendererID = hook$jscomp$inline_2587.inject(internals$jscomp$inline_2586), injectedHook = hook$jscomp$inline_2587;
		} catch (err) {}
	}
	exports.createRoot = function(container, options) {
		if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
		var isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
		null !== options && void 0 !== options && (!0 === options.unstable_strictMode && (isStrictMode = !0), void 0 !== options.identifierPrefix && (identifierPrefix = options.identifierPrefix), void 0 !== options.onUncaughtError && (onUncaughtError = options.onUncaughtError), void 0 !== options.onCaughtError && (onCaughtError = options.onCaughtError), void 0 !== options.onRecoverableError && (onRecoverableError = options.onRecoverableError));
		options = createFiberRoot(container, 1, !1, null, null, isStrictMode, identifierPrefix, null, onUncaughtError, onCaughtError, onRecoverableError, defaultOnDefaultTransitionIndicator);
		container[internalContainerInstanceKey] = options.current;
		listenToAllSupportedEvents(container);
		return new ReactDOMRoot(options);
	};
}));
// node_modules/react-dom/client.js
var require_client = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_client_production();
}));
// node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
// node_modules/react/jsx-runtime.js
var require_jsx_runtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
}));
// src/context/TradingContext.tsx
var import_client = require_client();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var HESABI_ESLAM1_DEFAULT_ACCOUNT = {
	id: "hesabi-eslam-1",
	name: "حسابي اسلام1",
	broker: "Exness Technologies Ltd",
	server: "Exness-MT5Real35",
	accountNumber: "256476261",
	balance: 53.91,
	currency: "USD",
	type: "real",
	leverage: "1:2000",
	logoType: "exness",
	lastKnownLabel: "Standard · Access Point #3, Hedge"
};
var INITIAL_ACCOUNTS = [
	{
		id: "eslam-1-real",
		name: "إسلام 1",
		broker: "Exness Technologies Ltd",
		server: "Exness-MT5Real35",
		accountNumber: "256476260",
		balance: 186.4,
		currency: "USD",
		type: "real",
		leverage: "1:2000",
		logoType: "exness",
		lastKnownLabel: "Standard · Access Point #3, Hedge"
	},
	HESABI_ESLAM1_DEFAULT_ACCOUNT,
	{
		id: "exness-real-33",
		name: "Standard",
		broker: "Exness Technologies Ltd",
		server: "Exness-MT5Real33",
		accountNumber: "252622825",
		balance: 0,
		currency: "USD",
		type: "real",
		leverage: "1:2000",
		logoType: "exness",
		lastKnownLabel: "Access Point #3, Hedge"
	},
	{
		id: "exness-trial-16",
		name: "Standard",
		broker: "Exness Technologies Ltd",
		server: "Exness-MT5Trial16",
		accountNumber: "472970564",
		balance: 29.35,
		currency: "USD",
		type: "demo",
		leverage: "1:200",
		logoType: "exness",
		lastKnownLabel: "آخر ما عرف، USD"
	},
	{
		id: "metaquotes-demo",
		name: "Eslam Alqadasi",
		broker: "MetaQuotes Ltd.",
		server: "MetaQuotes-Demo",
		accountNumber: "5058743039",
		balance: 3360.09,
		currency: "USD",
		type: "demo",
		leverage: "1:100",
		logoType: "metaquotes",
		lastKnownLabel: "آخر ما عرف، USD"
	}
];
var INITIAL_QUOTES = [
	{
		symbol: "BTCUSDm",
		name: "Bitcoin vs US Dollar",
		digits: 2,
		bid: 63950.98,
		ask: 63957.38,
		spread: 640,
		high: 68375.71,
		low: 61802.34,
		time: "10:44:07",
		change: -1.24,
		tickDirection: "up",
		category: "crypto",
		contractSize: 1,
		source: "Binance Live"
	},
	{
		symbol: "XAUUSDm",
		name: "Gold vs US Dollar",
		digits: 2,
		bid: 3648.41,
		ask: 3648.42,
		spread: 1,
		high: 3686.66,
		low: 3576.81,
		time: "10:44:07",
		change: .86,
		tickDirection: "up",
		category: "metals",
		contractSize: 100,
		source: "Binance Live"
	},
	{
		symbol: "XAGUSDm",
		name: "Silver vs US Dollar",
		digits: 3,
		bid: 44.25,
		ask: 44.26,
		spread: 10,
		high: 45.01,
		low: 42.32,
		time: "10:44:07",
		change: 2.36,
		tickDirection: "up",
		category: "metals",
		contractSize: 5e3,
		source: "Binance Live"
	},
	{
		symbol: "USOILm",
		name: "WTI Crude Oil vs US Dollar",
		digits: 3,
		bid: 84.553,
		ask: 84.583,
		spread: 30,
		high: 85.191,
		low: 84.005,
		time: "10:44:05",
		change: .73,
		tickDirection: "up",
		category: "commodities",
		contractSize: 1e3,
		source: "NYMEX Live"
	},
	{
		symbol: "ETHUSDm",
		name: "Ethereum vs US Dollar",
		digits: 2,
		bid: 2485.4,
		ask: 2486.9,
		spread: 150,
		high: 2540,
		low: 2410,
		time: "10:44:05",
		change: .84,
		tickDirection: "up",
		category: "crypto",
		contractSize: 1,
		source: "Binance Live"
	},
	{
		symbol: "BCHUSDm",
		name: "Bitcoin Cash vs US Dollar",
		digits: 2,
		bid: 368.25,
		ask: 369.1,
		spread: 85,
		high: 375.8,
		low: 358.4,
		time: "10:44:02",
		change: .45,
		tickDirection: "up",
		category: "crypto",
		contractSize: 1
	},
	{
		symbol: "BTCJPYm",
		name: "Bitcoin vs Japanese Yen",
		digits: 0,
		bid: 9842510,
		ask: 9845120,
		spread: 2610,
		high: 998e4,
		low: 969e4,
		time: "10:44:01",
		change: -.95,
		tickDirection: "down",
		category: "crypto",
		contractSize: 1
	},
	{
		symbol: "LTCUSDm",
		name: "Litecoin vs US Dollar",
		digits: 2,
		bid: 72.45,
		ask: 72.62,
		spread: 17,
		high: 74.1,
		low: 71.2,
		time: "10:44:00",
		change: .31,
		tickDirection: "up",
		category: "crypto",
		contractSize: 1
	},
	{
		symbol: "XRPUSDm",
		name: "Ripple vs US Dollar",
		digits: 4,
		bid: .5482,
		ask: .5489,
		spread: 7,
		high: .562,
		low: .539,
		time: "10:44:04",
		change: 1.12,
		tickDirection: "up",
		category: "crypto",
		contractSize: 100
	},
	{
		symbol: "ADAUSDm",
		name: "Cardano vs US Dollar",
		digits: 4,
		bid: .3645,
		ask: .3652,
		spread: 7,
		high: .371,
		low: .358,
		time: "10:44:00",
		change: -.28,
		tickDirection: "down",
		category: "crypto",
		contractSize: 100
	},
	{
		symbol: "BNBUSDm",
		name: "Binance Coin vs US Dollar",
		digits: 2,
		bid: 584.2,
		ask: 584.9,
		spread: 70,
		high: 592,
		low: 576.5,
		time: "10:44:03",
		change: .65,
		tickDirection: "up",
		category: "crypto",
		contractSize: 1
	},
	{
		symbol: "DOTUSDm",
		name: "Polkadot vs US Dollar",
		digits: 3,
		bid: 4.382,
		ask: 4.395,
		spread: 13,
		high: 4.49,
		low: 4.29,
		time: "10:44:02",
		change: -.44,
		tickDirection: "down",
		category: "crypto",
		contractSize: 10
	},
	{
		symbol: "EURUSDm",
		name: "Euro vs US Dollar",
		digits: 5,
		bid: 1.08425,
		ask: 1.08437,
		spread: 12,
		high: 1.0874,
		low: 1.0821,
		time: "10:44:07",
		change: -.05,
		tickDirection: "down",
		category: "forex",
		contractSize: 1e5
	},
	{
		symbol: "GBPUSDm",
		name: "Great Britain Pound vs US Dollar",
		digits: 5,
		bid: 1.2678,
		ask: 1.26795,
		spread: 15,
		high: 1.2715,
		low: 1.2642,
		time: "10:44:06",
		change: .18,
		tickDirection: "up",
		category: "forex",
		contractSize: 1e5
	},
	{
		symbol: "USDJPYm",
		name: "US Dollar vs Japanese Yen",
		digits: 3,
		bid: 154.62,
		ask: 154.634,
		spread: 14,
		high: 155.2,
		low: 154.1,
		time: "10:44:05",
		change: .32,
		tickDirection: "up",
		category: "forex",
		contractSize: 1e5
	},
	{
		symbol: "US30m",
		name: "Dow Jones Industrial Average",
		digits: 1,
		bid: 39420.5,
		ask: 39423.5,
		spread: 30,
		high: 39650,
		low: 39210,
		time: "10:44:01",
		change: -.25,
		tickDirection: "down",
		category: "indices",
		contractSize: 1
	}
];
var INITIAL_POSITIONS = [{
	id: "pos-btc-1",
	ticket: 0xa54cce0d,
	symbol: "BTCUSDm",
	type: "buy",
	lots: .01,
	openPrice: 63580,
	currentPrice: 63950.98,
	sl: 61800,
	tp: 66800,
	swap: 0,
	commission: 0,
	profit: 3.71,
	openTime: "2026.11.15 06:15:22",
	accountId: "exness-real-33"
}];
function formatDateYMD(date) {
	return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
}
function isHesabiEslam1Name(name) {
	if (!name) return false;
	return name.trim().replace(/\s+/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي") === "حسابياسلام1";
}
function createHesabiEslam1Deals(accountId) {
	return [
		{
			id: `hesabi-deal-4-${accountId}`,
			ticket: 0xf4984f4,
			orderTicket: 0xf4984f3,
			symbol: "XAUUSDm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 4030.3,
			closePrice: 4057.3,
			swap: 0,
			commission: 0,
			profit: 27,
			openTime: "2026.11.10 04:31:12",
			closeTime: "2026.11.10 04:31:12",
			status: "FILLED",
			accountId,
			comment: "إغلاق بربح"
		},
		{
			id: `hesabi-deal-5-${accountId}`,
			ticket: 0xf498559,
			orderTicket: 0xf498558,
			symbol: "XAGUSDm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 52.53,
			closePrice: 53.06,
			swap: 0,
			commission: 0,
			profit: 26.53,
			openTime: "2026.11.11 12:14:59",
			closeTime: "2026.11.11 12:14:59",
			status: "FILLED",
			accountId,
			comment: "إغلاق بربح"
		},
		{
			id: `hesabi-deal-6-${accountId}`,
			ticket: 0xf4985be,
			orderTicket: 0xf4985bd,
			symbol: "XAUUSDm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 4035,
			closePrice: 4064.31,
			swap: 0,
			commission: 0,
			profit: 29.24,
			openTime: "2026.11.11 12:17:13",
			closeTime: "2026.11.11 12:17:13",
			status: "FILLED",
			accountId,
			comment: "إغلاق بربح"
		},
		{
			id: `hesabi-deal-7-${accountId}`,
			ticket: 0xf498623,
			orderTicket: 0xf498622,
			symbol: "XAUUSDm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 4039,
			closePrice: 4065.21,
			swap: 0,
			commission: 0,
			profit: 26.14,
			openTime: "2026.11.11 12:17:16",
			closeTime: "2026.11.11 12:17:16",
			status: "FILLED",
			accountId,
			comment: "إغلاق بربح"
		},
		{
			id: `hesabi-balance-deduct-11-${accountId}`,
			ticket: 0xf498688,
			symbol: "Balance",
			type: "deposit",
			lots: 0,
			openPrice: 0,
			closePrice: 0,
			swap: 0,
			commission: 0,
			profit: -55,
			openTime: "2026.11.11 13:32:12",
			closeTime: "2026.11.11 13:32:12",
			status: "FILLED",
			accountId,
			comment: "رصيد الحساب"
		}
	];
}
function createInitialHistory() {
	return [
		{
			id: "eslam1-deposit",
			ticket: 0xf498361,
			symbol: "Balance",
			type: "deposit",
			lots: 0,
			openPrice: 0,
			closePrice: 0,
			swap: 0,
			commission: 0,
			profit: 127,
			openTime: "2026.11.10 01:00:00",
			closeTime: "2026.11.10 01:00:00",
			status: "FILLED",
			accountId: "eslam-1-real",
			comment: "إيداع رصيد الحساب"
		},
		{
			id: "eslam1-deal-1",
			ticket: 0xf4983c5,
			orderTicket: 0xf4983c4,
			symbol: "XAUUSDm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 4035.2,
			closePrice: 4065.3,
			swap: 0,
			commission: 0,
			profit: 30.1,
			openTime: "2026.11.10 03:16:00",
			closeTime: "2026.11.10 03:16:00",
			status: "FILLED",
			accountId: "eslam-1-real",
			comment: "إغلاق بربح"
		},
		{
			id: "eslam1-deal-2",
			ticket: 0xf49842a,
			orderTicket: 0xf498429,
			symbol: "XAUUSDm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 3981.1,
			closePrice: 3965.2,
			swap: 0,
			commission: 0,
			profit: -15.9,
			openTime: "2026.11.11 05:31:00",
			closeTime: "2026.11.11 05:31:00",
			status: "FILLED",
			accountId: "eslam-1-real",
			comment: "إغلاق بخسارة"
		},
		{
			id: "eslam1-deal-3",
			ticket: 0xf49848f,
			orderTicket: 0xf49848e,
			symbol: "XAUUSDm",
			type: "sell",
			direction: "out",
			lots: .01,
			openPrice: 3980.4,
			closePrice: 3935.2,
			swap: 0,
			commission: 0,
			profit: 45.2,
			openTime: "2026.11.11 07:22:00",
			closeTime: "2026.11.11 07:22:00",
			status: "FILLED",
			accountId: "eslam-1-real",
			comment: "إغلاق بربح"
		},
		...createHesabiEslam1Deals("hesabi-eslam-1"),
		{
			id: "trial-deposit-1",
			ticket: 48920100,
			symbol: "Balance",
			type: "deposit",
			lots: 0,
			openPrice: 0,
			closePrice: 0,
			swap: 0,
			commission: 0,
			profit: 19.51,
			openTime: "2026.11.10 02:00:00",
			closeTime: "2026.11.10 02:00:00",
			status: "FILLED",
			accountId: "exness-trial-16",
			comment: "Deposit"
		},
		{
			id: "trial-deal-1",
			ticket: 48920101,
			orderTicket: 48920100,
			symbol: "XAUUSDm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 4123.369,
			closePrice: 4122.625,
			swap: 0,
			commission: 0,
			profit: -.74,
			openTime: "2026.11.10 06:42:35",
			closeTime: "2026.11.10 06:42:35",
			status: "FILLED",
			accountId: "exness-trial-16"
		},
		{
			id: "trial-deal-2",
			ticket: 48920102,
			orderTicket: 48920101,
			symbol: "USOILm",
			type: "buy",
			direction: "out",
			lots: .01,
			openPrice: 84.451,
			closePrice: 84.553,
			swap: 0,
			commission: 0,
			profit: 1.02,
			openTime: "2026.11.10 07:00:08",
			closeTime: "2026.11.10 07:00:08",
			status: "FILLED",
			accountId: "exness-trial-16"
		},
		{
			id: "deposit-demo-1",
			ticket: 50574100,
			symbol: "Balance",
			type: "deposit",
			lots: 0,
			openPrice: 0,
			closePrice: 0,
			swap: 0,
			commission: 0,
			profit: 3360.09,
			openTime: "2026.11.08 08:30:00",
			closeTime: "2026.11.08 08:30:00",
			status: "FILLED",
			accountId: "metaquotes-demo",
			comment: "رصيد الحساب"
		}
	];
}
var INITIAL_MESSAGES = [
	{
		id: "msg-1",
		title: "تم فتح حساب إسلام 1 الحقيقي بنجاح",
		content: "تم تفعيل حسابك الحقيقي \"إسلام 1\" (Standard) على خادم Exness-MT5Real35 وإيداع مبلغ 127.00 USD وتحديث الرصيد إلى 186.40 USD.",
		sender: "Exness Accounts",
		time: "منذ 10 دقائق",
		read: false,
		type: "security"
	},
	{
		id: "msg-2",
		title: "تأكيد إغلاق صفقة XAUUSDm بيع",
		content: "تم إغلاق صفقة XAUUSDm sell 0.01 عند السعر 3935.20 بربح +45.20 USD بتاريخ 2026.11.11 07:22.",
		sender: "MetaTrader 5 Server",
		time: "منذ ساعة",
		read: false,
		type: "system"
	},
	{
		id: "msg-3",
		title: "تأكيد إغلاق صفقة XAUUSDm شراء",
		content: "تم إغلاق صفقة XAUUSDm buy 0.01 عند السعر 4065.30 بربح +30.10 USD بتاريخ 2026.11.10 03:16.",
		sender: "MetaTrader 5 Server",
		time: "أمس",
		read: false,
		type: "system"
	},
	{
		id: "msg-4",
		title: "الحساب الإسلامي الخالي من الفوائد (Swap-Free)",
		content: "حسابك مفعّل على الوضع الإسلامي الخالي من فوائد التبييت لجميع المعادن والعملات.",
		sender: "Exness Support",
		time: "أمس",
		read: false,
		type: "system"
	},
	{
		id: "msg-5",
		title: "تحليل حركة BTCUSDm و XAUUSDm",
		content: "تداول الذهب XAUUSDm حول مستويات 3935$ وسط ترقب للجلسة الأمريكية.",
		sender: "MQL5 Market Pulse",
		time: "قبل يومين",
		read: false,
		type: "news"
	},
	{
		id: "msg-6",
		title: "تنبيه أمان تسجيل الدخول",
		content: "تم تسجيل الدخول بنجاح من تطبيق MetaTrader 5 لنظام أندرويد.",
		sender: "MetaQuotes Security",
		time: "قبل يومين",
		read: false,
		type: "security"
	},
	{
		id: "msg-7",
		title: "تحديث منصة MetaTrader 5",
		content: "تحسينات في سرعة تنفيذ الأوامر وعرض السجل التاريخي بدقة اليوم.",
		sender: "MetaQuotes Support",
		time: "قبل 3 أيام",
		read: false,
		type: "news"
	}
];
function getTfSeconds(tf) {
	return {
		M1: 60,
		M5: 300,
		M15: 900,
		M30: 1800,
		H1: 3600,
		H4: 14400,
		D1: 86400,
		W1: 604800,
		MN: 2592e3
	}[tf] || 900;
}
function generateCandlesForSymbol(symbol, timeframe, targetBid) {
	const count = 240;
	const tfSec = getTfSeconds(timeframe);
	const nowSec = Math.floor(Date.now() / 1e3);
	const currentBucket = Math.floor(nowSec / tfSec) * tfSec;
	let seed = 0;
	const seedStr = `${symbol}-${timeframe}`;
	for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) % 1e5;
	const nextRand = () => {
		seed = seed * 16807 % 0x7fffffff;
		return (seed - 1) / 0x7ffffffe;
	};
	const tfFactor = Math.sqrt(tfSec / 900);
	const baseVol = targetBid * .0042 * Math.min(Math.max(tfFactor, .35), 4.5);
	const raw = new Array(count);
	let cursorClose = targetBid;
	for (let i = 239; i >= 0; i--) {
		const time = (currentBucket - (239 - i) * tfSec) * 1e3;
		const wave = Math.sin(i * .14) * .28 + Math.cos(i * .055) * .22;
		const delta = (nextRand() - .495 + wave * .35) * baseVol;
		const close = cursorClose;
		const open = Math.max(1e-4, close - delta);
		const wickUp = nextRand() * baseVol * .75;
		const wickDown = nextRand() * baseVol * .75;
		const high = Math.max(open, close) + wickUp;
		const low = Math.max(1e-4, Math.min(open, close) - wickDown);
		const volume = Math.floor(60 + nextRand() * 340);
		raw[i] = {
			time,
			open,
			high,
			low,
			close,
			volume
		};
		cursorClose = open;
	}
	return raw;
}
var TradingContext = (0, import_react.createContext)(void 0);
function ensureHesabiEslam1Migration() {
	try {
		const savedAccsRaw = localStorage.getItem("mt5_v3_accounts");
		const savedDealsRaw = localStorage.getItem("mt5_v3_history_deals");
		if (!savedAccsRaw) {
			localStorage.setItem("mt5_eslam1_revert_v1", "1");
			localStorage.setItem("mt5_hesabi_eslam1_seed_v1", "1");
			localStorage.setItem("mt5_hesabi_eslam1_deals_v1", "1");
			return;
		}
		const parsedAccs = JSON.parse(savedAccsRaw);
		if (!Array.isArray(parsedAccs)) return;
		let savedAccs = parsedAccs;
		let savedDeals = [];
		if (savedDealsRaw) {
			const parsedDeals = JSON.parse(savedDealsRaw);
			if (Array.isArray(parsedDeals)) savedDeals = parsedDeals;
		} else savedDeals = createInitialHistory();
		let changed = false;
		if (!localStorage.getItem("mt5_eslam1_revert_v1")) {
			const accidentalIds = /* @__PURE__ */ new Set([
				"eslam1-deal-4",
				"eslam1-deal-5",
				"eslam1-deal-6",
				"eslam1-deal-7",
				"eslam1-balance-deduct-11"
			]);
			if (savedDeals.some((d) => accidentalIds.has(d.id))) {
				savedDeals = savedDeals.filter((d) => !accidentalIds.has(d.id));
				savedAccs = savedAccs.map((a) => a.id === "eslam-1-real" ? {
					...a,
					balance: parseFloat((a.balance - 53.91).toFixed(2))
				} : a);
				changed = true;
			}
			localStorage.setItem("mt5_eslam1_revert_v1", "1");
		}
		const existingHesabi = savedAccs.find((a) => isHesabiEslam1Name(a.name));
		if (existingHesabi) {
			if (!localStorage.getItem("mt5_hesabi_eslam1_deals_v1")) {
				const hesabiDeals = createHesabiEslam1Deals(existingHesabi.id);
				const existingIds = new Set(savedDeals.map((d) => d.id));
				const toAdd = hesabiDeals.filter((d) => !existingIds.has(d.id));
				if (toAdd.length > 0) {
					savedDeals = [...toAdd, ...savedDeals];
					const delta = parseFloat(toAdd.reduce((s, d) => s + d.profit, 0).toFixed(2));
					savedAccs = savedAccs.map((a) => a.id === existingHesabi.id ? {
						...a,
						balance: parseFloat((a.balance + delta).toFixed(2))
					} : a);
					changed = true;
				}
				localStorage.setItem("mt5_hesabi_eslam1_deals_v1", "1");
			}
			localStorage.setItem("mt5_hesabi_eslam1_seed_v1", "1");
		} else if (!localStorage.getItem("mt5_hesabi_eslam1_seed_v1")) {
			savedAccs = [HESABI_ESLAM1_DEFAULT_ACCOUNT, ...savedAccs];
			savedDeals = [...createHesabiEslam1Deals(HESABI_ESLAM1_DEFAULT_ACCOUNT.id), ...savedDeals];
			localStorage.setItem("mt5_hesabi_eslam1_seed_v1", "1");
			localStorage.setItem("mt5_hesabi_eslam1_deals_v1", "1");
			changed = true;
		}
		if (changed) {
			localStorage.setItem("mt5_v3_accounts", JSON.stringify(savedAccs));
			localStorage.setItem("mt5_v3_history_deals", JSON.stringify(savedDeals));
		}
	} catch {}
}
var TradingProvider = ({ children }) => {
	const [accounts, setAccounts] = (0, import_react.useState)(() => {
		ensureHesabiEslam1Migration();
		try {
			const saved = localStorage.getItem("mt5_v3_accounts");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			}
		} catch {}
		return INITIAL_ACCOUNTS;
	});
	const [activeAccount, setActiveAccountState] = (0, import_react.useState)(() => {
		try {
			const savedId = localStorage.getItem("mt5_v3_active_account_id");
			const savedAccs = localStorage.getItem("mt5_v3_accounts");
			if (savedId && savedAccs) {
				const found = JSON.parse(savedAccs).find((a) => a.id === savedId);
				if (found) return found;
			}
		} catch {}
		return INITIAL_ACCOUNTS[0];
	});
	const [quotes, setQuotes] = (0, import_react.useState)(INITIAL_QUOTES);
	const [selectedSymbol, setSelectedSymbol] = (0, import_react.useState)("BTCUSDm");
	const [activeTab, setActiveTab] = (0, import_react.useState)("chart");
	const [timeframe, setTimeframe] = (0, import_react.useState)("M15");
	const [isLiveConnected, setIsLiveConnected] = (0, import_react.useState)(false);
	const [positions, setPositions] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("mt5_v3_positions");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed;
			}
		} catch {}
		return INITIAL_POSITIONS;
	});
	const [pendingOrders, setPendingOrders] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("mt5_v3_pending_orders");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed;
			}
		} catch {}
		return [];
	});
	const [historyDeals, setHistoryDeals] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("mt5_v3_history_deals");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			}
		} catch {}
		return createInitialHistory();
	});
	const [messages, setMessages] = (0, import_react.useState)(INITIAL_MESSAGES);
	const [isDrawerOpen, setIsDrawerOpen] = (0, import_react.useState)(false);
	const [orderModalSymbol, setOrderModalSymbol] = (0, import_react.useState)(null);
	const [modifyingPosition, setModifyingPosition] = (0, import_react.useState)(null);
	const [modifyingFocus, setModifyingFocus] = (0, import_react.useState)(null);
	const [accountInfoModalOpen, setAccountInfoModalOpen] = (0, import_react.useState)(false);
	const [otpModalOpen, setOtpModalOpen] = (0, import_react.useState)(false);
	const [addAccountModalOpen, setAddAccountModalOpen] = (0, import_react.useState)(false);
	const [candles, setCandles] = (0, import_react.useState)(() => {
		const q = INITIAL_QUOTES.find((item) => item.symbol === "BTCUSDm") || INITIAL_QUOTES[0];
		return generateCandlesForSymbol(q.symbol, "M15", q.bid);
	});
	(0, import_react.useEffect)(() => {
		const q = quotes.find((item) => item.symbol === selectedSymbol) || quotes[0];
		setCandles(generateCandlesForSymbol(selectedSymbol, timeframe, q.bid));
	}, [selectedSymbol, timeframe]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem("mt5_v3_accounts", JSON.stringify(accounts));
			localStorage.setItem("mt5_v3_active_account_id", activeAccount.id);
			localStorage.setItem("mt5_v3_positions", JSON.stringify(positions));
			localStorage.setItem("mt5_v3_pending_orders", JSON.stringify(pendingOrders));
			localStorage.setItem("mt5_v3_history_deals", JSON.stringify(historyDeals));
		} catch {}
	}, [
		accounts,
		activeAccount.id,
		positions,
		pendingOrders,
		historyDeals
	]);
	const liveSymbolsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const selectedSymbolRef = (0, import_react.useRef)(selectedSymbol);
	const timeframeRef = (0, import_react.useRef)(timeframe);
	(0, import_react.useEffect)(() => {
		selectedSymbolRef.current = selectedSymbol;
	}, [selectedSymbol]);
	(0, import_react.useEffect)(() => {
		timeframeRef.current = timeframe;
	}, [timeframe]);
	(0, import_react.useEffect)(() => {
		let active = true;
		let lastServerFetch = 0;
		const safeFetchJson = async (url) => {
			try {
				const res = await fetch(url, { cache: "no-store" });
				if (!res.ok) return null;
				const ct = res.headers.get("content-type") || "";
				if (ct && ct.indexOf("application/json") === -1 && ct.indexOf("text/plain") === -1) return null;
				return await res.json();
			} catch {
				return null;
			}
		};
		const fetchCommodities = async () => {
			try {
				const nowMs = Date.now();
				const shouldFetchServer = nowMs - lastServerFetch >= 1e4;
				const [gold24hr, goldBook, silver24hr, silverBook, serverData] = await Promise.all([
					safeFetchJson("https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=XAUUSDT"),
					safeFetchJson("https://fapi.binance.com/fapi/v1/ticker/bookTicker?symbol=XAUUSDT"),
					safeFetchJson("https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=XAGUSDT"),
					safeFetchJson("https://fapi.binance.com/fapi/v1/ticker/bookTicker?symbol=XAGUSDT"),
					shouldFetchServer ? safeFetchJson("/api/commodities") : Promise.resolve(null)
				]);
				if (!active) return;
				if (shouldFetchServer && serverData) lastServerFetch = nowMs;
				const merged = {};
				if (serverData && typeof serverData === "object") Object.keys(serverData).forEach((k) => {
					if (serverData[k] && typeof serverData[k].price === "number") merged[k] = serverData[k];
				});
				const goldBid = parseFloat(goldBook && goldBook.bidPrice || gold24hr && gold24hr.lastPrice || "0");
				const goldAsk = parseFloat(goldBook && goldBook.askPrice || "0");
				const goldLast = parseFloat(gold24hr && gold24hr.lastPrice || "0") || goldBid;
				if (goldLast > 0) {
					const effectiveBid = goldBid > 0 ? goldBid : goldLast;
					merged["XAUUSDm"] = {
						price: effectiveBid,
						bid: effectiveBid,
						ask: goldAsk > 0 ? goldAsk : void 0,
						high: parseFloat(gold24hr && gold24hr.highPrice || "0") || effectiveBid,
						low: parseFloat(gold24hr && gold24hr.lowPrice || "0") || effectiveBid,
						change: parseFloat(gold24hr && gold24hr.priceChangePercent || "0") || 0,
						source: "Binance Live"
					};
				} else if (!merged["XAUUSDm"]) {
					const paxg = await safeFetchJson("https://api.binance.com/api/v3/ticker/24hr?symbol=PAXGUSDT") || await safeFetchJson("https://data-api.binance.vision/api/v3/ticker/24hr?symbol=PAXGUSDT");
					if (paxg && paxg.lastPrice) {
						const pBid = parseFloat(paxg.bidPrice || paxg.lastPrice);
						const pAsk = parseFloat(paxg.askPrice || "0");
						if (pBid > 0) merged["XAUUSDm"] = {
							price: pBid,
							bid: pBid,
							ask: pAsk > 0 ? pAsk : void 0,
							high: parseFloat(paxg.highPrice || "0") || pBid,
							low: parseFloat(paxg.lowPrice || "0") || pBid,
							change: parseFloat(paxg.priceChangePercent || "0") || 0,
							source: "Binance Spot"
						};
					}
				}
				const silverBid = parseFloat(silverBook && silverBook.bidPrice || silver24hr && silver24hr.lastPrice || "0");
				const silverAsk = parseFloat(silverBook && silverBook.askPrice || "0");
				const silverLast = parseFloat(silver24hr && silver24hr.lastPrice || "0") || silverBid;
				if (silverLast > 0) {
					const effectiveBid = silverBid > 0 ? silverBid : silverLast;
					merged["XAGUSDm"] = {
						price: effectiveBid,
						bid: effectiveBid,
						ask: silverAsk > 0 ? silverAsk : void 0,
						high: parseFloat(silver24hr && silver24hr.highPrice || "0") || effectiveBid,
						low: parseFloat(silver24hr && silver24hr.lowPrice || "0") || effectiveBid,
						change: parseFloat(silver24hr && silver24hr.priceChangePercent || "0") || 0,
						source: "Binance Live"
					};
				}
				if (!active || Object.keys(merged).length === 0) return;
				const now = /* @__PURE__ */ new Date();
				const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
				const firstLiveSyncSymbols = [];
				setQuotes((prev) => prev.map((q) => {
					const live = merged[q.symbol];
					if (!live || typeof live.price !== "number") return q;
					const wasLive = liveSymbolsRef.current.has(q.symbol);
					liveSymbolsRef.current.add(q.symbol);
					const rawBid = typeof live.bid === "number" && live.bid > 0 ? live.bid : live.price;
					const nextBid = parseFloat(rawBid.toFixed(q.digits));
					if (!wasLive && Math.abs(nextBid - q.bid) / Math.max(q.bid, 1e-4) > .005) firstLiveSyncSymbols.push({
						symbol: q.symbol,
						price: nextBid
					});
					const spreadVal = q.spread * Math.pow(10, -q.digits);
					const rawAsk = typeof live.ask === "number" && live.ask > 0 ? live.ask : rawBid + spreadVal;
					const nextAsk = parseFloat(Math.max(nextBid, rawAsk).toFixed(q.digits));
					const nextSpread = typeof live.ask === "number" && live.ask > 0 ? Math.max(1, Math.round((nextAsk - nextBid) * Math.pow(10, q.digits))) : q.spread;
					return {
						...q,
						bid: nextBid,
						ask: nextAsk,
						spread: nextSpread,
						high: parseFloat((live.high || rawBid).toFixed(q.digits)),
						low: parseFloat((live.low || rawBid).toFixed(q.digits)),
						change: parseFloat((typeof live.change === "number" ? live.change : q.change).toFixed(2)),
						time: timeStr,
						tickDirection: nextBid > q.bid ? "up" : nextBid < q.bid ? "down" : q.tickDirection,
						source: live.source || q.source
					};
				}));
				const matchedSelected = firstLiveSyncSymbols.find((item) => item.symbol === selectedSymbolRef.current);
				if (matchedSelected) setCandles(generateCandlesForSymbol(matchedSelected.symbol, timeframeRef.current, matchedSelected.price));
				setIsLiveConnected(true);
			} catch {}
		};
		fetchCommodities();
		const interval = setInterval(fetchCommodities, 2500);
		return () => {
			active = false;
			clearInterval(interval);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			const now = /* @__PURE__ */ new Date();
			const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
			setQuotes((prevQuotes) => prevQuotes.map((q) => {
				if (liveSymbolsRef.current.has(q.symbol) && (q.symbol === "XAUUSDm" || q.symbol === "XAGUSDm")) return q;
				const stepMagnitude = q.symbol === "BTCUSDm" ? 18 : q.symbol === "BTCJPYm" ? 2400 : q.symbol === "XAUUSDm" ? .45 : q.symbol === "US30m" ? 4.5 : q.digits >= 4 ? 18e-5 : .025;
				const delta = (Math.random() - .49) * stepMagnitude;
				const newBid = parseFloat(Math.max(1e-4, q.bid + delta).toFixed(q.digits));
				const spreadVal = q.spread * Math.pow(10, -q.digits);
				const newAsk = parseFloat((newBid + spreadVal).toFixed(q.digits));
				return {
					...q,
					bid: newBid,
					ask: newAsk,
					high: Math.max(q.high, newBid),
					low: Math.min(q.low, newBid),
					time: timeStr,
					tickDirection: delta >= 0 ? "up" : "down"
				};
			}));
		}, 1100);
		return () => clearInterval(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		const activeQ = quotes.find((q) => q.symbol === selectedSymbol);
		if (activeQ) setCandles((prev) => {
			if (prev.length === 0) return prev;
			const last = { ...prev[prev.length - 1] };
			last.close = activeQ.bid;
			last.high = Math.max(last.high, activeQ.bid);
			last.low = Math.min(last.low, activeQ.bid);
			last.volume += 1;
			return [...prev.slice(0, prev.length - 1), last];
		});
		setPositions((prevPos) => prevPos.map((pos) => {
			const q = quotes.find((item) => item.symbol === pos.symbol);
			if (!q) return pos;
			const closeRefPrice = pos.type === "buy" ? q.bid : q.ask;
			const diff = pos.type === "buy" ? closeRefPrice - pos.openPrice : pos.openPrice - closeRefPrice;
			const profitMultiplier = pos.symbol.startsWith("XAU") ? 100 : pos.symbol.startsWith("XAG") ? 5e3 : pos.symbol.startsWith("BTC") || pos.symbol.startsWith("ETH") ? 1 : pos.symbol.startsWith("USDJPY") ? 650 : pos.symbol.startsWith("USOIL") ? 1e3 : 1e5;
			const profit = parseFloat((diff * pos.lots * profitMultiplier).toFixed(2));
			return {
				...pos,
				currentPrice: closeRefPrice,
				profit
			};
		}));
	}, [quotes, selectedSymbol]);
	(0, import_react.useEffect)(() => {
		if (pendingOrders.length === 0) return;
		const triggered = [];
		pendingOrders.forEach((order) => {
			const q = quotes.find((item) => item.symbol === order.symbol);
			if (!q) return;
			if (order.type === "buy_limit" && q.ask <= order.targetPrice || order.type === "sell_limit" && q.bid >= order.targetPrice || order.type === "buy_stop" && q.ask >= order.targetPrice || order.type === "sell_stop" && q.bid <= order.targetPrice) triggered.push({
				order,
				q
			});
		});
		if (triggered.length > 0) {
			const triggeredIds = new Set(triggered.map((t) => t.order.id));
			const now = /* @__PURE__ */ new Date();
			const timeFormatted = `${formatDateYMD(now)} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
			const newPositions = triggered.map(({ order, q }) => {
				const side = order.type.startsWith("buy") ? "buy" : "sell";
				const execPrice = side === "buy" ? q.ask : q.bid;
				return {
					id: `pos-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
					ticket: order.ticket,
					symbol: order.symbol,
					type: side,
					lots: order.lots,
					openPrice: execPrice,
					currentPrice: side === "buy" ? q.bid : q.ask,
					sl: order.sl,
					tp: order.tp,
					swap: 0,
					commission: 0,
					profit: 0,
					openTime: timeFormatted,
					accountId: order.accountId
				};
			});
			setPendingOrders((prev) => prev.filter((o) => !triggeredIds.has(o.id)));
			setPositions((prev) => [...newPositions, ...prev]);
		} else setPendingOrders((prev) => {
			let changed = false;
			const next = prev.map((o) => {
				const q = quotes.find((item) => item.symbol === o.symbol);
				if (!q) return o;
				const refPrice = o.type.startsWith("buy") ? q.ask : q.bid;
				if (o.currentPrice === refPrice) return o;
				changed = true;
				return {
					...o,
					currentPrice: refPrice
				};
			});
			return changed ? next : prev;
		});
	}, [quotes, pendingOrders]);
	const activePositions = positions.filter((p) => p.accountId === activeAccount.id);
	const totalProfit = parseFloat(activePositions.reduce((s, p) => s + p.profit, 0).toFixed(2));
	const equity = parseFloat((activeAccount.balance + totalProfit).toFixed(2));
	const leverageNum = parseInt(activeAccount.leverage.split(":")[1] || "2000", 10) || 2e3;
	const margin = parseFloat(activePositions.reduce((sum, p) => {
		const contract = quotes.find((item) => item.symbol === p.symbol)?.contractSize || 100;
		return sum + p.openPrice * p.lots * contract / leverageNum;
	}, 0).toFixed(2));
	const freeMargin = parseFloat((equity - margin).toFixed(2));
	const marginLevel = margin > 0 ? parseFloat((equity / margin * 100).toFixed(2)) : 0;
	const openTrade = (0, import_react.useCallback)((symbol, type, lots, sl, tp) => {
		const q = quotes.find((item) => item.symbol === symbol);
		if (!q) return false;
		const now = /* @__PURE__ */ new Date();
		const timeFormatted = `${formatDateYMD(now)} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
		const openPrice = type === "buy" ? q.ask : q.bid;
		const currentPrice = type === "buy" ? q.bid : q.ask;
		const ticket = Math.floor(252e7 + Math.random() * 5e8);
		const newPos = {
			id: `pos-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
			ticket,
			symbol,
			type,
			lots,
			openPrice,
			currentPrice,
			sl,
			tp,
			swap: 0,
			commission: 0,
			profit: -parseFloat(((q.ask - q.bid) * lots * (symbol.startsWith("XAU") ? 100 : 1)).toFixed(2)),
			openTime: timeFormatted,
			accountId: activeAccount.id
		};
		setPositions((prev) => [newPos, ...prev]);
		return true;
	}, [quotes, activeAccount.id]);
	const placePendingOrder = (0, import_react.useCallback)((symbol, type, lots, targetPrice, sl, tp) => {
		const q = quotes.find((item) => item.symbol === symbol);
		if (!q || !isFinite(targetPrice) || targetPrice <= 0) return false;
		const now = /* @__PURE__ */ new Date();
		const timeFormatted = `${formatDateYMD(now)} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
		const ticket = Math.floor(252e7 + Math.random() * 5e8);
		const refPrice = type.startsWith("buy") ? q.ask : q.bid;
		const newOrder = {
			id: `ord-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
			ticket,
			symbol,
			type,
			lots,
			targetPrice: parseFloat(targetPrice.toFixed(q.digits)),
			currentPrice: refPrice,
			sl: sl && sl > 0 ? parseFloat(sl.toFixed(q.digits)) : void 0,
			tp: tp && tp > 0 ? parseFloat(tp.toFixed(q.digits)) : void 0,
			createdAt: timeFormatted,
			accountId: activeAccount.id
		};
		setPendingOrders((prev) => [newOrder, ...prev]);
		return true;
	}, [quotes, activeAccount.id]);
	const cancelPendingOrder = (0, import_react.useCallback)((orderId) => {
		const target = pendingOrders.find((o) => o.id === orderId);
		if (!target) return;
		const now = /* @__PURE__ */ new Date();
		const closeTimeFormatted = `${formatDateYMD(now)} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
		const canceledDeal = {
			id: `deal-cancel-${Date.now()}`,
			ticket: target.ticket,
			orderTicket: target.ticket,
			symbol: target.symbol,
			type: target.type.startsWith("buy") ? "buy" : "sell",
			direction: "in",
			lots: target.lots,
			openPrice: target.targetPrice,
			closePrice: target.currentPrice,
			sl: target.sl,
			tp: target.tp,
			swap: 0,
			commission: 0,
			profit: 0,
			openTime: target.createdAt,
			closeTime: closeTimeFormatted,
			status: "CANCELED",
			accountId: target.accountId,
			comment: `Canceled ${target.type.replace("_", " ")}`
		};
		setPendingOrders((prev) => prev.filter((o) => o.id !== orderId));
		setHistoryDeals((prev) => [canceledDeal, ...prev]);
	}, [pendingOrders]);
	const modifyPendingOrder = (0, import_react.useCallback)((orderId, targetPrice, sl, tp) => {
		setPendingOrders((prev) => prev.map((o) => o.id === orderId ? {
			...o,
			targetPrice: targetPrice > 0 ? targetPrice : o.targetPrice,
			sl: sl && sl > 0 ? sl : void 0,
			tp: tp && tp > 0 ? tp : void 0
		} : o));
	}, []);
	const closePosition = (0, import_react.useCallback)((positionId) => {
		const target = positions.find((p) => p.id === positionId);
		if (!target) return;
		const now = /* @__PURE__ */ new Date();
		const closeTimeFormatted = `${formatDateYMD(now)} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
		const closedDeal = {
			id: `deal-${Date.now()}`,
			ticket: target.ticket,
			orderTicket: target.ticket - 2,
			symbol: target.symbol,
			type: target.type,
			direction: "out",
			lots: target.lots,
			openPrice: target.openPrice,
			closePrice: target.currentPrice,
			sl: target.sl,
			tp: target.tp,
			swap: target.swap,
			commission: target.commission,
			profit: target.profit,
			openTime: target.openTime,
			closeTime: closeTimeFormatted,
			status: "FILLED",
			accountId: target.accountId,
			comment: "Closed at market"
		};
		setPositions((prev) => prev.filter((p) => p.id !== positionId));
		setHistoryDeals((prev) => [closedDeal, ...prev]);
		setAccounts((prev) => prev.map((a) => a.id === target.accountId ? {
			...a,
			balance: parseFloat((a.balance + target.profit).toFixed(2))
		} : a));
		if (activeAccount.id === target.accountId) {
			const newBalance = parseFloat((activeAccount.balance + target.profit).toFixed(2));
			setActiveAccountState((prev) => ({
				...prev,
				balance: newBalance
			}));
		}
	}, [positions, activeAccount]);
	const closeAllPositions = (0, import_react.useCallback)(() => {
		const accountPos = positions.filter((p) => p.accountId === activeAccount.id);
		if (accountPos.length === 0) return;
		const now = /* @__PURE__ */ new Date();
		const closeTimeFormatted = `${formatDateYMD(now)} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
		const newDeals = accountPos.map((target, idx) => ({
			id: `deal-${Date.now()}-${idx}`,
			ticket: target.ticket,
			orderTicket: target.ticket - 2,
			symbol: target.symbol,
			type: target.type,
			direction: "out",
			lots: target.lots,
			openPrice: target.openPrice,
			closePrice: target.currentPrice,
			sl: target.sl,
			tp: target.tp,
			swap: target.swap,
			commission: target.commission,
			profit: target.profit,
			openTime: target.openTime,
			closeTime: closeTimeFormatted,
			status: "FILLED",
			accountId: target.accountId,
			comment: "Bulk closed"
		}));
		const totalClosedProfit = accountPos.reduce((s, p) => s + p.profit, 0);
		setPositions((prev) => prev.filter((p) => p.accountId !== activeAccount.id));
		setHistoryDeals((prev) => [...newDeals, ...prev]);
		const newBalance = parseFloat((activeAccount.balance + totalClosedProfit).toFixed(2));
		const updatedAcc = {
			...activeAccount,
			balance: newBalance
		};
		setActiveAccountState(updatedAcc);
		setAccounts((prev) => prev.map((a) => a.id === updatedAcc.id ? updatedAcc : a));
	}, [positions, activeAccount]);
	const modifyPosition = (0, import_react.useCallback)((positionId, sl, tp) => {
		setPositions((prev) => prev.map((p) => p.id === positionId ? {
			...p,
			sl: sl && sl > 0 ? sl : void 0,
			tp: tp && tp > 0 ? tp : void 0
		} : p));
		setModifyingPosition((prev) => prev && prev.id === positionId ? {
			...prev,
			sl: sl && sl > 0 ? sl : void 0,
			tp: tp && tp > 0 ? tp : void 0
		} : prev);
	}, []);
	const markMessageAsRead = (id) => {
		setMessages((prev) => prev.map((m) => m.id === id ? {
			...m,
			read: true
		} : m));
	};
	const unreadCount = messages.filter((m) => !m.read).length;
	const openOrderModal = (symbol) => {
		setOrderModalSymbol(symbol || selectedSymbol);
	};
	const closeOrderModal = () => {
		setOrderModalSymbol(null);
	};
	const addNewAccount = (acc) => {
		const isExness = acc.broker?.toLowerCase().includes("exness") || acc.logoType === "exness";
		const initialBalance = acc.balance !== void 0 && !isNaN(acc.balance) ? Number(acc.balance) : 1e3;
		const now = /* @__PURE__ */ new Date();
		const timeFormatted = `${formatDateYMD(now)} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
		const newAcc = {
			id: `acc-${Date.now()}`,
			name: acc.name || "Standard",
			broker: acc.broker || (isExness ? "Exness Technologies Ltd" : "MetaQuotes Ltd."),
			server: acc.server || (isExness ? "Exness-MT5Real35" : "MetaQuotes-Demo"),
			accountNumber: acc.accountNumber || String(Math.floor(2e8 + Math.random() * 99999999)),
			balance: initialBalance,
			currency: acc.currency || "USD",
			type: acc.type || "demo",
			leverage: acc.leverage || "1:2000",
			logoType: isExness ? "exness" : "metaquotes",
			lastKnownLabel: `آخر ما عرف، ${acc.currency || "USD"}`
		};
		const depositDeal = {
			id: `deposit-${Date.now()}`,
			ticket: Math.floor(1e7 + Math.random() * 89999999),
			symbol: "Balance",
			type: "deposit",
			lots: 0,
			openPrice: 0,
			closePrice: 0,
			swap: 0,
			commission: 0,
			profit: initialBalance,
			openTime: timeFormatted,
			closeTime: timeFormatted,
			status: "FILLED",
			accountId: newAcc.id,
			comment: "رصيد الحساب"
		};
		setAccounts((prev) => [newAcc, ...prev]);
		setActiveAccountState(newAcc);
		setHistoryDeals((prev) => [depositDeal, ...prev]);
		setAddAccountModalOpen(false);
	};
	const deleteAccount = (accountId) => {
		setAccounts((prev) => {
			const remaining = prev.filter((a) => a.id !== accountId);
			if (remaining.length === 0) {
				setActiveAccountState(INITIAL_ACCOUNTS[0]);
				return INITIAL_ACCOUNTS;
			}
			if (activeAccount.id === accountId) setActiveAccountState(remaining[0]);
			return remaining;
		});
		setPositions((prev) => prev.filter((p) => p.accountId !== accountId));
		setPendingOrders((prev) => prev.filter((o) => o.accountId !== accountId));
		setHistoryDeals((prev) => prev.filter((d) => d.accountId !== accountId));
	};
	const setActiveAccount = (account) => {
		setActiveAccountState(account);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradingContext.Provider, {
		value: {
			activeAccount,
			accounts,
			setActiveAccount,
			quotes,
			selectedSymbol,
			setSelectedSymbol,
			activeTab,
			setActiveTab,
			timeframe,
			setTimeframe,
			candles,
			positions,
			pendingOrders,
			historyDeals,
			openTrade,
			placePendingOrder,
			cancelPendingOrder,
			modifyPendingOrder,
			closePosition,
			closeAllPositions,
			modifyPosition,
			messages,
			markMessageAsRead,
			unreadCount,
			totalProfit,
			equity,
			margin,
			freeMargin,
			marginLevel,
			isDrawerOpen,
			setIsDrawerOpen,
			openOrderModal,
			orderModalSymbol,
			closeOrderModal,
			modifyingPosition,
			setModifyingPosition,
			modifyingFocus,
			setModifyingFocus,
			accountInfoModalOpen,
			setAccountInfoModalOpen,
			otpModalOpen,
			setOtpModalOpen,
			addAccountModalOpen,
			setAddAccountModalOpen,
			addNewAccount,
			deleteAccount,
			isLiveConnected
		},
		children
	});
};
var useTrading = () => {
	const ctx = (0, import_react.useContext)(TradingContext);
	if (!ctx) throw new Error("useTrading must be used inside TradingProvider");
	return ctx;
};
// src/components/BottomTabBar.tsx
var BottomTabBar = () => {
	const { activeTab, setActiveTab, unreadCount } = useTrading();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "w-full bg-[#090b0e] border-t border-[#181b21] py-1 px-1 flex items-center justify-around select-none z-40 shrink-0",
		style: { paddingBottom: "max(4px, env(safe-area-inset-bottom))" },
		children: [
			{
				id: "quotes",
				label: "طلبات الأسعار",
				icon: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.1",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					className: "w-[21px] h-[21px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 20V4M8 4L4.5 7.5M8 4L11.5 7.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 4V20M16 20L12.5 16.5M16 20L19.5 16.5" })]
				})
			},
			{
				id: "chart",
				label: "الرسم البياني",
				icon: (isActive) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.9",
					className: "w-[21px] h-[21px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "8",
							y1: "3",
							x2: "8",
							y2: "7"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "6",
							y: "7",
							width: "4",
							height: "9",
							fill: isActive ? "currentColor" : "none",
							rx: "0.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "8",
							y1: "16",
							x2: "8",
							y2: "21"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "16",
							y1: "5",
							x2: "16",
							y2: "9"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "14",
							y: "9",
							width: "4",
							height: "7",
							fill: isActive ? "currentColor" : "none",
							rx: "0.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "16",
							y1: "16",
							x2: "16",
							y2: "20"
						})
					]
				})
			},
			{
				id: "trade",
				label: "التداول",
				icon: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.1",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					className: "w-[21px] h-[21px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "4 16 9 11 13 14 20 7" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "4",
							cy: "16",
							r: "1.5",
							fill: "currentColor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "9",
							cy: "11",
							r: "1.5",
							fill: "currentColor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "13",
							cy: "14",
							r: "1.5",
							fill: "currentColor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "20",
							cy: "7",
							r: "1.8",
							fill: "currentColor"
						})
					]
				})
			},
			{
				id: "history",
				label: "السجل",
				icon: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.1",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					className: "w-[21px] h-[21px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 8v4l2.8 2.2" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 12a8.5 8.5 0 1 1 2 5.5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "3.5 7.5 3.5 12.5 8.5 12.5" })
					]
				})
			},
			{
				id: "messages",
				label: "الرسائل",
				badge: unreadCount,
				icon: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.9",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					className: "w-[21px] h-[21px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19 14a2 2 0 0 1-2 2H9l-4 4V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "8.5",
							y1: "8.5",
							x2: "15.5",
							y2: "8.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "8.5",
							y1: "12",
							x2: "13",
							y2: "12"
						})
					]
				})
			}
		].map((tab) => {
			const isActive = activeTab === tab.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setActiveTab(tab.id),
				className: "flex-1 min-w-0 flex flex-col items-center justify-center py-1 min-h-[48px] cursor-pointer transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `relative px-2 sm:px-3.5 py-0.5 rounded-full flex items-center justify-center transition-colors ${isActive ? "text-[#3897f0]" : "text-[#8e9aa8] hover:text-[#cfd8dc]"}`,
					children: [tab.icon(isActive), tab.badge !== void 0 && tab.badge > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute -top-1.5 -right-0.5 bg-[#ea4335] text-white text-[10px] font-num font-bold rounded-full min-w-[17px] h-[17px] px-1 flex items-center justify-center ring-2 ring-[#090b0e]",
						children: tab.badge
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-[9.5px] sm:text-[10.5px] font-semibold mt-0.5 whitespace-nowrap truncate max-w-full transition-colors ${isActive ? "text-[#3897f0]" : "text-[#8e9aa8]"}`,
					children: tab.label
				})]
			}, tab.id);
		})
	});
};
// src/components/common/logoAssets.ts
var EXNESS_LOGO_DATA_URI = "data:image/jpeg;base64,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aGFzaFggmxflAei9Z/ZIUMiNNlNbpw6iLnH+/WUCo0jhY7oIK02iY3VybHgwc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzX18yZGhhc2hYILqaQH7p9jZnnbGiWhDvJF3MMNK/vNHsIryzwFXPheS2omN1cmx4MHNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M19fM2RoYXNoWCDcdGGEHxrXOZLfysROgiqJunOvpcvThc8EcFi4jrRnG6JjdXJseDBzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNfXzRkaGFzaFggbjDpNERFH1eYtnhDhq05yAxsLyAHYcXqorVVwkyvpFGiY3VybHgwc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzX181ZGhhc2hYICp8qhOMSjxOV+DEu8HEYn39Aj74ZDX6yG40zRuI1P3jomN1cmx4MHNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M19fNmRoYXNoWCDPo+TPpFw0bqQZ20RXMMlOC/npicpOVzMlDFVCEB8kMqJjdXJseDBzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNfXzdkaGFzaFggJ7PBoFK86ITtmIp28GtYBUcazNnvZNv33kr4dRx1CIuiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIMJeXtDK87ZRBxgLJRLUgLdz+gk5ZeJHOCWy9OY7V0eLomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIAOcKGjubKU9bIRWPOfMwJpBzwabTN73y+L3ZY2vXmDvaXNpZ25hdHVyZXgZc2VsZiNqdW1iZj1jMnBhLnNpZ25hdHVyZWNhbGdmc2hhMjU2AAAJ5Gp1bWIAAAApanVtZGMyYXMAEQAQgAAAqgA4m3EDYzJwYS5hc3NlcnRpb25zAAAAALRqdW1iAAAAQGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaGFzaC5kYXRhAAAAABhjMnNoxq8cRqur5CLBKsDuUvXIjAAAAGxjYm9ypGpleGNsdXNpb25zgaJlc3RhcnQUZmxlbmd0aBkiDWNhbGdmc2hhMjU2ZGhhc2hYILRDazEvw9oBeaPffGCcWilpM9MiDXl5RPmrbukZxhBRY3BhZE4AAAAAAAAAAAAAAAAAAAAABKJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaGle+92cMqz3xe86Uxv5RokAAARZY2JvcqFnYWN0aW9uc4KkZmFjdGlvbmxjMnBhLmNyZWF0ZWRrZGVzY3JpcHRpb254IENyZWF0ZWQgYnkgR29vZ2xlIEdlbmVyYXRpdmUgQUkucWRpZ2l0YWxTb3VyY2VUeXBleEZodHRwOi8vY3YuaXB0Yy5vcmcvbmV3c2NvZGVzL2RpZ2l0YWxzb3VyY2V0eXBlL3RyYWluZWRBbGdvcml0aG1pY01lZGlhanBhcmFtZXRlcnOha2luZ3JlZGllbnRziKJjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggvbmI/GiEcjNvjE3qAZc7hYSzafLGCnucwcmdCDOh67aiY3VybHgwc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzX18xZGhhc2hYIJsX5QHovWf2SFDIjTZTW6cOoi5x/v1lAqNI4WO6CCtNomN1cmx4MHNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M19fMmRoYXNoWCC6mkB+6fY2Z52xoloQ7yRdzDDSv7zR7CK8s8BVz4XktqJjdXJseDBzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNfXzNkaGFzaFgg3HRhhB8a1zmS38rEToIqibpzr6XL04XPBHBYuI60ZxuiY3VybHgwc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzX180ZGhhc2hYIG4w6TRERR9XmLZ4Q4atOcgMbC8gB2HF6qK1VcJMr6RRomN1cmx4MHNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M19fNWRoYXNoWCAqfKoTjEo8TlfgxLvBxGJ9/QI++GQ1+shuNM0biNT946JjdXJseDBzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNfXzZkaGFzaFggz6Pkz6RcNG6kGdtEVzDJTgv56YnKTlczJQxVQhAfJDKiY3VybHgwc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzX183ZGhhc2hYICezwaBSvOiE7ZiKdvBrWAVHGszZ72Tb995K+HUcdQiLo2ZhY3Rpb25rYzJwYS5lZGl0ZWRrZGVzY3JpcHRpb254KEFwcGxpZWQgaW1wZXJjZXB0aWJsZSBTeW50aElEIHdhdGVybWFyay5xZGlnaXRhbFNvdXJjZVR5cGV4Rmh0dHA6Ly9jdi5pcHRjLm9yZy9uZXdzY29kZXMvZGlnaXRhbHNvdXJjZXR5cGUvdHJhaW5lZEFsZ29yaXRobWljTWVkaWEAAACManVtYgAAAEdqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmluZ3JlZGllbnQudjNfXzcAAAAAGGMyc2jYsVaq1X13Fp5RMmWaDZxfAAAAPWNib3KibHJlbGF0aW9uc2hpcGdpbnB1dFRva2Rlc2NyaXB0aW9ucklucHV0IGluZ3JlZGllbnQgNwAAAIxqdW1iAAAAR2p1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaW5ncmVkaWVudC52M19fNgAAAAAYYzJzaA7Cm/uWvUhB9FB4WipatMkAAAA9Y2JvcqJscmVsYXRpb25zaGlwZ2lucHV0VG9rZGVzY3JpcHRpb25ySW5wdXQgaW5ncmVkaWVudCA2AAAAjGp1bWIAAABHanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzX181AAAAABhjMnNomSpAP9qt6DZwS1s+msIzFgAAAD1jYm9yomxyZWxhdGlvbnNoaXBnaW5wdXRUb2tkZXNjcmlwdGlvbnJJbnB1dCBpbmdyZWRpZW50IDUAAACManVtYgAAAEdqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmluZ3JlZGllbnQudjNfXzQAAAAAGGMyc2hzME2TN1UFcjGj2e3ck5Q3AAAAPWNib3KibHJlbGF0aW9uc2hpcGdpbnB1dFRva2Rlc2NyaXB0aW9ucklucHV0IGluZ3JlZGllbnQgNAAAAIxqdW1iAAAAR2p1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaW5ncmVkaWVudC52M19fMwAAAAAYYzJzaEEQ8nBkM+HPU2G8a33wGlAAAAA9Y2JvcqJscmVsYXRpb25zaGlwZ2lucHV0VG9rZGVzY3JpcHRpb25ySW5wdXQgaW5ncmVkaWVudCAzAAAAjGp1bWIAAABHanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzX18yAAAAABhjMnNoOxy65Pqd1OaSnt96GXDQ/gAAAD1jYm9yomxyZWxhdGlvbnNoaXBnaW5wdXRUb2tkZXNjcmlwdGlvbnJJbnB1dCBpbmdyZWRpZW50IDIAAACManVtYgAAAEdqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmluZ3JlZGllbnQudjNfXzEAAAAAGGMyc2js2l9gmnp75AEOXfwl5Tr7AAAAPWNib3KibHJlbGF0aW9uc2hpcGdpbnB1dFRva2Rlc2NyaXB0aW9ucklucHV0IGluZ3JlZGllbnQgMQAAAIlqdW1iAAAARGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaW5ncmVkaWVudC52MwAAAAAYYzJzaG1oPhpM5Q7Ft6gCEC5KBK8AAAA9Y2JvcqJscmVsYXRpb25zaGlwZ2lucHV0VG9rZGVzY3JpcHRpb25ySW5wdXQgaW5ncmVkaWVudCAwAAAijWp1bWIAAABHanVtZGMybWEAEQAQgAAAqgA4m3EDdXJuOmMycGE6ZDJmZGI4ZjYtMTM5Ni0wMmE5LWM4NDYtNGZmYmY3ZjA4NmE4AAAAEwJqdW1iAAAAKGp1bWRjMmNzABEAEIAAAKoAOJtxA2MycGEuc2lnbmF0dXJlAAAAEtJjYm9y0oRZBiqiASYYIYJZAz4wggM6MIICv6ADAgECAhMVjchyumcVCCcicDXK+1GwGi8sMAoGCCqGSM49BAMDMFExCzAJBgNVBAYTAlVTMRMwEQYDVQQKDApHb29nbGUgTExDMS0wKwYDVQQDDCRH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cAIxAKXCtqTA0lsl9i+XoB42eFxLM1uenAHUBr1dkMf/9snsa/XomrPvJIKNmJ/HVCuQc0BjcGFkWEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABkcGFkMkEA9lhAxjPWwWW1N629AzJAw8X2nDdBJoif1MNt0457xEFcS/M4puXXqtfPf+AcGhIDGmTV/kmuFdzzlrmsUYXKsDRV+QAAAhRqdW1iAAAAJ2p1bWRjMmNsABEAEIAAAKoAOJtxA2MycGEuY2xhaW0udjIAAAAB5WNib3Klamluc3RhbmNlSUR4JDEyODVhYjc5LTkzZTItNTA4YS03ZTBjLTRiMDhhOTc1NzhkMXRjbGFpbV9nZW5lcmF0b3JfaW5mb6JkbmFtZXgiR29vZ2xlIEMyUEEgQ29yZSBHZW5lcmF0b3IgTGlicmFyeWd2ZXJzaW9udTEwMTY4NDAxNDA6MTAxNjg0MDE0MHJjcmVhdGVkX2Fzc2VydGlvbnODomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCDMVqmel8iMxM3r3l6kj/JJ8KHmZV9h5GS8Zj35kdPUvKJjdXJseCpzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmFjdGlvbnMudjJkaGFzaFggohkTIjGdsxkChrVAXGi9Q0powAorwM3YmPDhp1Fu5VCiY3VybHgpc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5oYXNoLmRhdGFkaGFzaFgg9xSZfTgg4catj5ntxE+k6cT4npHJk/J9IwbzId8tmqJpc2lnbmF0dXJleBlzZWxmI2p1bWJmPWMycGEuc2lnbmF0dXJlY2FsZ2ZzaGEyNTYAAA0oanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAtGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2jxrYrQhDDtkSxUoI5SfFd1AAAAbGNib3KkamV4Y2x1c2lvbnOBomVzdGFydBkOOGZsZW5ndGgZRJpjYWxnZnNoYTI1NmRoYXNoWCAIXh0FchdwyUbKVSKfAksR6VzmUzF3EzAiJP0Olzoz0mNwYWRMAAAAAAAAAAAAAAAAAAAB5mp1bWIAAABBanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5hY3Rpb25zLnYyAAAAABhjMnNogZjgG43VZlq5/qnvrPNZ1wAAAZ1jYm9yoWdhY3Rpb25zgqNmYWN0aW9ua2MycGEub3BlbmVka2Rlc2NyaXB0aW9ucE9wZW5lZCBieSBHb29nbGVqcGFyYW1ldGVyc6FraW5ncmVkaWVudHOBomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCDMVqmel8iMxM3r3l6kj/JJ8KHmZV9h5GS8Zj35kdPUvKNmYWN0aW9ub2MycGEudHJhbnNjb2RlZHFkaWdpdGFsU291cmNlVHlwZXhGaHR0cDovL2N2LmlwdGMub3JnL25ld3Njb2Rlcy9kaWdpdGFsc291cmNldHlwZS9hbGdvcml0aG1pY2FsbHlFbmhhbmNlZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIMxWqZ6XyIzEzeveXqSP8knwoeZlX2HkZLxmPfmR09S8AAAKXWp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoVc2vY9z7BlzUbGWa9V4CJAAAChFjYm9ypWlkYzpmb3JtYXRqaW1hZ2UvanBlZ2xyZWxhdGlvbnNoaXBocGFyZW50T2ZxdmFsaWRhdGlvblJlc3VsdHOhbmFjdGl2ZU1hbmlmZXN0o2dmYWlsdXJlgGdzdWNjZXNzkaJkY29kZXN0aW1lU3RhbXAudmFsaWRhdGVkY3VybHhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTphYzMwODI3YS1lODAwLWMzYzQtMDNiNy00YjJkOWEwYjQ2YjEvYzJwYS5zaWduYXR1cmWiZGNvZGVxdGltZVN0YW1wLnRydXN0ZWRjdXJseE1zZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmFjMzA4MjdhLWU4MDAtYzNjNC0wM2I3LTRiMmQ5YTBiNDZiMS9jMnBhLnNpZ25hdHVyZaJkY29kZXghc2lnbmluZ0NyZWRlbnRpYWwub2NzcC5ub3RSZXZva2VkY3VybHhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTphYzMwODI3YS1lODAwLWMzYzQtMDNiNy00YjJkOWEwYjQ2YjEvYzJwYS5zaWduYXR1cmWiZGNvZGV4GXNpZ25pbmdDcmVkZW50aWFsLnRydXN0ZWRjdXJseE1zZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmFjMzA4MjdhLWU4MDAtYzNjNC0wM2I3LTRiMmQ5YTBiNDZiMS9jMnBhLnNpZ25hdHVyZaJkY29kZXgdY2xhaW1TaWduYXR1cmUuaW5zaWRlVmFsaWRpdHljdXJseE1zZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmFjMzA4MjdhLWU4MDAtYzNjNC0wM2I3LTRiMmQ5YTBiNDZiMS9jMnBhLnNpZ25hdHVyZaJkY29kZXgYY2xhaW1TaWduYXR1cmUudmFsaWRhdGVkY3VybHhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTphYzMwODI3YS1lODAwLWMzYzQtMDNiNy00YjJkOWEwYjQ2YjEvYzJwYS5zaWduYXR1cmWiZGNvZGV4GWFzc2VydGlvbi5oYXNoZWRVUkkubWF0Y2hjdXJseGFzZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmFjMzA4MjdhLWU4MDAtYzNjNC0wM2I3LTRiMmQ5YTBiNDZiMS9jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzomRjb2RleBlhc3NlcnRpb24uaGFzaGVkVVJJLm1hdGNoY3VybHhkc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTphYzMwODI3YS1lODAwLWMzYzQtMDNiNy00YjJkOWEwYjQ2YjEvYzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M19fMaJkY29kZXgZYXNzZXJ0aW9uLmhhc2hlZFVSSS5tYXRjaGN1cmx4ZHNlbGYjanVtYmY9L2MycGEvdXJuOmMycGE6YWMzMDgyN2EtZTgwMC1jM2M0LTAzYjctNGIyZDlhMGI0NmIxL2MycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNfXzKiZGNvZGV4GWFzc2VydGlvbi5oYXNoZWRVUkkubWF0Y2hjdXJseGRzZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmFjMzA4MjdhLWU4MDAtYzNjNC0wM2I3LTRiMmQ5YTBiNDZiMS9jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzX18zomRjb2RleBlhc3NlcnRpb24uaGFzaGVkVVJJLm1hdGNoY3VybHhkc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTphYzMwODI3YS1lODAwLWMzYzQtMDNiNy00YjJkOWEwYjQ2YjEvYzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M19fNKJkY29kZXgZYXNzZXJ0aW9uLmhhc2hlZFVSSS5tYXRjaGN1cmx4ZHNlbGYjanVtYmY9L2MycGEvdXJuOmMycGE6YWMzMDgyN2EtZTgwMC1jM2M0LTAzYjctNGIyZDlhMGI0NmIxL2MycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNfXzWiZGNvZGV4GWFzc2VydGlvbi5oYXNoZWRVUkkubWF0Y2hjdXJseGRzZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmFjMzA4MjdhLWU4MDAtYzNjNC0wM2I3LTRiMmQ5YTBiNDZiMS9jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzX182omRjb2RleBlhc3NlcnRpb24uaGFzaGVkVVJJLm1hdGNoY3VybHhkc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTphYzMwODI3YS1lODAwLWMzYzQtMDNiNy00YjJkOWEwYjQ2YjEvYzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M19fN6JkY29kZXgZYXNzZXJ0aW9uLmhhc2hlZFVSSS5tYXRjaGN1cmx4XnNlbGYjanVtYmY9L2MycGEvdXJuOmMycGE6YWMzMDgyN2EtZTgwMC1jM2M0LTAzYjctNGIyZDlhMGI0NmIxL2MycGEuYXNzZXJ0aW9ucy9jMnBhLmFjdGlvbnMudjKiZGNvZGV4GWFzc2VydGlvbi5oYXNoZWRVUkkubWF0Y2hjdXJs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AgACAFgCkstgSwAAICgCkQQCgkVslgAhYAJgBFAIIUQAwLAACwghYIVQMpEAKgwyACItlFCRAmADYQAJloiBAKiCwCZSJiwAFiwFkQZaKAAAJgNhsgNAWEwDAJQFQJQoClIEAAsWBSAAAiWUoIIIEACxYACxYAEbLRQFBBAEEAQCksAAAAZGykKCKgCAwGLAqQREwgKmRMMACWAygUIWQCkQsAUgAACgAQIUUULFkFBLLYEYYsllFICkBAIICoiCYsAUjYTAtiyBEFKiV3log00AGiK4wRFNoEKCiFCBAAAAWAAsEBRSAACgEAtkAAWQAUEAAAoBFRA2BUyWLDANiyMFBhgACgECxYADtCwLKFglgBQAAoCBBbJYAFslkBRSAACkKQC2QALLZCAWwQWULAKBCoAgWWyABYsgRRWQAAUhQCAQIFl7RAAsWCFAUABUCFIFiwAFixZLKK2QAAAipAAECBYsEAtiyAorIAAoFBATAoALLZCAWyAFCghQAoQBBbFiyAXtETJYKKQAAkAUAACCpghGBbBAUVBEKiC2UhTIpWyCyKwgAaQJZQUAAAAAEYAKAACgACKACAAQoAWLChCoUAKRlsIAUCAQAoAWAoAAigAACMAABYUAsACkoERaAIwABCiiwAoAAgUhSAAQopAAoAACCCKEAAQAQMoACwoEwgAKRFZEACAWyAWWFAwggFgFCImCkaIKQWCgLBAo2UIACkRSIAEAAAoAllsrQAgRlbABBCghQAQsqgFggAFoIAAgEAKAFhBoAYQZCigQACFCwACAIAKUVMBERUwQ0yAACNMghUVkBClAhQAJZSALFgFAApARC0ABCgCCwChYFloCIqCQIIkUFaKIQqQoCWLAClgFCAAIILKgBAwgUSy2AF3AigiAFAASysjKFksoClgUUIhQCAAwAJYYooWSy0ApYLQRNwoFIECWKIyiiwKAWCgAACAAADJYBQshQgoGVBEQSDRQxuISykAWLDBQsWCg3QtAUQKDDDAjBQNxLFgrG4liyoo3VEVIRQaCIBQaKILDACwLAUBRREAwAIAwURFTAAWEw2UKAAiAAAEbKQoWLAAAoogIIACorIUKpEAjIwmUllNIAWLAAACAFRQoAEACxYAAWAAIUKAKQKBSGdxWwiqyMQoQtmVI1tIFQTOSMCSbuOgckomGhuiFFksopKK2QybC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sollATCpZQUIlFAIBCkZQAABixYChQCIAEYAMWChYDFhQAoQADIABLKAACgFiwCCKAgACAQMFAMNgKJhMFAiKARAAgAAFAAthUCKCIAAASwLKAsWAsAFgiCAKBAykQCwAUGELAUQBSIlFAAEKQoAAKAWAABURAAAQCwULFgWFACkRCigwBCkKAAsABYCgBWRABogFIBZQDACllshaIIKKAgggEJaEUqQoyMIrJRTTIRlIwDKGCiAMAAVCiCFoNBgAGADIUiAAFKIUAgAtCgIAABCkKDAKQAKKkBAUAQjKRgAAygUUACQotCiCAACMpGCgAigAKKQQFIAAIAABQFFAAUKFEAMCwBACgAWgAFFIIC0QAQoAlAFKICggAFoCAUABCsgAApQFAUQAUlAKASAEBSFAAqIAFAAWhRAABAAAKFlQBAFFAEAoACFIUAC0ACFCiAAUCMAASykBQBRRAAFAKAAENURGkiSQqK0AZ3acSKAbZAwADAoAQqAAACwAFiwCAAAAAALCYACxYBgWGAAQAhQEAFCwBSCwAYAAgKAAAAAWLABhsABYAAEKACATAItEsWAAAAgKBCgAALFgUhbIABCgCApQABAAsWAAYbAEKAIUBMALAAAWLApKFkAIFAAAAGA2LAANgBZAUoBAEAUC2BEBYTACwABCgAALAAWLApBYAEKAAAAWALABBsWAAsACFFAAEEAAFgABYABAAipkRUhLTQYDMDjKRFNMhGUjKAYYbCqLIVhCxYABsliwUUlAMgoAAJlsgABsEAWACgKBQAQCIFiwQCtiwQoUAwwBSFIFiwALYbIAFggKABQAAIBbJQbAtksliygAAFFIigCkBBbJ2hZALYIwmUBQAAoBBSWAA7QDYAEoBFApCgAAQWxZABbJZECgwAgKACAAAFiyACtkAaKBSFAItkBAsWAAsEsWUAAAKgCAWyAAmWyEAtggKAoFAiKmECBYbAaANiyAopAgAFBFACwCBYsWQC2CAoIqIVAEaMpmjMtKAgQYTBEy2VlAUjKIGUMKBshQBUyAIIWAmVQAMiKAABCgogsWCqAAgFIUiAIAKSwCgmBYRVAARFAoEAAAQWLFlUAAACikQAIAABQQsAKWAAigUCARiwUGGwAoAAAQLREEKIAKSwGULAAUsAoEKARAMEsCkAKAACgACKgAABGCAmGAmVQAAEACIoYogAFI2UAgLCoUWKAFAIgiFIUAhYYUADAAFCAAIBALKFgWAqFACCKAQAABAwwUAAAAKgCKiIplYUAIis2CIrKygYYZYAMMMKAMMICwUCAoAAhaAUQoAgQsFCxYKBLKAQAABAGAFiykKARQAAFEAAAQWAULFgoETKAAQoAgEDAAWUhQsWUMghaAAAACApCiWWwUCWGUEBohWAIUMjAWLAKABQIUAgUAABLFBMoAFCpYKkCIlFCAAMEACwCggCoCFARAoUABAUgCwEChYKAASAIABChYsIAACgRAoaIIytELICMNhhgBYBVLFlARCgECgABAwAFiygogKKIADQoAWyIpJVWQAisopEUrKMAMCMoDKoykYKhRWRhsgrQYYZAFBhsogBQICkYFALYETAAAMWQAww0GVVolFBEAGwAQoWAAICgGUEEKAgAFgBQFgAShRQAQQJIAFLAgFgAAQAUACFFgAGLDABhgCAAoUKBQFAIEAAWAAYAiKAgJRUwWwIC2SwAAAEKQAKLQACgLAAWAAAAgoUACKAABbFgQCwwABCgKAogqAAACxYBkKyMAwGGgDDBWACAsABZQIyMoABEKAACYBACwAAAIBBElYVgoIrKAAZCFBqBGGGGBWRhlYEZbDYANhgAACFFABAAACy2QWAsAgFIAUUWBZAYsMMAwGGAIwCgUhbIACACxYFgLFiyFABgCgAgFsWQC2SxYAWCFAgBQADABiwADYDACwRgCoAWAFgALFgWAsWQAUgAFAQANhsMNgLFhkbAoJZQAFgALAAAAAAAIgUgFAAAWAAAABsMjDANFAAABsAxYYYCww2QAwGCg0GCkABgA2LLZAAYIBQQAUAAAUlgAGyAUEZQCCARmRSkRUGmUAgGRkKDUCFoWAAYolAUAACMAopAUAAEQAAAILBQFhgCkBSAAABGAAYYACwAUUAEAAgFBLFlAAAACkAIAAAQALFgoAAAikKQAAAYYZCgCkIBSIICgIAACAAAUAwAKgQpAQYIwDDDYZQFhsBSxYsIIoAIAAAEYBRSWBYApECCgUABGy2QCksCygwABQQpADBADDKSwFgAoAFAAAgAEsBYAKABSAgSygBYIBSFIAYBSiMCykAAJjYWirvKiGWmEUIFZAAUAABAABSAFFICkEKCAVAUQAACgAEQCgACFAAAACFIUACgQWUEACgAABRBYACygEEKQoAAAQFIAFgpRAGGiCgURgUgAACwUBZSIACggAEApCkKAYBABQBC0LAAhQAIAUAEUgEBQAAAgKQoAAALKCCFAAAEAAAoIAoEARSAgEAIC2QoApCAAEigUAgAEAMCwUGAikAAgFAogFIABSApRAUEEKgRAC0CpCRohRRlWEAxRpAChQACgiiAoogELQoAAKKAFAAAEgAFCiAC0KAyUFaAgFCgAAoIAtBxKMii0ULugAogACiiAqQogChQooAUKIAAAABIoEKAAAQAAJAAKFEEFFodkABRaKIBRUgIAAgAKIqCiiioAAKAJFoCAUCCFFAoACgAFCgAFAgAUKKAFF7JBmiii0EQChRVAKFACFoUAIWhQAhaLRBAAkUAKAAhUgkAAFAQoFAAAQAQtAQFoUUQoFEAAACFoUAAoUUEQtFoCAUXskEAoUAKRoqQGkWiJFRmR//Z";
var MT5_LOGO_DATA_URI = "data:image/png;base64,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";
// src/components/common/Logos.tsx
var ExnessLogo = ({ className = "w-11 h-11" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${className} shrink-0 select-none relative flex items-center justify-center rounded-[10px] overflow-hidden bg-[#ffd200]`,
		style: { aspectRatio: "1 / 1" },
		title: "Exness",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: EXNESS_LOGO_DATA_URI,
			alt: "Exness",
			decoding: "sync",
			loading: "eager",
			draggable: false,
			className: "w-full h-full object-cover"
		})
	});
};
var MetaQuotesLogo = ({ className = "w-11 h-11" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${className} shrink-0 select-none relative flex items-center justify-center rounded-full overflow-hidden bg-transparent`,
		style: { aspectRatio: "1 / 1" },
		title: "MetaQuotes MT5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: MT5_LOGO_DATA_URI,
			alt: "MetaQuotes MT5",
			decoding: "sync",
			loading: "eager",
			draggable: false,
			className: "w-full h-full object-contain"
		})
	});
};
// src/components/modals/AccountLoginModal.tsx
var SAVED_PASSWORDS_KEY = "mt5_v3_saved_passwords";
var DEFAULT_ACCOUNT_PASSWORD = "Alqadasi@2es";
function getSavedPasswords() {
	try {
		const raw = localStorage.getItem(SAVED_PASSWORDS_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (parsed && typeof parsed === "object") return parsed;
		}
	} catch {}
	return {};
}
var AccountLoginModal = ({ account, availableServers, onClose, onLoginSuccess }) => {
	const [login, setLogin] = (0, import_react.useState)("");
	const [server, setServer] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)(DEFAULT_ACCOUNT_PASSWORD);
	const [savePassword, setSavePassword] = (0, import_react.useState)(true);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [forgotNotice, setForgotNotice] = (0, import_react.useState)(null);
	const passwordInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!account) return;
		setLogin(account.accountNumber);
		setServer(account.server);
		const savedPw = getSavedPasswords()[account.id] ?? DEFAULT_ACCOUNT_PASSWORD;
		setPassword(savedPw);
		setSavePassword(true);
		setErrorMsg(null);
		setForgotNotice(null);
	}, [account]);
	if (!account) return null;
	const handleSubmit = (e) => {
		e.preventDefault();
		const trimmedLogin = login.trim();
		if (!trimmedLogin) {
			setErrorMsg("يرجى إدخال رقم الدخول");
			return;
		}
		if (!password) {
			setErrorMsg("يرجى إدخال كلمة السر");
			passwordInputRef.current?.focus();
			return;
		}
		try {
			const saved = getSavedPasswords();
			const pwKey = account.id || `${server}:${trimmedLogin}`;
			if (savePassword) saved[pwKey] = password;
			else delete saved[pwKey];
			localStorage.setItem(SAVED_PASSWORDS_KEY, JSON.stringify(saved));
		} catch {}
		onLoginSuccess(account, trimmedLogin, server || account.server);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-[#000000] text-white flex flex-col select-none animate-fadeIn",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-14 px-3 flex items-center gap-3 bg-[#000000] shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "رجوع",
					className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2.1",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: "w-6 h-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "5",
							y1: "12",
							x2: "19",
							y2: "12"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "12 5 19 12 12 19" })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-[19px] font-medium text-white",
					children: "تسجيل الدخول لحساب"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pt-3 pb-4 border-b border-[#2c2f36]",
				dir: "ltr",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "shrink-0",
						children: account.logoType === "exness" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExnessLogo, { className: "w-11 h-11 rounded-none" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaQuotesLogo, { className: "w-11 h-11" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1 text-left",
						children: [availableServers && availableServers.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: server,
							onChange: (e) => setServer(e.target.value),
							"aria-label": "الخادم",
							className: "w-full bg-[#000000] text-[21px] font-normal text-white leading-tight outline-none cursor-pointer truncate appearance-none",
							children: availableServers.map((srv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: srv,
								className: "bg-[#12151a] text-white text-sm",
								children: srv
							}, srv))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[21px] font-normal text-white leading-tight truncate",
							children: server || account.server
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[15px] text-[#e1e3e6] mt-0.5 leading-tight truncate",
							children: account.broker
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "flex-1 flex flex-col px-4 pt-4 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-between gap-4 pb-2.5 border-b border-[#2c2f36]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "mt5-login-input",
									className: "text-[15px] text-[#8e959e] shrink-0",
									children: "دخول"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "mt5-login-input",
									type: "text",
									inputMode: "numeric",
									dir: "ltr",
									value: login,
									placeholder: "رقم الدخول",
									onChange: (e) => {
										setLogin(e.target.value);
										if (errorMsg) setErrorMsg(null);
									},
									className: "flex-1 bg-transparent text-left text-[17px] font-num text-white placeholder-[#5c636e] outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-between gap-4 pb-2.5 border-b border-[#2c2f36]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "mt5-password-input",
									className: "text-[15px] text-[#8e959e] shrink-0",
									children: "كلمة السر"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: passwordInputRef,
									id: "mt5-password-input",
									type: "password",
									dir: "ltr",
									value: password,
									placeholder: "••••••••",
									onChange: (e) => {
										setPassword(e.target.value);
										if (errorMsg) setErrorMsg(null);
									},
									className: "flex-1 bg-transparent text-left text-[17px] font-num text-white placeholder-[#5c636e] outline-none tracking-widest"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSavePassword((prev) => !prev),
							className: "w-full flex items-center justify-between pt-1 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[15px] text-[#8e959e]",
								children: "حفظ كلمة السر"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `w-[18px] h-[18px] rounded-[3px] flex items-center justify-center transition-colors ${savePassword ? "bg-[#2176ff] text-white" : "border-2 border-[#8e959e] bg-transparent"}`,
								children: savePassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "3.2",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									className: "w-3.5 h-3.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "20 6 9 17 4 12" })
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setForgotNotice("يمكنك استعادة كلمة المرور من مساحة العميل الخاصة بالوسيط."),
								className: "text-[15px] text-[#2176ff] hover:underline cursor-pointer",
								children: "هل نسيت كلمة المرور؟"
							})
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-[#ef5350] pt-1",
							children: errorMsg
						}),
						forgotNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-[#8e959e] bg-[#12151a] border border-[#242933] rounded-xl px-3 py-2",
							children: forgotNotice
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto pt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "w-full py-3.5 rounded-full bg-[#2176ff] hover:bg-[#1a68e8] active:bg-[#1559cc] text-white text-[16px] font-medium cursor-pointer transition-colors",
						children: "تسجيل الدخول"
					})
				})]
			})
		]
	});
};
// src/components/modals/BrokersModal.tsx
var BROKERS_LIST = [{
	id: "exness",
	name: "Exness Technologies Ltd",
	shortName: "Exness",
	logoType: "exness",
	defaultServer: "Exness-MT5Trial15",
	servers: [
		"Exness-MT5Trial15",
		"Exness-MT5Trial16",
		"Exness-MT5Real35",
		"Exness-MT5Real33"
	]
}, {
	id: "metaquotes",
	name: "MetaQuotes Ltd.",
	shortName: "MetaQuotes",
	logoType: "metaquotes",
	defaultServer: "MetaQuotes-Demo",
	servers: ["MetaQuotes-Demo"]
}];
var BrokersModal = ({ open, onClose, onSelectBroker }) => {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)(null);
	const filteredBrokers = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return BROKERS_LIST;
		return BROKERS_LIST.filter((b) => b.name.toLowerCase().includes(q) || b.shortName.toLowerCase().includes(q) || b.servers.some((s) => s.toLowerCase().includes(q)));
	}, [searchQuery]);
	if (!open) return null;
	const showTempNotice = (msg) => {
		setNotice(msg);
		setTimeout(() => setNotice(null), 2600);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-[#000000] text-white flex flex-col select-none animate-fadeIn",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-14 px-3 flex items-center justify-between bg-[#000000] shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "رجوع",
						className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.1",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							className: "w-6 h-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "5",
								y1: "12",
								x2: "19",
								y2: "12"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "12 5 19 12 12 19" })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-[19px] font-medium text-white",
						children: "الوسطاء"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => showTempNotice("امسح رمز QR الخاص بالوسيط للاتصال السريع"),
					"aria-label": "مسح QR",
					className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 24 24",
						fill: "currentColor",
						className: "w-6 h-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-5 0h2v4h-2v-4zm5 4h3v4h-3v-4zm-2-2h2v2h-2v-2zm-3 4h2v2h-2v-2z" })
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-2.5 border-b border-[#2a2d35] flex items-center gap-3 shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: "w-5 h-5 text-[#cfd8dc] shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "11",
							cy: "11",
							r: "7"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "20",
							y1: "20",
							x2: "16.2",
							y2: "16.2"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "أعثر على وسيط",
						className: "flex-1 bg-transparent text-white placeholder-[#8e959e] text-[17px] outline-none text-right"
					}),
					searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSearchQuery(""),
						"aria-label": "مسح البحث",
						className: "text-[#8e959e] hover:text-white text-sm px-1 cursor-pointer",
						children: "✕"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0",
				children: filteredBrokers.map((broker) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: () => onSelectBroker(broker),
					className: "px-3.5 py-3 border-b border-[#24272e] flex items-center justify-between gap-3 hover:bg-white/5 active:bg-white/10 cursor-pointer transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5 min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "shrink-0",
							children: broker.logoType === "exness" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExnessLogo, { className: "w-11 h-11 rounded-none" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaQuotesLogo, { className: "w-11 h-11" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[17px] font-bold text-white leading-tight truncate",
								children: broker.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[14px] text-[#3588e8] mt-0.5 leading-tight truncate",
								children: broker.shortName
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: (e) => {
							e.stopPropagation();
							showTempNotice(`${broker.name} · ${broker.servers.join(" / ")}`);
						},
						"aria-label": "معلومات الوسيط",
						className: "p-1.5 text-[#8e959e] hover:text-white rounded-full cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.9",
							className: "w-6 h-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "12",
									cy: "12",
									r: "9.5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "12",
									y1: "11",
									x2: "12",
									y2: "16.5",
									strokeLinecap: "round"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "12",
									cy: "7.8",
									r: "1",
									fill: "currentColor",
									stroke: "none"
								})
							]
						})
					})]
				}, broker.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col items-center justify-center px-6 text-center overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 88 72",
						fill: "none",
						className: "w-24 h-20 text-[#9ea6b0]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "29",
								cy: "29",
								r: "17",
								stroke: "currentColor",
								strokeWidth: "7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "16",
								y1: "42",
								x2: "5",
								y2: "53",
								stroke: "currentColor",
								strokeWidth: "7.5",
								strokeLinecap: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "55",
								y: "12",
								width: "24",
								height: "7",
								rx: "1",
								fill: "currentColor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "55",
								y: "29",
								width: "24",
								height: "7",
								rx: "1",
								fill: "currentColor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "44",
								y: "46",
								width: "35",
								height: "7",
								rx: "1",
								fill: "currentColor"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[20px] font-normal text-[#9ea6b0] mt-5",
						children: "استخدم البحث للعثور على شركة"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[13.5px] text-[#7c838d] leading-relaxed mt-3 max-w-[330px]",
						children: "قد يشتمل التطبيق على شركات وساطة قد لا تكون خاضعة للتنظيم في بلدك. توخي الحذر والمسؤولية قبل فتح حساب مع أي شركة وساطة."
					}),
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 bg-[#1a1d24] border border-[#3588e8] text-white text-xs px-4 py-2 rounded-xl shadow-lg",
						children: notice
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pb-5 pt-2 px-4 text-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => showTempNotice("استخدم حقل البحث أعلاه للعثور على اسم الشركة أو الخادم"),
					className: "text-[15px] text-white font-normal hover:underline cursor-pointer",
					children: "لا يمكن العثور على الوسيط الخاص بك؟"
				})
			})
		]
	});
};
// src/components/accounts/AccountsView.tsx
var QrIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	viewBox: "0 0 24 24",
	fill: "currentColor",
	className: "w-6 h-6 text-[#cfd8dc]",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-5 0h2v4h-2v-4zm5 4h3v4h-3v-4zm-2-2h2v2h-2v-2zm-3 4h2v2h-2v-2z" })
});
var TrashIcon = ({ className = "w-5 h-5" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.9",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	className,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "3 6 5 6 21 6" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 11v6" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 11v6" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" })
	]
});
var AccountsView = () => {
	const { accounts, activeAccount, setActiveAccount, deleteAccount, setActiveTab, setIsDrawerOpen, setAddAccountModalOpen, addNewAccount, setAccountInfoModalOpen, setOtpModalOpen } = useTrading();
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [qrToast, setQrToast] = (0, import_react.useState)(null);
	const [statusToast, setStatusToast] = (0, import_react.useState)(null);
	const [accountToDelete, setAccountToDelete] = (0, import_react.useState)(null);
	const [brokersModalOpen, setBrokersModalOpen] = (0, import_react.useState)(false);
	const [loginAccount, setLoginAccount] = (0, import_react.useState)(null);
	const [loginBrokerServers, setLoginBrokerServers] = (0, import_react.useState)(void 0);
	const plusTimerRef = (0, import_react.useRef)(null);
	const plusLongPressTriggeredRef = (0, import_react.useRef)(false);
	const plusPressingRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		return () => {
			if (plusTimerRef.current !== null) window.clearTimeout(plusTimerRef.current);
		};
	}, []);
	const showNotice = (msg) => {
		setStatusToast(msg);
		setTimeout(() => setStatusToast(null), 2600);
	};
	const requestDeleteAccount = (acc) => {
		if (accounts.length <= 1) {
			showNotice("لا يمكن حذف الحساب الوحيد المتبقي");
			return;
		}
		setAccountToDelete(acc);
	};
	const confirmDeleteAccount = () => {
		if (!accountToDelete) return;
		const deletedNumber = accountToDelete.accountNumber;
		deleteAccount(accountToDelete.id);
		setAccountToDelete(null);
		showNotice(`تم حذف الحساب ${deletedNumber}`);
	};
	const secondaryAccounts = accounts.filter((a) => a.id !== activeAccount.id);
	const handleSelectAccount = (accId) => {
		const found = accounts.find((a) => a.id === accId);
		if (found) {
			setLoginBrokerServers(void 0);
			setLoginAccount(found);
		}
	};
	const handleSelectBroker = (broker) => {
		const isDemo = broker.defaultServer.toLowerCase().includes("trial") || broker.defaultServer.toLowerCase().includes("demo");
		setLoginBrokerServers(broker.servers);
		setLoginAccount({
			id: "",
			name: "Standard",
			broker: broker.name,
			server: broker.defaultServer,
			accountNumber: "",
			balance: broker.logoType === "metaquotes" ? 3e3 : 0,
			currency: "USD",
			type: isDemo ? "demo" : "real",
			leverage: broker.logoType === "exness" ? "1:2000" : "1:100",
			logoType: broker.logoType
		});
	};
	const handleLoginSuccess = (target, loginNumber, selectedServer) => {
		const matchedByNumber = accounts.find((a) => a.accountNumber === loginNumber);
		if (matchedByNumber) setActiveAccount(matchedByNumber);
		else if (target.id) setActiveAccount(target);
		else {
			const isDemo = selectedServer.toLowerCase().includes("trial") || selectedServer.toLowerCase().includes("demo");
			addNewAccount({
				name: target.name,
				broker: target.broker,
				server: selectedServer,
				accountNumber: loginNumber,
				balance: target.balance,
				currency: target.currency,
				type: isDemo ? "demo" : "real",
				leverage: target.leverage,
				logoType: target.logoType
			});
		}
		setLoginAccount(null);
		setLoginBrokerServers(void 0);
		setBrokersModalOpen(false);
	};
	const clearPlusTimer = () => {
		if (plusTimerRef.current !== null) {
			window.clearTimeout(plusTimerRef.current);
			plusTimerRef.current = null;
		}
	};
	const handlePlusPointerDown = () => {
		clearPlusTimer();
		plusLongPressTriggeredRef.current = false;
		plusPressingRef.current = true;
		plusTimerRef.current = window.setTimeout(() => {
			plusLongPressTriggeredRef.current = true;
			plusPressingRef.current = false;
			plusTimerRef.current = null;
			if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(45);
			setAddAccountModalOpen(true);
		}, 1e4);
	};
	const handlePlusPointerUp = () => {
		clearPlusTimer();
		if (plusPressingRef.current && !plusLongPressTriggeredRef.current) setBrokersModalOpen(true);
		plusPressingRef.current = false;
	};
	const handlePlusPointerCancel = () => {
		clearPlusTimer();
		plusPressingRef.current = false;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 flex flex-col bg-[#000000] text-white overflow-hidden select-none relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-14 px-3 flex items-center justify-between bg-[#000000] shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsDrawerOpen(true),
						"aria-label": "القائمة",
						className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.2",
							className: "w-6 h-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "6",
									x2: "21",
									y2: "6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "12",
									x2: "21",
									y2: "12"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "18",
									x2: "21",
									y2: "18"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-[19px] font-medium text-white",
						children: "الحسابات"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-0.5 relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOtpModalOpen(true),
							"aria-label": "الشهادات و OTP",
							className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.7",
								className: "w-6 h-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "3",
										y: "4",
										width: "18",
										height: "14",
										rx: "2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "9.5",
										cy: "11",
										r: "3"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 14v5l1.5-1.2L11 19v-5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "14.5",
										y1: "9",
										x2: "18.5",
										y2: "9"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "14.5",
										y1: "12.5",
										x2: "18.5",
										y2: "12.5"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							...typeof window !== "undefined" && "PointerEvent" in window ? {
								onPointerDown: handlePlusPointerDown,
								onPointerUp: handlePlusPointerUp,
								onPointerLeave: handlePlusPointerCancel,
								onPointerCancel: handlePlusPointerCancel
							} : {
								onTouchStart: handlePlusPointerDown,
								onTouchEnd: handlePlusPointerUp,
								onTouchCancel: handlePlusPointerCancel,
								onMouseDown: handlePlusPointerDown,
								onMouseUp: handlePlusPointerUp,
								onMouseLeave: handlePlusPointerCancel
							},
							onContextMenu: (e) => e.preventDefault(),
							onKeyDown: (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									setBrokersModalOpen(true);
								}
							},
							"aria-label": "إضافة حساب جديد",
							className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer touch-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.1",
								className: "w-6 h-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "12",
									y1: "4.5",
									x2: "12",
									y2: "19.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "4.5",
									y1: "12",
									x2: "19.5",
									y2: "12"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setMenuOpen((v) => !v),
							"aria-label": "خيارات",
							className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "currentColor",
								className: "w-5 h-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "5",
										r: "1.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "12",
										r: "1.7"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "19",
										r: "1.7"
									})
								]
							})
						}),
						menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fixed inset-0 z-30",
							onClick: () => setMenuOpen(false)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute left-0 top-12 w-48 bg-[#1e2025] border border-[#2d313b] rounded-xl shadow-2xl py-1.5 z-40 text-xs font-medium",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setMenuOpen(false);
										setAccountInfoModalOpen(true);
									},
									className: "w-full px-4 py-2.5 text-right text-white hover:bg-white/5 cursor-pointer",
									children: "خصائص الحساب"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setMenuOpen(false);
										setActiveTab("trade");
									},
									className: "w-full px-4 py-2.5 text-right text-white hover:bg-white/5 cursor-pointer",
									children: "الانتقال إلى التداول"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setMenuOpen(false);
										setOtpModalOpen(true);
									},
									className: "w-full px-4 py-2.5 text-right text-white hover:bg-white/5 cursor-pointer",
									children: "مولد كلمات المرور (OTP)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 border-t border-[#2d313b]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setMenuOpen(false);
										requestDeleteAccount(activeAccount);
									},
									className: "w-full px-4 py-2.5 text-right text-[#ef5350] hover:bg-[#ef5350]/10 cursor-pointer flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashIcon, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف الحساب" })]
								})
							]
						})] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 overflow-y-auto px-3 pb-6 space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => setActiveTab("trade"),
						className: "relative bg-[#1e2023] rounded-2xl px-4 pt-6 pb-4 flex flex-col items-center text-center overflow-hidden cursor-pointer active:opacity-95 transition-opacity",
						children: [
							activeAccount.type === "demo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-3 -right-8 rotate-45 bg-[#10a337] text-white text-[10px] font-num font-bold px-8 py-0.5 shadow z-10",
								children: "Demo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3",
								children: activeAccount.logoType === "exness" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExnessLogo, { className: "w-14 h-14 rounded-none" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaQuotesLogo, { className: "w-14 h-14" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[18px] font-bold text-white leading-snug",
								children: activeAccount.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] text-[#3588e8] font-medium mt-0.5",
								children: activeAccount.broker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[13px] font-num text-[#8e959e] mt-2 leading-snug",
								dir: "ltr",
								children: [
									activeAccount.accountNumber,
									" — ",
									activeAccount.server
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] font-num text-[#8e959e] leading-snug",
								dir: "ltr",
								children: activeAccount.lastKnownLabel || "Access Point #3, Hedge"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3.5 text-[23px] font-num font-normal text-white tracking-tight",
								dir: "ltr",
								children: [
									activeAccount.balance.toFixed(2),
									" ",
									activeAccount.currency
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full flex items-center justify-between mt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: (e) => {
										e.stopPropagation();
										setQrToast(`حساب ${activeAccount.accountNumber} · ${activeAccount.server}`);
										setTimeout(() => setQrToast(null), 2500);
									},
									"aria-label": "رمز QR للحساب",
									className: "p-1 hover:bg-white/10 rounded cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrIcon, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: (e) => {
											e.stopPropagation();
											requestDeleteAccount(activeAccount);
										},
										"aria-label": "حذف الحساب",
										title: "حذف الحساب",
										className: "p-1.5 text-[#8e959e] hover:text-[#ef5350] hover:bg-[#ef5350]/10 rounded-full transition-colors cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashIcon, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: (e) => {
											e.stopPropagation();
											setActiveTab("messages");
										},
										"aria-label": "إشعارات الحساب",
										className: "p-1 text-[#787f88] hover:text-white rounded cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.8",
											className: "w-5 h-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })]
										})
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-1 pt-0.5 text-[13px] text-[#8e959e] text-right",
						children: "الاتصال إلى"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: secondaryAccounts.map((acc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => handleSelectAccount(acc.id),
							className: "relative bg-[#1e2023] hover:bg-[#23262a] rounded-2xl px-4 py-3.5 overflow-hidden cursor-pointer transition-colors",
							children: [
								acc.type === "demo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute top-2.5 -right-8 rotate-45 bg-[#10a337] text-white text-[11px] font-num font-bold px-8 py-0.5 shadow z-10",
									children: "Demo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "shrink-0 mt-2 mr-1",
										children: acc.logoType === "exness" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExnessLogo, { className: "w-11 h-11 rounded-none" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaQuotesLogo, { className: "w-11 h-11" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 text-left",
										dir: "ltr",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-[17px] font-bold text-white leading-tight",
												children: acc.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[13.5px] text-[#3588e8] font-medium mt-0.5 leading-tight",
												children: acc.broker
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[13px] font-num text-[#8e959e] mt-1 leading-tight",
												children: [
													acc.accountNumber,
													" — ",
													acc.server
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 flex flex-col items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[18px] font-num font-normal text-[#8e959e]",
										dir: "ltr",
										children: acc.balance.toFixed(2)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[12.5px] text-[#8e959e] mt-0.5",
										children: ["آخر ما عرف، ", acc.currency]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: (e) => {
											e.stopPropagation();
											setQrToast(`حساب ${acc.accountNumber} · ${acc.server}`);
											setTimeout(() => setQrToast(null), 2500);
										},
										"aria-label": "رمز QR",
										className: "p-1 hover:bg-white/10 rounded cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrIcon, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: (e) => {
												e.stopPropagation();
												requestDeleteAccount(acc);
											},
											"aria-label": "حذف الحساب",
											title: "حذف الحساب",
											className: "p-1.5 text-[#8e959e] hover:text-[#ef5350] hover:bg-[#ef5350]/10 rounded-full transition-colors cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashIcon, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: (e) => {
												e.stopPropagation();
												setActiveAccount(acc);
												setAccountInfoModalOpen(true);
											},
											"aria-label": "معلومات الحساب",
											className: "p-1 text-[#cfd8dc] hover:text-white rounded cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "1.9",
												className: "w-6 h-6",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "12",
														cy: "12",
														r: "9.5"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "12",
														y1: "11",
														x2: "12",
														y2: "16.5",
														strokeLinecap: "round"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "12",
														cy: "7.8",
														r: "1",
														fill: "currentColor",
														stroke: "none"
													})
												]
											})
										})]
									})]
								})
							]
						}, acc.id))
					})
				]
			}),
			qrToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#23262d] border border-[#3588e8] text-white text-xs font-num px-4 py-2 rounded-xl shadow-xl z-40 whitespace-nowrap",
				children: ["QR: ", qrToast]
			}),
			statusToast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#23262d] border border-[#ef5350] text-white text-xs font-medium px-4 py-2 rounded-xl shadow-xl z-40 whitespace-nowrap animate-fadeIn",
				children: statusToast
			}),
			accountToDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fadeIn",
				onClick: () => setAccountToDelete(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#181b21] border border-[#2a2f3a] rounded-2xl w-full max-w-xs p-5 text-right shadow-2xl space-y-4 animate-scaleIn",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-full bg-[#ef5350]/15 text-[#ef5350] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashIcon, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-white",
								children: "حذف الحساب"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-num text-[#8e9aa8] mt-0.5",
								dir: "ltr",
								children: [
									accountToDelete.accountNumber,
									" · ",
									accountToDelete.server
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#cfd8dc] leading-relaxed",
							children: [
								"هل أنت متأكد من حذف الحساب ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-white",
									children: accountToDelete.name
								}),
								"؟ سيتم إزالته من قائمة الحسابات المحفوظة."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: confirmDeleteAccount,
								className: "flex-1 py-2.5 rounded-xl bg-[#d32f2f] hover:bg-[#c62828] text-white font-bold text-xs cursor-pointer transition-colors",
								children: "حذف"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setAccountToDelete(null),
								className: "flex-1 py-2.5 rounded-xl bg-[#252932] hover:bg-[#2f3440] text-[#cfd8dc] font-bold text-xs cursor-pointer transition-colors",
								children: "إلغاء"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrokersModal, {
				open: brokersModalOpen,
				onClose: () => setBrokersModalOpen(false),
				onSelectBroker: handleSelectBroker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountLoginModal, {
				account: loginAccount,
				availableServers: loginBrokerServers,
				onClose: () => {
					setLoginAccount(null);
					setLoginBrokerServers(void 0);
				},
				onLoginSuccess: handleLoginSuccess
			})
		]
	});
};
// src/components/quotes/QuotesView.tsx
var QuotesView = () => {
	const { quotes, selectedSymbol, setSelectedSymbol, setActiveTab, openOrderModal, setIsDrawerOpen } = useTrading();
	const [isAdvanced, setIsAdvanced] = (0, import_react.useState)(true);
	const [selectedQuoteForMenu, setSelectedQuoteForMenu] = (0, import_react.useState)(null);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const filteredQuotes = quotes.filter((q) => {
		const qStr = searchQuery.trim().toLowerCase();
		if (!qStr) return true;
		return q.symbol.toLowerCase().includes(qStr) || q.name.toLowerCase().includes(qStr);
	});
	const formatMT5Price = (price, digits) => {
		const str = price.toFixed(digits);
		if (digits >= 4) {
			const len = str.length;
			return {
				prefix: str.slice(0, len - 3),
				bigDigits: str.slice(len - 3, len - 1),
				superDigit: str.slice(len - 1)
			};
		}
		if (digits === 3) {
			const len = str.length;
			return {
				prefix: str.slice(0, len - 3),
				bigDigits: str.slice(len - 3, len - 1),
				superDigit: str.slice(len - 1)
			};
		}
		const parts = str.split(".");
		return {
			prefix: parts[0] + (parts[1] ? "." : ""),
			bigDigits: parts[1] || "",
			superDigit: ""
		};
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 flex flex-col bg-[#000000] text-white overflow-hidden select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-14 px-3 flex items-center justify-between border-b border-[#14161b] bg-[#000000] shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsDrawerOpen(true),
						"aria-label": "القائمة",
						className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.2",
							className: "w-6 h-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "6",
									x2: "21",
									y2: "6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "12",
									x2: "21",
									y2: "12"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "18",
									x2: "21",
									y2: "18"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-[17px] font-bold text-white",
						children: "طلبات الأسعار"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setSearchOpen((v) => !v),
						"aria-label": "بحث عن رمز",
						className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							className: "w-5 h-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "11",
								cy: "11",
								r: "7"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "16.5",
								y1: "16.5",
								x2: "21",
								y2: "21"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsAdvanced((v) => !v),
						className: "px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#161920] text-[#64b5f6] border border-[#262b36] cursor-pointer",
						children: isAdvanced ? "متقدم" : "بسيط"
					})]
				})]
			}),
			searchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 py-2 bg-[#0a0c10] border-b border-[#181b21]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: searchQuery,
					onChange: (e) => setSearchQuery(e.target.value),
					placeholder: "ابحث عن رمز مثل BTCUSDm أو XAUUSDm...",
					className: "w-full bg-[#14171e] border border-[#262b36] rounded-xl px-3 py-2 text-xs text-white outline-none"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto divide-y divide-[#14161b]",
				children: filteredQuotes.map((q) => {
					const bidFmt = formatMT5Price(q.bid, q.digits);
					const askFmt = formatMT5Price(q.ask, q.digits);
					const priceColor = q.tickDirection === "down" ? "text-[#ef5350]" : "text-[#2196f3]";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => setSelectedQuoteForMenu(q),
						className: `px-3.5 py-2.5 flex items-center justify-between hover:bg-[#0b0d11] cursor-pointer transition-colors ${selectedSymbol === q.symbol ? "bg-[#0b0e14]" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right min-w-0 pr-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-num font-bold text-white",
									children: q.symbol
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									className: `text-[11px] font-num ${q.change >= 0 ? "text-[#26a69a]" : "text-[#ef5350]"}`,
									children: q.change >= 0 ? `+${q.change.toFixed(2)}%` : `${q.change.toFixed(2)}%`
								})]
							}), isAdvanced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] font-num text-[#8e9aa8] mt-0.5 flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: q.time }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Spread: ", q.spread] })
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							dir: "ltr",
							className: "flex items-center gap-4 shrink-0 font-num",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `leading-none ${priceColor}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[13px] font-medium",
											children: bidFmt.prefix
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[18px] font-bold",
											children: bidFmt.bigDigits
										}),
										bidFmt.superDigit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", {
											className: "text-[10px] font-bold -top-1.5",
											children: bidFmt.superDigit
										})
									]
								}), isAdvanced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10px] text-[#8e9aa8] mt-1",
									children: ["L: ", q.low.toFixed(q.digits)]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `leading-none ${priceColor}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[13px] font-medium",
											children: askFmt.prefix
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[18px] font-bold",
											children: askFmt.bigDigits
										}),
										askFmt.superDigit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", {
											className: "text-[10px] font-bold -top-1.5",
											children: askFmt.superDigit
										})
									]
								}), isAdvanced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10px] text-[#8e9aa8] mt-1",
									children: ["H: ", q.high.toFixed(q.digits)]
								})]
							})]
						})]
					}, q.symbol);
				})
			}),
			selectedQuoteForMenu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black/75 z-50 flex items-end justify-center animate-fadeIn",
				onClick: () => setSelectedQuoteForMenu(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#161920] border-t border-[#282d38] rounded-t-2xl w-full max-w-md p-4 space-y-2 text-right",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pb-2 border-b border-[#242934] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedQuoteForMenu(null),
								className: "text-[#8e9aa8] hover:text-white text-sm px-2 cursor-pointer",
								children: "✕"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-num font-bold text-white text-base",
								children: selectedQuoteForMenu.symbol
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#8e9aa8]",
								children: selectedQuoteForMenu.name
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								const sym = selectedQuoteForMenu.symbol;
								setSelectedQuoteForMenu(null);
								setSelectedSymbol(sym);
								openOrderModal(sym);
							},
							className: "w-full py-3 px-4 rounded-xl bg-[#1e232d] hover:bg-[#262c38] text-white font-bold text-sm text-right cursor-pointer",
							children: "أمر تداول جديد"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								const sym = selectedQuoteForMenu.symbol;
								setSelectedQuoteForMenu(null);
								setSelectedSymbol(sym);
								setActiveTab("chart");
							},
							className: "w-full py-3 px-4 rounded-xl bg-[#1e232d] hover:bg-[#262c38] text-[#3897f0] font-bold text-sm text-right cursor-pointer",
							children: "فتح الرسم البياني"
						})
					]
				})
			})
		]
	});
};
// src/components/chart/InteractiveChart.tsx
var InteractiveChart = () => {
	const { activeAccount, quotes, selectedSymbol, setSelectedSymbol, timeframe, setTimeframe, candles, positions, pendingOrders, openTrade, placePendingOrder, cancelPendingOrder, closePosition, setModifyingPosition, setModifyingFocus, setIsDrawerOpen } = useTrading();
	const canvasRef = (0, import_react.useRef)(null);
	const chartContainerRef = (0, import_react.useRef)(null);
	const radialOpenedAtRef = (0, import_react.useRef)(0);
	const [showOneClick, setShowOneClick] = (0, import_react.useState)(true);
	const [lotSize, setLotSize] = (0, import_react.useState)(.01);
	const [crosshairActive, setCrosshairActive] = (0, import_react.useState)(false);
	const [crosshairPos, setCrosshairPos] = (0, import_react.useState)(null);
	const [showIndicatorsModal, setShowIndicatorsModal] = (0, import_react.useState)(false);
	const [showChartSettingsModal, setShowChartSettingsModal] = (0, import_react.useState)(false);
	const [showMA, setShowMA] = (0, import_react.useState)(false);
	const [showMacdPane, setShowMacdPane] = (0, import_react.useState)(false);
	const [showQuickSymbols, setShowQuickSymbols] = (0, import_react.useState)(false);
	const [showRadialMenu, setShowRadialMenu] = (0, import_react.useState)(false);
	const [radialPos, setRadialPos] = (0, import_react.useState)({
		x: 180,
		y: 240
	});
	const [tradeToast, setTradeToast] = (0, import_react.useState)(null);
	const [pendingOrderMode, setPendingOrderMode] = (0, import_react.useState)(false);
	const [pendingType, setPendingType] = (0, import_react.useState)("buy_limit");
	const [pendingPrice, setPendingPrice] = (0, import_react.useState)(0);
	const [pendingSl, setPendingSl] = (0, import_react.useState)("");
	const [pendingTp, setPendingTp] = (0, import_react.useState)("");
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(64);
	const [scrollOffset, setScrollOffset] = (0, import_react.useState)(0);
	const [yScale, setYScale] = (0, import_react.useState)(1);
	const [yShiftRatio, setYShiftRatio] = (0, import_react.useState)(0);
	const [cursorStyle, setCursorStyle] = (0, import_react.useState)("crosshair");
	const [selectedOrderId, setSelectedOrderId] = (0, import_react.useState)(null);
	const [selectedPendingOrderId, setSelectedPendingOrderId] = (0, import_react.useState)(null);
	const [candleSecondsRemaining, setCandleSecondsRemaining] = (0, import_react.useState)(54);
	const dragRef = (0, import_react.useRef)({
		mode: "none",
		startX: 0,
		startY: 0,
		startScrollOffset: 0,
		startYScale: 1,
		startYShift: 0,
		moved: false
	});
	const pinchRef = (0, import_react.useRef)({
		active: false,
		initialDist: 0,
		initialCount: 64
	});
	const layoutRef = (0, import_react.useRef)({
		chartWidth: 300,
		topMargin: 12,
		mainChartHeight: 400,
		paddedMin: 0,
		fullRange: 1
	});
	const currentQuote = (0, import_react.useMemo)(() => quotes.find((q) => q.symbol === selectedSymbol) || quotes[0], [quotes, selectedSymbol]);
	const symbolPositions = (0, import_react.useMemo)(() => positions.filter((p) => p.accountId === activeAccount.id && p.symbol === selectedSymbol), [
		positions,
		activeAccount.id,
		selectedSymbol
	]);
	const symbolPendingOrders = (0, import_react.useMemo)(() => pendingOrders.filter((o) => o.accountId === activeAccount.id && o.symbol === selectedSymbol), [
		pendingOrders,
		activeAccount.id,
		selectedSymbol
	]);
	const selectedOrder = (0, import_react.useMemo)(() => {
		if (!selectedOrderId) return null;
		return symbolPositions.find((p) => p.id === selectedOrderId) || null;
	}, [selectedOrderId, symbolPositions]);
	const selectedPendingOrder = (0, import_react.useMemo)(() => {
		if (!selectedPendingOrderId) return null;
		return symbolPendingOrders.find((o) => o.id === selectedPendingOrderId) || null;
	}, [selectedPendingOrderId, symbolPendingOrders]);
	(0, import_react.useEffect)(() => {
		setScrollOffset(0);
		setYScale(1);
		setYShiftRatio(0);
		setSelectedOrderId(null);
		setSelectedPendingOrderId(null);
		setPendingOrderMode(false);
	}, [selectedSymbol, activeAccount.id]);
	(0, import_react.useEffect)(() => {
		const tfSecondsMap = {
			M1: 60,
			M5: 300,
			M15: 900,
			M30: 1800,
			H1: 3600,
			H4: 14400,
			D1: 86400,
			W1: 604800,
			MN: 2592e3
		};
		const updateTimer = () => {
			const tfSec = tfSecondsMap[timeframe] || 900;
			const rem = tfSec - Math.floor(Date.now() / 1e3) % tfSec;
			setCandleSecondsRemaining(rem);
		};
		updateTimer();
		const interval = setInterval(updateTimer, 1e3);
		return () => clearInterval(interval);
	}, [timeframe]);
	const formatCountdown = (sec) => {
		const h = Math.floor(sec / 3600);
		const m = Math.floor(sec % 3600 / 60);
		const s = sec % 60;
		if (h > 0) return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
		return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
	};
	const formatMT5SplitPrice = (price, digits) => {
		const str = price.toFixed(digits);
		const dotIdx = str.indexOf(".");
		if (dotIdx === -1) return {
			main: str,
			big: "",
			sup: ""
		};
		const intPart = str.slice(0, dotIdx + 1);
		const decPart = str.slice(dotIdx + 1);
		if (decPart.length >= 3) return {
			main: intPart + decPart.slice(0, decPart.length - 3),
			big: decPart.slice(decPart.length - 3, decPart.length - 1),
			sup: decPart.slice(decPart.length - 1)
		};
		return {
			main: intPart,
			big: decPart,
			sup: ""
		};
	};
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const rect = canvas.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.round(rect.width * dpr);
		canvas.height = Math.round(rect.height * dpr);
		ctx.scale(dpr, dpr);
		const width = rect.width;
		const height = rect.height;
		ctx.fillStyle = "#090b0e";
		ctx.fillRect(0, 0, width, height);
		if (candles.length === 0) return;
		const rightMargin = 72;
		const bottomMargin = 24;
		const topMargin = 8;
		const subPaneHeight = showMacdPane ? 86 : 0;
		const chartWidth = width - rightMargin;
		const mainChartHeight = Math.max(120, height - subPaneHeight - bottomMargin - topMargin);
		const maxStart = Math.max(0, candles.length - visibleCount);
		const clampedOffset = Math.min(Math.max(0, Math.round(scrollOffset)), maxStart);
		const endIdx = candles.length - clampedOffset;
		const startIdx = Math.max(0, endIdx - visibleCount);
		const visibleCandles = candles.slice(startIdx, endIdx);
		if (visibleCandles.length === 0) return;
		let minPrice = 1e400;
		let maxPrice = -1e400;
		visibleCandles.forEach((c) => {
			if (c.low < minPrice) minPrice = c.low;
			if (c.high > maxPrice) maxPrice = c.high;
		});
		if (Math.abs(yScale - 1) < .05 && Math.abs(yShiftRatio) < .02) symbolPositions.forEach((p) => {
			if (Math.abs(p.openPrice - currentQuote.bid) < (maxPrice - minPrice) * 1.5) {
				minPrice = Math.min(minPrice, p.openPrice);
				maxPrice = Math.max(maxPrice, p.openPrice);
			}
			if (p.sl && Math.abs(p.sl - currentQuote.bid) < (maxPrice - minPrice) * 1.5) {
				minPrice = Math.min(minPrice, p.sl);
				maxPrice = Math.max(maxPrice, p.sl);
			}
			if (p.tp && Math.abs(p.tp - currentQuote.bid) < (maxPrice - minPrice) * 1.5) {
				minPrice = Math.min(minPrice, p.tp);
				maxPrice = Math.max(maxPrice, p.tp);
			}
		});
		const baseRange = maxPrice - minPrice || currentQuote.bid * .01 || 1;
		const midPrice = (maxPrice + minPrice) / 2 + yShiftRatio * baseRange;
		const scaledHalfRange = baseRange * .62 / yScale;
		const paddedMin = midPrice - scaledHalfRange;
		const fullRange = midPrice + scaledHalfRange - paddedMin || 1;
		layoutRef.current = {
			chartWidth,
			topMargin,
			mainChartHeight,
			paddedMin,
			fullRange
		};
		const getY = (price) => {
			return topMargin + (1 - (price - paddedMin) / fullRange) * mainChartHeight;
		};
		ctx.strokeStyle = "#20242c";
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.moveTo(chartWidth, 0);
		ctx.lineTo(chartWidth, height - bottomMargin);
		ctx.moveTo(0, height - bottomMargin);
		ctx.lineTo(chartWidth, height - bottomMargin);
		ctx.stroke();
		const labelCount = Math.max(6, Math.min(15, Math.floor(mainChartHeight / 40)));
		ctx.fillStyle = "#cfd8dc";
		ctx.font = "11px \"Roboto\", sans-serif";
		ctx.textAlign = "left";
		for (let i = 0; i <= labelCount; i++) {
			const priceVal = paddedMin + fullRange / labelCount * i;
			const y = getY(priceVal);
			if (y < 16 || y > topMargin + mainChartHeight - 8) continue;
			ctx.fillText(priceVal.toFixed(currentQuote.digits), chartWidth + 6, y + 4);
		}
		const rightEmptySlots = clampedOffset === 0 ? Math.max(4, Math.floor(visibleCount * .36)) : 0;
		const slotWidth = chartWidth / (visibleCandles.length + rightEmptySlots);
		const bodyWidth = Math.max(Math.min(slotWidth * .68, 18), 2);
		if (showMA && visibleCandles.length > 10) {
			const drawMA = (period, color) => {
				ctx.strokeStyle = color;
				ctx.lineWidth = 1.3;
				ctx.beginPath();
				let started = false;
				for (let i = 0; i < visibleCandles.length; i++) if (i >= period - 1) {
					let sum = 0;
					for (let k = i - period + 1; k <= i; k++) sum += visibleCandles[k].close;
					const avg = sum / period;
					const x = i * slotWidth + slotWidth / 2;
					const y = getY(avg);
					if (!started) {
						ctx.moveTo(x, y);
						started = true;
					} else ctx.lineTo(x, y);
				}
				ctx.stroke();
			};
			drawMA(10, "#ff5252");
			drawMA(25, "#448aff");
			drawMA(50, "#ffd740");
		}
		ctx.save();
		ctx.beginPath();
		ctx.rect(0, topMargin, chartWidth, mainChartHeight);
		ctx.clip();
		visibleCandles.forEach((c, i) => {
			const isBullish = c.close >= c.open;
			const x = i * slotWidth + slotWidth / 2;
			const yOpen = getY(c.open);
			const yClose = getY(c.close);
			const yHigh = getY(c.high);
			const yLow = getY(c.low);
			const color = isBullish ? "#26a69a" : "#ef5350";
			const topY = Math.min(yOpen, yClose);
			const bodyH = Math.max(Math.abs(yClose - yOpen), 1.5);
			ctx.strokeStyle = color;
			ctx.lineWidth = Math.max(1, Math.min(1.6, bodyWidth * .25));
			ctx.beginPath();
			ctx.moveTo(x, yHigh);
			ctx.lineTo(x, yLow);
			ctx.stroke();
			ctx.fillStyle = color;
			ctx.fillRect(x - bodyWidth / 2, topY, bodyWidth, bodyH);
		});
		symbolPositions.forEach((pos) => {
			const isSelected = selectedOrder?.id === pos.id;
			const entryY = getY(pos.openPrice);
			const pointStep = Math.pow(10, -currentQuote.digits);
			ctx.strokeStyle = pos.type === "buy" ? "#26a69a" : "#ef5350";
			ctx.lineWidth = isSelected ? 1.5 : 1;
			ctx.setLineDash([4, 3]);
			ctx.beginPath();
			ctx.moveTo(0, entryY);
			ctx.lineTo(chartWidth, entryY);
			ctx.stroke();
			ctx.setLineDash([]);
			ctx.fillStyle = "#090b0e";
			const entryLabel = `${pos.type.toUpperCase()} ${pos.lots.toFixed(2)}`;
			ctx.font = "bold 10px \"Roboto\", sans-serif";
			const eMetrics = ctx.measureText(entryLabel);
			ctx.fillRect(4, entryY - 14, eMetrics.width + 8, 13);
			ctx.fillStyle = pos.type === "buy" ? "#26a69a" : "#ef5350";
			ctx.textAlign = "left";
			ctx.fillText(entryLabel, 8, entryY - 4);
			if (pos.tp) {
				const tpY = getY(pos.tp);
				ctx.strokeStyle = "#00c853";
				ctx.lineWidth = isSelected ? 1.7 : 1.1;
				ctx.setLineDash([4, 3]);
				ctx.beginPath();
				ctx.moveTo(0, tpY);
				ctx.lineTo(chartWidth, tpY);
				ctx.stroke();
				ctx.setLineDash([]);
				const pointsDiff = Math.round(Math.abs(pos.tp - pos.openPrice) / pointStep);
				const tpText = `TP  ${(Math.abs(pos.tp - pos.openPrice) * pos.lots * (pos.symbol.startsWith("XAU") ? 100 : pos.symbol.startsWith("XAG") ? 50 : 1)).toFixed(2)} USD, ${pointsDiff} points`;
				ctx.fillStyle = "#090b0e";
				const m = ctx.measureText(tpText);
				ctx.fillRect(4, tpY - 14, m.width + 8, 13);
				ctx.fillStyle = "#00e676";
				ctx.fillText(tpText, 8, tpY - 4);
			}
			if (pos.sl) {
				const slY = getY(pos.sl);
				ctx.strokeStyle = "#ff7043";
				ctx.lineWidth = isSelected ? 1.7 : 1.1;
				ctx.setLineDash([4, 3]);
				ctx.beginPath();
				ctx.moveTo(0, slY);
				ctx.lineTo(chartWidth, slY);
				ctx.stroke();
				ctx.setLineDash([]);
				const pointsDiff = Math.round(Math.abs(pos.openPrice - pos.sl) / pointStep);
				const slText = `SL  ${(Math.abs(pos.openPrice - pos.sl) * pos.lots * (pos.symbol.startsWith("XAU") ? 100 : pos.symbol.startsWith("XAG") ? 50 : 1)).toFixed(2)} USD, ${pointsDiff} points`;
				ctx.fillStyle = "#090b0e";
				const m = ctx.measureText(slText);
				ctx.fillRect(4, slY - 14, m.width + 8, 13);
				ctx.fillStyle = "#ff8a65";
				ctx.fillText(slText, 8, slY - 4);
			}
		});
		symbolPendingOrders.forEach((ord) => {
			const ordY = getY(ord.targetPrice);
			const isBuy = ord.type.startsWith("buy");
			const isSelected = selectedPendingOrder?.id === ord.id;
			const lineColor = isBuy ? "#2196f3" : "#ef5350";
			ctx.strokeStyle = lineColor;
			ctx.lineWidth = isSelected ? 1.8 : 1.1;
			ctx.setLineDash([5, 4]);
			ctx.beginPath();
			ctx.moveTo(0, ordY);
			ctx.lineTo(chartWidth, ordY);
			ctx.stroke();
			ctx.setLineDash([]);
			const labelText = `${ord.type.replace("_", " ").toUpperCase()} ${ord.lots.toFixed(2)}`;
			ctx.font = "bold 10px \"Roboto\", sans-serif";
			const m = ctx.measureText(labelText);
			ctx.fillStyle = "#090b0e";
			ctx.fillRect(4, ordY - 14, m.width + 8, 13);
			ctx.fillStyle = lineColor;
			ctx.textAlign = "left";
			ctx.fillText(labelText, 8, ordY - 4);
		});
		if (pendingOrderMode && pendingPrice > 0) {
			const pY = getY(pendingPrice);
			const activeColor = pendingType.startsWith("buy") ? "#3897f0" : "#ef5350";
			ctx.strokeStyle = activeColor;
			ctx.lineWidth = 1.8;
			ctx.setLineDash([6, 4]);
			ctx.beginPath();
			ctx.moveTo(0, pY);
			ctx.lineTo(chartWidth, pY);
			ctx.stroke();
			ctx.setLineDash([]);
			ctx.fillStyle = activeColor;
			ctx.beginPath();
			ctx.arc(chartWidth - 18, pY, 5.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = "#ffffff";
			ctx.lineWidth = 1.5;
			ctx.stroke();
			const tag = `${pendingType.replace("_", " ").toUpperCase()} ${lotSize.toFixed(2)}  ↕`;
			ctx.font = "bold 10.5px \"Roboto\", sans-serif";
			const tm = ctx.measureText(tag);
			ctx.fillStyle = activeColor;
			ctx.fillRect(6, pY - 17, tm.width + 12, 15);
			ctx.fillStyle = "#ffffff";
			ctx.textAlign = "left";
			ctx.fillText(tag, 12, pY - 6);
		}
		const yBid = getY(currentQuote.bid);
		ctx.strokeStyle = "#788492";
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.moveTo(0, yBid);
		ctx.lineTo(chartWidth, yBid);
		ctx.stroke();
		ctx.restore();
		symbolPositions.forEach((pos) => {
			if (pos.tp) {
				const tpY = getY(pos.tp);
				if (tpY >= topMargin && tpY <= topMargin + mainChartHeight) {
					ctx.fillStyle = "#00c853";
					ctx.fillRect(chartWidth + 2, tpY - 9, 68, 18);
					ctx.fillStyle = "#000000";
					ctx.font = "bold 10px \"Roboto\", sans-serif";
					ctx.textAlign = "left";
					ctx.fillText(pos.tp.toFixed(currentQuote.digits), chartWidth + 6, tpY + 3.5);
				}
			}
			if (pos.sl) {
				const slY = getY(pos.sl);
				if (slY >= topMargin && slY <= topMargin + mainChartHeight) {
					ctx.fillStyle = "#ff7043";
					ctx.fillRect(chartWidth + 2, slY - 9, 68, 18);
					ctx.fillStyle = "#ffffff";
					ctx.font = "bold 10px \"Roboto\", sans-serif";
					ctx.textAlign = "left";
					ctx.fillText(pos.sl.toFixed(currentQuote.digits), chartWidth + 6, slY + 3.5);
				}
			}
		});
		symbolPendingOrders.forEach((ord) => {
			const ordY = getY(ord.targetPrice);
			if (ordY >= topMargin && ordY <= topMargin + mainChartHeight) {
				ctx.fillStyle = ord.type.startsWith("buy") ? "#1976d2" : "#d32f2f";
				ctx.fillRect(chartWidth + 2, ordY - 9, 68, 18);
				ctx.fillStyle = "#ffffff";
				ctx.font = "bold 10px \"Roboto\", sans-serif";
				ctx.textAlign = "left";
				ctx.fillText(ord.targetPrice.toFixed(currentQuote.digits), chartWidth + 6, ordY + 3.5);
			}
		});
		if (pendingOrderMode && pendingPrice > 0) {
			const pY = Math.max(17, Math.min(getY(pendingPrice), topMargin + mainChartHeight - 9));
			ctx.fillStyle = pendingType.startsWith("buy") ? "#3897f0" : "#ef5350";
			ctx.fillRect(chartWidth + 2, pY - 10, 68, 20);
			ctx.fillStyle = "#ffffff";
			ctx.font = "bold 10.5px \"Roboto\", sans-serif";
			ctx.textAlign = "left";
			ctx.fillText(pendingPrice.toFixed(currentQuote.digits), chartWidth + 6, pY + 4);
		}
		const badgeH = 30;
		const badgeY = Math.max(topMargin, Math.min(yBid - badgeH / 2, topMargin + mainChartHeight - badgeH));
		ctx.fillStyle = "#26a69a";
		ctx.fillRect(chartWidth + 2, badgeY, 68, badgeH);
		ctx.fillStyle = "#ffffff";
		ctx.font = "500 11px \"Roboto\", sans-serif";
		ctx.textAlign = "left";
		ctx.fillText(currentQuote.bid.toFixed(currentQuote.digits), chartWidth + 6, badgeY + 12.5);
		ctx.font = "400 10.5px \"Roboto\", sans-serif";
		ctx.fillText(formatCountdown(candleSecondsRemaining), chartWidth + 6, badgeY + 25.5);
		if (showMacdPane) {
			const subTop = topMargin + mainChartHeight + 2;
			ctx.strokeStyle = "#20242c";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(0, subTop);
			ctx.lineTo(width, subTop);
			ctx.stroke();
			ctx.fillStyle = "#8e9aa8";
			ctx.font = "10px \"Roboto\", sans-serif";
			ctx.textAlign = "left";
			ctx.fillText("MACD(12,26,9)", 6, subTop + 12);
			const zeroY = subTop + subPaneHeight * .55;
			visibleCandles.forEach((c, i) => {
				const x = i * slotWidth + slotWidth / 2;
				const diff = (c.close - c.open) / (currentQuote.bid * .002);
				const h = Math.max(-24, Math.min(24, diff * 12));
				ctx.fillStyle = h >= 0 ? "#26a69a" : "#ef5350";
				ctx.fillRect(x - 1, h >= 0 ? zeroY - h : zeroY, Math.max(1.5, bodyWidth * .45), Math.abs(h));
			});
		}
		const months = [
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec"
		];
		ctx.fillStyle = "#cfd8dc";
		ctx.font = "11px \"Roboto\", sans-serif";
		ctx.textAlign = "center";
		[
			Math.floor(visibleCandles.length * .12),
			Math.floor(visibleCandles.length * .48),
			Math.floor(visibleCandles.length * .85)
		].forEach((idx) => {
			const c = visibleCandles[idx];
			if (!c) return;
			const d = new Date(c.time);
			const label = `${d.getDate()} ${months[d.getMonth()]} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
			const x = Math.max(42, Math.min(chartWidth - 42, idx * slotWidth + slotWidth / 2));
			ctx.fillText(label, x, height - 7);
		});
		const triX = Math.min(chartWidth - 18, visibleCandles.length * slotWidth + slotWidth / 2);
		ctx.fillStyle = "#6c757d";
		ctx.beginPath();
		ctx.moveTo(triX, height - bottomMargin - 5);
		ctx.lineTo(triX - 4, height - bottomMargin);
		ctx.lineTo(triX + 4, height - bottomMargin);
		ctx.closePath();
		ctx.fill();
		if (crosshairActive && crosshairPos) {
			const cx = Math.min(Math.max(0, crosshairPos.x), chartWidth);
			const cy = Math.min(Math.max(topMargin, crosshairPos.y), topMargin + mainChartHeight);
			ctx.strokeStyle = "#9aa4b0";
			ctx.lineWidth = .9;
			ctx.setLineDash([3, 3]);
			ctx.beginPath();
			ctx.moveTo(cx, topMargin);
			ctx.lineTo(cx, height - bottomMargin);
			ctx.moveTo(0, cy);
			ctx.lineTo(chartWidth, cy);
			ctx.stroke();
			ctx.setLineDash([]);
			const cursorPrice = paddedMin + (1 - (cy - topMargin) / mainChartHeight) * fullRange;
			ctx.fillStyle = "#37474f";
			ctx.fillRect(chartWidth + 2, cy - 10, 68, 20);
			ctx.fillStyle = "#ffffff";
			ctx.font = "bold 10.5px \"Roboto\", sans-serif";
			ctx.textAlign = "left";
			ctx.fillText(cursorPrice.toFixed(currentQuote.digits), chartWidth + 6, cy + 4);
		}
	}, [
		candles,
		visibleCount,
		scrollOffset,
		yScale,
		yShiftRatio,
		crosshairActive,
		crosshairPos,
		showMA,
		showMacdPane,
		currentQuote,
		candleSecondsRemaining,
		symbolPositions,
		symbolPendingOrders,
		selectedOrder,
		selectedPendingOrder,
		pendingOrderMode,
		pendingType,
		pendingPrice,
		lotSize
	]);
	const yToPrice = (y) => {
		const { topMargin, mainChartHeight, paddedMin, fullRange } = layoutRef.current;
		return paddedMin + (1 - (Math.min(Math.max(y, topMargin), topMargin + mainChartHeight) - topMargin) / mainChartHeight) * fullRange;
	};
	const hitTestOrderAtY = (y) => {
		const { topMargin, mainChartHeight, paddedMin, fullRange } = layoutRef.current;
		const priceToY = (p) => topMargin + (1 - (p - paddedMin) / fullRange) * mainChartHeight;
		for (const pos of symbolPositions) {
			if (Math.abs(priceToY(pos.openPrice) - y) < 18) return pos;
			if (pos.tp && Math.abs(priceToY(pos.tp) - y) < 18) return pos;
			if (pos.sl && Math.abs(priceToY(pos.sl) - y) < 18) return pos;
		}
		return null;
	};
	const hitTestPendingOrderAtY = (y) => {
		const { topMargin, mainChartHeight, paddedMin, fullRange } = layoutRef.current;
		const priceToY = (p) => topMargin + (1 - (p - paddedMin) / fullRange) * mainChartHeight;
		for (const ord of symbolPendingOrders) if (Math.abs(priceToY(ord.targetPrice) - y) < 18) return ord;
		return null;
	};
	const beginDragAt = (x, y) => {
		if (pinchRef.current.active) return;
		const isRightAxis = x >= layoutRef.current.chartWidth;
		if (pendingOrderMode && !isRightAxis && pendingPrice > 0) {
			const { topMargin, mainChartHeight, paddedMin, fullRange } = layoutRef.current;
			const lineY = topMargin + (1 - (pendingPrice - paddedMin) / fullRange) * mainChartHeight;
			if (Math.abs(y - lineY) < 28) {
				dragRef.current = {
					mode: "pending-line",
					startX: x,
					startY: y,
					startScrollOffset: scrollOffset,
					startYScale: yScale,
					startYShift: yShiftRatio,
					moved: false
				};
				return;
			}
		}
		if (crosshairActive && !isRightAxis) {
			setCrosshairPos({
				x,
				y
			});
			dragRef.current = {
				mode: "crosshair",
				startX: x,
				startY: y,
				startScrollOffset: scrollOffset,
				startYScale: yScale,
				startYShift: yShiftRatio,
				moved: false
			};
			return;
		}
		dragRef.current = {
			mode: isRightAxis ? "y-scale" : "pan",
			startX: x,
			startY: y,
			startScrollOffset: scrollOffset,
			startYScale: yScale,
			startYShift: yShiftRatio,
			moved: false
		};
	};
	const moveDragAt = (x, y) => {
		if (dragRef.current.mode === "none") {
			if (x >= layoutRef.current.chartWidth) setCursorStyle("ns-resize");
			else if (pendingOrderMode) setCursorStyle("row-resize");
			else if (crosshairActive) setCursorStyle("crosshair");
			else setCursorStyle("grab");
			return;
		}
		if (pinchRef.current.active) return;
		const dx = x - dragRef.current.startX;
		const dy = y - dragRef.current.startY;
		if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragRef.current.moved = true;
		if (dragRef.current.mode === "pending-line") {
			const nextPrice = parseFloat(Math.max(1e-4, yToPrice(y)).toFixed(currentQuote.digits));
			setPendingPrice(nextPrice);
			if (pendingType === "buy_limit" || pendingType === "sell_limit") setPendingType(nextPrice <= currentQuote.bid ? "buy_limit" : "sell_limit");
			else setPendingType(nextPrice >= currentQuote.ask ? "buy_stop" : "sell_stop");
			return;
		}
		if (dragRef.current.mode === "crosshair") {
			setCrosshairPos({
				x,
				y
			});
			return;
		}
		if (dragRef.current.mode === "y-scale") {
			const factor = Math.exp(-dy * .008);
			const nextScale = Math.min(4.5, Math.max(.22, dragRef.current.startYScale * factor));
			setYScale(nextScale);
			return;
		}
		if (dragRef.current.mode === "pan") {
			setCursorStyle("grabbing");
			const candlesPerPx = visibleCount / Math.max(150, layoutRef.current.chartWidth);
			const nextOffset = dragRef.current.startScrollOffset + dx * candlesPerPx;
			const maxOffset = Math.max(0, candles.length - visibleCount);
			setScrollOffset(Math.min(maxOffset, Math.max(0, nextOffset)));
			const shiftDelta = dy / Math.max(150, layoutRef.current.mainChartHeight);
			setYShiftRatio(Math.max(-1.5, Math.min(1.5, dragRef.current.startYShift + shiftDelta / yScale)));
		}
	};
	const endDragAt = (x, y, rect) => {
		const wasMoved = dragRef.current.moved;
		const mode = dragRef.current.mode;
		dragRef.current.mode = "none";
		setCursorStyle(crosshairActive ? "crosshair" : pendingOrderMode ? "row-resize" : "grab");
		if (wasMoved || pinchRef.current.active || mode === "y-scale" || mode === "crosshair" || mode === "pending-line") return;
		if (showQuickSymbols) {
			setShowQuickSymbols(false);
			return;
		}
		if (pendingOrderMode && x < layoutRef.current.chartWidth) {
			const nextPrice = parseFloat(Math.max(1e-4, yToPrice(y)).toFixed(currentQuote.digits));
			setPendingPrice(nextPrice);
			if (pendingType === "buy_limit" || pendingType === "sell_limit") setPendingType(nextPrice <= currentQuote.bid ? "buy_limit" : "sell_limit");
			else setPendingType(nextPrice >= currentQuote.ask ? "buy_stop" : "sell_stop");
			return;
		}
		const hitOrder = hitTestOrderAtY(y);
		if (hitOrder) {
			setSelectedPendingOrderId(null);
			setSelectedOrderId(selectedOrder?.id === hitOrder.id ? null : hitOrder.id);
			setShowRadialMenu(false);
			return;
		}
		const hitPending = hitTestPendingOrderAtY(y);
		if (hitPending) {
			setSelectedOrderId(null);
			setSelectedPendingOrderId(selectedPendingOrder?.id === hitPending.id ? null : hitPending.id);
			setShowRadialMenu(false);
			return;
		}
		if (selectedOrderId || selectedPendingOrderId) {
			setSelectedOrderId(null);
			setSelectedPendingOrderId(null);
			return;
		}
		const clampX = rect.width <= 272 ? rect.width / 2 : Math.min(Math.max(x, 134), rect.width - 134);
		const clampY = rect.height <= 272 ? rect.height / 2 : Math.min(Math.max(y, 134), rect.height - 134);
		radialOpenedAtRef.current = Date.now();
		setRadialPos({
			x: clampX,
			y: clampY
		});
		setShowRadialMenu(true);
	};
	const handlePointerDown = (e) => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		try {
			if (typeof canvas.setPointerCapture === "function") canvas.setPointerCapture(e.pointerId);
		} catch {}
		beginDragAt(e.clientX - rect.left, e.clientY - rect.top);
	};
	const handlePointerMove = (e) => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		moveDragAt(e.clientX - rect.left, e.clientY - rect.top);
	};
	const handlePointerUp = (e) => {
		const canvas = canvasRef.current;
		try {
			if (canvas && typeof canvas.hasPointerCapture === "function" && canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
		} catch {}
		const rect = canvas?.getBoundingClientRect();
		if (!rect) {
			dragRef.current.mode = "none";
			return;
		}
		endDragAt(e.clientX - rect.left, e.clientY - rect.top, rect);
	};
	const handleWheel = (e) => {
		const factor = e.deltaY > 0 ? 1.12 : .89;
		setVisibleCount((prev) => Math.round(Math.min(180, Math.max(12, prev * factor))));
	};
	const supportsPointerEvents = typeof window !== "undefined" && "PointerEvent" in window;
	const handleTouchStart = (e) => {
		if (e.touches.length === 2) {
			const dx = e.touches[0].clientX - e.touches[1].clientX;
			const dy = e.touches[0].clientY - e.touches[1].clientY;
			pinchRef.current = {
				active: true,
				initialDist: Math.hypot(dx, dy),
				initialCount: visibleCount
			};
			dragRef.current.mode = "none";
			return;
		}
		if (!supportsPointerEvents && e.touches.length === 1) {
			const rect = canvasRef.current?.getBoundingClientRect();
			if (!rect) return;
			beginDragAt(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
		}
	};
	const handleTouchMove = (e) => {
		if (e.touches.length === 2 && pinchRef.current.active) {
			const dx = e.touches[0].clientX - e.touches[1].clientX;
			const dy = e.touches[0].clientY - e.touches[1].clientY;
			const dist = Math.hypot(dx, dy);
			if (pinchRef.current.initialDist > 10) {
				const scale = pinchRef.current.initialDist / dist;
				const nextCount = Math.round(Math.min(180, Math.max(12, pinchRef.current.initialCount * scale)));
				setVisibleCount(nextCount);
			}
			return;
		}
		if (!supportsPointerEvents && e.touches.length === 1) {
			const rect = canvasRef.current?.getBoundingClientRect();
			if (!rect) return;
			moveDragAt(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
		}
	};
	const handleTouchEnd = (e) => {
		if (e.touches.length < 2) pinchRef.current.active = false;
		if (!supportsPointerEvents && e.changedTouches.length === 1 && e.touches.length === 0) {
			const rect = canvasRef.current?.getBoundingClientRect();
			if (!rect) {
				dragRef.current.mode = "none";
				return;
			}
			endDragAt(e.changedTouches[0].clientX - rect.left, e.changedTouches[0].clientY - rect.top, rect);
		}
	};
	const handleDoubleClick = (e) => {
		const rect = canvasRef.current?.getBoundingClientRect();
		if (!rect) return;
		if (e.clientX - rect.left >= layoutRef.current.chartWidth) {
			setYScale(1);
			setYShiftRatio(0);
		}
	};
	const handleQuickTrade = (type) => {
		if (openTrade(selectedSymbol, type, lotSize)) {
			const label = type === "buy" ? "شراء" : "بيع";
			const price = type === "buy" ? currentQuote.ask : currentQuote.bid;
			setTradeToast(`تم تنفيذ ${label} ${lotSize} لوت ${selectedSymbol} عند ${price.toFixed(currentQuote.digits)}`);
			setTimeout(() => setTradeToast(null), 3e3);
		}
	};
	const sellFmt = formatMT5SplitPrice(currentQuote.bid, currentQuote.digits);
	const buyFmt = formatMT5SplitPrice(currentQuote.ask, currentQuote.digits);
	const tickColorClass = currentQuote.tickDirection === "down" ? "bg-[#d32f2f] hover:bg-[#c62828]" : "bg-[#1976d2] hover:bg-[#1565c0]";
	const togglePendingOrderMode = () => {
		if (pendingOrderMode) {
			setPendingOrderMode(false);
			return;
		}
		const { fullRange } = layoutRef.current;
		const step = fullRange > 0 ? fullRange * .16 : currentQuote.bid * .005;
		const initialPrice = parseFloat(Math.max(1e-4, currentQuote.bid - step).toFixed(currentQuote.digits));
		setPendingType("buy_limit");
		setPendingPrice(initialPrice);
		setPendingSl("");
		setPendingTp("");
		setShowRadialMenu(false);
		setShowQuickSymbols(false);
		setSelectedOrderId(null);
		setSelectedPendingOrderId(null);
		setPendingOrderMode(true);
	};
	const selectPendingOrderType = (nextType) => {
		setPendingType(nextType);
		const { fullRange } = layoutRef.current;
		const step = fullRange > 0 ? fullRange * .16 : currentQuote.bid * .005;
		if (nextType === "buy_limit" || nextType === "sell_stop") {
			if (pendingPrice >= currentQuote.bid || pendingPrice <= 0) setPendingPrice(parseFloat(Math.max(1e-4, currentQuote.bid - step).toFixed(currentQuote.digits)));
		} else if (pendingPrice <= currentQuote.ask || pendingPrice <= 0) setPendingPrice(parseFloat((currentQuote.ask + step).toFixed(currentQuote.digits)));
	};
	const handleConfirmPendingOrder = () => {
		if (pendingPrice <= 0) return;
		if (placePendingOrder(selectedSymbol, pendingType, lotSize, pendingPrice, pendingSl ? parseFloat(pendingSl) : void 0, pendingTp ? parseFloat(pendingTp) : void 0)) {
			const label = pendingType.replace("_", " ").toUpperCase();
			setTradeToast(`تم وضع أمر ${label} ${lotSize.toFixed(2)} لوت عند ${pendingPrice.toFixed(currentQuote.digits)}`);
			setTimeout(() => setTradeToast(null), 3200);
			setPendingOrderMode(false);
		}
	};
	const toggleRadialFromToolbar = () => {
		if (showRadialMenu) {
			setShowRadialMenu(false);
			return;
		}
		const rect = chartContainerRef.current?.getBoundingClientRect();
		if (rect) setRadialPos({
			x: rect.width / 2,
			y: rect.height / 2
		});
		radialOpenedAtRef.current = Date.now();
		setShowQuickSymbols(false);
		setSelectedOrderId(null);
		setSelectedPendingOrderId(null);
		setShowRadialMenu(true);
	};
	const lastCandle = candles[candles.length - 1];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 flex flex-col bg-[#000000] text-white overflow-hidden relative select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				dir: "ltr",
				className: "h-12 bg-[#000000] px-3.5 flex items-center justify-between z-30 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-5 sm:gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowOneClick((v) => !v),
							"aria-label": "التداول السريع بنقرة واحدة",
							title: "التداول السريع",
							className: "min-w-[40px] min-h-[40px] flex items-center justify-center hover:opacity-85 transition-opacity cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 32 22",
								className: "w-[26px] h-[18px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "1",
										y: "1",
										width: "15",
										height: "20",
										rx: "3",
										fill: "#e04b3a"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "16",
										y: "1",
										width: "15",
										height: "20",
										rx: "3",
										fill: "#2d77dc"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "14",
										y: "1",
										width: "4",
										height: "20",
										fill: "#181c24",
										opacity: "0.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "16",
										cy: "11",
										r: "4.5",
										fill: "#d0d7de",
										stroke: "#111419",
										strokeWidth: "1.5"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: togglePendingOrderMode,
							"aria-label": "تحديد طلبات الشراء والبيع (Buy Limit / Sell Limit)",
							title: "تحديد أوامر Buy Limit / Sell Limit",
							className: `min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center transition-all cursor-pointer ${pendingOrderMode ? "bg-[#3897f0]/20 ring-1 ring-[#3897f0]" : "hover:opacity-85"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								className: "w-[22px] h-[22px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 12 3.2 A 8.8 8.8 0 0 0 12 20.8",
										fill: "none",
										stroke: "#e04b3a",
										strokeWidth: "2.8",
										strokeLinecap: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 12 20.8 A 8.8 8.8 0 0 0 12 3.2",
										fill: "none",
										stroke: "#2d77dc",
										strokeWidth: "2.8",
										strokeLinecap: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "12",
										y1: "12",
										x2: "12",
										y2: "7.5",
										stroke: "#ffffff",
										strokeWidth: "1.8",
										strokeLinecap: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "12",
										y1: "12",
										x2: "16",
										y2: "12",
										stroke: "#ffffff",
										strokeWidth: "1.8",
										strokeLinecap: "round"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: toggleRadialFromToolbar,
							"aria-label": "اختر الإطار الزمني",
							title: "تغيير الإطار الزمني",
							className: "min-w-[40px] min-h-[40px] flex items-center justify-center font-num font-bold text-[15px] text-white tracking-wide hover:text-[#64b5f6] transition-colors cursor-pointer",
							children: timeframe
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowIndicatorsModal(true),
							"aria-label": "المؤشرات الفنية",
							title: "المؤشرات",
							className: `min-w-[40px] min-h-[40px] flex items-center justify-center transition-colors cursor-pointer ${showMA || showMacdPane ? "text-[#3897f0]" : "text-white hover:text-[#64b5f6]"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.1",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								className: "w-[22px] h-[22px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 4c-1.8 0-2.8 1.1-3.3 3.2L10.3 17.5C9.8 19.6 8.8 20.5 7 20.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 11.5h6.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 17l5.5-5.5 3.5 3.5L19.5 8" })
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setCrosshairActive((prev) => !prev);
								if (!crosshairActive) setCrosshairPos({
									x: 170,
									y: 200
								});
							},
							"aria-label": "المؤشر المتقاطع",
							title: "المؤشر المتقاطع (Crosshair)",
							className: `min-w-[40px] min-h-[40px] flex items-center justify-center transition-colors cursor-pointer ${crosshairActive ? "text-[#3897f0]" : "text-white hover:text-[#64b5f6]"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.1",
								strokeLinecap: "round",
								className: "w-[22px] h-[22px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "12",
										y1: "3",
										x2: "12",
										y2: "9"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "12",
										y1: "15",
										x2: "12",
										y2: "21"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "3",
										y1: "12",
										x2: "9",
										y2: "12"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "15",
										y1: "12",
										x2: "21",
										y2: "12"
									})
								]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setIsDrawerOpen(true),
					"aria-label": "القائمة الرئيسية",
					className: "min-w-[40px] min-h-[40px] flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2.3",
						strokeLinecap: "round",
						className: "w-6 h-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "4",
								y1: "6.5",
								x2: "20",
								y2: "6.5"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "4",
								y1: "12",
								x2: "20",
								y2: "12"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "4",
								y1: "17.5",
								x2: "20",
								y2: "17.5"
							})
						]
					})
				})]
			}),
			pendingOrderMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "ltr",
				className: "bg-[#0e1117] border-y border-[#232834] px-2.5 py-2 z-20 shrink-0 space-y-2 animate-fadeIn",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 flex-1 overflow-x-auto scrollbar-none",
						children: [
							{
								id: "buy_limit",
								label: "Buy Limit",
								color: "bg-[#1976d2] text-white"
							},
							{
								id: "sell_limit",
								label: "Sell Limit",
								color: "bg-[#d32f2f] text-white"
							},
							{
								id: "buy_stop",
								label: "Buy Stop",
								color: "bg-[#1565c0] text-white"
							},
							{
								id: "sell_stop",
								label: "Sell Stop",
								color: "bg-[#c62828] text-white"
							}
						].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => selectPendingOrderType(opt.id),
							className: `px-2.5 py-1 rounded-lg text-[11px] font-num font-bold whitespace-nowrap cursor-pointer transition-colors ${pendingType === opt.id ? opt.color : "bg-[#171b24] text-[#8e9aa8] hover:text-white border border-[#262c38]"}`,
							children: opt.label
						}, opt.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setPendingOrderMode(false),
						"aria-label": "إغلاق وضع الأوامر المعلقة",
						className: "w-7 h-7 rounded-full bg-[#1a1e28] text-[#8e9aa8] hover:text-white text-xs flex items-center justify-center shrink-0 cursor-pointer",
						children: "✕"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center bg-[#090b0e] border border-[#242934] rounded-lg h-8 px-1 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setLotSize((p) => Math.max(.01, parseFloat((p - .01).toFixed(2)))),
									className: "w-5 text-[#8e9aa8] hover:text-white font-bold cursor-pointer",
									children: "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-10 text-center text-[11px] font-num font-bold text-white",
									children: lotSize.toFixed(2)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setLotSize((p) => parseFloat((p + .01).toFixed(2))),
									className: "w-5 text-[#8e9aa8] hover:text-white font-bold cursor-pointer",
									children: "+"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 min-w-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								step: "any",
								value: pendingPrice || "",
								onChange: (e) => {
									const v = parseFloat(e.target.value);
									if (!isNaN(v)) setPendingPrice(v);
								},
								"aria-label": "سعر الأمر المعلق",
								placeholder: "Price",
								className: "w-full h-8 bg-[#090b0e] border border-[#3897f0]/60 rounded-lg px-2 text-center text-[12px] font-num font-bold text-white outline-none"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							step: "any",
							value: pendingSl,
							onChange: (e) => setPendingSl(e.target.value),
							placeholder: "SL",
							className: "w-16 h-8 bg-[#090b0e] border border-[#ff7043]/40 rounded-lg px-1.5 text-center text-[11px] font-num text-white outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							step: "any",
							value: pendingTp,
							onChange: (e) => setPendingTp(e.target.value),
							placeholder: "TP",
							className: "w-16 h-8 bg-[#090b0e] border border-[#26a69a]/40 rounded-lg px-1.5 text-center text-[11px] font-num text-white outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleConfirmPendingOrder,
							className: `h-8 px-3 rounded-lg font-bold text-[11px] text-white shrink-0 cursor-pointer transition-colors ${pendingType.startsWith("buy") ? "bg-[#1976d2] hover:bg-[#1565c0]" : "bg-[#d32f2f] hover:bg-[#c62828]"}`,
							children: "وضع الأمر"
						})
					]
				})]
			}) : showOneClick && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "ltr",
				className: "bg-[#090b0e] flex items-stretch h-12 z-20 shrink-0 border-b border-[#181b21]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => handleQuickTrade("sell"),
						className: `flex-1 ${tickColorClass} text-white px-2.5 flex flex-col justify-center transition-colors cursor-pointer`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-medium tracking-wider text-white/90 text-left leading-none",
							children: "SELL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-center gap-0.5 mt-0.5 font-num leading-none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium",
									children: sellFmt.main
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[21px] font-bold tracking-tight",
									children: sellFmt.big
								}),
								sellFmt.sup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", {
									className: "text-[11px] font-bold -top-1.5",
									children: sellFmt.sup
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-[42%] max-w-[175px] bg-[#0a0c10] px-2 flex items-center justify-between border-x border-[#161920]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLotSize((p) => Math.max(.01, parseFloat((p - .01).toFixed(2)))),
								"aria-label": "إنقاص اللوت",
								className: "w-9 h-10 flex items-center justify-center text-[#cfd8dc] hover:text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.2",
									className: "w-4 h-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "6 9 12 15 18 9" })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								step: "0.01",
								min: "0.01",
								value: lotSize,
								onChange: (e) => setLotSize(Math.max(.01, parseFloat(e.target.value) || .01)),
								className: "w-14 text-center bg-transparent text-white font-num font-semibold text-[15px] outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLotSize((p) => parseFloat((p + .01).toFixed(2))),
								"aria-label": "زيادة اللوت",
								className: "w-9 h-10 flex items-center justify-center text-[#cfd8dc] hover:text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.2",
									className: "w-4 h-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "18 15 12 9 6 15" })
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => handleQuickTrade("buy"),
						className: `flex-1 ${tickColorClass} text-white px-2.5 flex flex-col justify-center transition-colors cursor-pointer`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-medium tracking-wider text-white/90 text-left leading-none",
							children: "BUY"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-center gap-0.5 mt-0.5 font-num leading-none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium",
									children: buyFmt.main
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[21px] font-bold tracking-tight",
									children: buyFmt.big
								}),
								buyFmt.sup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", {
									className: "text-[11px] font-bold -top-1.5",
									children: buyFmt.sup
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: chartContainerRef,
				dir: "ltr",
				className: "flex-1 relative overflow-hidden bg-[#090b0e]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						onPointerDown: handlePointerDown,
						onPointerMove: handlePointerMove,
						onPointerUp: handlePointerUp,
						onPointerCancel: handlePointerUp,
						onWheel: handleWheel,
						onTouchStart: handleTouchStart,
						onTouchMove: handleTouchMove,
						onTouchEnd: handleTouchEnd,
						onDoubleClick: handleDoubleClick,
						style: {
							cursor: cursorStyle,
							touchAction: "none"
						},
						className: "w-full h-full block"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-1.5 left-2.5 z-20 pointer-events-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShowQuickSymbols((prev) => !prev),
							className: "text-left group cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 leading-tight",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[13px] font-num font-bold text-[#6184f5] group-hover:text-[#84a1ff]",
										children: currentQuote.symbol
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-[#6184f5]",
										children: "▾"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[13px] font-num font-medium text-[#cfd8dc]",
										children: timeframe
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[12px] font-num text-[#d5dce2] leading-tight mt-0.5",
								children: currentQuote.name
							})]
						})
					}),
					crosshairActive && lastCandle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-1.5 right-20 bg-[#12151b]/90 border border-[#252a34] rounded px-2 py-1 text-[10px] font-num text-[#b0bec5] flex items-center gap-2 pointer-events-none z-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["O: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: lastCandle.open.toFixed(currentQuote.digits)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["H: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#26a69a]",
								children: lastCandle.high.toFixed(currentQuote.digits)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["L: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#ef5350]",
								children: lastCandle.low.toFixed(currentQuote.digits)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["C: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: lastCandle.close.toFixed(currentQuote.digits)
							})] })
						]
					}),
					symbolPositions.length > 0 && !selectedOrder && !selectedPendingOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setSelectedOrderId(symbolPositions[0].id),
						className: "absolute bottom-8 left-2.5 z-20 bg-[#161920]/90 hover:bg-[#1f242e] border border-[#2c3340] px-2.5 py-1 rounded-md text-[11px] font-num text-[#cfd8dc] flex items-center gap-2 cursor-pointer transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: symbolPositions[0].type === "buy" ? "text-[#26a69a]" : "text-[#ef5350]",
							children: [
								symbolPositions[0].type.toUpperCase(),
								" ",
								symbolPositions[0].lots.toFixed(2)
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#8e9aa8]",
							children: "· تعديل SL/TP"
						})]
					}),
					showQuickSymbols && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-12 left-0 bottom-6 w-40 bg-[#090b0e]/95 border-r border-[#1f242d] overflow-y-auto scrollbar-thin z-30 animate-fadeIn",
						children: quotes.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setSelectedSymbol(q.symbol);
								setShowQuickSymbols(false);
							},
							className: `w-full px-3 py-2 text-left text-[13px] font-num font-medium transition-colors cursor-pointer block ${q.symbol === selectedSymbol ? "bg-[#1a2232] text-[#64b5f6] font-bold" : "text-[#4e77e6] hover:bg-white/5 hover:text-[#7da0ff]"}`,
							children: q.symbol
						}, q.symbol))
					}),
					selectedOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "rtl",
						className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-30 bg-[#181b21]/95 border border-[#2b303a] rounded-full px-2.5 py-1.5 flex items-center gap-2 shadow-2xl animate-scaleIn",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedOrderId(null),
								"aria-label": "إلغاء",
								className: "w-8 h-8 rounded-full bg-[#242933] hover:bg-[#303744] text-[#cfd8dc] flex items-center justify-center text-xs cursor-pointer",
								children: "✕"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									closePosition(selectedOrder.id);
									setSelectedOrderId(null);
								},
								className: "px-3.5 h-8 rounded-full bg-[#e67e22] hover:bg-[#d35400] text-white font-bold text-xs flex items-center justify-center cursor-pointer transition-colors",
								children: "إغلاق"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setModifyingFocus("sl");
									setModifyingPosition(selectedOrder);
								},
								className: "w-8 h-8 rounded-full bg-[#26a69a] hover:bg-[#2bbbad] text-white font-num font-bold text-[11px] flex items-center justify-center cursor-pointer transition-colors",
								children: "SL"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setModifyingFocus("tp");
									setModifyingPosition(selectedOrder);
								},
								className: "w-8 h-8 rounded-full bg-[#00c853] hover:bg-[#00e676] text-black font-num font-bold text-[11px] flex items-center justify-center cursor-pointer transition-colors",
								children: "TP"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setModifyingFocus(null);
									setModifyingPosition(selectedOrder);
								},
								"aria-label": "شاشة التعديل",
								className: "w-8 h-8 rounded-full bg-[#242933] hover:bg-[#303744] text-white flex items-center justify-center text-sm cursor-pointer",
								children: "→"
							})
						]
					}),
					selectedPendingOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "rtl",
						className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-30 bg-[#181b21]/95 border border-[#2b303a] rounded-full px-3 py-1.5 flex items-center gap-2.5 shadow-2xl animate-scaleIn",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedPendingOrderId(null),
								"aria-label": "إلغاء",
								className: "w-8 h-8 rounded-full bg-[#242933] hover:bg-[#303744] text-[#cfd8dc] flex items-center justify-center text-xs cursor-pointer",
								children: "✕"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-num font-bold text-[#cfd8dc] whitespace-nowrap",
								dir: "ltr",
								children: [
									selectedPendingOrder.type.replace("_", " ").toUpperCase(),
									" @ ",
									selectedPendingOrder.targetPrice.toFixed(currentQuote.digits)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									cancelPendingOrder(selectedPendingOrder.id);
									setSelectedPendingOrderId(null);
									setTradeToast("تم إلغاء الأمر المعلق");
									setTimeout(() => setTradeToast(null), 2500);
								},
								className: "px-3.5 h-8 rounded-full bg-[#d32f2f] hover:bg-[#c62828] text-white font-bold text-xs flex items-center justify-center cursor-pointer transition-colors whitespace-nowrap",
								children: "حذف الأمر"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							setVisibleCount(64);
							setScrollOffset(0);
							setYScale(1);
							setYShiftRatio(0);
						},
						title: "إعادة ضبط مقياس الرسم البياني",
						"aria-label": "إعادة ضبط المقياس",
						className: "absolute bottom-0.5 right-3 z-20 px-2 py-1 text-[#cfd8dc] hover:text-white tracking-[3px] text-xs font-bold cursor-pointer",
						children: "•••"
					}),
					showRadialMenu && (() => {
						const radialItems = [
							{
								kind: "tf",
								tf: "M15",
								deg: 4
							},
							{
								kind: "tf",
								tf: "M30",
								deg: 29.714285714285715
							},
							{
								kind: "tf",
								tf: "H1",
								deg: 55.42857142857143
							},
							{
								kind: "tf",
								tf: "H4",
								deg: 81.14285714285714
							},
							{
								kind: "tf",
								tf: "D1",
								deg: 106.85714285714286
							},
							{
								kind: "tf",
								tf: "W1",
								deg: 132.57142857142858
							},
							{
								kind: "tf",
								tf: "MN",
								deg: 158.28571428571428
							},
							{
								kind: "tool",
								id: "indicators",
								label: "المؤشرات الفنية",
								deg: 184
							},
							{
								kind: "tool",
								id: "crosshair",
								label: "المؤشر المتقاطع",
								deg: 209.71428571428572
							},
							{
								kind: "tool",
								id: "settings",
								label: "إعدادات المخطط",
								deg: 235.42857142857144
							},
							{
								kind: "tool",
								id: "objects",
								label: "الأدوات والأشكال",
								deg: 261.14285714285717
							},
							{
								kind: "tool",
								id: "symbols",
								label: "تبديل الزوج",
								deg: 286.8571428571429
							},
							{
								kind: "tf",
								tf: "M1",
								deg: 312.57142857142856
							},
							{
								kind: "tf",
								tf: "M5",
								deg: 338.2857142857143
							}
						];
						const handleToolClick = (id) => {
							setShowRadialMenu(false);
							if (id === "indicators") setShowIndicatorsModal(true);
							else if (id === "crosshair") setCrosshairActive((prev) => {
								const next = !prev;
								if (next && !crosshairPos) setCrosshairPos({
									x: radialPos.x,
									y: radialPos.y
								});
								return next;
							});
							else if (id === "settings") setShowChartSettingsModal(true);
							else if (id === "objects") setShowIndicatorsModal(true);
							else if (id === "symbols") setShowQuickSymbols(true);
						};
						const size = 256;
						const center = size / 2;
						const itemRadius = 97;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fixed inset-0 z-[25]",
							onClick: (e) => {
								e.stopPropagation();
								if (Date.now() - radialOpenedAtRef.current < 180) return;
								setShowRadialMenu(false);
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute z-[35] pointer-events-none",
							style: {
								left: `${radialPos.x - center}px`,
								top: `${radialPos.y - center}px`
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative animate-scaleIn",
								style: {
									width: `${size}px`,
									height: `${size}px`
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: `0 0 ${size} ${size}`,
									className: "w-full h-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.8)]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: center,
											cy: center,
											r: itemRadius,
											fill: "none",
											stroke: "#252930",
											strokeOpacity: "0.96",
											strokeWidth: "62",
											pointerEvents: "stroke"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: center,
											cy: center,
											r: 127.5,
											fill: "none",
											stroke: "#343942",
											strokeOpacity: "0.45",
											strokeWidth: "1"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: center,
											cy: center,
											r: 66.5,
											fill: "none",
											stroke: "#343942",
											strokeOpacity: "0.45",
											strokeWidth: "1"
										})
									]
								}), radialItems.map((item) => {
									const rad = (item.deg - 90) * Math.PI / 180;
									const ix = center + itemRadius * Math.cos(rad);
									const iy = center + itemRadius * Math.sin(rad);
									if (item.kind === "tf") {
										const isActive = timeframe === item.tf;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: (e) => {
												e.stopPropagation();
												if (Date.now() - radialOpenedAtRef.current < 180) return;
												setTimeframe(item.tf);
												setShowRadialMenu(false);
											},
											style: {
												left: `${ix - 21}px`,
												top: `${iy - 21}px`
											},
											className: `pointer-events-auto absolute w-[42px] h-[42px] rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-white/10 ${isActive ? "text-[#767f8a]" : "text-white"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-num font-bold text-[15px] tracking-tight leading-none",
												style: { transform: `rotate(${item.deg}deg)` },
												children: item.tf
											})
										}, item.tf);
									}
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: (e) => {
											e.stopPropagation();
											if (Date.now() - radialOpenedAtRef.current < 180) return;
											handleToolClick(item.id);
										},
										"aria-label": item.label,
										title: item.label,
										style: {
											left: `${ix - 21}px`,
											top: `${iy - 21}px`
										},
										className: `pointer-events-auto absolute w-[42px] h-[42px] rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-white/10 ${item.id === "crosshair" && crosshairActive || item.id === "indicators" && (showMA || showMacdPane) ? "text-[#3897f0]" : "text-[#f1f3f5]"}`,
										children: [
											item.id === "indicators" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.1",
												strokeLinecap: "round",
												strokeLinejoin: "round",
												className: "w-[21px] h-[21px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 4c-1.8 0-2.8 1.1-3.3 3.2L10.3 17.5C9.8 19.6 8.8 20.5 7 20.5" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 11.5h6.5" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 17l5.5-5.5 3.5 3.5L19.5 8" })
												]
											}),
											item.id === "crosshair" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.1",
												strokeLinecap: "round",
												className: "w-[21px] h-[21px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "12",
														y1: "3",
														x2: "12",
														y2: "9"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "12",
														y1: "15",
														x2: "12",
														y2: "21"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "3",
														y1: "12",
														x2: "9",
														y2: "12"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "15",
														y1: "12",
														x2: "21",
														y2: "12"
													})
												]
											}),
											item.id === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2",
												strokeLinecap: "round",
												className: "w-[21px] h-[21px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "6",
														y1: "4",
														x2: "6",
														y2: "20"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "6",
														cy: "9",
														r: "2",
														fill: "#252930"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "12",
														y1: "4",
														x2: "12",
														y2: "20"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "12",
														cy: "15",
														r: "2",
														fill: "#252930"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: "18",
														y1: "4",
														x2: "18",
														y2: "20"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "18",
														cy: "10",
														r: "2",
														fill: "#252930"
													})
												]
											}),
											item.id === "objects" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "1.9",
												strokeLinejoin: "round",
												className: "w-[21px] h-[21px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
														cx: "12.5",
														cy: "10.5",
														r: "3.5"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
														points: "15 12 20.5 20 9.5 20",
														fill: "#252930"
													})
												]
											}),
											item.id === "symbols" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "1.9",
												strokeLinejoin: "round",
												className: "w-[21px] h-[21px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "4",
													y: "6",
													width: "11",
													height: "9",
													rx: "1.5"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 15v2.5A1.5 1.5 0 0 0 10.5 19H19a1.5 1.5 0 0 0 1.5-1.5V10A1.5 1.5 0 0 0 19 8.5h-4" })]
											})
										]
									}, item.id);
								})]
							})
						})] });
					})(),
					tradeToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "rtl",
						className: "absolute top-3 left-1/2 -translate-x-1/2 bg-[#26a69a] text-white font-bold text-xs px-4 py-2 rounded-lg shadow-xl z-50 whitespace-nowrap animate-fadeIn",
						children: ["✓ ", tradeToast]
					})
				]
			}),
			showChartSettingsModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fadeIn",
				onClick: () => setShowChartSettingsModal(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#181b21] border border-[#2a2f3a] rounded-2xl w-full max-w-xs p-4 text-right shadow-2xl space-y-3",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-2.5 border-b border-[#242832]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowChartSettingsModal(false),
									className: "w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer",
									children: "✕"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-white text-sm",
									children: "إعدادات المخطط"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShowOneClick((v) => !v),
							className: "w-full p-3 rounded-xl bg-[#111318] border border-[#242934] flex items-center justify-between cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs font-bold ${showOneClick ? "text-[#26a69a]" : "text-[#8e9aa8]"}`,
								children: showOneClick ? "مفعّل" : "متوقف"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-white",
								children: "التداول بنقرة واحدة"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setVisibleCount(64);
								setScrollOffset(0);
								setYScale(1);
								setYShiftRatio(0);
								setShowChartSettingsModal(false);
							},
							className: "w-full p-3 rounded-xl bg-[#111318] border border-[#242934] flex items-center justify-between cursor-pointer hover:bg-[#191d25]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[#3897f0]",
								children: "إعادة ضبط"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-white",
								children: "ضبط مقياس الرسم البياني"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowChartSettingsModal(false),
							className: "w-full py-2.5 bg-[#3897f0] text-white font-bold rounded-xl text-xs cursor-pointer",
							children: "تم"
						})
					]
				})
			}),
			showIndicatorsModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fadeIn",
				onClick: () => setShowIndicatorsModal(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#181b21] border border-[#2a2f3a] rounded-2xl w-full max-w-xs p-4 text-right shadow-2xl space-y-3",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-2.5 border-b border-[#242832]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowIndicatorsModal(false),
									className: "w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer",
									children: "✕"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-white text-sm",
									children: "المؤشرات الفنية"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShowMA((v) => !v),
							className: "w-full p-3 rounded-xl bg-[#111318] border border-[#242934] flex items-center justify-between cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs font-bold ${showMA ? "text-[#26a69a]" : "text-[#8e9aa8]"}`,
								children: showMA ? "مفعّل" : "متوقف"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-white",
								children: "المتوسطات المتحركة (MA 10/25/50)"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShowMacdPane((v) => !v),
							className: "w-full p-3 rounded-xl bg-[#111318] border border-[#242934] flex items-center justify-between cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs font-bold ${showMacdPane ? "text-[#26a69a]" : "text-[#8e9aa8]"}`,
								children: showMacdPane ? "مفعّل" : "متوقف"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-white",
								children: "مؤشر الزخم (MACD 12,26,9)"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowIndicatorsModal(false),
							className: "w-full py-2.5 bg-[#3897f0] text-white font-bold rounded-xl text-xs cursor-pointer",
							children: "تم"
						})
					]
				})
			})
		]
	});
};
// src/components/trade/TradeView.tsx
var TradeView = () => {
	const { activeAccount, positions, pendingOrders, quotes, totalProfit, equity, margin, freeMargin, marginLevel, closePosition, closeAllPositions, cancelPendingOrder, openOrderModal, setModifyingPosition, setModifyingFocus, setActiveTab, setSelectedSymbol, setIsDrawerOpen } = useTrading();
	const [expandedPosId, setExpandedPosId] = (0, import_react.useState)(null);
	const [expandedOrderId, setExpandedOrderId] = (0, import_react.useState)(null);
	const [sortAsc, setSortAsc] = (0, import_react.useState)(false);
	const [sortMenuOpen, setSortMenuOpen] = (0, import_react.useState)(false);
	const [sortBy, setSortBy] = (0, import_react.useState)("time");
	const [bulkMenuOpen, setBulkMenuOpen] = (0, import_react.useState)(false);
	const accountPositions = positions.filter((p) => p.accountId === activeAccount.id);
	const accountPendingOrders = pendingOrders.filter((o) => o.accountId === activeAccount.id);
	const sortedPositions = [...accountPositions].sort((a, b) => {
		if (sortBy === "profit") return sortAsc ? a.profit - b.profit : b.profit - a.profit;
		if (sortBy === "symbol") return sortAsc ? a.symbol.localeCompare(b.symbol) : b.symbol.localeCompare(a.symbol);
		return sortAsc ? a.ticket - b.ticket : b.ticket - a.ticket;
	});
	const getDigits = (symbol) => {
		return quotes.find((q) => q.symbol === symbol)?.digits ?? 2;
	};
	const handleOpenModify = (pos) => {
		setModifyingFocus(null);
		setModifyingPosition(pos);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 flex flex-col bg-[#000000] text-white overflow-hidden select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-14 px-3 flex items-center justify-between border-b border-[#14161b] bg-[#000000] shrink-0 z-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsDrawerOpen(true),
						"aria-label": "القائمة",
						className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.2",
							className: "w-6 h-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "6",
									x2: "21",
									y2: "6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "12",
									x2: "21",
									y2: "12"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "18",
									x2: "21",
									y2: "18"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-[17px] font-bold leading-tight text-white",
						children: "التداول"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						dir: "ltr",
						className: `text-[12px] font-num font-semibold block leading-tight ${totalProfit > 0 ? "text-[#2196f3]" : totalProfit < 0 ? "text-[#ef5350]" : "text-[#cfd8dc]"}`,
						children: [
							totalProfit.toFixed(2),
							" ",
							activeAccount.currency
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSortMenuOpen((v) => !v),
							"aria-label": "فرز الصفقات",
							title: "فرز الصفقات",
							className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.1",
								className: "w-5 h-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 20V4M7 4L3.5 7.5M7 4L10.5 7.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17 4V20M17 20L13.5 16.5M17 20L20.5 16.5" })]
							})
						}),
						sortMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-10 top-12 w-44 bg-[#181b22] border border-[#2a2f3a] rounded-xl shadow-2xl py-1.5 z-40 text-xs",
							onClick: () => setSortMenuOpen(false),
							children: [
								{
									id: "time",
									label: "الترتيب حسب الوقت"
								},
								{
									id: "profit",
									label: "الترتيب حسب الربح"
								},
								{
									id: "symbol",
									label: "الترتيب حسب الرمز"
								}
							].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									if (sortBy === opt.id) setSortAsc((v) => !v);
									else {
										setSortBy(opt.id);
										setSortAsc(false);
									}
								},
								className: `w-full px-3.5 py-2 text-right flex items-center justify-between hover:bg-white/5 cursor-pointer ${sortBy === opt.id ? "text-[#2196f3] font-bold" : "text-[#cfd8dc]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label }), sortBy === opt.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sortAsc ? "↑" : "↓" })]
							}, opt.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => openOrderModal(),
							"aria-label": "أمر تداول جديد",
							title: "أمر جديد",
							className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								className: "w-5 h-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "3",
										y: "3",
										width: "18",
										height: "18",
										rx: "3"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "12",
										y1: "8",
										x2: "12",
										y2: "16"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "8",
										y1: "12",
										x2: "16",
										y2: "12"
									})
								]
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-2.5 bg-[#000000] space-y-1.5 shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "رصيد الحساب:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2 border-b border-dotted border-[#363c48] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-bold text-white shrink-0",
								children: activeAccount.balance.toFixed(2)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "قيمة رأس المال:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2 border-b border-dotted border-[#363c48] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-bold text-white shrink-0",
								children: equity.toFixed(2)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "الهامش المتاح:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2 border-b border-dotted border-[#363c48] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-bold text-white shrink-0",
								children: freeMargin.toFixed(2)
							})
						]
					}),
					margin > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#8e9aa8] shrink-0",
								children: "الهامش:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2 border-b border-dotted border-[#363c48] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-semibold text-[#cfd8dc] shrink-0",
								children: margin.toFixed(2)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#8e9aa8] shrink-0",
								children: "مستوى الهامش (%):"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2 border-b border-dotted border-[#363c48] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-semibold text-[#cfd8dc] shrink-0",
								children: marginLevel.toFixed(2)
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-1.5 bg-[#0b0d11] border-y border-[#181b21] flex items-center justify-between text-[12px] font-bold text-[#8e9aa8] relative shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "المراكز" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setBulkMenuOpen((v) => !v),
						"aria-label": "خيارات المراكز",
						className: "px-2 py-0.5 text-white hover:bg-white/10 rounded cursor-pointer tracking-widest",
						children: "•••"
					}),
					bulkMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute left-3 top-8 w-48 bg-[#181b22] border border-[#2a2f3a] rounded-xl shadow-2xl py-1.5 z-40 text-xs font-medium",
						onClick: () => setBulkMenuOpen(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => openOrderModal(),
							className: "w-full px-3.5 py-2.5 text-right text-white hover:bg-white/5 cursor-pointer",
							children: "فتح صفقة جديدة"
						}), accountPositions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: closeAllPositions,
							className: "w-full px-3.5 py-2.5 text-right text-[#ef5350] hover:bg-white/5 cursor-pointer",
							children: [
								"إغلاق جميع المراكز (",
								accountPositions.length,
								")"
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto divide-y divide-[#14161b]",
				children: sortedPositions.length === 0 && accountPendingOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center justify-center py-16 px-4 text-center text-[#8e9aa8]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-[#cfd8dc]",
							children: "لا توجد صفقات أو أوامر نشطة في هذا الحساب"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs mt-1 text-[#707c8b]",
							children: "اضغط على زر (+) في الأعلى لفتح صفقة أو وضع أمر معلق"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => openOrderModal(),
							className: "mt-4 px-5 py-2.5 bg-[#1976d2] hover:bg-[#1565c0] text-white font-bold rounded-xl text-xs cursor-pointer transition-colors",
							children: "أمر تداول جديد"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [sortedPositions.map((pos) => {
					const digits = getDigits(pos.symbol);
					const isExpanded = expandedPosId === pos.id;
					const isPositive = pos.profit >= 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => setExpandedPosId(isExpanded ? null : pos.id),
						className: "px-4 py-2.5 bg-[#000000] hover:bg-[#0b0d11] transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							dir: "ltr",
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1.5 leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[14px] font-num font-bold text-white",
										children: [pos.symbol, ","]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-[13px] font-num font-semibold ${pos.type === "buy" ? "text-[#2196f3]" : "text-[#ef5350]"}`,
										children: [
											pos.type,
											" ",
											pos.lots.toFixed(2)
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[12px] font-num text-[#8e9aa8] mt-0.5 leading-tight",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pos.openPrice.toFixed(digits) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-1 text-[#64707d]",
											children: "→"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#b8c2cc]",
											children: pos.currentPrice.toFixed(digits)
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[15px] font-num font-bold ${isPositive ? "text-[#2196f3]" : "text-[#ef5350]"}`,
									children: pos.profit.toFixed(2)
								})
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 pt-2 border-t border-[#181b21] space-y-2 animate-fadeIn",
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-num text-[#8e9aa8] text-right",
									dir: "ltr",
									children: pos.openTime
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-x-4 gap-y-1 text-[11.5px] text-[#8e9aa8]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "وقف الخسارة:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-num text-[#cfd8dc]",
												children: pos.sl ? pos.sl.toFixed(digits) : "—"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الفائدة:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-num text-[#cfd8dc]",
												children: pos.swap.toFixed(2)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "T/P:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-num text-[#cfd8dc]",
												children: pos.tp ? pos.tp.toFixed(digits) : "—"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-end font-num text-[#8e9aa8]",
											children: ["#", pos.ticket]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-2 pt-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => closePosition(pos.id),
											className: "py-2 bg-[#d32f2f] hover:bg-[#c62828] text-white font-bold rounded-lg text-[11px] cursor-pointer transition-colors",
											children: "إغلاق المركز"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleOpenModify(pos),
											className: "py-2 bg-[#161a22] hover:bg-[#1f2530] text-[#3897f0] font-bold rounded-lg text-[11px] border border-[#28303e] cursor-pointer transition-colors",
											children: "تعديل S/L T/P"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => {
												setSelectedSymbol(pos.symbol);
												setActiveTab("chart");
											},
											className: "py-2 bg-[#161a22] hover:bg-[#1f2530] text-white font-bold rounded-lg text-[11px] border border-[#28303e] cursor-pointer transition-colors",
											children: "الرسم البياني"
										})
									]
								})
							]
						})]
					}, pos.id);
				}), accountPendingOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 py-1.5 bg-[#0b0d11] border-y border-[#181b21] flex items-center justify-between text-[12px] font-bold text-[#8e9aa8]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"الطلبات المعلقة (",
						accountPendingOrders.length,
						")"
					] })
				}), accountPendingOrders.map((ord) => {
					const digits = getDigits(ord.symbol);
					const isExpanded = expandedOrderId === ord.id;
					const isBuy = ord.type.startsWith("buy");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => setExpandedOrderId(isExpanded ? null : ord.id),
						className: "px-4 py-2.5 bg-[#000000] hover:bg-[#0b0d11] transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							dir: "ltr",
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1.5 leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[14px] font-num font-bold text-white",
										children: [ord.symbol, ","]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-[13px] font-num font-semibold ${isBuy ? "text-[#2196f3]" : "text-[#ef5350]"}`,
										children: [
											ord.type.replace("_", " "),
											" ",
											ord.lots.toFixed(2)
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[12px] font-num text-[#8e9aa8] mt-0.5 leading-tight",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ord.targetPrice.toFixed(digits) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-1 text-[#64707d]",
											children: "→"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#b8c2cc]",
											children: ord.currentPrice.toFixed(digits)
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[12px] font-num font-semibold text-[#8e9aa8]",
									children: "placed"
								})
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 pt-2 border-t border-[#181b21] space-y-2 animate-fadeIn",
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-num text-[#8e9aa8] text-right",
									dir: "ltr",
									children: ord.createdAt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-x-4 gap-y-1 text-[11.5px] text-[#8e9aa8]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "وقف الخسارة:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-num text-[#cfd8dc]",
												children: ord.sl ? ord.sl.toFixed(digits) : "—"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "T/P:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-num text-[#cfd8dc]",
												children: ord.tp ? ord.tp.toFixed(digits) : "—"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "col-span-2 flex items-center justify-end font-num text-[#8e9aa8]",
											children: ["#", ord.ticket]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2 pt-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => cancelPendingOrder(ord.id),
										className: "py-2 bg-[#d32f2f] hover:bg-[#c62828] text-white font-bold rounded-lg text-[11px] cursor-pointer transition-colors",
										children: "حذف الأمر"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => {
											setSelectedSymbol(ord.symbol);
											setActiveTab("chart");
										},
										className: "py-2 bg-[#161a22] hover:bg-[#1f2530] text-white font-bold rounded-lg text-[11px] border border-[#28303e] cursor-pointer transition-colors",
										children: "الرسم البياني"
									})]
								})
							]
						})]
					}, ord.id);
				})] })] })
			})
		]
	});
};
// src/components/history/HistoryView.tsx
var HistoryView = () => {
	const { historyDeals, activeAccount, quotes, setIsDrawerOpen } = useTrading();
	const [activeSubTab, setActiveSubTab] = (0, import_react.useState)("positions");
	const [calendarDropdownOpen, setCalendarDropdownOpen] = (0, import_react.useState)(false);
	const [customCalendarOpen, setCustomCalendarOpen] = (0, import_react.useState)(false);
	const [filterPeriod, setFilterPeriod] = (0, import_react.useState)("all");
	const [customSelectedDate, setCustomSelectedDate] = (0, import_react.useState)("2026.11.10");
	const [calendarYear, setCalendarYear] = (0, import_react.useState)(2026);
	const [calendarMonth, setCalendarMonth] = (0, import_react.useState)(10);
	const [symbolFilterOpen, setSymbolFilterOpen] = (0, import_react.useState)(false);
	const [selectedSymbolFilter, setSelectedSymbolFilter] = (0, import_react.useState)("all");
	const [sortAsc, setSortAsc] = (0, import_react.useState)(false);
	const [expandedDealId, setExpandedDealId] = (0, import_react.useState)(null);
	const arabicMonthNames = [
		"يناير",
		"فبراير",
		"مارس",
		"أبريل",
		"مايو",
		"يونيو",
		"يوليو",
		"أغسطس",
		"سبتمبر",
		"أكتوبر",
		"نوفمبر",
		"ديسمبر"
	];
	const arabicWeekDays = [
		"أحد",
		"إثنين",
		"ثلاثاء",
		"أربعاء",
		"خميس",
		"جمعة",
		"سبت"
	];
	const accountDeals = (0, import_react.useMemo)(() => historyDeals.filter((d) => d.accountId === activeAccount.id), [historyDeals, activeAccount.id]);
	const dealDatesSet = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		accountDeals.forEach((d) => {
			if (d.closeTime) set.add(d.closeTime.split(" ")[0]);
		});
		return set;
	}, [accountDeals]);
	const uniqueSymbols = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		accountDeals.forEach((d) => {
			if (d.symbol && d.symbol !== "Balance") set.add(d.symbol);
		});
		return Array.from(set);
	}, [accountDeals]);
	const dateRanges = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		const fmt = (d) => `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
		const todayStr = fmt(now);
		const weekAgo = fmt(/* @__PURE__ */ new Date(now.getTime() - 6048e5));
		const monthAgo = fmt(/* @__PURE__ */ new Date(now.getTime() - 2592e6));
		const threeMonthsAgo = fmt(/* @__PURE__ */ new Date(now.getTime() - 7776e6));
		return {
			today: todayStr,
			week: `${todayStr} - ${weekAgo}`,
			month: `${todayStr} - ${monthAgo}`,
			threeMonths: `${todayStr} - ${threeMonthsAgo}`,
			custom: customSelectedDate.replace(/\./g, "/")
		};
	}, [customSelectedDate]);
	const parseDealDate = (str) => {
		const [datePart] = (str || "").split(" ");
		const [y, m, d] = datePart.split(".").map(Number);
		return new Date(y || 2026, (m || 1) - 1, d || 1);
	};
	const filteredDeals = (0, import_react.useMemo)(() => {
		let list = accountDeals;
		if (selectedSymbolFilter !== "all") list = list.filter((d) => d.symbol === selectedSymbolFilter);
		const now = /* @__PURE__ */ new Date();
		const todayKey = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
		if (filterPeriod === "custom" && customSelectedDate) list = list.filter((d) => d.closeTime && d.closeTime.split(" ")[0] === customSelectedDate);
		else if (filterPeriod === "today") list = list.filter((d) => d.closeTime && d.closeTime.split(" ")[0] === todayKey);
		else if (filterPeriod === "week") {
			const minDate = /* @__PURE__ */ new Date(now.getTime() - 6048e5);
			list = list.filter((d) => parseDealDate(d.closeTime) >= minDate);
		} else if (filterPeriod === "month") {
			const minDate = /* @__PURE__ */ new Date(now.getTime() - 2592e6);
			list = list.filter((d) => parseDealDate(d.closeTime) >= minDate);
		} else if (filterPeriod === "3months") {
			const minDate = /* @__PURE__ */ new Date(now.getTime() - 7776e6);
			list = list.filter((d) => parseDealDate(d.closeTime) >= minDate);
		}
		return [...list].sort((a, b) => sortAsc ? a.closeTime.localeCompare(b.closeTime) : b.closeTime.localeCompare(a.closeTime));
	}, [
		accountDeals,
		selectedSymbolFilter,
		filterPeriod,
		customSelectedDate,
		sortAsc
	]);
	const tradingDeals = (0, import_react.useMemo)(() => filteredDeals.filter((d) => d.type !== "deposit"), [filteredDeals]);
	const totalProfit = (0, import_react.useMemo)(() => tradingDeals.reduce((s, d) => s + d.profit, 0), [tradingDeals]);
	const totalDeposit = (0, import_react.useMemo)(() => filteredDeals.filter((d) => d.type === "deposit").reduce((s, d) => s + d.profit, 0), [filteredDeals]);
	const totalSwap = (0, import_react.useMemo)(() => tradingDeals.reduce((s, d) => s + d.swap, 0), [tradingDeals]);
	const totalCommission = (0, import_react.useMemo)(() => tradingDeals.reduce((s, d) => s + d.commission, 0), [tradingDeals]);
	const netBalance = totalDeposit + totalProfit + totalSwap + totalCommission;
	const filledOrdersCount = tradingDeals.filter((d) => d.status !== "CANCELED").length;
	const canceledOrdersCount = tradingDeals.filter((d) => d.status === "CANCELED").length;
	const getDigits = (symbol) => quotes.find((q) => q.symbol === symbol)?.digits ?? 3;
	const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
	const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
	const handlePrevMonth = () => {
		if (calendarMonth === 0) {
			setCalendarMonth(11);
			setCalendarYear((y) => y - 1);
		} else setCalendarMonth((m) => m - 1);
	};
	const handleNextMonth = () => {
		if (calendarMonth === 11) {
			setCalendarMonth(0);
			setCalendarYear((y) => y + 1);
		} else setCalendarMonth((m) => m + 1);
	};
	const handlePickDay = (day) => {
		const mStr = String(calendarMonth + 1).padStart(2, "0");
		const dStr = String(day).padStart(2, "0");
		const key = `${calendarYear}.${mStr}.${dStr}`;
		setCustomSelectedDate(key);
		setFilterPeriod("custom");
		setCustomCalendarOpen(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 flex flex-col bg-[#000000] text-white overflow-hidden select-none relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-14 px-3 flex items-center justify-between bg-[#000000] shrink-0 z-30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsDrawerOpen(true),
						"aria-label": "القائمة",
						className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.2",
							className: "w-6 h-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "6",
									x2: "21",
									y2: "6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "12",
									x2: "21",
									y2: "12"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "3",
									y1: "18",
									x2: "21",
									y2: "18"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-[17px] font-bold leading-tight text-white",
						children: "السجل"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[12px] text-[#8e9aa8] block leading-tight",
						children: filterPeriod === "custom" ? customSelectedDate : selectedSymbolFilter === "all" ? "كل الرموز" : selectedSymbolFilter
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-0.5 relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setSymbolFilterOpen((v) => !v);
								setCalendarDropdownOpen(false);
							},
							"aria-label": "تصفية الرمز",
							className: `w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer ${selectedSymbolFilter !== "all" ? "text-[#2196f3]" : "text-white"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.8",
								className: "w-5 h-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M21 12a9 9 0 0 0-15.5-6.3L3 8",
										strokeLinecap: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
										points: "3 4 3 8 7 8",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M3 12a9 9 0 0 0 15.5 6.3L21 16",
										strokeLinecap: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
										points: "21 20 21 16 17 16",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M12 7.5v9M14.2 9.5c0-1-1-1.6-2.2-1.6s-2.2.6-2.2 1.6 1 1.5 2.2 1.8 2.2.8 2.2 1.8-1 1.7-2.2 1.7-2.2-.7-2.2-1.7",
										strokeLinecap: "round"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSortAsc((v) => !v),
							"aria-label": "ترتيب السجل",
							className: "w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-white cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.1",
								className: "w-5 h-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 20V4M7 4L3.5 7.5M7 4L10.5 7.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17 4V20M17 20L13.5 16.5M17 20L20.5 16.5" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setCalendarDropdownOpen((v) => !v);
								setSymbolFilterOpen(false);
							},
							"aria-label": "تحديد الفترة الزمنية",
							className: `w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer ${filterPeriod === "custom" || calendarDropdownOpen ? "text-[#2196f3]" : "text-white"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.9",
								className: "w-5 h-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "3",
										y: "4",
										width: "18",
										height: "17",
										rx: "2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "3",
										y1: "9.5",
										x2: "21",
										y2: "9.5"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "16",
										y1: "2.5",
										x2: "16",
										y2: "6"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "8",
										y1: "2.5",
										x2: "8",
										y2: "6"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "8",
										cy: "14",
										r: "1",
										fill: "currentColor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "14",
										r: "1",
										fill: "currentColor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "16",
										cy: "14",
										r: "1",
										fill: "currentColor"
									})
								]
							})
						}),
						symbolFilterOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fixed inset-0 z-40",
							onClick: () => setSymbolFilterOpen(false)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute left-16 top-12 w-44 bg-[#181b22] border border-[#2a2f3a] rounded-xl shadow-2xl py-1.5 z-50 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setSelectedSymbolFilter("all");
									setSymbolFilterOpen(false);
								},
								className: `w-full px-3.5 py-2 text-right flex items-center justify-between hover:bg-white/5 cursor-pointer ${selectedSymbolFilter === "all" ? "text-[#2196f3] font-bold" : "text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "كل الرموز" }), selectedSymbolFilter === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "✓" })]
							}), uniqueSymbols.map((sym) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setSelectedSymbolFilter(sym);
									setSymbolFilterOpen(false);
								},
								className: `w-full px-3.5 py-2 text-right flex items-center justify-between hover:bg-white/5 font-num cursor-pointer ${selectedSymbolFilter === sym ? "text-[#2196f3] font-bold" : "text-[#cfd8dc]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sym }), selectedSymbolFilter === sym && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "✓" })]
							}, sym))]
						})] }),
						calendarDropdownOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fixed inset-0 z-40",
							onClick: () => setCalendarDropdownOpen(false)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-0 top-12 w-64 bg-[#17191f] border border-[#2a2f3a] rounded-xl shadow-2xl py-2 z-50 animate-scaleIn",
							children: [
								{
									id: "today",
									label: "اليوم",
									sub: dateRanges.today
								},
								{
									id: "week",
									label: "الأسبوع السابق",
									sub: dateRanges.week
								},
								{
									id: "month",
									label: "الشهر السابق",
									sub: dateRanges.month
								},
								{
									id: "3months",
									label: "الثلاثة أشهر السابقة",
									sub: dateRanges.threeMonths
								},
								{
									id: "custom",
									label: "فترة مخصصة",
									sub: dateRanges.custom
								},
								{
									id: "all",
									label: "كل السجل",
									sub: "عرض جميع الأيام"
								}
							].map((item) => {
								const active = filterPeriod === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setCalendarDropdownOpen(false);
										if (item.id === "custom") setCustomCalendarOpen(true);
										else setFilterPeriod(item.id);
									},
									className: "w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-white/5 cursor-pointer text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.8",
											className: "w-5 h-5 text-[#8e9aa8] shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
												x: "3",
												y: "4",
												width: "18",
												height: "17",
												rx: "2"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "3",
												y1: "9.5",
												x2: "21",
												y2: "9.5"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[13px] font-bold text-white leading-tight",
											children: item.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] font-num text-[#8e9aa8] mt-0.5",
											children: item.sub
										})] })]
									}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#2196f3] font-bold text-sm",
										children: "✓"
									})]
								}, item.id);
							})
						})] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				dir: "rtl",
				className: "grid grid-cols-3 border-b border-[#181b21] bg-[#000000] shrink-0 text-[13.5px] font-medium",
				children: [
					{
						id: "deals",
						label: "الصفقات"
					},
					{
						id: "orders",
						label: "الطلبات"
					},
					{
						id: "positions",
						label: "المراكز"
					}
				].map((tab) => {
					const isActive = activeSubTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveSubTab(tab.id),
						className: `py-2.5 text-center relative cursor-pointer transition-colors ${isActive ? "text-white font-bold" : "text-[#8e9aa8] hover:text-[#cfd8dc]"}`,
						children: [tab.label, isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#2196f3]" })]
					}, tab.id);
				})
			}),
			activeSubTab === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "rtl",
				className: "px-4 py-2.5 bg-[#000000] border-b border-[#181b21] space-y-1.5 shrink-0 text-[13.5px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "المنفذ:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-bold text-white shrink-0",
								children: filledOrdersCount
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "الملغي:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-bold text-white shrink-0",
								children: canceledOrdersCount
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "الإجمالي:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-num font-bold text-white shrink-0",
								children: tradingDeals.length
							})
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "rtl",
				className: "px-4 py-2.5 bg-[#000000] border-b border-[#181b21] space-y-1.5 shrink-0 text-[13.5px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "الربح:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: `font-num font-bold shrink-0 ${totalProfit >= 0 ? "text-[#2196f3]" : "text-[#ef5350]"}`,
								children: totalProfit.toFixed(2)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "الايداع:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: `font-num font-bold shrink-0 ${totalDeposit < 0 ? "text-[#ef5350]" : "text-white"}`,
								children: totalDeposit.toFixed(2)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "الفائدة:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: "font-num font-bold text-white shrink-0",
								children: totalSwap.toFixed(2)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "العمولة:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: "font-num font-bold text-white shrink-0",
								children: totalCommission.toFixed(2)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white shrink-0",
								children: "رصيد الحساب:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 mx-2.5 border-b border-dotted border-[#464c58] self-center" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: `font-num font-bold shrink-0 ${netBalance < 0 ? "text-[#ef5350]" : "text-white"}`,
								children: netBalance.toFixed(2)
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto divide-y divide-[#181b21]",
				children: (activeSubTab === "orders" ? tradingDeals.length === 0 : filteredDeals.length === 0) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-16 px-4 text-center text-[#8e9aa8]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-[#cfd8dc]",
						children: "لا توجد صفقات في هذا التاريخ"
					}), filterPeriod === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setFilterPeriod("all"),
						className: "mt-3 px-4 py-2 bg-[#1e232d] text-[#3897f0] rounded-xl text-xs font-bold cursor-pointer",
						children: "عرض كل السجل"
					})]
				}) : activeSubTab === "orders" ? tradingDeals.map((deal) => {
					const isBuy = deal.type === "buy";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "ltr",
						className: "px-4 py-2.5 flex items-center justify-between hover:bg-[#0b0d11]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-1.5 leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[15px] font-num font-bold text-white",
									children: [deal.symbol, ","]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[14px] font-num font-medium ${isBuy ? "text-[#2196f3]" : "text-[#ef5350]"}`,
									children: deal.type
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[13px] font-num text-[#9ea8b3] mt-0.5",
								children: [
									deal.lots.toFixed(2),
									" / ",
									deal.lots.toFixed(2),
									" at market"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11.5px] font-num text-[#9ea8b3]",
								children: deal.openTime
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[12.5px] font-num font-semibold text-[#cfd8dc] mt-0.5",
								children: deal.status || "FILLED"
							})]
						})]
					}, deal.id);
				}) : activeSubTab === "deals" ? filteredDeals.map((deal) => {
					if (deal.type === "deposit") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "ltr",
						className: "px-4 py-2.5 flex items-center justify-between hover:bg-[#0b0d11]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[15px] font-bold text-white leading-tight",
								children: "رصيد الحساب"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[12.5px] font-num text-[#9ea8b3] mt-0.5",
								children: deal.comment && deal.comment !== "رصيد الحساب" ? deal.comment : "Balance"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11.5px] font-num text-[#9ea8b3]",
								children: deal.closeTime
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-[14.5px] font-num font-bold mt-0.5 ${deal.profit >= 0 ? "text-[#2196f3]" : "text-[#ef5350]"}`,
								children: deal.profit.toFixed(2)
							})]
						})]
					}, deal.id);
					const isBuy = deal.type === "buy";
					const digits = getDigits(deal.symbol);
					const execPrice = deal.direction === "in" ? deal.openPrice : deal.closePrice;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "ltr",
						className: "px-4 py-2.5 flex items-center justify-between hover:bg-[#0b0d11]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-1 leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[15px] font-num font-bold text-white",
									children: [deal.symbol, ","]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `text-[14px] font-num font-medium ${isBuy ? "text-[#2196f3]" : "text-[#ef5350]"}`,
									children: [
										deal.type,
										", ",
										deal.direction || "out"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[13px] font-num text-[#9ea8b3] mt-0.5",
								children: [
									deal.lots.toFixed(2),
									" at ",
									execPrice.toFixed(digits)
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11.5px] font-num text-[#9ea8b3]",
								children: deal.closeTime
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-[14.5px] font-num font-bold mt-0.5 ${deal.profit >= 0 ? "text-[#2196f3]" : "text-[#ef5350]"}`,
								children: deal.profit.toFixed(2)
							})]
						})]
					}, deal.id);
				}) : filteredDeals.map((deal) => {
					if (deal.type === "deposit") {
						const isExpanded = expandedDealId === deal.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setExpandedDealId(isExpanded ? null : deal.id),
							className: "px-4 py-2.5 hover:bg-[#0b0d11] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								dir: "ltr",
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[15px] font-bold text-white leading-tight",
										children: "رصيد الحساب"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[12.5px] font-num text-[#9ea8b3] mt-0.5",
										children: deal.comment && deal.comment !== "رصيد الحساب" ? deal.comment : "Balance"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11.5px] font-num text-[#9ea8b3]",
										children: deal.closeTime
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `text-[14.5px] font-num font-bold mt-0.5 ${deal.profit >= 0 ? "text-[#2196f3]" : "text-[#ef5350]"}`,
										children: deal.profit.toFixed(2)
									})]
								})]
							}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 pt-2 border-t border-[#181b21] flex items-center justify-between text-[11px] text-[#8e9aa8] animate-fadeIn",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: deal.profit < 0 ? "خصم من رصيد الحساب" : "إيداع في الحساب" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-num",
									children: ["#", deal.ticket]
								})]
							})]
						}, deal.id);
					}
					const isBuy = deal.type === "buy";
					const digits = getDigits(deal.symbol);
					const isExpanded = expandedDealId === deal.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => setExpandedDealId(isExpanded ? null : deal.id),
						className: "px-4 py-2.5 hover:bg-[#0b0d11] cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							dir: "ltr",
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1.5 leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[15px] font-num font-bold text-white",
										children: [deal.symbol, ","]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-[14px] font-num font-medium ${isBuy ? "text-[#2196f3]" : "text-[#ef5350]"}`,
										children: [
											deal.type,
											" ",
											deal.lots.toFixed(2)
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[13.5px] font-num text-[#9ea8b3] mt-0.5",
									children: [
										deal.openPrice.toFixed(digits),
										" → ",
										deal.closePrice.toFixed(digits)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11.5px] font-num text-[#9ea8b3]",
									children: deal.closeTime
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `text-[14.5px] font-num font-bold mt-0.5 ${deal.profit >= 0 ? "text-[#2196f3]" : "text-[#ef5350]"}`,
									children: deal.profit.toFixed(2)
								})]
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 pt-2 border-t border-[#181b21] grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-[#8e9aa8] animate-fadeIn",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "S/L:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-num text-[#cfd8dc]",
										children: deal.sl ? deal.sl.toFixed(digits) : "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الفائدة:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-num text-[#cfd8dc]",
										children: deal.swap.toFixed(2)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "T/P:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-num text-[#cfd8dc]",
										children: deal.tp ? deal.tp.toFixed(digits) : "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-end font-num",
									children: ["#", deal.ticket]
								})
							]
						})]
					}, deal.id);
				})
			}),
			customCalendarOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fadeIn",
				onClick: () => setCustomCalendarOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#181b22] border border-[#2a2f3a] rounded-2xl w-full max-w-sm p-4 text-right shadow-2xl flex flex-col",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-[#242832]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setCustomCalendarOpen(false),
									className: "w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer",
									children: "✕"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-white text-sm",
									children: "اختر تاريخ السجل"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							dir: "ltr",
							className: "flex items-center justify-between py-3 px-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handlePrevMonth,
									className: "w-8 h-8 rounded-lg bg-[#222630] hover:bg-[#2c313e] text-white font-bold cursor-pointer",
									children: "‹"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm font-bold text-white",
									children: [
										arabicMonthNames[calendarMonth],
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-num text-[#2196f3]",
											children: calendarYear
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleNextMonth,
									className: "w-8 h-8 rounded-lg bg-[#222630] hover:bg-[#2c313e] text-white font-bold cursor-pointer",
									children: "›"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-7 gap-1 text-center py-1 text-[11px] font-bold text-[#8e9aa8] border-b border-[#242832]",
							children: arabicWeekDays.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: w }, w))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-7 gap-1 text-center py-2 text-xs",
							children: [Array.from({ length: firstDayOfMonth(calendarYear, calendarMonth) }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-9" }, `empty-${i}`)), Array.from({ length: daysInMonth(calendarYear, calendarMonth) }).map((_, idx) => {
								const day = idx + 1;
								const key = `${calendarYear}.${String(calendarMonth + 1).padStart(2, "0")}.${String(day).padStart(2, "0")}`;
								const isSelected = filterPeriod === "custom" && customSelectedDate === key;
								const hasDeals = dealDatesSet.has(key);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => handlePickDay(day),
									className: `h-9 rounded-xl flex flex-col items-center justify-center font-num font-bold transition-colors cursor-pointer ${isSelected ? "bg-[#2196f3] text-white" : hasDeals ? "bg-[#1f2532] text-white border border-[#2196f3]/40 hover:bg-[#2a3242]" : "text-[#8e9aa8] hover:bg-[#222630] hover:text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "leading-none",
										children: day
									}), hasDeals && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full mt-0.5 ${isSelected ? "bg-white" : "bg-[#2196f3]"}` })]
								}, day);
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-2 border-t border-[#242832]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setFilterPeriod("all");
									setCustomCalendarOpen(false);
								},
								className: "flex-1 py-2.5 bg-[#222630] hover:bg-[#2c313e] text-[#cfd8dc] font-bold rounded-xl text-xs cursor-pointer",
								children: "كل السجل"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setCustomCalendarOpen(false),
								className: "px-4 py-2.5 bg-[#222630] text-[#8e9aa8] font-bold rounded-xl text-xs cursor-pointer",
								children: "إغلاق"
							})]
						})
					]
				})
			})
		]
	});
};
// src/components/messages/MessagesView.tsx
var MessagesView = () => {
	const { messages, markMessageAsRead, unreadCount, setIsDrawerOpen } = useTrading();
	const [expandedId, setExpandedId] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 flex flex-col bg-[#000000] text-white overflow-hidden select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "h-14 px-3 flex items-center justify-between border-b border-[#14161b] bg-[#000000] shrink-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setIsDrawerOpen(true),
					"aria-label": "القائمة",
					className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2.2",
						className: "w-6 h-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "3",
								y1: "6",
								x2: "21",
								y2: "6"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "3",
								y1: "12",
								x2: "21",
								y2: "12"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "3",
								y1: "18",
								x2: "21",
								y2: "18"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-[17px] font-bold text-white leading-tight",
					children: "الرسائل"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] text-[#8e9aa8]",
					children: unreadCount > 0 ? `${unreadCount} رسائل غير مقروءة` : "جميع الرسائل مقروءة"
				})] })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto divide-y divide-[#14161b]",
			children: messages.map((msg) => {
				const isExpanded = expandedId === msg.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: () => {
						markMessageAsRead(msg.id);
						setExpandedId(isExpanded ? null : msg.id);
					},
					className: `px-4 py-3 cursor-pointer transition-colors ${msg.read ? "bg-[#000000] hover:bg-[#0a0c10]" : "bg-[#0b1018] hover:bg-[#0f1622]"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[12px] font-semibold text-[#3897f0]",
								children: msg.sender
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-[#8e9aa8]",
								children: msg.time
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: `text-[14px] mt-1 ${msg.read ? "font-medium text-[#cfd8dc]" : "font-bold text-white"}`,
							children: msg.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[12px] text-[#8e9aa8] mt-1 leading-relaxed ${isExpanded ? "" : "line-clamp-2"}`,
							children: msg.content
						})
					]
				}, msg.id);
			})
		})]
	});
};
// src/components/drawer/DrawerMenu.tsx
var DrawerMenu = () => {
	const { isDrawerOpen, setIsDrawerOpen, activeAccount, setActiveTab, unreadCount, setAccountInfoModalOpen, setOtpModalOpen } = useTrading();
	const [infoToast, setInfoToast] = (0, import_react.useState)(null);
	if (!isDrawerOpen) return null;
	const navigateTo = (tab) => {
		setActiveTab(tab);
		setIsDrawerOpen(false);
	};
	const showFeatureNotice = (label) => {
		setInfoToast(label);
		setTimeout(() => setInfoToast(null), 2200);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex select-none animate-fadeIn",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 bg-black/75",
			onClick: () => setIsDrawerOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative z-10 w-[295px] max-w-[82vw] h-full bg-[#000000] border-l border-[#1f2228] flex flex-col shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: () => navigateTo("accounts"),
					className: "px-3.5 pt-3.5 pb-4 border-b border-[#22252b] cursor-pointer hover:bg-[#0c0e12] transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "shrink-0",
							children: activeAccount.logoType === "exness" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExnessLogo, { className: "w-11 h-11 rounded-none" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaQuotesLogo, { className: "w-11 h-11" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-0 text-right",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-[17px] font-bold text-white truncate leading-tight text-right",
									children: activeAccount.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[13px] font-num text-[#8e959e] mt-1 truncate leading-tight text-right",
									dir: "ltr",
									children: [
										activeAccount.accountNumber,
										" - ",
										activeAccount.server
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: (e) => {
											e.stopPropagation();
											navigateTo("accounts");
										},
										className: "text-[#3588e8] text-[14px] font-medium hover:underline cursor-pointer",
										children: "إدارة الحسابات"
									})
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex-1 overflow-y-auto py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => navigateTo("trade"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "4 16 9 11 13 14 20 7" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "4",
											cy: "16",
											r: "1.5",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "9",
											cy: "11",
											r: "1.5",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "13",
											cy: "14",
											r: "1.5",
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "20",
											cy: "7",
											r: "1.7",
											fill: "currentColor"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "التداول"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => navigateTo("messages"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 5h12v14H4z" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 9h4v8a2 2 0 0 1-2 2h-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "7",
											y1: "9",
											x2: "13",
											y2: "9"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "7",
											y1: "13",
											x2: "13",
											y2: "13"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "الأخبار"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => navigateTo("messages"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "3",
										y: "5",
										width: "18",
										height: "14",
										rx: "2"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "3 7 12 13 21 7" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "صندوق البريد"
								})]
							}), unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-[#ea4335] text-white text-[11px] font-num font-bold rounded-full w-6 h-6 flex items-center justify-center",
								children: unreadCount
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => navigateTo("history"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: "3",
											y: "4",
											width: "18",
											height: "16",
											rx: "2"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "12",
											y1: "4",
											x2: "12",
											y2: "20"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "6",
											y1: "9",
											x2: "9",
											y2: "9"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "6",
											y1: "13",
											x2: "9",
											y2: "13"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "15",
											y1: "9",
											x2: "18",
											y2: "9"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "15",
											y1: "13",
											x2: "18",
											y2: "13"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "دفتر اليومية"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setIsDrawerOpen(false);
								setOtpModalOpen(true);
							},
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "12",
										r: "3"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "الأعدادات"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => showFeatureNotice("التقويم الاقتصادي المباشر"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: "3",
											y: "4",
											width: "18",
											height: "17",
											rx: "2"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "3",
											y1: "9.5",
											x2: "21",
											y2: "9.5"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "8",
											y1: "2.5",
											x2: "8",
											y2: "6"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "16",
											y1: "2.5",
											x2: "16",
											y2: "6"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "التقويم الاقتصادي"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2.5 py-0.5 rounded-full border border-[#3588e8] text-[#3588e8] text-[11px] font-num font-semibold",
								children: "Ads"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => showFeatureNotice("مجتمع المتداولين MQL5"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "9",
											cy: "7",
											r: "3"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 20v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "17",
											cy: "8",
											r: "2.5"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 14h2a3 3 0 0 1 3 3v3" })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "مجتمع المتداولين"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => showFeatureNotice("MQL5 Algo Trading"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 2L11 13" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "22 2 15 22 11 13 2 9 22 2" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-num font-semibold text-white",
									children: "MQL5 Algo Trading"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => showFeatureNotice("دليل استخدام MetaTrader 5"),
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "12",
											cy: "12",
											r: "9.5"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.8-2.5 2-2.5 3.5" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "12",
											cy: "17",
											r: "0.8",
											fill: "currentColor"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "دليل المستخدم"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setIsDrawerOpen(false);
								setAccountInfoModalOpen(true);
							},
							className: "w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "w-5 h-5 text-[#cfd8dc]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "12",
											cy: "12",
											r: "9.5"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: "12",
											y1: "11",
											x2: "12",
											y2: "16.5",
											strokeLinecap: "round"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "12",
											cy: "7.8",
											r: "0.9",
											fill: "currentColor",
											stroke: "none"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] font-medium text-white",
									children: "عن"
								})]
							})
						})
					]
				}),
				infoToast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-3 mb-3 px-3 py-2 bg-[#1a2232] border border-[#3588e8] text-[#cfd8dc] text-xs rounded-xl text-center",
					children: infoToast
				})
			]
		})]
	});
};
// src/components/modals/NewOrderModal.tsx
var NewOrderModal = () => {
	const { orderModalSymbol, closeOrderModal, quotes, openTrade, placePendingOrder, setActiveTab, setSelectedSymbol } = useTrading();
	const [lot, setLot] = (0, import_react.useState)(.01);
	const [sl, setSl] = (0, import_react.useState)("");
	const [tp, setTp] = (0, import_react.useState)("");
	const [orderType, setOrderType] = (0, import_react.useState)("market");
	const [targetPrice, setTargetPrice] = (0, import_react.useState)("");
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const quote = quotes.find((q) => q.symbol === orderModalSymbol) || quotes[0];
	(0, import_react.useEffect)(() => {
		if (!orderModalSymbol || !quote) return;
		if (orderType === "buy_limit" || orderType === "sell_stop") {
			const suggested = quote.bid * .995;
			setTargetPrice(suggested.toFixed(quote.digits));
		} else if (orderType === "sell_limit" || orderType === "buy_stop") {
			const suggested = quote.ask * 1.005;
			setTargetPrice(suggested.toFixed(quote.digits));
		}
	}, [orderType, orderModalSymbol]);
	if (!orderModalSymbol) return null;
	const handleExecuteMarket = (type) => {
		if (openTrade(quote.symbol, type, lot, sl ? parseFloat(sl) : void 0, tp ? parseFloat(tp) : void 0)) {
			setFeedback(`تم تنفيذ أمر ${type === "buy" ? "الشراء" : "البيع"} بنجاح`);
			setTimeout(() => {
				setFeedback(null);
				closeOrderModal();
				setActiveTab("trade");
			}, 600);
		}
	};
	const handlePlacePending = () => {
		if (orderType === "market") return;
		const priceNum = parseFloat(targetPrice);
		if (isNaN(priceNum) || priceNum <= 0) return;
		if (placePendingOrder(quote.symbol, orderType, lot, priceNum, sl ? parseFloat(sl) : void 0, tp ? parseFloat(tp) : void 0)) {
			const label = orderType.replace("_", " ").toUpperCase();
			setFeedback(`تم وضع أمر ${label} عند ${priceNum.toFixed(quote.digits)}`);
			setTimeout(() => {
				setFeedback(null);
				closeOrderModal();
				setActiveTab("trade");
			}, 650);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 select-none animate-fadeIn",
		onClick: closeOrderModal,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[#161920] border border-[#2a2f3a] rounded-2xl w-full max-w-sm overflow-hidden text-right shadow-2xl flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-[#101318] border-b border-[#222732] flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: closeOrderModal,
						className: "w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer",
						children: "✕"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: quote.symbol,
							onChange: (e) => setSelectedSymbol(e.target.value),
							className: "bg-transparent text-lg font-num font-bold text-white outline-none text-center cursor-pointer",
							children: quotes.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: q.symbol,
								className: "bg-[#161920]",
								children: q.symbol
							}, q.symbol))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-[#8e9aa8] block",
							children: quote.name
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] text-[#8e9aa8] block mb-1",
						children: "نوع التنفيذ:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: orderType,
						onChange: (e) => setOrderType(e.target.value),
						className: "w-full bg-[#0e1116] text-white text-xs font-bold py-2.5 px-3 rounded-xl border border-[#282d38] outline-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "market",
								children: "تنفيذ فوري بالسوق (Market Execution)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "buy_limit",
								children: "أمر شراء معلق (Buy Limit)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "sell_limit",
								children: "أمر بيع معلق (Sell Limit)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "buy_stop",
								children: "أمر شراء إيقاف (Buy Stop)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "sell_stop",
								children: "أمر بيع إيقاف (Sell Stop)"
							})
						]
					})] }),
					orderType !== "market" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] text-[#64b5f6] block mb-1",
						children: "السعر المحدد للأمر (Price):"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						step: "any",
						value: targetPrice,
						onChange: (e) => setTargetPrice(e.target.value),
						dir: "ltr",
						className: "w-full bg-[#0e1116] border border-[#3897f0]/60 rounded-xl px-3 py-2 text-center text-white font-num font-bold text-sm outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] text-[#8e9aa8] block mb-1",
						children: "حجم العقد (Lots):"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "ltr",
						className: "flex items-center justify-between bg-[#0e1116] border border-[#282d38] rounded-xl p-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLot((p) => Math.max(.01, parseFloat((p - .1).toFixed(2)))),
								className: "px-2.5 py-1.5 text-xs font-num font-bold text-[#8e9aa8] hover:text-white cursor-pointer",
								children: "-0.1"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLot((p) => Math.max(.01, parseFloat((p - .01).toFixed(2)))),
								className: "px-2.5 py-1.5 text-xs font-num font-bold text-[#8e9aa8] hover:text-white cursor-pointer",
								children: "-0.01"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								step: "0.01",
								min: "0.01",
								value: lot,
								onChange: (e) => setLot(Math.max(.01, parseFloat(e.target.value) || .01)),
								className: "w-16 text-center bg-transparent text-white font-num font-bold text-sm outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLot((p) => parseFloat((p + .01).toFixed(2))),
								className: "px-2.5 py-1.5 text-xs font-num font-bold text-[#8e9aa8] hover:text-white cursor-pointer",
								children: "+0.01"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLot((p) => parseFloat((p + .1).toFixed(2))),
								className: "px-2.5 py-1.5 text-xs font-num font-bold text-[#8e9aa8] hover:text-white cursor-pointer",
								children: "+0.1"
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "ltr",
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] text-[#ff7043] block mb-1 text-right",
							children: "وقف الخسارة (SL):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							step: "any",
							placeholder: "اختياري",
							value: sl,
							onChange: (e) => setSl(e.target.value),
							className: "w-full bg-[#0e1116] border border-[#d84315]/60 rounded-xl px-3 py-2 text-white font-num text-xs outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] text-[#26a69a] block mb-1 text-right",
							children: "أخذ الربح (TP):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							step: "any",
							placeholder: "اختياري",
							value: tp,
							onChange: (e) => setTp(e.target.value),
							className: "w-full bg-[#0e1116] border border-[#26a69a]/60 rounded-xl px-3 py-2 text-white font-num text-xs outline-none"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "ltr",
						className: "flex items-center justify-around py-1 font-num",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-lg font-bold text-[#ef5350]",
							children: quote.bid.toFixed(quote.digits)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-lg font-bold text-[#2196f3]",
							children: quote.ask.toFixed(quote.digits)
						})]
					}),
					feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#26a69a]/20 border border-[#26a69a] text-[#26a69a] text-xs font-bold py-2 px-3 rounded-xl text-center",
						children: ["✓ ", feedback]
					}),
					orderType === "market" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						dir: "ltr",
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handleExecuteMarket("sell"),
							className: "py-3 bg-[#d32f2f] hover:bg-[#c62828] text-white font-bold rounded-xl text-sm cursor-pointer transition-colors",
							children: "SELL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handleExecuteMarket("buy"),
							className: "py-3 bg-[#1976d2] hover:bg-[#1565c0] text-white font-bold rounded-xl text-sm cursor-pointer transition-colors",
							children: "BUY"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handlePlacePending,
						className: `w-full py-3 font-bold rounded-xl text-sm text-white cursor-pointer transition-colors ${orderType.startsWith("buy") ? "bg-[#1976d2] hover:bg-[#1565c0]" : "bg-[#d32f2f] hover:bg-[#c62828]"}`,
						children: ["وضع أمر ", orderType.replace("_", " ").toUpperCase()]
					})
				]
			})]
		})
	});
};
// src/components/modals/ModifyOrderModal.tsx
var ModifyOrderModal = () => {
	const { modifyingPosition, setModifyingPosition, modifyingFocus, quotes, candles, modifyPosition } = useTrading();
	const [slInput, setSlInput] = (0, import_react.useState)("");
	const [tpInput, setTpInput] = (0, import_react.useState)("");
	const miniCanvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!modifyingPosition) return;
		setSlInput(modifyingPosition.sl ? String(modifyingPosition.sl) : "");
		setTpInput(modifyingPosition.tp ? String(modifyingPosition.tp) : "");
	}, [modifyingPosition]);
	const quote = (0, import_react.useMemo)(() => {
		if (!modifyingPosition) return quotes[0];
		return quotes.find((q) => q.symbol === modifyingPosition.symbol) || quotes[0];
	}, [modifyingPosition, quotes]);
	const digits = quote?.digits ?? 2;
	const priceStep = (0, import_react.useMemo)(() => {
		if (!quote) return .01;
		if (quote.symbol.startsWith("BTC")) return 10;
		if (quote.symbol.startsWith("ETH")) return 1;
		if (quote.digits === 5) return 5e-4;
		if (quote.digits === 3) return .1;
		return .5;
	}, [quote]);
	(0, import_react.useEffect)(() => {
		if (!modifyingPosition) return;
		const canvas = miniCanvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const rect = canvas.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.round(rect.width * dpr);
		canvas.height = Math.round(rect.height * dpr);
		ctx.scale(dpr, dpr);
		const width = rect.width;
		const height = rect.height;
		ctx.fillStyle = "#090b0e";
		ctx.fillRect(0, 0, width, height);
		const slice = candles.slice(-50);
		if (slice.length === 0) return;
		const slVal = parseFloat(slInput);
		const tpVal = parseFloat(tpInput);
		let minP = 1e400;
		let maxP = -1e400;
		slice.forEach((c) => {
			if (c.low < minP) minP = c.low;
			if (c.high > maxP) maxP = c.high;
		});
		minP = Math.min(minP, modifyingPosition.openPrice);
		maxP = Math.max(maxP, modifyingPosition.openPrice);
		if (!isNaN(slVal) && slVal > 0) {
			minP = Math.min(minP, slVal);
			maxP = Math.max(maxP, slVal);
		}
		if (!isNaN(tpVal) && tpVal > 0) {
			minP = Math.min(minP, tpVal);
			maxP = Math.max(maxP, tpVal);
		}
		const range = maxP - minP || 1;
		const paddedMin = minP - range * .1;
		const fullRange = maxP + range * .1 - paddedMin;
		const chartWidth = width - 68;
		const topPad = 14;
		const chartH = height - 28;
		const getY = (p) => topPad + (1 - (p - paddedMin) / fullRange) * chartH;
		ctx.strokeStyle = "#181b22";
		ctx.lineWidth = 1;
		ctx.fillStyle = "#9ea8b3";
		ctx.font = "10.5px \"Roboto\", sans-serif";
		ctx.textAlign = "left";
		const steps = 11;
		for (let i = 0; i <= steps; i++) {
			const pVal = paddedMin + fullRange / steps * i;
			const y = getY(pVal);
			ctx.beginPath();
			ctx.moveTo(0, y);
			ctx.lineTo(chartWidth, y);
			ctx.stroke();
			ctx.fillText(pVal.toFixed(digits), chartWidth + 6, y + 3.5);
		}
		const slotW = chartWidth / (slice.length + 12);
		const bodyW = Math.max(2, slotW * .65);
		slice.forEach((c, i) => {
			const isUp = c.close >= c.open;
			const x = i * slotW + slotW / 2;
			const yO = getY(c.open);
			const yC = getY(c.close);
			const yH = getY(c.high);
			const yL = getY(c.low);
			const color = isUp ? "#26a69a" : "#ef5350";
			ctx.strokeStyle = color;
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(x, yH);
			ctx.lineTo(x, yL);
			ctx.stroke();
			ctx.fillStyle = color;
			ctx.fillRect(x - bodyW / 2, Math.min(yO, yC), bodyW, Math.max(1.5, Math.abs(yC - yO)));
		});
		const yEntry = getY(modifyingPosition.openPrice);
		ctx.strokeStyle = "#42a5f5";
		ctx.lineWidth = 1.2;
		ctx.setLineDash([4, 3]);
		ctx.beginPath();
		ctx.moveTo(0, yEntry);
		ctx.lineTo(chartWidth, yEntry);
		ctx.stroke();
		ctx.setLineDash([]);
		const yBid = getY(quote.bid);
		ctx.strokeStyle = "#64b5f6";
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.moveTo(0, yBid);
		ctx.lineTo(chartWidth, yBid);
		ctx.stroke();
		ctx.fillStyle = "#1976d2";
		ctx.fillRect(chartWidth + 2, yBid - 9, 64, 18);
		ctx.fillStyle = "#ffffff";
		ctx.font = "bold 10px \"Roboto\", sans-serif";
		ctx.fillText(quote.bid.toFixed(digits), chartWidth + 6, yBid + 3.5);
		if (!isNaN(slVal) && slVal > 0) {
			const ySl = getY(slVal);
			ctx.strokeStyle = "#ff7043";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.moveTo(0, ySl);
			ctx.lineTo(chartWidth, ySl);
			ctx.stroke();
			ctx.fillStyle = "#ff7043";
			ctx.fillRect(chartWidth + 2, ySl - 9, 64, 18);
			ctx.fillStyle = "#ffffff";
			ctx.fillText(slVal.toFixed(digits), chartWidth + 6, ySl + 3.5);
		}
		if (!isNaN(tpVal) && tpVal > 0) {
			const yTp = getY(tpVal);
			ctx.strokeStyle = "#26a69a";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.moveTo(0, yTp);
			ctx.lineTo(chartWidth, yTp);
			ctx.stroke();
			ctx.fillStyle = "#26a69a";
			ctx.fillRect(chartWidth + 2, yTp - 9, 64, 18);
			ctx.fillStyle = "#ffffff";
			ctx.fillText(tpVal.toFixed(digits), chartWidth + 6, yTp + 3.5);
		}
	}, [
		modifyingPosition,
		candles,
		quote,
		slInput,
		tpInput,
		digits
	]);
	if (!modifyingPosition) return null;
	const stepSL = (dir) => {
		const base = parseFloat(slInput);
		const startVal = !isNaN(base) && base > 0 ? base : modifyingPosition.openPrice;
		const next = Math.max(0, parseFloat((startVal + dir * priceStep).toFixed(digits)));
		setSlInput(String(next));
	};
	const stepTP = (dir) => {
		const base = parseFloat(tpInput);
		const startVal = !isNaN(base) && base > 0 ? base : modifyingPosition.openPrice;
		const next = Math.max(0, parseFloat((startVal + dir * priceStep).toFixed(digits)));
		setTpInput(String(next));
	};
	const handleConfirmModify = () => {
		const slVal = slInput.trim() ? parseFloat(slInput) : void 0;
		const tpVal = tpInput.trim() ? parseFloat(tpInput) : void 0;
		modifyPosition(modifyingPosition.id, slVal, tpVal);
		setModifyingPosition(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 bg-[#000000] text-white z-50 flex flex-col select-none animate-fadeIn",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-14 px-3.5 flex items-center justify-between border-b border-[#14161b] shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setModifyingPosition(null),
					"aria-label": "رجوع",
					className: "w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2.2",
						className: "w-5 h-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12h14M13 6l6 6-6 6" })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 text-right pr-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-[15px] font-bold text-white leading-tight",
						children: ["تعديل الأمر ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-num",
							children: ["#", modifyingPosition.ticket]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[12px] text-[#8e9aa8] font-num mt-0.5",
						dir: "ltr",
						children: [
							modifyingPosition.type,
							" ",
							modifyingPosition.lots.toFixed(2),
							" ",
							modifyingPosition.symbol,
							" at",
							" ",
							modifyingPosition.openPrice.toFixed(digits)
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "ltr",
				className: "py-3 flex items-center justify-center gap-12 font-num shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[20px] font-bold text-[#3897f0]",
					children: quote.bid.toFixed(digits)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[20px] font-bold text-[#3897f0]",
					children: quote.ask.toFixed(digits)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "ltr",
				className: "px-4 pb-3 grid grid-cols-2 gap-4 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex items-center justify-between border-b-2 pb-1.5 ${modifyingFocus === "sl" ? "border-[#ff7043]" : "border-[#d84315]"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => stepSL(-1),
							"aria-label": "إنقاص وقف الخسارة",
							className: "w-9 h-9 flex items-center justify-center text-[#3897f0] text-xl font-bold hover:bg-white/5 rounded cursor-pointer",
							children: "−"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							step: "any",
							placeholder: "SL",
							value: slInput,
							onChange: (e) => setSlInput(e.target.value),
							className: "w-full text-center bg-transparent text-white font-num font-bold text-[15px] outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => stepSL(1),
							"aria-label": "زيادة وقف الخسارة",
							className: "w-9 h-9 flex items-center justify-center text-[#3897f0] text-xl font-bold hover:bg-white/5 rounded cursor-pointer",
							children: "+"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex items-center justify-between border-b-2 pb-1.5 ${modifyingFocus === "tp" ? "border-[#00e676]" : "border-[#26a69a]"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => stepTP(-1),
							"aria-label": "إنقاص أخذ الربح",
							className: "w-9 h-9 flex items-center justify-center text-[#3897f0] text-xl font-bold hover:bg-white/5 rounded cursor-pointer",
							children: "−"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							step: "any",
							placeholder: "TP",
							value: tpInput,
							onChange: (e) => setTpInput(e.target.value),
							className: "w-full text-center bg-transparent text-white font-num font-bold text-[15px] outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => stepTP(1),
							"aria-label": "زيادة أخذ الربح",
							className: "w-9 h-9 flex items-center justify-center text-[#3897f0] text-xl font-bold hover:bg-white/5 rounded cursor-pointer",
							children: "+"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 relative overflow-hidden bg-[#090b0e] border-t border-[#14161b]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: miniCanvasRef,
					className: "w-full h-full block"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-3 bg-[#000000] border-t border-[#181a20] shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: handleConfirmModify,
					className: "w-full py-3 bg-[#15181e] hover:bg-[#1f242e] text-white font-bold text-[15px] rounded-xl border border-[#272c36] cursor-pointer transition-colors",
					children: "تعديل"
				})
			})
		]
	});
};
// src/components/modals/AccountInfoModal.tsx
var AccountInfoModal = () => {
	const { accountInfoModalOpen, setAccountInfoModalOpen, activeAccount, accounts, deleteAccount } = useTrading();
	const [confirmingDelete, setConfirmingDelete] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!accountInfoModalOpen) setConfirmingDelete(false);
	}, [accountInfoModalOpen]);
	if (!accountInfoModalOpen) return null;
	const canDelete = accounts.length > 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 select-none animate-fadeIn",
		onClick: () => setAccountInfoModalOpen(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[#161920] border border-[#2a2f3a] rounded-2xl w-full max-w-sm overflow-hidden text-right shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-[#101318] border-b border-[#222732] flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setAccountInfoModalOpen(false),
						className: "w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer",
						children: "✕"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-white",
						children: "خصائص الحساب"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [activeAccount.logoType === "exness" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExnessLogo, { className: "w-12 h-12" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaQuotesLogo, { className: "w-12 h-12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-bold text-white",
								children: activeAccount.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#64b5f6] font-semibold",
								children: activeAccount.broker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-num text-[#8e9aa8]",
								children: activeAccount.accountNumber
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between py-1.5 border-b border-[#222732]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#8e9aa8]",
									children: "نوع الحساب:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-white",
									children: activeAccount.type === "real" ? "حقيقي (Real)" : "تجريبي (Demo)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between py-1.5 border-b border-[#222732]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#8e9aa8]",
									children: "الخادم:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-num font-bold text-[#64b5f6]",
									children: activeAccount.server
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between py-1.5 border-b border-[#222732]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#8e9aa8]",
									children: "الرافعة المالية:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-num font-bold text-white",
									children: activeAccount.leverage
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between py-1.5 border-b border-[#222732]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#8e9aa8]",
									children: "العملة:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-num font-bold text-white",
									children: activeAccount.currency
								})]
							})
						]
					}),
					confirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-xl bg-[#ef5350]/10 border border-[#ef5350]/40 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#ffcdd2] font-medium",
							children: [
								"تأكيد حذف الحساب ",
								activeAccount.accountNumber,
								"؟"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									deleteAccount(activeAccount.id);
									setAccountInfoModalOpen(false);
								},
								className: "flex-1 py-2 bg-[#d32f2f] hover:bg-[#c62828] text-white font-bold rounded-lg text-xs cursor-pointer",
								children: "تأكيد الحذف"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setConfirmingDelete(false),
								className: "flex-1 py-2 bg-[#252932] hover:bg-[#2f3440] text-[#cfd8dc] font-bold rounded-lg text-xs cursor-pointer",
								children: "إلغاء"
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [canDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setConfirmingDelete(true),
							className: "flex-1 py-2.5 bg-[#ef5350]/15 hover:bg-[#ef5350]/25 border border-[#ef5350]/40 text-[#ef5350] font-bold rounded-xl text-xs cursor-pointer transition-colors",
							children: "حذف الحساب"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setAccountInfoModalOpen(false),
							className: "flex-1 py-2.5 bg-[#1976d2] hover:bg-[#1565c0] text-white font-bold rounded-xl text-xs cursor-pointer transition-colors",
							children: "إغلاق"
						})]
					})
				]
			})]
		})
	});
};
// src/components/modals/OtpModal.tsx
var OtpModal = () => {
	const { otpModalOpen, setOtpModalOpen, activeAccount } = useTrading();
	const [code, setCode] = (0, import_react.useState)("482 195");
	const [countdown, setCountdown] = (0, import_react.useState)(24);
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!otpModalOpen) return;
		const timer = setInterval(() => {
			setCountdown((prev) => {
				if (prev <= 1) {
					const p1 = Math.floor(100 + Math.random() * 900);
					const p2 = Math.floor(100 + Math.random() * 900);
					setCode(`${p1} ${p2}`);
					return 30;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => clearInterval(timer);
	}, [otpModalOpen]);
	if (!otpModalOpen) return null;
	const handleCopy = () => {
		navigator.clipboard?.writeText(code.replace(" ", ""));
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 select-none animate-fadeIn",
		onClick: () => setOtpModalOpen(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[#161920] border border-[#2a2f3a] rounded-2xl w-full max-w-sm overflow-hidden text-right shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-[#101318] border-b border-[#222732] flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOtpModalOpen(false),
						className: "w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer",
						children: "✕"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-white",
						children: "مولد كلمات المرور (OTP)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#8e9aa8] leading-relaxed",
						children: "استخدم رمز التحقق لمرة واحدة لتسجيل الدخول الآمن إلى خوادم Exness و MetaQuotes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#0e1116] border border-[#252a34] p-4 rounded-2xl flex flex-col items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-num text-[#8e9aa8] mb-1",
								children: [
									activeAccount.accountNumber,
									" (",
									activeAccount.name,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								dir: "ltr",
								className: "text-3xl font-num font-bold tracking-widest text-[#64b5f6] my-1",
								children: code
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-48 bg-[#1f242e] h-1.5 rounded-full overflow-hidden mt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[#2196f3] h-full transition-all duration-1000",
									style: { width: `${countdown / 30 * 100}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-num text-[#8e9aa8] mt-1.5",
								children: [
									"يتجدد خلال ",
									countdown,
									" ثانية"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleCopy,
						className: "w-full py-2.5 bg-[#1976d2] hover:bg-[#1565c0] text-white font-bold rounded-xl text-xs cursor-pointer transition-colors",
						children: copied ? "✓ تم نسخ الرمز" : "نسخ رمز التحقق"
					})
				]
			})]
		})
	});
};
// src/components/modals/AddAccountModal.tsx
var AddAccountModal = () => {
	const { addAccountModalOpen, setAddAccountModalOpen, addNewAccount } = useTrading();
	const [selectedBroker, setSelectedBroker] = (0, import_react.useState)("exness");
	const [accountName, setAccountName] = (0, import_react.useState)("حساب تداول جديد");
	const [accountType, setAccountType] = (0, import_react.useState)("demo");
	const [server, setServer] = (0, import_react.useState)("Exness-MT5Real35");
	const [deposit, setDeposit] = (0, import_react.useState)("3000");
	const [currency, setCurrency] = (0, import_react.useState)("USD");
	const [leverage, setLeverage] = (0, import_react.useState)("1:2000");
	if (!addAccountModalOpen) return null;
	const handleBrokerChange = (broker) => {
		setSelectedBroker(broker);
		setServer(broker === "exness" ? "Exness-MT5Real35" : "MetaQuotes-Demo");
		setLeverage(broker === "exness" ? "1:2000" : "1:100");
	};
	const handleCreate = (e) => {
		e.preventDefault();
		addNewAccount({
			name: accountName.trim() || "Standard",
			broker: selectedBroker === "exness" ? "Exness Technologies Ltd" : "MetaQuotes Ltd.",
			server,
			type: accountType,
			balance: parseFloat(deposit) || 1e3,
			currency,
			leverage,
			logoType: selectedBroker
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 select-none animate-fadeIn",
		onClick: () => setAddAccountModalOpen(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[#161920] border border-[#2a2f3a] rounded-2xl w-full max-w-md overflow-hidden text-right shadow-2xl flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-[#101318] border-b border-[#222732] flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setAddAccountModalOpen(false),
						className: "w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer",
						children: "✕"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-white",
						children: "إضافة حساب تداول جديد"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleCreate,
				className: "p-4 space-y-3.5 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleBrokerChange("exness"),
							className: `p-3 rounded-xl border flex flex-col items-center gap-2 cursor-pointer ${selectedBroker === "exness" ? "bg-[#1b2029] border-[#ffd200]" : "bg-[#101318] border-[#252934]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExnessLogo, { className: "w-9 h-9" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white",
								children: "Exness"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleBrokerChange("metaquotes"),
							className: `p-3 rounded-xl border flex flex-col items-center gap-2 cursor-pointer ${selectedBroker === "metaquotes" ? "bg-[#1b2029] border-[#3897f0]" : "bg-[#101318] border-[#252934]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaQuotesLogo, { className: "w-9 h-9" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white",
								children: "MetaQuotes"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[#8e9aa8] block mb-1",
						children: "اسم الحساب:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: accountName,
						onChange: (e) => setAccountName(e.target.value),
						className: "w-full bg-[#0e1116] border border-[#282d38] rounded-xl px-3 py-2.5 text-white outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[#8e9aa8] block mb-1",
							children: "نوع الحساب:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: accountType,
							onChange: (e) => setAccountType(e.target.value),
							className: "w-full bg-[#0e1116] border border-[#282d38] rounded-xl px-3 py-2.5 text-white outline-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "demo",
								children: "تجريبي (Demo)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "real",
								children: "حقيقي (Real)"
							})]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[#8e9aa8] block mb-1",
							children: "الرافعة المالية:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: leverage,
							onChange: (e) => setLeverage(e.target.value),
							className: "w-full bg-[#0e1116] border border-[#282d38] rounded-xl px-3 py-2.5 text-white font-num outline-none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "1:100",
									children: "1:100"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "1:500",
									children: "1:500"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "1:2000",
									children: "1:2000"
								})
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[#8e9aa8] block mb-1",
							children: "الرصيد الافتتاحي:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							value: deposit,
							onChange: (e) => setDeposit(e.target.value),
							className: "w-full bg-[#0e1116] border border-[#282d38] rounded-xl px-3 py-2.5 text-white font-num outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[#8e9aa8] block mb-1",
							children: "العملة:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: currency,
							onChange: (e) => setCurrency(e.target.value),
							className: "w-full bg-[#0e1116] border border-[#282d38] rounded-xl px-3 py-2.5 text-white font-num outline-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "USD",
								children: "USD"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "EUR",
								children: "EUR"
							})]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "w-full py-3 bg-[#1976d2] hover:bg-[#1565c0] text-white font-bold rounded-xl text-sm cursor-pointer transition-colors",
						children: "فتح الحساب"
					})
				]
			})]
		})
	});
};
// src/App.tsx
var MT5AppContent = () => {
	const { activeTab } = useTrading();
	const renderActiveScreen = () => {
		switch (activeTab) {
			case "accounts": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountsView, {});
			case "quotes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuotesView, {});
			case "chart": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveChart, {});
			case "trade": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradeView, {});
			case "history": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryView, {});
			case "messages": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesView, {});
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveChart, {});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full w-full flex flex-col bg-[#000000] text-white overflow-hidden relative select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 min-h-0 flex flex-col overflow-hidden relative",
				children: renderActiveScreen()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomTabBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawerMenu, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewOrderModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModifyOrderModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountInfoModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OtpModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddAccountModal, {})
		]
	});
};
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradingProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MT5AppContent, {}) });
}
// src/main.tsx
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
